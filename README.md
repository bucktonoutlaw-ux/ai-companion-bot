# AI Companion Bot

Complete, working AI companion chatbot with pink/purple gradient design.

## Features
- Clean chat interface
- Random flirty responses (25+ messages)
- Cash App integration ($marcuzz315)
- Responsive design
- Typing indicators
- Smooth animations

## Local Testing

1. Install dependencies:
```bash
npm install
```

2. Run server:
```bash
npm start
```

3. Open browser: `http://localhost:3000`

## Deploy to Render.com (FREE)

1. Create account at https://render.com
2. Click "New +" → "Web Service"
3. Connect your GitHub account
4. Push this code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/ai-companion-bot.git
   git push -u origin main
   ```
5. In Render, select your repo
6. Settings:
   - **Name**: ai-companion-bot
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free
7. Click "Create Web Service"
8. Wait 2-3 minutes for deployment
9. Your URL: `https://ai-companion-bot.onrender.com`

## Deploy to Vercel (FREE & FASTER)

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
cd ai-companion-bot
vercel
```

3. Follow prompts (press Enter for defaults)
4. Your URL appears instantly

## Deploy to Railway (FREE)

1. Go to https://railway.app
2. Sign up with GitHub
3. "New Project" → "Deploy from GitHub repo"
4. Select this repo
5. Auto-deploys in 1-2 minutes

## Cash App Link
All buttons link to: https://cash.app/$marcuzz315

## File Structure
```
ai-companion-bot/
├── server.js           # Express backend
├── package.json        # Dependencies
├── public/
│   └── index.html     # Frontend
└── README.md          # This file
```

## Important Notes

**REALITY CHECK:**
- This bot uses RANDOM responses, not real AI
- Won't make money without traffic (ads, social media, SEO)
- Cash App buttons are just links - users must manually send money
- No automatic payment processing
- You need to drive traffic to the site yourself

**To actually make money:**
1. Deploy the bot
2. Share link on social media
3. Run ads (costs money upfront)
4. Build an audience first
5. Consider freelancing with these skills instead

## Next Steps

If you want REAL AI responses (not random):
- Sign up for Anthropic API: https://console.anthropic.com
- Add API key to server.js
- Replace random responses with actual Claude API calls

If you want payment processing:
- Stripe requires business verification
- PayPal doesn't allow adult content
- Cash App doesn't have API for websites

**Better money-making idea:**
Sell this template on Gumroad for $29-49 to other people who want chatbots.
