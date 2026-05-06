@echo off
set REPO_URL=https://github.com/1661463932sj-afk/1661463932sj-afk.github.io.git
cd /d "%~dp0"
git remote remove origin >nul 2>nul
git remote add origin %REPO_URL%
git add .
git commit -m "Publish portfolio site" 2>nul
git push -u origin main
pause
