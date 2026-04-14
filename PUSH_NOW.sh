#!/bin/bash

# ============================================================================
# MAISON AVELINE - FINAL GITHUB PUSH HELPER
# ============================================================================
# This script tries to push to GitHub
# If the repo doesn't exist, it provides clear instructions
# ============================================================================

WORKSPACE_DIR="/c/Users/maria/OneDrive - Collège de Maisonneuve/Maison Aveline"
cd "$WORKSPACE_DIR"

echo "=============================================="
echo "MAISON AVELINE - ATTEMPTING GITHUB PUSH"
echo "=============================================="
echo ""

# Try to push with current SSH configuration
echo "Attempting push to GitHub..."
echo "Repository: https://github.com/guccicloclo/Maison-Aveline"
echo ""

# Start ssh-agent and add key
eval "$(ssh-agent -s)" > /dev/null 2>&1
ssh-add ~/.ssh/id_ed25519 2>/dev/null

git push -u origin main

PUSH_STATUS=$?

if [ $PUSH_STATUS -eq 0 ]; then
    echo ""
    echo "✅ SUCCESS! Code pushed to GitHub"
    echo ""
    echo "Repository: https://github.com/guccicloclo/Maison-Aveline"
    exit 0
else
    echo ""
    echo "❌ Push failed"
    echo ""
    echo "This typically means:"
    echo "1. Repository not found on GitHub, OR"
    echo "2. SSH key not added to GitHub account"
    echo ""
    echo "TO FIX:"
    echo ""
    echo "Option 1 - Create repo on GitHub:"
    echo "  a) Go to https://github.com/new"
    echo "  b) Name: Maison-Aveline"
    echo "  c) Click Create"
    echo "  d) Run: git push -u origin main"
    echo ""
    echo "Option 2 - Add SSH key to GitHub:"
    echo "  a) Go to https://github.com/settings/keys"
    echo "  b) Click 'New SSH key'"
    echo "  c) Paste contents of: ~/.ssh/id_ed25519.pub"
    echo "  d) Run: git push -u origin main"
    echo ""
    echo "Option 3 - Use Personal Access Token:"
    echo "  a) Get token from https://github.com/settings/tokens/new"
    echo "  b) Run: bash FULL_SETUP_AND_PUSH.sh <token>"
    echo ""
    exit 1
fi
