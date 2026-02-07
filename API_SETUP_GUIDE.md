# 🔑 API Keys Setup - Step by Step Guide

This guide will walk you through getting all the API keys needed for Vita Logic 2.0.

---

## 📋 What You Need

1. **Supabase Account** (Free) - Database & Authentication
2. **Google Account** (Free) - For Gemini AI

**Total Time:** ~15 minutes  
**Total Cost:** $0 (free tiers)

---

## 1️⃣ Supabase Setup (Database & Auth)

### Step 1: Create Account
1. Go to https://supabase.com
2. Click "Start your project"
3. Sign up with GitHub (recommended) or email

### Step 2: Create Project
1. Click "New Project"
2. Fill in:
   - **Name:** vitalogic
   - **Database Password:** (create a strong password, save it somewhere)
   - **Region:** Choose closest to your users
   - **Pricing Plan:** Free
3. Click "Create new project"
4. Wait ~2 minutes for setup

### Step 3: Get API Keys
1. In your project dashboard, click **Settings** (gear icon)
2. Click **API** in the sidebar
3. You'll see:

**Copy these to your `.env.local` file:**

```
Project URL:
https://xxxxxxxxxxxxx.supabase.co
↓
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co

anon public:
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3M...
↓
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3M...

service_role secret:
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3M...
↓
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3M...
```

### Step 4: Set Up Database
1. Click **SQL Editor** in sidebar
2. Click **New query**
3. Paste this SQL code:

```sql
-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  email TEXT,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create food_logs table
CREATE TABLE IF NOT EXISTS food_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id),
  food_name TEXT NOT NULL,
  calories NUMERIC,
  protein NUMERIC,
  carbs NUMERIC,
  fat NUMERIC,
  serving_size TEXT,
  logged_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create daily_goals table
CREATE TABLE IF NOT EXISTS daily_goals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) UNIQUE,
  calories_goal NUMERIC DEFAULT 2000,
  protein_goal NUMERIC DEFAULT 150,
  carbs_goal NUMERIC DEFAULT 250,
  fat_goal NUMERIC DEFAULT 65,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE food_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_goals ENABLE ROW LEVEL SECURITY;

-- Create policies for profiles
CREATE POLICY "Users can view own profile" 
  ON profiles FOR SELECT 
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" 
  ON profiles FOR UPDATE 
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" 
  ON profiles FOR INSERT 
  WITH CHECK (auth.uid() = id);

-- Create policies for food_logs
CREATE POLICY "Users can view own food logs" 
  ON food_logs FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own food logs" 
  ON food_logs FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own food logs" 
  ON food_logs FOR DELETE 
  USING (auth.uid() = user_id);

-- Create policies for daily_goals
CREATE POLICY "Users can view own goals" 
  ON daily_goals FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own goals" 
  ON daily_goals FOR UPDATE 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own goals" 
  ON daily_goals FOR INSERT 
  WITH CHECK (auth.uid() = user_id);
```

4. Click **Run**
5. You should see "Success. No rows returned"

✅ **Supabase is now configured!**

---

## 2️⃣ Google Gemini AI Setup (Food Analysis)

### Step 1: Get API Key
1. Go to https://makersuite.google.com/app/apikey
2. Sign in with your Google account
3. Click **"Get API key"**
4. Click **"Create API key in new project"**
   - Or select an existing project if you have one
5. Copy the API key that appears

**Copy this to your `.env.local` file:**

```
API Key:
AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
↓
GEMINI_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

### Step 2: Enable Billing (Optional)
- Free tier: 60 requests per minute
- For production: https://console.cloud.google.com/billing

✅ **Gemini AI is now configured!**

---

## 3️⃣ Create `.env.local` File

In your project root directory, create a file named `.env.local`:

**Windows (PowerShell):**
```powershell
cd C:\Users\ISIKO JORDAN\Desktop\Vitalogic
New-Item -Path . -Name ".env.local" -ItemType "file"
notepad .env.local
```

**Mac/Linux:**
```bash
cd ~/Desktop/Vitalogic
touch .env.local
nano .env.local
```

Paste this template and fill in YOUR keys:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here

# Google Gemini AI
GEMINI_API_KEY=your_gemini_api_key_here

# Application Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
```

**Save the file!**

---

## 4️⃣ Verify Configuration

Run this to test your setup:

```bash
npm run dev
```

Visit http://localhost:3000

You should see the landing page with no errors.

---

## ⚠️ Security Reminders

- **NEVER** commit `.env.local` to GitHub
- **NEVER** share your API keys publicly
- `.env.local` is already in `.gitignore` (safe!)
- For Vercel deployment, add keys in Vercel dashboard

---

## 🔍 Troubleshooting

### "Cannot find .env.local"
- Make sure file is in project root (same folder as `package.json`)
- File must start with a dot: `.env.local`
- On Windows, enable "Show file extensions" to verify

### "Invalid API key"
- Copy keys exactly (no extra spaces)
- Supabase keys are very long (~200 characters)
- Gemini key starts with `AIza`

### "Database connection failed"
- Verify Supabase URL ends with `.supabase.co`
- Check project is not paused in Supabase dashboard
- Confirm you ran the SQL schema

### "Rate limit exceeded"
- Gemini free tier: 60 requests/min
- Wait 1 minute and try again
- Consider upgrading if needed

---

## 📊 API Key Summary

| Service | Purpose | Free Tier | Key Format |
|---------|---------|-----------|------------|
| **Supabase URL** | Database endpoint | Unlimited | `https://xxx.supabase.co` |
| **Supabase Anon** | Public API access | 50K users | `eyJhbG...` (JWT) |
| **Supabase Service** | Admin access | 50K users | `eyJhbG...` (JWT) |
| **Gemini AI** | Food analysis | 60 req/min | `AIzaSy...` |

---

## ✅ Configuration Checklist

- [ ] Supabase account created
- [ ] Supabase project created
- [ ] Database schema executed
- [ ] Supabase API keys copied
- [ ] Gemini API key obtained
- [ ] `.env.local` file created
- [ ] All keys pasted into `.env.local`
- [ ] File saved
- [ ] `npm run dev` runs without errors

---

## 🎉 You're Done!

Your API keys are configured. Now you can:
1. Run the app locally: `npm run dev`
2. Deploy to Vercel (see DEPLOYMENT_GUIDE.md)
3. Start building features!

**Next:** Check out DEPLOYMENT_GUIDE.md for deploying to production.
