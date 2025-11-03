# Deployment Guide - GitHub & Vercel

## Prerequisites

1. Install Git: https://git-scm.com/download/win
2. Create a GitHub account (if you don't have one)
3. Create a Vercel account: https://vercel.com/signup

## Step 1: Initialize Git Repository

```bash
# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Legal AI Advisor waitlist page"
```

## Step 2: Push to GitHub

```bash
# Add remote repository (replace with your GitHub username if different)
git remote add origin git@github.com:amadi4web/Waitlist-AI-Legal.git

# If you prefer HTTPS instead of SSH:
# git remote add origin https://github.com/amadi4web/Waitlist-AI-Legal.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Note:** If you get authentication errors with SSH, you can:
- Set up SSH keys: https://docs.github.com/en/authentication/connecting-to-github-with-ssh
- Or use HTTPS with a Personal Access Token: https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/creating-a-personal-access-token

## Step 3: Deploy to Vercel

### Option A: Via Vercel Dashboard (Easiest)

1. Go to https://vercel.com/new
2. Click "Import Git Repository"
3. Select `amadi4web/Waitlist-AI-Legal`
4. Vercel will auto-detect it's a static site
5. Click "Deploy"
6. Your site will be live in seconds!

### Option B: Via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# For production deployment
vercel --prod
```

## Step 4: Update Domain References

After deployment, Vercel will give you a URL like `your-project.vercel.app`

1. Update all `YOUR_DOMAIN` placeholders in `index.html` with your Vercel URL
2. Commit and push:
   ```bash
   git add index.html
   git commit -m "Update domain references"
   git push
   ```
3. Vercel will automatically redeploy

## Custom Domain (Optional)

If you have a custom domain:

1. Go to your Vercel project settings
2. Add your domain under "Domains"
3. Follow DNS setup instructions
4. Update `YOUR_DOMAIN` placeholders with your custom domain

## Troubleshooting

- **Git not found**: Install Git from https://git-scm.com/download/win
- **SSH key issues**: Use HTTPS with Personal Access Token instead
- **Vercel build errors**: Check that all files are committed and pushed
- **Form not working**: Verify Formspree endpoint is correct in `index.html`

## Quick Commands Reference

```bash
# Check status
git status

# Add files
git add .

# Commit
git commit -m "Your message here"

# Push to GitHub
git push

# Pull latest changes
git pull
```

