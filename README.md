# Visado Service — Site vitrine (Oran, Algérie)

Site vitrine trilingue (**Arabe** par défaut en RTL, **Français**, **Anglais**) pour l'agence **Visado Service** située au 14, Rue Capitaine Hadri Mohamed, Oran 31000.

URL de production : [https://www.visadoservice.online/](https://www.visadoservice.online/)

## Prérequis

- Node.js 20+
- npm

## Installation & Développement local

```bash
npm install
npm run dev
```

Le serveur de développement démarre sur `http://localhost:3000`.

## Vérification & Build de production

```bash
npm run lint
npm run build
```

Les fichiers statiques générés sont placés dans le dossier `dist/`.

## Déploiement sur Vercel

1. Connectez le dépôt GitHub à un projet **Vercel** (framework détecté automatiquement : **Vite**).
2. Commande de build : `npm run build`
3. Dossier de sortie : `dist`
4. Le fichier `vercel.json` gère les en-têtes de sécurité et de cache ainsi que le routage SPA.

## Activation du formulaire FormSubmit

Les demandes soumises depuis la modale de consultation rapide et le formulaire de contact sont envoyées par e-mail via **FormSubmit** vers l'adresse configurée dans `src/data/config.ts` (`siteConfig.email`).

Lors du **tout premier envoi** en production :
1. Ouvrez la boîte mail de l'adresse de réception (`visado273@gmail.com`).
2. Cliquez sur le lien de confirmation envoyé par FormSubmit pour activer définitivement la réception des e-mails.
3. Les envois suivants arriveront directement dans la boîte de réception sans nouvelle confirmation.
