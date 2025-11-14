# Lesson33 — Simple Gulp + SCSS project

This small project demonstrates compiling SCSS with Gulp, producing a normal and a minified CSS file, and a tiny JavaScript typing effect for dynamic text.

Files to note

- `gulpfile.js` — Gulp tasks: `scss` (compile), `scssMin` (compile + minify), `dev` (dev build with sourcemaps), `watch` (watch files + browserSync).
- `assets/scss/style.scss` — SCSS source (styles for the page and dynamic text).
- `assets/css/style.css` — generated CSS (run `gulp scss`).
- `assets/css/style.min.css` — generated minified CSS (run `gulp scssMin`).
- `assets/js/main.js` — small typing/dynamic text script used on `index.html`.
- `index.html` — demo page that loads the compiled CSS and the dynamic script.

Quick start

1. Install dependencies (if you haven't already):

```powershell
npm install
# If gulp is not globally installed you can install the CLI:
# npm install --global gulp-cli
```

2. Build CSS once:

```powershell
gulp scss
gulp scssMin
```

3. Or start the watcher + browser server:

```powershell
gulp watch
```

4. Open `index.html` in your browser (or use the BrowserSync link shown by `gulp watch`).

Notes

- If you add more SCSS files, place them under `assets/scss/` and they'll be watched automatically.
- `gulp scss` produces `assets/css/style.css`.
- `gulp scssMin` produces `assets/css/style.min.css` (minified + autoprefixer).

If you want, I can also add a `package.json` scripts section to call these tasks easily.
