# ⚡ TugonQC - Quick Deploy to Vercel

## 🚀 5-Minute Deployment

### Step 1: Push to GitHub (2 minutes)

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/tugonqc.git
git push -u origin main
```

### Step 2: Deploy to Vercel (3 minutes)

1. Go to https://vercel.com
2. Click **"Add New" → "Project"**
3. Import your `tugonqc` repository
4. Configure:
   - **Framework:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`

5. Add Environment Variables:
   ```
   VITE_SUPABASE_URL = your_supabase_url
   VITE_SUPABASE_ANON_KEY = your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY = your_service_role_key
   ```

6. Click **Deploy**

### ✅ Done! Your app is live!

---

## 🔑 Where to Get Supabase Keys

1. Go to https://app.supabase.com
2. Select your project
3. Click **Settings** → **API**
4. Copy:
   - **Project URL** → `VITE_SUPABASE_URL`
   - **anon/public key** → `VITE_SUPABASE_ANON_KEY`
   - **service_role key** → `SUPABASE_SERVICE_ROLE_KEY`

---

## 📝 Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] Vercel project created
- [ ] Environment variables added
- [ ] Deployment successful
- [ ] Tested live URL
- [ ] All features working

---

## 🔄 Update Deployed App

```bash
git add .
git commit -m "Your changes"
git push origin main
# Auto-deploys! ✨
```

---

## 🆘 Quick Troubleshooting

**Build fails?**
```bash
npm install
git add package-lock.json
git push origin main
```

**Environment variables not working?**
- Check names start with `VITE_` for frontend
- Redeploy after adding variables

**White screen?**
- Check browser console
- Verify Supabase keys are correct
- Check Vercel deployment logs

---

## 📞 Support

- Full Guide: See `DEPLOYMENT_GUIDE.md`
- Vercel Docs: https://vercel.com/docs
- Vercel Support: https://vercel.com/support

---

**Your TugonQC is now live! 🎉🏛️**
