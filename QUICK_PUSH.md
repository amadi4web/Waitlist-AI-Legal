# Quick Git Push Guide

## Repository URL
```
git@github.com:amadi4web/Waitlist-AI-Legal.git
```

## After Installing Git

### Option 1: Use the batch script
Just double-click `git-push.bat` in your folder

### Option 2: Manual commands
Open PowerShell in this folder and run:

```powershell
git init
git add .
git commit -m "Initial commit: Legal AI Advisor waitlist page"
git remote add origin git@github.com:amadi4web/Waitlist-AI-Legal.git
git branch -M main
git push -u origin main
```

### Option 3: HTTPS (if SSH doesn't work)
```powershell
git init
git add .
git commit -m "Initial commit: Legal AI Advisor waitlist page"
git remote add origin https://github.com/amadi4web/Waitlist-AI-Legal.git
git branch -M main
git push -u origin main
```

## Troubleshooting

- **"git not recognized"**: Install Git from https://git-scm.com/download/win
- **SSH key error**: Use HTTPS URL instead (Option 3)
- **Authentication error**: You may need to set up SSH keys or use a Personal Access Token

## Next Steps After Push

1. Verify files on GitHub: https://github.com/amadi4web/Waitlist-AI-Legal
2. Deploy to Vercel: https://vercel.com/new
3. Import your GitHub repository
4. Deploy!

