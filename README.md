# 🍽️ Maison Aveline

Site vitrine premium pour un restaurant gastronomique fictif montréalais, construit avec React, Node.js et Firebase.

## ✨ Fonctionnalités

- **5 pages principales** : Accueil, Menu, À propos, Réservations, Contact
- **Design haut de gamme** : Tailwind CSS responsive
- **API REST** : Express backend avec Firebase
- **Stack moderne** : React + Vite + Node.js + Tailwind CSS

## 📁 Structure

```
Maison Aveline/
├── client/              # React frontend (Vite)
│   ├── src/
│   │   ├── pages/      # 5 pages principales
│   │   ├── components/ # Composants réutilisables
│   │   └── styles.css  # Tailwind CSS
│   └── package.json
├── server/              # Node.js API
│   ├── index.js        # Express + routes
│   ├── firebaseAdmin.js # Configuration Firebase
│   └── package.json
└── package.json        # Root package
```

## 🚀 Démarrage Local

### Installation
```bash
npm install          # Installe les dépendances root
npm run install:all  # Installe client/ et server/
npm run dev         # Démarre les 2 serveurs
```

### Serveurs individuels
```bash
cd client && npm run dev   # Frontend (port 5173)
cd server && npm run dev   # Backend (port 3001)
```

## 🌐 API Endpoints

- `GET /api/menu` - Récupère les plats
- `POST /api/reservations` - Crée une réservation
- `POST /api/contact` - Envoie un message contact

## 📤 Déployer sur GitHub

### Option 1 : Automatisé (Recommandé)
```bash
# Récupère un token: https://github.com/settings/tokens/new (scope: repo)
bash FULL_SETUP_AND_PUSH.sh <your_token>
```

### Option 2 : SSH (Persistent)
```bash
# 1. Ajoute la clé SSH à https://github.com/settings/keys
#    (copie: ~/.ssh/id_ed25519.pub)
# 2. Puis push:
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
git push -u origin main
```

### Option 3 : GitHub Desktop
- Télécharge: https://desktop.github.com
- Login et Publish repository

## 📚 Documentation

- **START_HERE.md** - Guide de déploiement (2 min)
- **PROJECT_STATUS.md** - Infos complètes du projet
- **GITHUB_SETUP.md** - Instructions setup

## 🔐 Variables d'environnement

Crée les fichiers `.env` :

```env
# server/.env
FIREBASE_PROJECT_ID=your_id
FIREBASE_PRIVATE_KEY=your_key
FIREBASE_CLIENT_EMAIL=your_email@firebase.com
PORT=3001
```

```env
# client/.env
VITE_API_URL=http://localhost:3001
```

## ⚙️ Configuration VS Code

Terminal Git Bash par défaut via `.vscode/settings.json`
Chemin: `C:\Program Files\Git\bin\bash.exe`

## 📦 Historique Git

```
7f7f3cc - Add fully automated GitHub setup script
adefcda - Add final deployment guide
d997b55 - Add project status and push automation script
4e779c7 - Add GitHub setup instructions
14e0b64 - Initial commit for Maison Aveline
```

---

**⏭️ Prête à déployer?** → Voir `START_HERE.md`
