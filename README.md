# Dhruthi M — Portfolio

A personal portfolio site for Dhruthi M, Java backend developer and GenAI
enthusiast, built as a static site with plain HTML, CSS and JavaScript.

**Live look:** open `index.html` in a browser, or serve the folder with
GitHub Pages (see below).

## Concept

A dark, glacial single-page narrative in the spirit of igloo.inc: a matte-
black void, an animated aurora gradient backdrop, thin grotesque display
type, and full-height sections that fade in as you scroll. A right-side
rail of dots tracks which section is active, with a breadcrumb in the top
bar echoing it ("02 — SKILLS").

## Structure

```
.
├── index.html   # markup + content
├── styles.css   # theme, layout, responsive rules
├── script.js    # typewriter effect, nav/tab sync, mobile sidebar
└── README.md
```

## Editing your content

Everything is plain text inside `index.html` — no build step. Open it in
any editor and update:

- **About** (`#about`) — bio, education, GPA
- **Skills** (`#skills`) — glass cards grouped by category
- **Projects** (`#projects`) — one `.project-row` per project; update the
  `href` on each row to point at the real repo once it's public
- **Experience** (`#experience`) — internship entry
- **Certifications** (`#certifications`) — one `.cert-row` per certificate
- **Contact** (`#contact`) — email, phone, GitHub, LinkedIn

## Running locally

No build tools needed. Either:

- Open `index.html` directly in a browser, or
- Serve it locally so relative paths and fonts behave exactly like they
  will in production:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploying with GitHub Pages

1. Push this folder to a GitHub repository (see below).
2. In the repo, go to **Settings → Pages**.
3. Under **Source**, choose the `main` branch and `/ (root)` folder.
4. Save — GitHub will publish the site at
   `https://<username>.github.io/<repo-name>/` within a minute or two.

## Pushing this repo to GitHub

```bash
cd dhruthi-portfolio
git init
git add .
git commit -m "Initial portfolio site"
git branch -M main
git remote add origin https://github.com/Dhruthi-manju/<your-repo-name>.git
git push -u origin main
```

Create the empty repository on GitHub first (no README/license, so there's
no merge conflict), then run the commands above from inside this folder.
