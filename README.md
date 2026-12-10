# CertifyPro — Online Certification Platform

## Run locally (VS Code)
1. Open the folder in VS Code.
2. Install the **Live Server** extension, right-click `index.html` → *Open with Live Server* (or just double-click `index.html`).

## Pages
- `index.html` Landing page · `courses.html` Catalog · `dashboard.html` Student dashboard
- `course-player.html` Module checklist + embedded YouTube lessons
- `certificates.html` Certificate viewer and ID verification · `login.html` Profile and demo reset
- `progress.html` **New** Progress overview per course
- `teacher.html` **New** Teachers publish courses with YouTube videos
- `videos.html` **New** Video learning guide for every module
- `logo.svg` **New** Brand logo · `style.css` Styles · `app.js` Shared data and state (localStorage)

## Push to GitHub
```bash
git checkout -b feature/teacher-progress-videos
git add .
git commit -m "Add teacher studio, progress page, video guide and logo"
git push -u origin feature/teacher-progress-videos
```
Then open a Pull Request on GitHub and merge it into `main`.
