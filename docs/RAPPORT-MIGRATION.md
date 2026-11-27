# Rapport technique : migration de MONCLASSEMENT hors de Base44

Date : 27 novembre 2026. Source : `prime-hotel-audit-review.zip` (non modifiée). Livrable : `MONCLASSEMENT-MIGRATED-FINAL.zip`.

## 1. Synthèse

| Critère | État | Preuve |
|---|---|---|
| Plus aucune dépendance à Base44 | Atteint | 0 paquet `@base44/*` dans `package.json` et `package-lock.json` ; 0 occurrence dans le code applicatif et les bundles ; seule mention : l'URL d'origine des photos dans le script ponctuel `scripts/fetch-original-images.mjs` |
| Aucune connexion demandée | Atteint | Authentification supprimée ; `/login` → 404 ; aucune requête de session |
| 39 URL préservées | Atteint | 39/39 en 200, sitemap à 39 entrées (build Node et sortie Vercel) |
| Trois langues, RTL | Atteint | `lang`/`dir` vérifiés sur les 39 pages ; parcours réservation et contact testés en FR, EN, AR |
| Design conservé | Atteint | Comparaison pixel avant/après sur 28 captures : écarts de 0 à 0,22 % ; seules les pages Contact et Rendez-vous gagnent 19 à 40 px de hauteur (textes WhatsApp plus explicites) |
| Google Calendar sécurisé | Atteint, test réel restant | Compte de service, JWT RS256, portée `calendar.freebusy`, secrets serveur ; testé avec un Google simulé qui vérifie la signature |
| Formulaires via WhatsApp | Atteint | Lien `wa.me/212689800017` avec message complet, testé dans Chrome |
| Images indépendantes de Base44 | Atteint dans le code ; **fichiers à récupérer** | Chemins locaux `public/images/` ; téléchargement bloqué depuis l'environnement de migration (voir § 7) |
| SEO fonctionnel | Atteint | title, description, Open Graph, canonical, hreflang, sitemap, robots ; soft 404 corrigé |
| Build de production | Atteint | `npm ci`, `npm run build`, `npm run build:vercel` depuis un clone Git propre |
| Compatibilité Vercel vérifiée | Atteint (artefact), déploiement réel restant | Sortie Build Output API v3 générée par le preset officiel `vercel`, exécutée localement : 39 pages + 36 tests fonctionnels réussis |
| ZIP complet | Atteint | 166 fichiers, tous suivis par Git, installables depuis un dépôt propre |

## 2. Architecture finale

- **TanStack Start 1.168.60** (React 19), **Vite 8.2**, **Nitro 3.0.261103-rc** comme serveur, preset `vercel` détecté automatiquement lors d'un build sur Vercel.
- **Choix de l'adaptateur.** La documentation Vercel indique que TanStack Start se déploie sur Vercel via le plugin Vite de Nitro, qui produit des Vercel Functions, avec détection automatique de la plateforme. Nitro 3 n'existe aujourd'hui qu'en version RC (`latest` sur npm = `3.0.261103-rc`) : c'est la voie officielle, la version est **figée exactement** (`devDependencies`) pour éviter toute mise à jour non testée. Sortie vérifiée : `.vercel/output/config.json` (version 3), fonction `__server.func` en `nodejs22.x`, fichiers statiques dans `static/`.
- **Fonctions serveur** (`src/lib/booking-fns.js`) : `getDayAvailability` (GET) et `checkSlotAvailability` (POST), publiques, en lecture seule, limitées à 60 appels / 5 min par IP et par instance. Entrée : date et heure uniquement. Sortie : statut et heures libres uniquement.
- **Module Google** (`src/lib/google-calendar.server.js`) : lecture des 3 variables, signature JWT via WebCrypto (aucune dépendance ajoutée), échange contre un jeton OAuth, cache du jeton (renouvelé une minute avant expiration), nouvel essai unique après un 401, délai maximal de 8 s par appel, FreeBusy.
- **Règles** (`src/lib/availability.js`) : jours ouvrés, 09:00-17:00, créneaux de 30 min, heure de Casablanca, chevauchement partiel refusé, créneaux passés exclus. En cas d'échec Google : statut `unavailable`, zéro créneau.
- **WhatsApp** : messages construits dans `src/lib/booking.js`, textes dans `fr.js`, `en.js`, `ar.js`.
- **En-têtes de sécurité** (`vite.config.js`, `routeRules`, repris dans `config.json` Vercel) : CSP, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS ; `no-store` sur `/_serverFn/*`.
- **Domaine** : `VITE_SITE_URL` au build ; à défaut, adresse de production Vercel (`VERCEL_PROJECT_PRODUCTION_URL`) ; en local `http://localhost:3000`. Aucun domaine inventé.

