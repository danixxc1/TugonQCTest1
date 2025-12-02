# 💻 TugonQC Command Reference

Quick reference for all deployment and development commands.

---

## 🚀 Deployment Commands

### Initial Git Setup
```bash
# Initialize git repository
git init

# Add all files to git
git add .

# Create first commit
git commit -m "Initial commit - TugonQC ready for deployment"

# Set main as default branch
git branch -M main

# Add GitHub as remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/tugonqc.git

# Push to GitHub
git push -u origin main
```

### Update Deployed App
```bash
# After making changes:
git add .
git commit -m "Description of your changes"
git push origin main
# Vercel will auto-deploy!
```

---

## 🛠️ Development Commands

### Setup
```bash
# Install dependencies
npm install

# or with yarn
yarn install

# or with pnpm
pnpm install
```

### Development Server
```bash
# Start development server (http://localhost:3000)
npm run dev

# With specific port
npm run dev -- --port 3001
```

### Build Commands
```bash
# Build for production
npm run build

# Preview production build locally
npm run preview

# Type checking
npm run lint
```

### Testing Build
```bash
# Build and check for errors
npm run build && npm run preview
```

---

## 🔍 Vercel CLI Commands (Optional)

### Install Vercel CLI
```bash
npm install -g vercel
```

### Deploy from CLI
```bash
# Login to Vercel
vercel login

# Deploy to preview
vercel

# Deploy to production
vercel --prod

# Check deployment status
vercel ls

# View logs
vercel logs

# View environment variables
vercel env ls

# Add environment variable
vercel env add VITE_SUPABASE_URL
```

---

## 🐛 Debugging Commands

### Check for Issues
```bash
# Check TypeScript errors
npm run lint

# Check for build issues
npm run build

# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install

# Check package versions
npm list

# Check outdated packages
npm outdated
```

### View Logs
```bash
# Vercel deployment logs (in CLI)
vercel logs [deployment-url]

# Or view in dashboard:
# https://vercel.com/your-project/deployments
```

---

## 📦 Package Management

### Add New Package
```bash
# Install package
npm install package-name

# Install dev dependency
npm install -D package-name

# Install specific version
npm install package-name@version
```

### Update Packages
```bash
# Update all packages
npm update

# Update specific package
npm update package-name

# Check for security issues
npm audit

# Fix security issues
npm audit fix
```

---

## 🔄 Git Branch Management

### Create Feature Branch
```bash
# Create and switch to new branch
git checkout -b feature/new-feature

# Make changes, then:
git add .
git commit -m "Add new feature"
git push origin feature/new-feature
```

### Merge to Main
```bash
# Switch to main
git checkout main

# Pull latest changes
git pull origin main

# Merge feature branch
git merge feature/new-feature

# Push to main
git push origin main
```

---

## 🗑️ Cleanup Commands

### Clean Build Files
```bash
# Remove build directory
rm -rf dist

# Remove node modules
rm -rf node_modules

# Remove lock file
rm package-lock.json

# Fresh install
npm install
```

### Clean Git
```bash
# Remove untracked files (dry run)
git clean -n

# Remove untracked files
git clean -f

# Remove untracked directories
git clean -fd
```

---

## 🔐 Environment Variables

### Local Development (.env)
```bash
# Create .env file
touch .env

# Add to .env:
VITE_SUPABASE_URL=your_url
VITE_SUPABASE_ANON_KEY=your_key
SUPABASE_SERVICE_ROLE_KEY=your_service_key
```

### Vercel Environment Variables
```bash
# Using Vercel CLI
vercel env add VITE_SUPABASE_URL production
vercel env add VITE_SUPABASE_ANON_KEY production
vercel env add SUPABASE_SERVICE_ROLE_KEY production

# Or add via dashboard:
# https://vercel.com/your-project/settings/environment-variables
```

---

## 📊 Performance Checks

### Analyze Build
```bash
# Build with analysis
npm run build

# Check bundle size
du -sh dist/*

# List all files in build
ls -lh dist/
```

### Lighthouse Audit
```bash
# Install lighthouse
npm install -g lighthouse

# Run audit
lighthouse https://your-app.vercel.app --view
```

---

## 🔄 Rollback Deployment

### Vercel Dashboard
1. Go to Deployments
2. Find previous working deployment
3. Click "⋯" → "Promote to Production"

### Using CLI
```bash
# List deployments
vercel ls

# Promote specific deployment
vercel promote [deployment-url]
```

---

## 🧪 Testing Commands

### Manual Testing
```bash
# Start dev server and test
npm run dev

# Build and test production
npm run build && npm run preview
```

### Check for Errors
```bash
# Look for console errors in browser
# F12 → Console tab

# Check network requests
# F12 → Network tab

# Test responsiveness
# F12 → Toggle device toolbar
```

---

## 📱 Mobile Testing

### Local Network Testing
```bash
# Start dev server on network
npm run dev -- --host

# Access from phone:
# http://YOUR-LOCAL-IP:3000
```

### Find Local IP
```bash
# On Mac/Linux
ifconfig | grep "inet "

# On Windows
ipconfig | findstr "IPv4"
```

---

## 🔧 Troubleshooting Commands

### Port Already in Use
```bash
# Kill process on port 3000 (Mac/Linux)
lsof -ti:3000 | xargs kill -9

# Or use different port
npm run dev -- --port 3001
```

### Module Not Found
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

### Git Issues
```bash
# Reset to last commit
git reset --hard HEAD

# Reset to specific commit
git reset --hard [commit-hash]

# Discard all changes
git checkout .
```

---

## 📋 Quick Copy-Paste Sequences

### First Time Deployment
```bash
git init && git add . && git commit -m "Initial commit" && git branch -M main
# Then add remote and push
```

### Update App
```bash
git add . && git commit -m "Updates" && git push origin main
```

### Fresh Reinstall
```bash
rm -rf node_modules package-lock.json && npm install
```

### Build and Test
```bash
npm run build && npm run preview
```

---

## 🎯 Most Common Commands

You'll use these 90% of the time:

```bash
# Start development
npm run dev

# Commit changes
git add .
git commit -m "Your message"
git push origin main

# Build for production
npm run build

# Install new package
npm install package-name
```

---

## 💡 Pro Tips

### Create Command Aliases (Optional)

Add to `.bashrc` or `.zshrc`:

```bash
alias dev="npm run dev"
alias build="npm run build"
alias gp="git add . && git commit -m"
alias deploy="git push origin main"
```

Then use:
```bash
dev          # Instead of npm run dev
build        # Instead of npm run build
gp "Update"  # Instead of git add/commit
deploy       # Instead of git push
```

---

## 🆘 Emergency Commands

### Something Broke - Quick Reset
```bash
# Reset everything
git checkout main
git pull origin main
rm -rf node_modules package-lock.json dist
npm install
npm run build
```

### Vercel Won't Deploy
```bash
# Force redeploy
git commit --allow-empty -m "Force redeploy"
git push origin main
```

### Can't Connect to Supabase
```bash
# Check environment variables
vercel env ls

# Re-add if needed
vercel env rm VITE_SUPABASE_URL
vercel env add VITE_SUPABASE_URL
```

---

## 📚 Learn More

- **Git Docs:** https://git-scm.com/docs
- **npm Docs:** https://docs.npmjs.com
- **Vercel CLI:** https://vercel.com/docs/cli
- **Vite Docs:** https://vitejs.dev/guide/

---

**Keep this reference handy for quick command lookups!** 📖✨
