# 🚀 TugonQC Vercel Deployment Guide

## Complete Step-by-Step Guide to Deploy TugonQC to Vercel

---

## 📋 Prerequisites

Before starting, ensure you have:
- ✅ A GitHub account
- ✅ A Vercel account (free tier works fine)
- ✅ Your Supabase project URL and keys
- ✅ Git installed on your computer

---

## 🎯 SHORTEST PATH: Quick Deploy (15 minutes)

### Step 1: Prepare Your Project Files

**Create these files in your project root:**

#### 1.1 Create `package.json`

```json
{
  "name": "tugonqc",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "lucide-react": "^0.453.0",
    "recharts": "^2.12.7",
    "sonner": "^2.0.3",
    "motion": "^11.11.17"
  },
  "devDependencies": {
    "@types/react": "^18.3.12",
    "@types/react-dom": "^18.3.1",
    "@vitejs/plugin-react": "^4.3.3",
    "typescript": "^5.6.2",
    "vite": "^5.4.10",
    "tailwindcss": "^4.0.0"
  }
}
```

#### 1.2 Create `vite.config.ts`

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'esbuild',
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'charts': ['recharts']
        }
      }
    }
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'lucide-react', 'recharts']
  },
  server: {
    port: 3000,
    host: true
  }
});
```

#### 1.3 Create `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": false,
    "noUnusedParameters": false,
    "noFallthroughCasesInSwitch": true,
    "allowSyntheticDefaultImports": true,
    "esModuleInterop": true
  },
  "include": ["**/*.ts", "**/*.tsx"],
  "exclude": ["node_modules"]
}
```

#### 1.4 Create `index.html` in root directory

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="TugonQC - Official Quezon City Citizen Reporting Platform" />
  <meta name="theme-color" content="#0038A8" />
  
  <title>TugonQC - Quezon City Citizen Report System</title>
  
  <!-- Favicon -->
  <link rel="icon" type="image/png" href="/favicon.png" />
  
  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
</head>
<body>
  <div id="root"></div>
  <script type="module" src="/src/main.tsx"></script>
</body>
</html>
```

#### 1.5 Create `src/main.tsx`

```tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from '../App';
import '../styles/globals.css';
import { Toaster } from 'sonner@2.0.3';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
    <Toaster 
      position="top-right" 
      richColors 
      closeButton
      toastOptions={{
        style: {
          fontFamily: 'Poppins, sans-serif'
        }
      }}
    />
  </React.StrictMode>
);
```

#### 1.6 Create `.gitignore`

```
# Dependencies
node_modules
.pnp
.pnp.js

# Testing
coverage

# Production
dist
build

# Misc
.DS_Store
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*
lerna-debug.log*

# Editor
.vscode
.idea

# Vercel
.vercel
```

---

### Step 2: Push to GitHub

#### 2.1 Initialize Git Repository

```bash
# In your project folder, open terminal/command prompt
git init
git add .
git commit -m "Initial commit - TugonQC ready for deployment"
```

#### 2.2 Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `tugonqc`
3. Description: `TugonQC - Quezon City Citizen Reporting Platform`
4. Keep it **Public** or **Private** (your choice)
5. **DON'T** initialize with README (we already have files)
6. Click **Create repository**

#### 2.3 Push to GitHub

```bash
# Replace YOUR_USERNAME with your GitHub username
git remote add origin https://github.com/YOUR_USERNAME/tugonqc.git
git branch -M main
git push -u origin main
```

---

### Step 3: Deploy to Vercel

#### 3.1 Sign Up/Login to Vercel

1. Go to https://vercel.com
2. Click **Sign Up** (or **Login** if you have an account)
3. Choose **Continue with GitHub**
4. Authorize Vercel to access your GitHub account

#### 3.2 Import Your Project

1. On Vercel dashboard, click **Add New** → **Project**
2. Find your `tugonqc` repository
3. Click **Import**

#### 3.3 Configure Project Settings

**Framework Preset:** `Vite`

**Build & Development Settings:**
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

**Root Directory:** `./` (leave as is)

#### 3.4 Add Environment Variables

Click **Environment Variables** and add these:

| Name | Value | Where to Get It |
|------|-------|-----------------|
| `VITE_SUPABASE_URL` | Your Supabase project URL | Supabase Dashboard → Settings → API |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anon/public key | Supabase Dashboard → Settings → API |
| `SUPABASE_SERVICE_ROLE_KEY` | Your Supabase service role key | Supabase Dashboard → Settings → API |

**Important Notes:**
- Make sure variable names start with `VITE_` for frontend variables
- Use `SUPABASE_SERVICE_ROLE_KEY` without VITE_ prefix (backend only)
- Copy keys exactly - no extra spaces

#### 3.5 Deploy

1. Click **Deploy**
2. Wait 2-3 minutes for build to complete
3. ✅ Your app is now live!

---

### Step 4: Configure Supabase for Production

#### 4.1 Update Supabase URL Configuration

1. Go to your Supabase Dashboard
2. Navigate to **Settings** → **API**
3. Scroll to **Configuration**
4. Add your Vercel deployment URL to allowed origins

#### 4.2 Set Up Database (If Not Already Done)

Your Supabase database should already be initialized from development. If not:

1. The app will auto-initialize on first run
2. Or manually run the initialization from your deployed app

---

### Step 5: Update Your Code for Production

#### 5.1 Update `utils/supabase/info.tsx`

Make sure your Supabase info file reads from environment variables:

```tsx
export const projectId = import.meta.env.VITE_SUPABASE_URL?.split('//')[1]?.split('.')[0] || '';
export const publicAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';
```

#### 5.2 Commit and Push Updates

```bash
git add .
git commit -m "Configure for production deployment"
git push origin main
```

