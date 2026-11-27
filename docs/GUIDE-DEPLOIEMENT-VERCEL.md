# Guide de déploiement : GitHub puis Vercel

Durée indicative : 45 minutes. Prérequis : un compte GitHub, un compte Vercel, l'accès au compte Google propriétaire de l'agenda, Node.js 22 et Git installés sur votre ordinateur.

---

## Étape 0. Préparer le projet sur votre ordinateur

1. Décompresser `MONCLASSEMENT-MIGRATED-FINAL.zip` dans un dossier, par exemple `monclassement-site`.
2. Ouvrir un terminal dans ce dossier, puis :

```bash
npm ci
npm run images:fetch
```

3. Résultat attendu de `images:fetch` : 7 lignes `+ hero.jpg …` puis « All original images are in public/images/ ».
   - Si un fichier échoue, le script le nomme : déposer le fichier d'origine correspondant dans `public/images/` sous le nom indiqué. Ne pas le remplacer par une autre photo.
   - Sans ces 7 fichiers, le build Vercel s'arrête volontairement (contrôle `scripts/check-images.mjs`).
4. Vérifier localement :

```bash
npm test
npm run build
npm start          # puis ouvrir http://localhost:3000
```

---

## Étape 1. Créer le dépôt GitHub

1. Sur <https://github.com/new> : nom `monclassement-site`, visibilité **Private**, ne cocher aucune option d'initialisation (pas de README, pas de .gitignore).
2. Cliquer « Create repository ».

## Étape 2. Envoyer le projet

Dans le terminal, à la racine du projet (remplacer `VOTRE-COMPTE`) :

```bash
git init
git add .
git status         # contrôle : package.json, package-lock.json, public/images/*.jpg|png doivent apparaître ; aucun .env
git commit -m "Site MONCLASSEMENT : version autonome prête pour Vercel"
git branch -M main
git remote add origin https://github.com/VOTRE-COMPTE/monclassement-site.git
git push -u origin main
```

Le fichier `.gitignore` exclut `.env`, les clés Google, `node_modules` et les dossiers de build.

## Étape 3. Connecter GitHub à Vercel

1. Sur <https://vercel.com/new>, cliquer « Import » en face du dépôt `monclassement-site` (autoriser l'application Vercel sur GitHub si demandé).
2. Écran de configuration :
   - **Framework Preset** : TanStack Start (imposé par `vercel.json`) ;
   - **Build Command** : `npm run build` ; **Install Command** : `npm ci` (imposés par `vercel.json`) ;
   - ne rien changer d'autre.
3. Ne pas encore cliquer « Deploy » : ouvrir d'abord « Environment Variables » (étape 4).

## Étape 4. Configurer Google Cloud et les variables d'environnement

### 4.1 Compte de service Google

1. <https://console.cloud.google.com> › sélecteur de projet › « Nouveau projet » (ex. `monclassement`).
2. « API et services » › « Bibliothèque » › rechercher **Google Calendar API** › « Activer ».
3. « IAM et administration » › « Comptes de service » › « Créer un compte de service » : nom `monclassement-agenda` › « Créer et continuer » › aucun rôle › « OK ».
4. Cliquer sur le compte créé › onglet « Clés » › « Ajouter une clé » › « Créer une clé » › **JSON** › « Créer ». Un fichier `.json` est téléchargé.
   - Si Google refuse la création de clé, une règle d'organisation (`iam.disableServiceAccountKeyCreation`) la bloque : demander à l'administrateur Google Workspace de l'autoriser pour ce projet.
5. Conserver ce fichier hors du projet. Ne jamais l'envoyer sur GitHub.

### 4.2 Partager l'agenda

1. <https://calendar.google.com> avec le compte propriétaire de l'agenda des rendez-vous.
2. Roue dentée › « Paramètres » › dans « Paramètres de mes agendas », cliquer sur l'agenda concerné.
3. « Partager avec des personnes ou des groupes spécifiques » › « Ajouter des personnes » › coller le `client_email` du fichier JSON › autorisation **« Voir uniquement les disponibilités (masquer les détails) »** › « Envoyer ».
4. Section « Intégrer l'agenda » › copier l'**ID de l'agenda**. L'ancien site utilisait l'agenda `a7ab84198e35533dc748c55c9ec4e24640fef3685b8cc7ba1b7161a8bf641bda@group.calendar.google.com` : vérifier qu'il s'agit bien du même.

### 4.3 Variables dans Vercel

