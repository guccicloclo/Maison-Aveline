# Instructions pour finaliser le push GitHub

Le dépôt local est prêt. Pour le pousser sur GitHub, suis ces étapes:

## Étape 1: Créer le repo sur GitHub

Va à https://github.com/new et remplis:
- **Repository name**: `Maison-Aveline`
- **Description**: Restaurant gastronomique fictif montréalais - React, Node.js, Firebase
- **Visibility**: Public (ou Private si tu préfères)
- Clique **Create repository**

## Étape 2: Pousser depuis ton terminal local

```bash
cd "c:\Users\maria\OneDrive - Collège de Maisonneuve\Maison Aveline"
git remote add origin https://github.com/guccicloclo/Maison-Aveline.git
git branch -M main
git push -u origin main
```

GitHub va te demander ton **Personal Access Token** comme mot de passe.

---

## Alternative: Si tu as un PAT (Personal Access Token)

1. Va à https://github.com/settings/tokens
2. Clique **Generate new token (classic)**
3. Donne-moi le token, je pousserai automatiquement

---

**État actuel:**
- ✅ Git repo local initialisé
- ✅ 29 fichiers stagés
- ✅ Commit `14e0b64` fait
- ⏳ En attente du repo GitHub distant