## 3. Fichiers supprimés (après vérification des imports)

| Fichier / dossier | Motif |
|---|---|
| `base44/` (config + entités `BookingRequest`, `ContactMessage`, `User`) | Plateforme et base de données Base44 |
| `src/api/base44Client.js`, `src/lib/app-params.js` | Client SDK Base44 |
| `src/lib/auth-middleware.js`, `src/start.js` | Middlewares Base44 injectés dans chaque fonction serveur |
| `src/lib/AuthContext.jsx`, `authMfa.js`, `authMfaFlow.js`, `authReturnTo.js` | Session et connexion Base44 |
| `src/components/auth/` (15 composants) | Pages de connexion non routées |
| `src/lib/error-capture.js`, `error-capture.server.js`, `src/server.js` | Télémétrie d'erreurs Base44 (surcharge globale de `console`) |
| `src/lib/ai.server.js` | Passerelle IA Base44 inutilisée |
| `src/lib/contact-fns.js` | Enregistrement `ContactMessage`, remplacé par WhatsApp |
| `src/lib/gcal.js` | Jeton Google via connecteur Base44 et `createEvent` jamais appelé ; remplacé |
| `src/lib/server-fns.js`, `src/routes/api/time.js` | Démonstrations sans usage |
| `src/components/ui/responsive-image.jsx`, `use-responsive-image.jsx`, `image-helpers.js`, `src/hooks/use-size.jsx` | Transformation d'images Wix/Base44 et éditeur visuel |
| `vite.config.js.backup`, `wrangler.jsonc` | Configuration Cloudflare concurrente |
| `src/routeTree.gen.ts` | Fichier généré à chaque build (déjà ignoré par Git) |

## 4. Fichiers modifiés

| Fichier | Modification |
|---|---|
| `vite.config.js` | Plugin Base44 retiré ; alias `@` déclaré (il était fourni implicitement par le plugin Base44) ; `VITE_SITE_URL` ; Nitro avec en-têtes de sécurité et cache |
| `package.json`, `package-lock.json` | Dépendances retirées (§ 5) ; nom ; `engines.node` 22.x ; scripts `start`, `build:vercel`, `test`, `images:fetch`, contrôle `prebuild` ; lockfile régénéré à partir de l'ancien (versions conservées) |
| `.gitignore` | Règle `*.json` supprimée ; exclusions précises pour `.env*`, clés Google, builds, temporaires |
| `.npmrc` | Exception `@base44/*` retirée |
| `eslint.config.js` | Exclusion des dossiers générés `.output`, `.vercel`, `.nitro` ; fichiers `.mjs` contrôlés |
| `src/routes/__root.jsx` | `AuthProvider` et `Base44Scripts` retirés |
| `src/routes/services.$slug.jsx`, `en/services.$slug.jsx`, `ar/khidamat.$slug.jsx` | Service inconnu : vrai 404 (`notFound()`) |
| `src/lib/booking-fns.js` | Réécrit : lecture seule Google, sans entité |
| `src/lib/booking.js` | Message de contact WhatsApp, lien générique ; fonctions mortes retirées |
| `src/lib/i18n.js` | `hasService()` ; `pathFor()` mort retiré |
| `src/lib/seo.js` | Image Open Graph rendue absolue |
| `src/pages/BookingPage.jsx` | Revérification serveur avant récapitulatif, lien WhatsApp, statuts |
| `src/components/booking/*` (5 fichiers) | Lien WhatsApp réel, état « vérification », message d'indisponibilité |
| `src/components/contact/ContactForm.jsx` | Envoi WhatsApp synchrone, lien de secours |
| `src/components/ui/image.jsx` | `<img>` simple, chargement différé |
| `src/components/home/Hero.jsx` | Image principale chargée en priorité |
| `src/content/config.js` | `siteUrl` par variable ; image de partage locale ; ID d'agenda retiré du code public |
| `src/content/images.js` | Chemins `/images/…` |
| `src/content/fr.js`, `en.js`, `ar.js` | Textes qui annonçaient un enregistrement remplacés ; message de contact WhatsApp ; mention « la vérification ne vaut pas réservation » ; mêmes clés dans les 3 langues |
| `README.md`, `AGENTS.md` | Réécrits |

