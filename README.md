# MONCLASSEMENT · Conseil hôtelier : site vitrine

Site public et trilingue (français par défaut, anglais, arabe en RTL) du cabinet MONCLASSEMENT : audit de qualité hôtelière, conformité loi 80-14, visite mystère, plan d'action, formation.

- 39 pages publiques : 7 pages × 3 langues + 6 fiches services × 3 langues, plus `/sitemap.xml` et `/robots.txt`.
- Aucun compte visiteur, aucune connexion, aucune base de données.
- Prise de rendez-vous : disponibilités lues dans Google Calendar (lecture seule), demande envoyée par WhatsApp.
- Formulaire de contact : message prérempli envoyé par WhatsApp.
- Hébergement cible : Vercel.

---

## 1. Architecture

| Couche | Choix |
|---|---|
| Framework | TanStack Start (React 19, JavaScript), rendu serveur (SSR), routage par fichiers |
| Build | Vite 8 |
| Serveur | Nitro 3 (`nitro/vite`), adaptateur officiel de TanStack Start pour Vercel |
| Hébergement | Vercel Functions (Node.js 22) + fichiers statiques |
| Style | Tailwind CSS 3, composants shadcn/ui |
| Disponibilités | Google Calendar API, endpoint FreeBusy, compte de service, portée `calendar.freebusy` |
| Envoi des demandes | Liens `https://wa.me/212689800017?text=…` (message prérempli) |

```
Navigateur ──► Vercel (SSR TanStack Start)
   │              ├─ getDayAvailability(date)       ─┐
   │              └─ checkSlotAvailability(date,h)  ─┴─► Google Calendar FreeBusy
   │                                                     (compte de service, secret serveur)
   └── lien wa.me/212689800017?text=<message> ──► WhatsApp du visiteur (il appuie sur Envoyer)
```

### Arborescence utile

```
src/
├── routes/                  une page = un fichier (FR à la racine, en/, ar/), sitemap, robots
├── pages/                   pages complètes partagées par les 3 langues
├── components/              site/, home/, booking/, contact/, ui/
├── content/
│   ├── config.js            coordonnées, numéro WhatsApp, règles des créneaux
│   ├── fr.js, en.js, ar.js  tous les textes, mêmes clés dans les 3 langues
│   └── images.js            chemins des photos (public/images) et textes alternatifs
├── lib/
│   ├── booking.js           créneaux, heure de Casablanca, messages WhatsApp
│   ├── availability.js      règles de disponibilité (pur, testé)
│   ├── booking-fns.js       2 fonctions serveur publiques, lecture seule
│   ├── google-calendar.server.js   JWT, jeton OAuth, cache, FreeBusy (serveur uniquement)
│   ├── rate-limit.server.js limitation des appels par IP (mémoire, sans stockage externe)
│   ├── i18n.js, seo.js      URL localisées, balises SEO
public/images/               photos du site (voir § 4)
scripts/                     vérification et récupération des images
tests/                       tests unitaires (node --test)
```

### Règles de disponibilité

- Jours ouvrés : lundi à vendredi ; horaires 09:00-17:00 ; créneaux de 30 min (réglages dans `src/content/config.js`, `booking`).
- Heure de Casablanca pour tout : jour courant, créneaux passés, comparaison avec l'agenda.
- Un créneau occupé ou chevauchant même partiellement un événement Google n'est jamais proposé.
- Google indisponible, identifiants absents ou invalides : aucun créneau affiché, message d'indisponibilité.
- Le créneau est revérifié côté serveur juste avant l'affichage du récapitulatif et du lien WhatsApp. Cette vérification n'est pas une réservation : l'équipe confirme chaque rendez-vous.
- Les fonctions serveur ne reçoivent que la date et l'heure, jamais les informations du visiteur, et ne renvoient que des heures libres.

---

## 2. Installation

Prérequis : Node.js 22 (voir `.nvmrc`) et npm.

```bash
npm ci
cp .env.example .env      # puis renseigner les valeurs (voir § 3)
npm run images:fetch      # une seule fois : récupère les photos d'origine (voir § 4)
```

### Développement local

```bash
npm run dev               # http://localhost:3000
npm test                  # tests unitaires
npm run lint
```

Sans identifiants Google dans `.env`, le calendrier affiche le message d'indisponibilité : c'est le comportement attendu, aucun créneau n'est inventé.

### Build et démarrage de production (Node)

```bash
npm run build             # sortie .output/
npm start                 # node .output/server/index.mjs (PORT=3000 par défaut)
```

Pour produire exactement la sortie Vercel en local : `npm run build:vercel` (dossier `.vercel/output`).

---

## 3. Variables d'environnement

| Variable | Rôle | Exposée au navigateur |
|---|---|---|
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | E-mail du compte de service Google | Non |
| `GOOGLE_PRIVATE_KEY` | Clé privée PEM du compte de service | Non |
| `GOOGLE_CALENDAR_ID` | Identifiant de l'agenda consulté | Non |
| `VITE_SITE_URL` | Adresse publique du site (canonical, hreflang, Open Graph, sitemap) | Oui (non secrète) |