Dans « Environment Variables » (écran d'import, ou plus tard « Settings › Environment Variables »), cocher **Production** et **Preview** pour chacune :

| Nom | Valeur |
|---|---|
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | champ `client_email` du fichier JSON |
| `GOOGLE_PRIVATE_KEY` | champ `private_key` du fichier JSON, de `-----BEGIN PRIVATE KEY-----` à `-----END PRIVATE KEY-----` inclus (multiligne ou avec `\n`, les deux sont acceptés) |
| `GOOGLE_CALENDAR_ID` | ID de l'agenda (étape 4.2) |
| `VITE_SITE_URL` | laisser **vide** tant que le domaine n'est pas branché |

Marquer `GOOGLE_PRIVATE_KEY` comme « Sensitive » si l'option est proposée.

## Étape 5. Déployer

1. Cliquer « Deploy ». Le journal de build doit afficher `[check-images] 7 images present.` puis `preset: vercel`.
2. À la fin, Vercel affiche l'adresse `https://monclassement-site-xxxx.vercel.app`. Tant que `VITE_SITE_URL` est vide, canonical, hreflang, Open Graph et sitemap utilisent automatiquement l'adresse de production Vercel du projet.
3. « Settings › Build and Deployment › Node.js Version » : vérifier **22.x**.

## Étape 6. Configurer le domaine

1. « Settings › Domains » › « Add » › saisir le domaine définitif (ex. le domaine du cabinet) et, si souhaité, sa variante `www`.
2. Vercel affiche les enregistrements DNS à créer (un enregistrement A pour le domaine nu, un CNAME pour `www`). Les créer **exactement avec les valeurs affichées** chez le registrar du domaine.
3. Attendre l'état « Valid Configuration » (quelques minutes à quelques heures). Le certificat HTTPS est automatique.
4. Choisir l'adresse principale (avec ou sans `www`) et rediriger l'autre vers elle (proposé par Vercel).
5. « Settings › Environment Variables » › `VITE_SITE_URL` = `https://adresse-principale` (sans barre finale), Production.
6. « Deployments » › dernier déploiement › « Redeploy » : obligatoire, car `VITE_SITE_URL` est lue au moment du build.

## Étape 7. Tester le site en production

1. **Pages** : ouvrir `/`, `/en`, `/ar` (affichage de droite à gauche), le menu, le sélecteur de langue, une fiche service dans chaque langue.
2. **404** : `/services/inexistant` affiche la page « introuvable ».
3. **SEO** : `/sitemap.xml` liste 39 adresses sur le bon domaine ; `/robots.txt` pointe vers ce sitemap ; dans le code source d'une page, `canonical` et `hreflang` utilisent le bon domaine.
4. **Google Calendar (test réel, indispensable)** :
   - créer dans l'agenda un événement de test un jour ouvré prochain, par exemple 10:00-11:00 ;
   - sur `/rendez-vous`, choisir ce jour : 10:00 et 10:30 doivent avoir disparu, les autres créneaux s'affichent ;
   - vérifier que l'heure de l'événement correspond bien aux créneaux retirés (contrôle du fuseau horaire de Casablanca) ;
   - créer un événement 13:50-14:05 : 13:30 et 14:00 doivent disparaître ;
   - supprimer les événements de test.
   - Si le message « La vérification de notre agenda est momentanément indisponible » s'affiche, ouvrir « Vercel › Deployments › Functions/Logs » : la ligne `[availability] Google Calendar unavailable (…)` donne la cause : `not_configured` (variable manquante), `invalid_key` (clé mal copiée), `auth_failed` (clé ou compte refusé), `calendar_missing` ou `calendar_error` (agenda non partagé ou mauvais ID), `api_failed` (API non activée ou erreur Google), `network`.
5. **Réservation** : remplir le formulaire, « Vérifier ma demande », contrôler le récapitulatif, « Envoyer via WhatsApp » : WhatsApp s'ouvre sur le +212 689 800 017 avec le message complet ; appuyer sur Envoyer et vérifier la réception sur le téléphone du cabinet. Refaire en anglais et en arabe.
6. **Contact** : tester un envoi en français, en anglais et en arabe ; vérifier la réception WhatsApp.
7. **Mobile** : refaire la réservation depuis un téléphone (ouverture de l'application WhatsApp).
8. **En-têtes** : <https://securityheaders.com> sur l'adresse du site.

### Option : limite globale des appels

La limite intégrée (60 appels / 5 min par IP) s'applique par instance de fonction. Pour une limite globale, selon votre offre Vercel : « Firewall › Rules » › nouvelle règle « Rate limit » sur le chemin commençant par `/_serverFn/`.

---

## En cas de retour en arrière

L'archive d'origine `prime-hotel-audit-review.zip` n'a pas été modifiée. L'ancien site reste en ligne sur sa plateforme d'origine tant que vous ne l'avez pas désactivé : ne le désactiver qu'après validation complète de l'étape 7.
