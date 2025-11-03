# Git Push Script for Waitlist-AI-Legal
# Run this script after installing Git

Write-Host "Initializing Git repository..." -ForegroundColor Cyan
git init

Write-Host "Adding all files..." -ForegroundColor Cyan
git add .

Write-Host "Creating initial commit..." -ForegroundColor Cyan
git commit -m "Initial commit: Legal AI Advisor waitlist page"

Write-Host "Adding remote repository..." -ForegroundColor Cyan
git remote add origin git@github.com:amadi4web/Waitlist-AI-Legal.git

Write-Host "Setting branch to main..." -ForegroundColor Cyan
git branch -M main

Write-Host "Pushing to GitHub..." -ForegroundColor Cyan
git push -u origin main

Write-Host "`nDone! Your code is now on GitHub!" -ForegroundColor Green
Write-Host "Next step: Deploy to Vercel at https://vercel.com/new" -ForegroundColor Yellow

