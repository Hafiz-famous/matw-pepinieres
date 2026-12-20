# MATW Pépinières – Suivi des pépinières / Nursery monitoring

Appli bilingue (français / anglais) de suivi des pépinières de la **Ferme MATW de Tsévié** :
fiches par pépinière (papayer, citronnier, oranger, avocatier, corossolier), photos de l'état des plants,
tableau de bord en temps réel, discussion d'équipe et envoi des résumés sur WhatsApp.

- **Web** : site statique dans `www/`, déployé sur Vercel.
- **Android** : APK construit automatiquement par GitHub Actions (Capacitor).
- **Base de données** : Upstash Redis, branchée en 2 clics depuis Vercel (pas de clé à copier). Le serveur est dans `api/` (fonctions Vercel).
- **Photos** : réduites dans le téléphone (≈150 Ko). Gardées dans Vercel Blob s'il est branché, sinon dans Redis.

## 1. Brancher la base (une seule fois, 2 minutes)

1. Sur <https://vercel.com>, ouvre le projet **matw-pepinieres** → onglet **Storage**.
2. **Create Database** → **Upstash for Redis** (Marketplace) → plan **Free** → **Create** → **Connect** au projet `matw-pepinieres` (Production, Preview, Development).
3. (Conseillé pour les photos) Toujours dans **Storage** : **Create** → **Blob** → **Connect** au projet.
4. Onglet **Deployments** → sur le dernier déploiement, menu **⋯** → **Redeploy**.

Au premier lancement, l'appli enregistre le recensement du 16/12/2026 comme point de départ
(papayer 350, citronnier 288, oranger 288, avocatier 186, corossolier 122).
Le tableau de bord se met à jour tout seul toutes les 15 secondes sur chaque téléphone ouvert.

## 2. Mettre le site en ligne sur Vercel

1. <https://vercel.com/new> → **Import Git Repository** → choisis `matw-pepinieres`.
2. Framework : **Other**. Les autres réglages viennent de `vercel.json` (dossier publié : `www`). → **Deploy**.
3. Chaque commit sur `main` remet le site à jour tout seul.

Sur Android, le site peut aussi s'installer depuis Chrome : menu ⋮ → **Installer l'application**.

## 3. L'APK Android

L'APK ouvre le site Vercel (`https://matw-pepinieres.vercel.app`) en plein écran : il est donc toujours à jour,
sans réinstaller. À chaque commit sur `main`, l'onglet **Actions** construit l'APK (environ 5 minutes)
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
| `www/config.js` | Numéro WhatsApp, lien du groupe |
| `api/` | Serveur : fiches, photos, messages (Upstash Redis, Vercel Blob) |
| `www/img/` | Logo et photos de la ferme |
| `capacitor.config.json`, `assets/` | Projet Android (nom, identifiant, icône, écran de démarrage) |
| `.github/workflows/android.yml` | Construction automatique de l'APK |
| `vercel.json` | Déploiement Vercel du dossier `www/` |

## WhatsApp

Les boutons verts ouvrent WhatsApp avec le message déjà écrit (fiche ou résumé du jour) :
il reste à appuyer sur **Envoyer**. Un envoi entièrement automatique demanderait l'API WhatsApp Business (payante).
