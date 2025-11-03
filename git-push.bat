@echo off
echo Initializing Git repository...
git init

echo Adding all files...
git add .

echo Creating initial commit...
git commit -m "Initial commit: Legal AI Advisor waitlist page"

echo Adding remote repository...
git remote add origin git@github.com:amadi4web/Waitlist-AI-Legal.git

echo Setting branch to main...
git branch -M main

echo Pushing to GitHub...
git push -u origin main

echo.
echo Done! Your code is now on GitHub!
echo Next step: Deploy to Vercel at https://vercel.com/new
pause

