# Rhea portfolio

Static site, no build step. Preview over http (YouTube embeds fail from `file://` with error 153):

    python3 -m http.server 8765   # then open http://localhost:8765

Link-only (not searchable) on GitHub Pages:
- `<meta name="robots" content="noindex, nofollow, ...">` in index.html: keeps the page out of search and tells crawlers not to follow its links to the PDFs/audio
- `robots.txt`: blocks archive and AI crawlers. Only works at the domain root, so publish from a `<user>.github.io` repo (or a custom domain), not a project repo
- outbound links use `rel="noreferrer"` so the URL doesn't leak to other sites
- `.nojekyll`: serve files as-is

Limits: GitHub Pages can't send `X-Robots-Tag`, so a PDF could be indexed if someone links it publicly elsewhere. On the free plan the repo itself is public on github.com (and indexable); a private source repo needs GitHub Pro.

After every deploy run `./check-noindex.sh https://<site>`.

## Editing
All content is in `content.js`:
- **videos**: paste any YouTube link (watch, youtu.be, shorts) or a bare video ID. Each video shows as a thumbnail and loads the player only when clicked (youtube-nocookie).
- **resources**: put a thumbnail in `assets/resources/` and the PDF in `files/`, or link to any URL.
- **photo**: `assets/headshot.jpg`. Initials show until it's added.
- **cv**: `files/CV.pdf`.

## Hosting (GitHub Pages)
Repo named `<user>.github.io` on Rhea's (or Logan's personal) account → Settings → Pages → deploy from `main`, root.
