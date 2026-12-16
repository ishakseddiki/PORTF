# One site, four portfolios

The website serves four portfolios from one set of code:

| Portfolio | Address | Listed? |
| --- | --- | --- |
| Main (all projects, all credentials) | `/` | Public, in `sitemap.xml`, indexed by search engines |
| AI and Machine Learning Engineer | `/p/<link code>/` | Unlisted |
| Chemical Process Engineer | `/p/<link code>/` | Unlisted |
| Chemical R&D Engineer | `/p/<link code>/` | Unlisted |

The link codes are random 28-character names. The full links are in
`private/PORTFOLIO-LINKS.md`, which the build writes on your computer. Git ignores that
file, so it is never committed or published.

Each unlisted portfolio is a complete site of its own: home page, case-study pages, its own
CV, its own link preview and its own headings, texts and project selection. None of the four
links to another. Clicking the logo or "Back to projects" always stays inside the portfolio
you are in.

## How it fits together

```
portfolios/                  sources (not published)
  shared.json                contact details, jobs with all their bullet points, education,
                             certifications, awards, volunteering, languages
  main.json                  the main portfolio
  ai-machine-learning.json   one file per specialised portfolio
  chemical-process.json
  chemical-rnd.json
  cv/                        the CV PDF of each specialised portfolio
scripts/build_portfolios.py  builds every page from the files above
data/projects.js             all 15 projects: the single project repository
portfolio.js                 picks the projects of the portfolio being viewed
app.js, project.js, charts.js, site.js, styles.css, project.css, components/
                             shared by all four portfolios

index.html, project.html     built: main portfolio
p/<link code>/               built: one folder per specialised portfolio
  index.html, project.html   its home page and case-study page
  portfolio.config.js        its projects, their order, its texts for them, its folders
  Ishak-Seddiki-CV-....pdf   its CV, the only one it offers
  preview.jpg                its link-preview picture (LinkedIn, WhatsApp, email)
sitemap.xml                  built: main portfolio pages only
404.html                     built: shown for any unknown address
```

`index.html`, `project.html` and everything in `p/` are **generated**: edit the files in
`portfolios/` (or `data/projects.js`) and rebuild, rather than editing them by hand.

## Rebuild after any change

```
python scripts/build_portfolios.py
```

It needs Python 3 and Pillow (`pip install pillow`, used for the preview pictures). Then
commit and push; GitHub Actions publishes the site. The workflow publishes only the website
files: `portfolios/`, `scripts/`, `docs/` and `private/` are never put online.

## Updating a portfolio

- **Headline, hero sentence, about, contact, section titles:** edit `meta`, `hero`, `about`,
  `contact`, `work`, `capabilities`, `focus` or `experience` in that portfolio's JSON file.
- **Which projects it shows, and their order:** the `projects` list. `featured` sets the four
  shown first in the "All projects" folder; `folders` sets the project folders and their names
  (`all`, `process`, `multiphysics`, `ai`, `materials`).
- **A project's description in one portfolio only:** add `"subtitle": "..."` (or `overview`,
  `challenge`, `build`, `outcome`) next to its `id` in that portfolio's `projects` list. The
  project title, figures and results always come from `data/projects.js`, so facts stay the
  same everywhere.
- **Job bullet points:** each portfolio lists bullet keys from `shared.json`
  (`"bullets": ["rvp", "equipment"]`). Change the wording once in `shared.json`.
- **Certifications and awards:** add them once in `shared.json`, then list their keys in
  `credentials` of each portfolio that should show them.
- **The CV:** replace the PDF in `portfolios/cv/` (keep its name), then rebuild. The main
  portfolio's CV is `assets/docs/Ishak-Seddiki-CV.pdf`.
- **A new project:** add it to `data/projects.js`. It appears in the main portfolio at once;
  add its `id` to the specialised portfolios that should show it.

## Adding a fourth specialised portfolio

1. Copy one of the specialised JSON files in `portfolios/` to a new name, for example
   `portfolios/energy-systems.json`.
2. Give it a new `key`, and a new random `slug`:
   ```
   python -c "import secrets,string; a=string.ascii_lowercase+string.digits; print(''.join(secrets.choice(a) for _ in range(28)))"
   ```
3. Put its CV in `portfolios/cv/` and set `cv.source` and `cv.file` (the file name visitors
   download).
4. Rewrite its texts, project list, certifications and awards for that specialisation.
5. Run `python scripts/build_portfolios.py`. The new link is added to
   `private/PORTFOLIO-LINKS.md`.

To retire a portfolio, delete its JSON file and its `p/<link code>/` folder, then rebuild.

## What "unlisted" means here, and its limits

- Every specialised page carries `<meta name="robots" content="noindex, nofollow, noarchive">`,
  so search engines that reach it do not list it. It is left out of `sitemap.xml`, and nothing
  on the main portfolio links to it.
- `robots.txt` is not used to hide anything: it would only advertise the addresses.
- GitHub Pages cannot send an `X-Robots-Tag` header. If the site moves to Netlify or
  Cloudflare Pages, add a `_headers` file with:
  ```
  /p/*
    X-Robots-Tag: noindex, nofollow, noarchive
  ```
- **An unlisted link is not a password.** Anyone who has it can open it and pass it on.
- **The GitHub repository is public**, so anyone browsing it can see the `p/` folders and the
  JSON files. Only the published website keeps them apart. To close that gap, make the
  repository private (GitHub Pages from a private repository needs a paid GitHub plan) or host
  the site elsewhere from a private repository.
- **Password protection later:** on Cloudflare Pages, Cloudflare Access can put a login in
  front of `/p/*` without any change to these files; on Netlify, password protection is a
  site setting. GitHub Pages has no such option.
- Link previews (LinkedIn, WhatsApp, email) read the page's `og:` tags, which every page
  carries in its HTML, and fetch `preview.jpg`; `noindex` does not stop previews.
