# MATW Pépinières – Suivi des pépinières / Nursery monitoring

Appli bilingue (français / anglais) de suivi des pépinières de la **Ferme MATW de Tsévié** :
fiches par pépinière (papayer, citronnier, oranger, avocatier, corossolier), photos de l'état des plants,
tableau de bord en temps réel, discussion d'équipe et envoi des résumés sur WhatsApp.

- **Web** : site statique dans `www/`, déployé sur Vercel.
- **Android** : APK construit automatiquement par GitHub Actions (Capacitor).
- **Base de données** : Firebase (Firestore + connexion anonyme). Les photos sont réduites dans le téléphone
  et gardées dans Firestore, ce qui reste dans l'offre gratuite (Spark) : pas besoin de Firebase Storage.

## 1. Créer la base Firebase (une seule fois, 10 minutes)

1. Va sur <https://console.firebase.google.com> → **Ajouter un projet** (par ex. `matw-pepinieres`). Google Analytics : pas nécessaire.
2. **Build → Authentication → Commencer → Sign-in method → Anonyme → Activer.**
3. **Build → Firestore Database → Créer une base** → mode production → région `eur3` (Europe).
4. Onglet **Règles** de Firestore : colle le contenu du fichier [`firestore.rules`](firestore.rules), puis **Publier**.
5. **Paramètres du projet (roue dentée) → Vos applications → icône Web `</>`** → nom `matw-pepinieres-web` → copie l'objet `firebaseConfig`.
6. Colle ces valeurs dans [`www/config.js`](www/config.js) (à la place des `A_REMPLIR`), ajoute le numéro WhatsApp du responsable, puis fais un commit.

La configuration web Firebase n'est pas un secret : c'est normal qu'elle soit dans le code.
La protection vient des règles Firestore (lecture et ajout seulement, aucune modification ni suppression depuis l'appli).

Au premier lancement, l'appli enregistre le recensement du 16/12/2026 comme point de départ
(papayer 350, citronnier 288, oranger 288, avocatier 186, corossolier 122).

## 2. Mettre le site en ligne sur Vercel

1. <https://vercel.com/new> → **Import Git Repository** → choisis `matw-pepinieres`.
2. Framework : **Other**. Les autres réglages viennent de `vercel.json` (dossier publié : `www`). → **Deploy**.
3. Chaque commit sur `main` remet le site à jour tout seul.
4. Dans Firebase → Authentication → **Settings → Authorized domains**, ajoute l'adresse Vercel (ex. `matw-pepinieres.vercel.app`).

Sur Android, le site peut aussi s'installer depuis Chrome : menu ⋮ → **Installer l'application**.

## 3. L'APK Android

À chaque commit sur `main`, l'onglet **Actions** construit l'APK (environ 5 minutes)
et le met dans **Releases** : télécharge `MATW-Pepinieres.apk` sur le téléphone et ouvre-le
(il faut autoriser « Installer des applis inconnues » pour Chrome ou le gestionnaire de fichiers).

C'est un APK de test (« debug ») : parfait pour l'équipe. Pour le Play Store, il faudra un APK signé (AAB) avec une clé de l'organisation.

Construire sur un ordinateur (Android Studio installé) :

```bash
npm ci
npm run android:prepare
npm run android:apk   # → android/app/build/outputs/apk/debug/app-debug.apk
```

## Structure

| Chemin | Rôle |
|---|---|
| `www/index.html` | L'appli (formulaire, tableau de bord, photos, discussion, FR/EN) |
| `www/config.js` | Configuration Firebase, numéro WhatsApp, recensement de départ |
| `www/img/` | Logo et photos de la ferme |
| `firestore.rules` | Règles de sécurité à coller dans la console Firebase |
| `capacitor.config.json`, `assets/` | Projet Android (nom, identifiant, icône, écran de démarrage) |
| `.github/workflows/android.yml` | Construction automatique de l'APK |
| `vercel.json` | Déploiement Vercel du dossier `www/` |

## WhatsApp

Les boutons verts ouvrent WhatsApp avec le message déjà écrit (fiche ou résumé du jour) :
il reste à appuyer sur **Envoyer**. Un envoi entièrement automatique demanderait l'API WhatsApp Business (payante).
