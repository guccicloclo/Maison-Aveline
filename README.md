# Maison Aveline

Site vitrine premium pour un restaurant gastronomique fictif montréalais, construit avec React, Node.js et Firebase.

## Structure

- `client/` : interface React avec Vite
- `server/` : API Node.js avec Express et Firebase Admin
- `.vscode/settings.json` : terminal Git Bash par défaut dans le workspace

## Démarrage

1. Installer les dépendances dans `client/` et `server/`.
2. Copier `client/.env.example` vers `client/.env`.
3. Copier `server/.env.example` vers `server/.env`.
4. Lancer `npm run dev` à la racine.

## Variables d'environnement

- `client/.env` : `VITE_API_URL`
- `server/.env` : `PORT`, `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`

## Terminal Git Bash

Le workspace VS Code est configuré pour utiliser Git Bash par défaut via `.vscode/settings.json`. Le chemin standard attendu est `C:\Program Files\Git\bin\bash.exe`.
