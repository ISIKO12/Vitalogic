# 🚀 Vita Logic 2.0 - Complete Setup & Deployment Guide

## ⚡ Quick Start (Local Development)

### Prerequisites
- Node.js 18.17.0 or higher
- npm 9.0.0 or higher

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Configure API Keys

Create a `.env.local` file in the root directory with these values:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here

# Google Gemini AI
GEMINI_API_KEY=your_gemini_api_key_here

# Application
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
```

### Step 3: Run Development Server
```bash
npm run dev
```

Visit http://localhost:3000

---

## 🔑 Getting Your API Keys

### 1. Supabase (Database & Authentication)

**What it's for:** Stores user data, food logs, and handles authentication

**How to get keys:**
1. Go to https://supabase.com
2. Sign up (free tier available)
3. Create a new project
4. Wait ~2 minutes for project setup
5. Go to Settings → API
6. Copy these values:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon/public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role key** → `SUPABASE_SERVICE_ROLE_KEY`

**Database Setup:**
```sql
-- Run this in Supabase SQL Editor
-- Creates the necessary tables for the app

CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  email TEXT,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS food_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id),
  food_name TEXT NOT NULL,
  calories NUMERIC,
  protein NUMERIC,
  carbs NUMERIC,
  fat NUMERIC,
  logged_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE food_logs ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can view own food logs" ON food_logs
  FOR SELECT USING (auth.uid() = user_id);
```

### 2. Google Gemini AI (Food Analysis)

**What it's for:** AI-powered nutritional analysis of food descriptions

**How to get key:**
1. Go to https://makersuite.google.com/app/apikey
2. Sign in with your Google account
3. Click "Create API Key"
4. Select "Create API key in new project" or use existing project
5. Copy the key → `GEMINI_API_KEY`

**Pricing:** Free tier includes 60 requests per minute

---

## 🌐 Deploying to Vercel (Free)

Vercel is the recommended hosting platform for Next.js apps.

### Option A: Deploy with GitHub (Recommended)

**1. Push to GitHub:**
```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit"

# Create repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/vitalogic.git
git branch -M main
git push -u origin main
```

**2. Deploy on Vercel:**
1. Go to https://vercel.com
2. Sign up with GitHub
3. Click "Add New Project"
4. Import your `vitalogic` repository
5. Vercel auto-detects Next.js
6. Add environment variables (see below)
7. Click "Deploy"

**3. Add Environment Variables in Vercel:**
- Go to Project Settings → Environment Variables
- Add each variable from your `.env.local`:
  ```
  NEXT_PUBLIC_SUPABASE_URL
  NEXT_PUBLIC_SUPABASE_ANON_KEY
  SUPABASE_SERVICE_ROLE_KEY
  GEMINI_API_KEY
  NEXT_PUBLIC_APP_URL (set to your Vercel URL)
  ```
- Click "Save"
- Redeploy the project

### Option B: Deploy with Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Follow the prompts:
# - Link to existing project? No
# - What's your project name? vitalogic
# - Which directory? ./
# - Override settings? No

# Add environment variables
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
vercel env add SUPABASE_SERVICE_ROLE_KEY
vercel env add GEMINI_API_KEY

# Deploy to production
vercel --prod
```

---

## 🐛 Troubleshooting

### "Module not found" errors
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

### Build errors on Vercel
1. Check that all environment variables are set
2. Ensure Node.js version is 18.17.0+ in Vercel settings
3. Check build logs for specific errors

### API key issues
- Verify keys are correct (no extra spaces)
- Check Supabase project is not paused
- Ensure Gemini API key has billing enabled (free tier works)

### Database connection errors
- Run the SQL schema in Supabase SQL Editor
- Check that Row Level Security policies are set up
- Verify Supabase URL ends with `.supabase.co`

---

## 📁 Project Structure

```
vitalogic/
├── src/
│   └── app/
│       ├── page.tsx          # Landing page
│       ├── layout.tsx         # Root layout
│       ├── globals.css        # Global styles
│       └── dashboard/
│           └── page.tsx       # Dashboard page
├── .env.local                 # API keys (DO NOT COMMIT)
├── .gitignore                 # Git ignore file
├── package.json               # Dependencies
├── next.config.js             # Next.js config
├── tailwind.config.ts         # Tailwind config
└── tsconfig.json              # TypeScript config
```

---

## ✅ Deployment Checklist

- [ ] Node.js installed (v18.17.0+)
- [ ] Dependencies installed (`npm install`)
- [ ] Supabase account created
- [ ] Supabase database schema created
- [ ] Supabase API keys added to `.env.local`
- [ ] Gemini API key obtained
- [ ] Gemini API key added to `.env.local`
- [ ] App runs locally (`npm run dev`)
- [ ] Code pushed to GitHub
- [ ] Vercel account created
- [ ] Project imported to Vercel
- [ ] Environment variables added to Vercel
- [ ] Deployment successful

---

## 🎯 Next Steps

After deployment:
1. Test the app at your Vercel URL
2. Set up authentication in Supabase dashboard
3. Configure custom domain (optional)
4. Enable analytics in Vercel
5. Add remaining features from your original source code

---

## 💰 Cost Estimate

**Free Tier (Development & Small Scale):**
- Vercel: Free (Hobby plan)
- Supabase: Free (up to 500MB database, 50K auth users)
- Gemini AI: Free (60 requests/min)
- **Total: $0/month**

**Production (10M MAU - As per README):**
- Vercel Pro: $20/month + usage
- Supabase Pro: $25/month + usage
- Gemini AI: ~$15K-30K/month
- **Total: ~$15K-30K/month**

---

## 📞 Support

Having issues? Check:
1. This guide
2. Vercel deployment logs
3. Browser console for errors
4. Supabase dashboard for database status

---

**You're ready to deploy! 🚀**
