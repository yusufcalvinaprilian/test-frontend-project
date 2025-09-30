# Deployment Guide

## 🚀 Cara Deploy ke GitHub Pages

### 1. Setup GitHub Repository

```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit: Email Admin Dashboard"

# Add remote repository (ganti dengan URL repo Anda)
git remote add origin https://github.com/username/email-admin-dashboard.git

# Push to main branch
git push -u origin main
```

### 2. Enable GitHub Pages

1. Go to repository Settings
2. Scroll down to "Pages" section
3. Under "Source", select "GitHub Actions"
4. The workflow will automatically deploy on push to main branch

### 3. Manual Build & Deploy

```bash
# Build for production
npm run build

# Install serve globally (optional)
npm install -g serve

# Serve locally to test
serve -s build
```

## 📁 File Structure untuk Deployment

```
├── .github/workflows/deploy.yml    # GitHub Actions workflow
├── build/                          # Production build (auto-generated)
├── public/                         # Static assets
├── src/                           # Source code
├── package.json                   # Dependencies
└── README.md                      # Documentation
```

## 🔧 Environment Variables

Copy `env.example` to `.env` and configure:

```bash
cp env.example .env
```

## ✅ Pre-deployment Checklist

- [x] All tests passing
- [x] Build successful
- [x] No linting errors
- [x] Dependencies up to date
- [x] README.md updated
- [x] GitHub Actions workflow configured

## 🌐 Live URL

After deployment, your app will be available at:
`https://username.github.io/email-admin-dashboard`

## 🛠️ Troubleshooting

- If build fails, check Node.js version (requires 16+)
- Ensure all dependencies are installed: `npm install`
- Check GitHub Actions logs for deployment issues
