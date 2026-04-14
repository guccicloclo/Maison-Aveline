#!/bin/bash

# ==============================================================================
# MAISON AVELINE - FULLY AUTOMATED GITHUB SETUP & PUSH
# ==============================================================================
# Usage: bash FULL_SETUP_AND_PUSH.sh <your_github_token>
# 
# This script will:
# 1. Create the GitHub repository
# 2. Configure git remote with HTTPS
# 3. Push all commits
#
# Get your token: https://github.com/settings/tokens/new (scope: repo)
# ==============================================================================

if [ -z "$1" ]; then
    echo "❌ ERROR: GitHub token required"
    echo ""
    echo "Usage: bash FULL_SETUP_AND_PUSH.sh <your_github_token>"
    echo ""
    echo "To get a token:"
    echo "1. Go to https://github.com/settings/tokens/new"
    echo "2. Select 'repo' scope"
    echo "3. Click 'Generate token'"
    echo "4. Copy the token and pass it to this script"
    echo ""
    echo "Example:"
    echo "  bash FULL_SETUP_AND_PUSH.sh ghp_XXXXXXXXXXXXXXXXXXXXXXX"
    exit 1
fi

TOKEN="$1"
GITHUB_USER="guccicloclo"
REPO_NAME="Maison-Aveline"
WORKSPACE_DIR="/c/Users/maria/OneDrive - Collège de Maisonneuve/Maison Aveline"

echo "=============================================="
echo "MAISON AVELINE - GITHUB AUTOMATED SETUP"
echo "=============================================="
echo ""

# Step 1: Create GitHub Repository via API
echo "📦 Step 1: Creating GitHub repository..."
RESPONSE=$(curl -s -u "$GITHUB_USER:$TOKEN" \
  -X POST https://api.github.com/user/repos \
  -d "{
    \"name\": \"$REPO_NAME\",
    \"description\": \"Restaurant gastronomique fictif montréalais - React, Node.js, Firebase\",
    \"private\": false,
    \"auto_init\": false
  }")

# Check if repo was created successfully
if echo "$RESPONSE" | grep -q '"id"'; then
    echo "✅ Repository created successfully"
else
    if echo "$RESPONSE" | grep -q "already exists"; then
        echo "⚠️  Repository already exists (using existing repo)"
    else
        echo "❌ Failed to create repository"
        echo "Response: $RESPONSE"
        exit 1
    fi
fi

# Step 2: Configure git remote
echo ""
echo "🔗 Step 2: Configuring git remote..."
cd "$WORKSPACE_DIR"
git remote set-url origin "https://$GITHUB_USER:$TOKEN@github.com/$GITHUB_USER/$REPO_NAME.git" 2>/dev/null || \
    git remote add origin "https://$GITHUB_USER:$TOKEN@github.com/$GITHUB_USER/$REPO_NAME.git"

echo "✅ Remote configured"

# Step 3: Push to GitHub
echo ""
echo "🚀 Step 3: Pushing code to GitHub..."
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "=============================================="
    echo "✅ SUCCESS!"
    echo "=============================================="
    echo ""
    echo "Your repository is now live at:"
    echo "https://github.com/$GITHUB_USER/$REPO_NAME"
    echo ""
    echo "4 commits pushed:"
    echo "  • Initial commit for Maison Aveline"
    echo "  • Add GitHub setup instructions"
    echo "  • Add project status and push automation script"
    echo "  • Add final deployment guide"
    echo ""
else
    echo ""
    echo "❌ Push failed"
    echo "This might be due to:"
    echo "  - Invalid token"
    echo "  - Network issues"
    echo "  - Repository already has commits"
    echo ""
    echo "Try again or use SSH method with:"
    echo "  git push -u origin main"
fi

# Clean up token from command history
history -c