- Les trois variables Google sont lues uniquement dans `src/lib/google-calendar.server.js`, à l'exécution, côté serveur. Ne jamais les préfixer par `VITE_`.
- `VITE_SITE_URL` est figée au moment du build. Sans valeur, le build Vercel utilise l'adresse de production du projet (`*.vercel.app`, variable système `VERCEL_PROJECT_PRODUCTION_URL`) ; en local, `http://localhost:3000`. Après confirmation du domaine définitif, renseigner `VITE_SITE_URL` puis redéployer.
- `GOOGLE_PRIVATE_KEY` accepte la clé sur plusieurs lignes ou sur une seule ligne avec des `\n`.

### Configuration Google Cloud (une fois)

1. Sur <https://console.cloud.google.com>, créer (ou choisir) un projet.
2. « API et services » › « Bibliothèque » : activer **Google Calendar API**.
3. « IAM et administration » › « Comptes de service » : créer un compte (ex. `monclassement-agenda`). Aucun rôle n'est nécessaire.
4. Dans ce compte : « Clés » › « Ajouter une clé » › « Créer une clé » › JSON. Le fichier téléchargé contient `client_email` et `private_key`. Ne jamais le committer.
5. Dans Google Agenda, avec le compte propriétaire de l'agenda : paramètres de l'agenda › « Partager avec des personnes ou des groupes spécifiques » › ajouter l'e-mail du compte de service avec l'autorisation **« Voir uniquement les disponibilités (masquer les détails) »**.
6. Même page, section « Intégrer l'agenda » : copier l'**ID de l'agenda** dans `GOOGLE_CALENDAR_ID`.

Le site ne demande que la portée `https://www.googleapis.com/auth/calendar.freebusy` : il ne peut ni lire le contenu des événements ni modifier l'agenda.

---

## 4. Images

Les 7 photos et l'image de partage sont servies depuis `public/images/` :
`hero.jpg`, `dossier.png`, `reception.png`, `room.jpg`, `restaurant.png`, `training.jpg`, `detail.png`.

- `npm run images:fetch` télécharge une fois les fichiers d'origine, sans retouche, puis le script `scripts/fetch-original-images.mjs` peut être supprimé.
- Avant chaque build, `scripts/check-images.mjs` vérifie leur présence : avertissement en local, **échec du build sur Vercel** si un fichier manque, pour ne jamais publier d'image cassée.
- Pour changer une photo : remplacer le fichier dans `public/images/` et mettre à jour le texte alternatif dans `src/content/images.js`.

---

## 5. Fonctionnement WhatsApp

- Numéro officiel : `config.contact.whatsapp` (`212689800017`).
- **Réservation** : date › créneaux Google › créneau › informations › « Vérifier ma demande » (revérification serveur) › récapitulatif › bouton **« Envoyer via WhatsApp »** (vrai lien `<a target="_blank">`).
- **Contact** : validation des champs, construction du message (nom, hôtel, e-mail, téléphone, service, message), ouverture de WhatsApp dans le clic du visiteur, lien de secours affiché.
- Messages traduits selon la langue de la page (`booking.whatsapp` et `contact.whatsappMessage` dans `fr.js`, `en.js`, `ar.js`), gras WhatsApp `*…*`, encodage complet des accents et de l'arabe.
- WhatsApp reçoit un message **prérempli** : le visiteur appuie lui-même sur Envoyer. Le site ne stocke rien et n'annonce jamais une demande enregistrée ou confirmée.

---

## 6. Déploiement Vercel

Résumé (procédure détaillée : `docs/GUIDE-DEPLOIEMENT-VERCEL.md`) :

1. Récupérer les images (`npm run images:fetch`) et les committer.
2. Pousser le dépôt sur GitHub.
3. Vercel › « Add New… » › « Project » › importer le dépôt. Le préréglage **TanStack Start** est fixé par `vercel.json` ; Node.js 22 par `engines`.
4. Renseigner les variables d'environnement (§ 3) pour Production et Preview.
5. Déployer, puis ajouter le domaine et renseigner `VITE_SITE_URL`, puis redéployer.

Sécurité incluse : en-têtes CSP, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS (définis dans `vite.config.js`, appliqués par Vercel) ; réponses des fonctions de disponibilité en `no-store` ; limitation à 60 appels / 5 min par IP et par instance. Pour une limite globale, ajouter une règle de limitation dans le pare-feu Vercel sur `/_serverFn/`.

---

## 7. Modifier le contenu

- Coordonnées, horaires, règles des créneaux : `src/content/config.js`.
- Textes : `src/content/fr.js`, `en.js`, `ar.js` (même structure ; modifier une clé dans les trois fichiers).
- Couleurs et typographies : `src/index.css`, `tailwind.config.js`.

Les informations relatives à la loi 80-14 sont données à titre pédagogique et ne constituent pas un avis juridique.