Vercel will automatically redeploy when you push to GitHub! 🎉

---

## 🎉 Deployment Complete!

### Your Live URLs

- **Production URL:** `https://tugonqc.vercel.app` (or your custom domain)
- **Preview URLs:** Generated for each git branch/PR

### Access Your Deployed App

1. Click on your deployment in Vercel dashboard
2. Click **Visit** to open your live app
3. Share the URL with your team!

---

## ⚙️ Post-Deployment Configuration

### Set Up Custom Domain (Optional)

1. In Vercel project settings → **Domains**
2. Click **Add**
3. Enter your domain: `tugonqc.com` or `app.quezoncity.gov.ph`
4. Follow DNS configuration instructions
5. Wait for DNS propagation (5-30 minutes)

### Enable Vercel Analytics (Optional)

1. In Vercel project settings → **Analytics**
2. Click **Enable Analytics**
3. Track real-time visitors, page views, and performance

### Set Up Production Monitoring

1. **Vercel Logs:** Project → Deployments → Click deployment → View Logs
2. **Supabase Logs:** Supabase Dashboard → Logs
3. **Error Tracking:** Enable Vercel Error Tracking in project settings

---

## 🔧 Troubleshooting Common Issues

### Issue 1: Build Fails - "Module not found"

**Solution:**
```bash
# Make sure all dependencies are in package.json
npm install
git add package.json package-lock.json
git commit -m "Update dependencies"
git push origin main
```

### Issue 2: Environment Variables Not Working

**Solution:**
- Check variable names start with `VITE_` for frontend
- Redeploy after adding environment variables
- Clear cache: Vercel Dashboard → Deployments → ⋯ → Redeploy

### Issue 3: White Screen / App Not Loading

**Solution:**
1. Check browser console for errors
2. Verify Supabase URL and keys are correct
3. Check Vercel deployment logs for build errors
4. Ensure `index.html` is in root directory

### Issue 4: Supabase Connection Error

**Solution:**
1. Verify environment variables in Vercel
2. Check Supabase project is active (not paused)
3. Verify Supabase API keys are correct
4. Check CORS settings in Supabase

### Issue 5: Images Not Loading

**Solution:**
- Figma assets are embedded - should work automatically
- If using external images, ensure URLs are HTTPS
- Check Unsplash API is accessible

---

## 🔄 How to Update Your Deployed App

### Method 1: Push to GitHub (Automatic)

```bash
# Make your changes
git add .
git commit -m "Description of changes"
git push origin main
# Vercel automatically redeploys!
```

### Method 2: Manual Deploy via Vercel

1. Go to Vercel Dashboard
2. Select your project
3. Click **Deployments** tab
4. Click **⋯** → **Redeploy**

---

## 📊 Performance Optimization (Optional)

### Enable Edge Functions

1. Vercel Dashboard → Project Settings
2. Functions → Enable Edge Runtime
3. Faster response times globally

### Enable Image Optimization

Already enabled by default for Vercel deployments!

### Enable Compression

Add to `vercel.json`:

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        }
      ]
    }
  ]
}
```

---

## 🔐 Security Best Practices

### 1. Environment Variables
- ✅ Never commit `.env` files to Git
- ✅ Use Vercel environment variables for all secrets
- ✅ Rotate Supabase keys periodically

### 2. Supabase Security
- ✅ Enable Row Level Security (RLS) on all tables
- ✅ Use service role key only in backend functions
- ✅ Limit API key permissions

### 3. Production Checklist
- ✅ Remove console.logs in production
- ✅ Enable HTTPS only
- ✅ Set up proper CORS policies
- ✅ Enable rate limiting in Supabase

---

## 📱 Progressive Web App (PWA) Setup

### Add PWA Support (Optional)

1. Create `public/manifest.json`:

```json
{
  "name": "TugonQC - Quezon City Citizen Report System",
  "short_name": "TugonQC",
  "description": "Official Quezon City Citizen Reporting Platform",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#0038A8",
  "theme_color": "#0038A8",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

2. Add to `index.html` `<head>`:

```html
<link rel="manifest" href="/manifest.json">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
```

---

## 🎓 Quick Command Reference

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Deploy to Vercel (after setup)
git push origin main

# Check deployment status
vercel ls

# View deployment logs
vercel logs
```

---

## 📞 Need Help?

### Resources
- 📖 Vercel Docs: https://vercel.com/docs
- 📖 Vite Docs: https://vitejs.dev/guide/
- 📖 Supabase Docs: https://supabase.com/docs
- 💬 Vercel Support: https://vercel.com/support

### Common Links
- Vercel Dashboard: https://vercel.com/dashboard
- GitHub Repository: https://github.com/YOUR_USERNAME/tugonqc
- Supabase Dashboard: https://app.supabase.com

---

## ✅ Deployment Checklist

Use this checklist to ensure everything is set up correctly:

- [ ] Created all required config files (package.json, vite.config.ts, etc.)
- [ ] Pushed code to GitHub
- [ ] Connected GitHub repo to Vercel
- [ ] Added all environment variables in Vercel
- [ ] Verified Supabase URL and keys are correct
- [ ] Successfully deployed to Vercel
- [ ] Tested live deployment URL
- [ ] Verified all features work in production
- [ ] Set up custom domain (optional)
- [ ] Enabled analytics (optional)
- [ ] Configured error monitoring
- [ ] Tested on mobile devices
- [ ] Shared deployment URL with team

---

## 🚀 You're Live!

**Congratulations!** TugonQC is now deployed and accessible worldwide.

Your citizens can now report issues 24/7 from anywhere! 🎉🏛️

---

*Last Updated: December 2024*
*For TugonQC v1.0 - Quezon City Citizen Reporting Platform*
