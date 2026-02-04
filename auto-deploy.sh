#!/bin/bash

# AUTO-DEPLOY SCRIPT
# This script will deploy your bot automatically

echo "=========================================="
echo "AUTO-DEPLOY BOT TO RENDER.COM"
echo "=========================================="
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "ERROR: Git is not installed."
    echo "Install git first: https://git-scm.com/downloads"
    exit 1
fi

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "ERROR: Run this script from the ai-companion-bot folder"
    exit 1
fi

echo "Step 1: Setting up git..."
git init
git add .
git commit -m "Deploy AI companion bot"
git branch -M main

echo ""
echo "=========================================="
echo "NEXT STEPS (YOU MUST DO THESE):"
echo "=========================================="
echo ""
echo "1. Go to: https://github.com/new"
echo "   - Name it: ai-companion-bot"
echo "   - Make it PUBLIC"
echo "   - DO NOT add README or .gitignore"
echo "   - Click 'Create repository'"
echo ""
echo "2. Copy the HTTPS URL (looks like: https://github.com/YOUR_USERNAME/ai-companion-bot.git)"
echo ""
echo "3. Come back here and run:"
echo "   git remote add origin YOUR_GITHUB_URL"
echo "   git push -u origin main"
echo ""
echo "4. Go to: https://render.com"
echo "   - Sign up (free)"
echo "   - Click 'New +' → 'Web Service'"
echo "   - Connect GitHub"
echo "   - Select 'ai-companion-bot' repo"
echo "   - Build Command: npm install"
echo "   - Start Command: npm start"
echo "   - Click 'Create Web Service'"
echo ""
echo "5. Wait 2-3 minutes"
echo ""
echo "6. Your bot will be live at: https://ai-companion-bot.onrender.com"
echo ""
echo "=========================================="
echo "IMPORTANT:"
echo "=========================================="
echo "Even deployed, you need to:"
echo "- Share the link yourself"
echo "- Drive traffic (ads, social media)"
echo "- Market it"
echo ""
echo "This won't make money automatically."
echo "=========================================="