**Ajoutés** : `src/lib/availability.js`, `src/lib/google-calendar.server.js`, `src/lib/rate-limit.server.js`, `tests/` (5 suites), `scripts/check-images.mjs`, `scripts/fetch-original-images.mjs`, `public/images/`, `vercel.json`, `.env.example`, `.nvmrc`, `docs/`.

## 5. Dépendances supprimées

- Base44 : `@base44/sdk`, `@base44/vite-plugin`, `@vercel/functions` (utilisé seulement par la télémétrie Base44).
- IA Base44 : `@tanstack/ai`, `@tanstack/ai-openai`, `@tanstack/ai-react`.
- Importées nulle part : `@hello-pangea/dnd`, `@hookform/resolvers`, `@stripe/react-stripe-js`, `@stripe/stripe-js`, `canvas-confetti`, `html2canvas`, `jspdf`, `lodash`, `moment`, `react-hot-toast`, `react-leaflet`, `react-markdown`, `react-quill-new`, `three`, `google-auth-library`.
- Cloudflare : `@cloudflare/vite-plugin`, `wrangler`.
- `nitro` déplacé en `devDependencies`, version exacte.
- Conservées volontairement : les paquets du kit d'interface `src/components/ui` (Radix, `recharts`, `vaul`, `cmdk`, `date-fns` requis par `react-day-picker`, etc.).
- Résultat : 686 → 400 paquets installés.

## 6. Tests réalisés

Tous exécutés sur des builds issus d'un **clone Git propre** du contenu du ZIP.

**A. Build et installation**
- `npm ci` : réussi (400 paquets).
- `npm test` : 28/28.
- `npm run lint` : 0 erreur.
- `npm run build` (Node) et `npm run build:vercel` (sortie Vercel) : réussis.
- `npm start` et `npm run dev` : démarrage et réponses correctes.
- Build en mode Vercel sans images (`VERCEL=1`) : arrêt volontaire avec la liste des fichiers manquants.

**B. Pages** (serveur Node et sortie Vercel exécutée localement)
- 39/39 URL en 200 avec `lang`/`dir` corrects, title, description, h1 unique, canonical, hreflang (fr, en, ar, x-default), Open Graph absolu, CSP présente, aucune trace de Base44.
- Sitemap : 39 entrées ; robots : ligne Sitemap correcte.
- 404 réels : `/services/inexistant`, `/en/services/nope`, `/ar/khidamat/nope`, `/page-inexistante`, `/api/time`, `/login` (le premier répondait 200 avant migration).

**C. Réservation** (Chrome sans interface, Google simulé vérifiant la signature JWT) : 36/36 tests, sur le serveur Node puis sur la sortie Vercel.
- Jour disponible : 16 créneaux, de 09:00 à 16:30.
- Événement 10:00-11:00 : 10:00 et 10:30 retirés.
- Chevauchement partiel 13:50-14:05 : 13:30 et 14:00 retirés.
- Week-end non sélectionnable.
- Jour courant après la fermeture : aucun créneau.
- Erreur 500, panne réseau, agenda non partagé : aucun créneau, message d'indisponibilité.
- Clé refusée par Google et identifiants absents : aucun créneau, même message.
- Créneau devenu occupé entre l'affichage et la vérification : refusé, puis retiré de la liste.
- Récapitulatif avec la mention « ne vaut pas réservation ».
- Lien `<a target="_blank">` vers `wa.me/212689800017` ; message complet (nom, e-mail, téléphone, établissement, service, date, heure, message), accents et symboles `# ? & = + %` encodés.
- Ouverture d'un nouvel onglet WhatsApp au clic ; écran final « Terminez l'envoi dans WhatsApp ».
- Messages EN et AR traduits.
- Réponse serveur sans titre d'événement.
- Jeton OAuth mis en cache : un seul échange pour toute la session.
- Limitation : refus au 61e appel d'une même IP, autre IP non affectée.
- Appel direct sans les en-têtes du framework : 403.

