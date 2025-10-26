# FT-IV Energy Portfolio

This repository contains a static portfolio website for the FT-IV Renewable Energy project. It's built with plain HTML, CSS and JavaScript and is ready to be published on GitHub Pages.

## Folder structure

FT-IV-Portfolio/

├── index.html
├── activity1.html
├── activity2.html
├── activity3.html
├── styles.css
├── script.js
└── images/
     ├── block_diagram_activity1.png
     ├── block_diagram_activity2.png
     ├── block_diagram_activity3.png


## Deploy to GitHub Pages

1. Initialize a git repository (if not already):

   git init
   git add .
   git commit -m "Initial commit - FT-IV Portfolio"

2. Create a repository on GitHub named `FT-IV-Portfolio` (or any name you prefer). Then add it as a remote and push:

   git remote add origin git@github.com:<your-username>/FT-IV-Portfolio.git
   git branch -M main
   git push -u origin main

3. Enable GitHub Pages:
   - Go to your repository on GitHub -> Settings -> Pages.
   - Under 'Source' choose branch: `main` and folder: `/ (root)` then Save.

4. After a minute the site will be available at: `https://<your-username>.github.io/FT-IV-Portfolio/`

Notes:
- If you use a repository name different from `FT-IV-Portfolio`, adjust the URL accordingly.
- All links are relative so they will work on GitHub Pages.
