# Academic website: setup in 10 minutes

## 1. Fill in your content
- `site.js` – name, **Teaching on/off** (`showTeaching: true/false`), CV file name.
- `index.html` – bio, email, office, links (search for `[` and `YOUR` placeholders).
- `research.html` – papers; copy a `<div class="paper">` block per paper.
- `assets/photo.jpg` – your square-ish photo (until then a placeholder shows).
- `cv/CV_Martin_Breitkopf_2025_ENG.pdf` – your CV; `papers/` – your PDFs.
- Colours: top of `style.css` (`--navy`, `--accent`).

## 2. Preview locally (VS Code)
Install the *Live Server* extension, open this folder, right-click `index.html` → *Open with Live Server*.

## 3. Publish on GitHub Pages
1. Create a repo named exactly `YOUR-USERNAME.github.io` (public).
2. Upload all files (web: *Add file → Upload files*), or in VS Code: `git init`, `git add .`, `git commit -m "site"`, `git remote add origin <repo-url>`, `git push -u origin main`.
3. Repo *Settings → Pages* → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.
4. Live at `https://YOUR-USERNAME.github.io` after ~1 minute.
