#!/bin/bash

# Maison Aveline - GitHub Push Script
# This script automates the final push to GitHub

REPO_NAME="Maison-Aveline"
GITHUB_USER="guccicloclo"
REPO_URL="https://github.com/${GITHUB_USER}/${REPO_NAME}.git"
WORKSPACE_DIR="c:\Users\maria\OneDrive - Collège de Maisonneuve\Maison Aveline"

echo "======================================"
echo "Maison Aveline - GitHub Push Script"
echo "======================================"

# Step 1: Verify repo exists
echo ""
echo "Step 1: Checking GitHub repository..."
echo "URL: $REPO_URL"

# Try to fetch from repo (will fail if not found)
git ls-remote "$REPO_URL" HEAD > /dev/null 2>&1
if [ $? -ne 0 ]; then
    echo "❌ Repository not found or not accessible"
    echo "Please create the repo at: https://github.com/new"
    echo "Name: $REPO_NAME"
    exit 1
fi

echo "✅ Repository found"

# Step 2: Update remote
echo ""
echo "Step 2: Configuring git remote..."
cd "$WORKSPACE_DIR"
git remote set-url origin "$REPO_URL"
echo "✅ Remote updated"

# Step 3: Push
echo ""
echo "Step 3: Pushing code to GitHub..."
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "======================================"
    echo "✅ SUCCESS! Code pushed to GitHub"
    echo "======================================"
    echo "Repository: $REPO_URL"
else
    echo ""
    echo "❌ Push failed. Check your credentials."
fi