**D. Contact** (FR, EN, AR)
- Champs vides et e-mail incorrect : refusés, WhatsApp non ouvert.
- Message long (plus de 3 700 caractères), caractères spéciaux et arabe transmis intégralement.
- Contenu : nom, e-mail, service, message.
- Message explicite invitant à terminer l'envoi dans WhatsApp, avec lien de secours.

**E. Sécurité**
- Recherche dans `.output/public` et `.vercel/output/static` de `GOOGLE_PRIVATE_KEY`, `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `BEGIN PRIVATE KEY`, `GOOGLE_CALENDAR_ID`, de l'ancien ID d'agenda, de `oauth2.googleapis`, `freeBusy`, `process.env`, `base44`, `media.base44.com`, `wixstatic` : 0 occurrence.
- Aucune violation CSP relevée dans la console.

**F. SEO** : couvert en B.

**G. Git** : 166/166 fichiers suivis ; `package.json`, `package-lock.json`, `components.json`, `jsconfig.json`, `vercel.json`, `.env.example` présents ; aucun fichier ignoré à tort.

**Unitaires** (`tests/`)
- Règles de disponibilité, bords d'événements, journée entière.
- Messages WhatsApp aller-retour dans les 3 langues.
- Module Google avec une clé RSA de test : signature, portée, cache, nouvel essai, 6 cas d'erreur.
- Limitation, 39 URL, clés de traduction identiques, absence de texte « enregistré ».

## 7. Tests non réalisables sans intervention humaine

| Test | Raison | Procédure |
|---|---|---|
| Connexion réelle à Google Calendar | Aucun identifiant réel fourni (aucun n'a été inventé) | Guide de déploiement, étape 7.4 |
| Fuseau horaire avec un vrai événement | La conversion repose sur la base IANA embarquée dans Node (ici 2026e) ; à confirmer avec un événement réel | Guide, étape 7.4 |
| Réception effective sur WhatsApp | Nécessite l'appui sur Envoyer dans l'application | Guide, étapes 7.5 et 7.6 |
| Déploiement réel sur Vercel | Nécessite votre compte ; l'artefact Vercel a été exécuté localement | Guide, étapes 3 à 5 |
| Photos d'origine | `media.base44.com` est inaccessible depuis l'environnement de migration (connexion refusée) ; aucune image de remplacement n'a été mise | `npm run images:fetch` sur votre poste (guide, étape 0) |

## 8. Points restants et vigilance

1. **Images (bloquant pour Vercel)** : 7 fichiers à placer dans `public/images/` : `hero.jpg`, `dossier.png`, `reception.png`, `room.jpg`, `restaurant.png`, `training.jpg`, `detail.png`. `hero.jpg` sert aussi d'image Open Graph. Si le téléchargement échoue, fournir les médias d'origine.
2. **Domaine définitif** non confirmé : renseigner `VITE_SITE_URL` puis redéployer.
3. **Nitro 3 RC** : voie officielle Vercel, version figée ; ne la mettre à jour qu'après un nouveau passage des tests.
4. **Limitation par instance** : sans stockage externe, la limite s'applique par instance de fonction ; règle de pare-feu Vercel en option.
5. **CSP** : `script-src` autorise `'unsafe-inline'`, nécessaire aux données d'hydratation insérées par TanStack Start dans la page.
6. **Pas d'anti-doublon** (option A retenue) : deux visiteurs peuvent demander le même créneau ; c'est indiqué sur le récapitulatif et l'équipe confirme chaque rendez-vous.
7. Le formulaire de contact conserve les valeurs saisies après l'ouverture de WhatsApp, pour permettre un nouvel envoi si WhatsApp ne s'est pas ouvert.
8. L'ancien site Base44 reste en ligne jusqu'à sa désactivation : ne le désactiver qu'après validation en production.
