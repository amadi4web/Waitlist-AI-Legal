# Git Installation & GitHub Setup Options

## Option 1: Install Git (Recommended)

### Quick Install:
1. Download Git for Windows: https://git-scm.com/download/win
2. Run the installer (use default settings)
3. **Restart your terminal/PowerShell** after installation
4. Then run:
   ```powershell
   git init
   git add .
   git commit -m "Initial commit: Legal AI Advisor waitlist page"
   git remote add origin git@github.com:amadi4web/Waitlist-AI-Legal.git
   git branch -M main
   git push -u origin main
   ```

## Option 2: Use GitHub Desktop (Easiest - No Command Line)

1. Download GitHub Desktop: https://desktop.github.com/
2. Install and sign in with your GitHub account
3. Click "File" → "Add Local Repository"
4. Navigate to: `C:\Users\AMADI\Desktop\Programming something\waitlist\Waitlist Legal AI Advisor`
5. Click "Publish repository" → Select `amadi4web/Waitlist-AI-Legal`
6. Done! Files are pushed to GitHub

## Option 3: Use GitHub Web Interface

1. Go to https://github.com/amadi4web/Waitlist-AI-Legal
2. If repository doesn't exist, create it first:
   - Go to https://github.com/new
   - Name: `Waitlist-AI-Legal`
   - Make it Public or Private
   - **Don't** initialize with README (we already have files)
3. Click "uploading an existing file"
4. Drag and drop all files from your folder:
   - index.html
   - styles.css
   - script.js
   - README.md
   - DEPLOYMENT.md
   - vercel.json
   - robots.txt
   - .gitignore
   - assets/ folder (with logo1.svg)
5. Commit directly to main branch
6. Done!

## Option 4: Use GitHub CLI (If you prefer CLI)

1. Install GitHub CLI: https://cli.github.com/
2. Run:
   ```powershell
   gh auth login
   gh repo create amadi4web/Waitlist-AI-Legal --public --source=. --remote=origin --push
   ```

## Recommended: Option 2 (GitHub Desktop)

GitHub Desktop is the easiest option - no command line needed and it handles everything automatically.

## After Pushing to GitHub

Once your code is on GitHub, deploy to Vercel:

1. Go to https://vercel.com/new
2. Click "Import Git Repository"
3. Select `amadi4web/Waitlist-AI-Legal`
4. Click "Deploy"
5. Your site will be live!

