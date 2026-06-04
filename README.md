# 🌿 ZenFlow — AI Wellness, Yoga & Meditation Platform

A professional full-stack wellness platform with AI coaching, yoga classes, meditation, nutrition and fitness tracking. Built with Next.js 14, TypeScript, Tailwind CSS, and the Anthropic Claude API.

## ✨ Features

- **AI Wellness Coach (Zara)** — Real-time chat + voice interface powered by Claude API
- **Yoga Classes** — 200+ classes with filtering by style and level
- **Meditation & Breathwork** — Guided sessions, sleep stories, technique guides
- **Holistic Nutrition** — Meal plans and recipe library
- **Fitness Programs** — HIIT, mobility, strength training
- **Health Dashboard** — Wellness metrics and scoring
- **Voice Interaction** — Browser speech recognition (STT) + synthesis (TTS)
- **Responsive Design** — Mobile-first, works on all devices

## 🚀 Deploy to Vercel (5 minutes)

### Step 1: Push to GitHub

```bash
# In your project folder:
git init
git add .
git commit -m "Initial ZenFlow commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/zenflow.git
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **"New Project"** → Import your `zenflow` repo
3. Vercel auto-detects Next.js — click **"Deploy"**

### Step 3: Add Environment Variable

In your Vercel project dashboard:
1. Go to **Settings → Environment Variables**
2. Add: `ANTHROPIC_API_KEY` = `your_key_here`
3. Get your API key at [console.anthropic.com](https://console.anthropic.com)
4. Click **"Redeploy"** to apply

That's it! Your site is live. 🎉

## 💻 Local Development

```bash
# 1. Install dependencies
npm install

# 2. Create your env file
cp .env.example .env.local

# 3. Add your Anthropic API key to .env.local
# ANTHROPIC_API_KEY=sk-ant-...

# 4. Start dev server
npm run dev

# Open http://localhost:3000
```

## 📁 Project Structure

```
zenflow/
├── src/
│   ├── pages/
│   │   ├── index.tsx          # Homepage (hero, features, classes, testimonials)
│   │   ├── ai-coach.tsx       # AI Chat + Voice page
│   │   ├── yoga.tsx           # Yoga classes
│   │   ├── meditation.tsx     # Meditation & breathwork
│   │   ├── nutrition.tsx      # Meal plans & recipes
│   │   ├── fitness.tsx        # Fitness programs
│   │   ├── health.tsx         # Health dashboard
│   │   ├── classes.tsx        # All classes overview
│   │   ├── signup.tsx         # Sign up page
│   │   ├── login.tsx          # Login page
│   │   ├── _app.tsx           # App wrapper
│   │   ├── _document.tsx      # Custom HTML document
│   │   └── api/
│   │       └── ai-coach.ts    # Anthropic API backend route
│   └── styles/
│       └── globals.css        # Global styles, animations, fonts
├── public/                    # Static assets
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
├── vercel.json
└── package.json
```

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (Pages Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + Custom CSS |
| AI | Anthropic Claude API (`@anthropic-ai/sdk`) |
| Voice | Web Speech API (native browser) |
| Icons | Lucide React |
| Fonts | Cormorant Garamond + DM Sans |
| Deploy | Vercel |

## 🔑 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `ANTHROPIC_API_KEY` | Your Claude API key | ✅ Yes |
| `NEXT_PUBLIC_APP_URL` | Your app URL | Optional |

## 🔧 Extending the App

### Add Authentication
Recommended: [Clerk](https://clerk.com) or [NextAuth.js](https://next-auth.js.org)

```bash
npm install @clerk/nextjs
```

### Add a Database
Recommended: [Supabase](https://supabase.com) or [PlanetScale](https://planetscale.com)

### Add Payments
Recommended: [Stripe](https://stripe.com) for subscriptions

## 📱 Pages Overview

| Route | Description |
|-------|-------------|
| `/` | Landing page with hero, features, classes |
| `/ai-coach` | AI chat + voice wellness coach |
| `/yoga` | Yoga class library |
| `/meditation` | Meditation & breathwork |
| `/nutrition` | Meal plans & recipes |
| `/fitness` | Workout programs |
| `/health` | Health metrics dashboard |
| `/classes` | All content categories |
| `/signup` | User registration |
| `/login` | User login |
| `/api/ai-coach` | AI backend API route |

## 🎨 Design System

- **Primary**: Sage green (`#557f55`)
- **Background**: Cream (`#fdfaf5`)
- **Accent**: Earth tones
- **Display font**: Cormorant Garamond (serif)
- **Body font**: DM Sans (sans-serif)
- **Effects**: Glassmorphism, gradient orbs, noise texture, smooth animations

---

Built with 🌿 for your wellness journey.
