"""Build the four portfolios from portfolios/*.json.

    python scripts/build_portfolios.py

Writes, from one set of templates:
  index.html, project.html          the main (public) portfolio
  p/<slug>/index.html, project.html each specialised (unlisted) portfolio, with its
  p/<slug>/portfolio.config.js      project list, its CV and its link-preview picture
  co2-battery/index.html            the CO₂ Battery project alone, for sharing: no menu, no CV,
                                    no link to any portfolio
  sitemap.xml                       main portfolio pages only
  404.html                          shown by GitHub Pages for any unknown address
  private/PORTFOLIO-LINKS.md        the unlisted links (git-ignored, never deployed)

All pages share styles.css, app.js, project.js, charts.js and data/projects.js. No package
is needed beyond Python 3 and Pillow (for the link-preview pictures).
"""
from __future__ import annotations

import json
import shutil
import sys
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "portfolios"
BASE_URL = "https://ishakseddiki.github.io/PORTF/"


def h(text: str) -> str:
    """Escape text for HTML content and attribute values."""
    return escape(text, quote=True)


def load_json(path: Path):
    return json.loads(path.read_text(encoding="utf-8"))


def load_profiles():
    shared = load_json(SOURCE / "shared.json")
    profiles = []
    for path in sorted(SOURCE.glob("*.json")):
        if path.name == "shared.json":
            continue
        data = load_json(path)
        data["_file"] = path.name
        profiles.append(data)
    profiles.sort(key=lambda p: (not p.get("public"), p["key"]))
    mains = [p for p in profiles if p.get("public")]
    if len(mains) != 1:
        sys.exit("Exactly one portfolio must have \"public\": true (the main portfolio).")
    slugs = [p.get("slug") for p in profiles if not p.get("public")]
    if None in slugs or len(set(slugs)) != len(slugs):
        sys.exit("Every specialised portfolio needs its own unique \"slug\".")
    return shared, profiles


# --------------------------------------------------------------------------- page pieces

def head(profile, *, root, title, description, og_title, og_description, page_url, og_image, styles):
    robots = "" if profile.get("public") else '\n  <meta name="robots" content="noindex, nofollow, noarchive" />\n  <meta name="referrer" content="no-referrer" />'
    canonical = f'\n  <link rel="canonical" href="{h(page_url)}" />' if profile.get("public") else ""
    css = "\n".join(f'  <link rel="stylesheet" href="{root}{s}" />' for s in styles)
    return f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="theme-color" content="#f4f7fb" />{robots}
  <meta name="description" content="{h(description)}" />
  <title>{h(title)}</title>{canonical}
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Ishak Seddiki" />
  <meta property="og:title" content="{h(og_title)}" />
  <meta property="og:description" content="{h(og_description)}" />
  <meta property="og:url" content="{h(page_url)}" />
  <meta property="og:image" content="{h(og_image)}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="{h(og_title)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="{h(og_title)}" />
  <meta name="twitter:description" content="{h(og_description)}" />
  <meta name="twitter:image" content="{h(og_image)}" />
  <link rel="icon" href="{root}assets/favicon.svg" type="image/svg+xml" />
  <style>@view-transition {{ navigation: auto; }} @media (prefers-reduced-motion: reduce) {{ @view-transition {{ navigation: none; }} }}</style>
{css}
</head>"""


def header(nav, cv_href, brand_href):
    links = "\n".join(f'      <a href="{href}">{h(label)}</a>' for href, label in nav)
    return f"""  <header class="site-header" id="top">
    <a class="brand" href="{brand_href}" aria-label="Ishak Seddiki home">
      <span class="brand-mark">IS</span>
      <span class="brand-text">Ishak Seddiki</span>
    </a>
    <button class="nav-toggle" type="button" aria-controls="primaryNav" aria-expanded="false" aria-label="Open navigation">
      <span class="nav-toggle-icon" aria-hidden="true"><span></span><span></span></span>
      <span class="nav-toggle-label">Menu</span>
    </button>
    <nav class="nav" id="primaryNav" aria-label="Primary navigation">
{links}
    </nav>
    <a class="header-cta" href="{cv_href}" target="_blank" rel="noopener">CV ↗</a>
  </header>"""


FOOTER = """  <footer class="site-footer section-shell">
    <span>© 2026 Ishak Seddiki</span>
    <a href="#top">Back to top ↑</a>
  </footer>"""


def marker(number, extra=""):
    cls = f"section-marker {extra}".strip()
    return f'<div class="{cls}"><span class="section-number">{number:02d}</span></div>'


def ribbon(items):
    sep = '<i aria-hidden="true">•</i>'
    visible = "".join(f"<span>{h(i)}</span>{sep}" for i in items)
    hidden = "".join(f'<span aria-hidden="true">{h(i)}</span>{sep}' for i in items)
    return f"""    <section class="tech-ribbon tech-ribbon--band" aria-label="Software and technical focus">
      <div class="marquee">
        {visible}
        {hidden}
      </div>
    </section>"""


def delay(i):
    return f' data-delay="{i}"' if i else ""


def capabilities(cap, number):
    columns = []
    for i, col in enumerate(cap["columns"]):
        items = "\n".join(f"            <li>{h(item)}</li>" for item in col["items"])
        columns.append(f"""        <article class="capability-stage reveal"{delay(i)}>
          <h3>{h(col["title"])}</h3>
          <ul>
{items}
          </ul>
        </article>""")
    return f"""    <section class="section-shell section-block capability-workflow" id="capabilities" aria-labelledby="cap-title">
      <div class="capability-workflow-head reveal">
        {marker(number)}
        <h2 id="cap-title">{h(cap["title"])}</h2>
      </div>

      <div class="capability-track" aria-label="Engineering capabilities">
{chr(10).join(columns)}
      </div>
    </section>"""


def focus(block, number):
    items = []
    for i, item in enumerate(block["items"]):
        items.append(f"""        <article class="focus-item reveal"{delay(i % 3)}>
          <h3>{h(item["title"])}</h3>
          <p>{h(item["text"])}</p>
        </article>""")
    return f"""    <section class="section-shell section-block focus-section" id="research" aria-labelledby="focus-title">
      <div class="capability-workflow-head reveal">
        {marker(number)}
        <h2 id="focus-title">{h(block["title"])}</h2>
      </div>
      <div class="focus-grid">
{chr(10).join(items)}
      </div>
    </section>"""


def experience(block, shared, number):
    entries = []
    for job in block["jobs"]:
        base = shared["experience"][job["id"]]
        title = job.get("title", base["title"])
        if "bullets" in job:
            bullets = "".join(f"<li>{h(base['bullets'][b])}</li>" for b in job["bullets"])
            body = f'<p class="journey-place">{h(base["place"])}</p>\n            <ul class="journey-points">{bullets}</ul>'
        else:
            body = f"<p>{h(job['text'])}</p>"
        entries.append((base["date"], title, body, ""))
    for k, edu in enumerate(shared["education"]):
        text = edu["text"] if block.get("education") == "full" else edu["text"].split(". ")[0].rstrip(".") + "."
        entries.append((edu["date"], edu["title"], f"<p>{h(text)}</p>", ' id="education"' if k == 0 else ""))
    items = []
    for i, (date, title, body, anchor) in enumerate(entries):
        items.append(f"""          <article class="journey-item reveal"{delay(i)}{anchor}>
            <span class="journey-dot" aria-hidden="true"></span>
            <div class="journey-date">{h(date)}</div>
            <h3>{h(title)}</h3>
            {body}
          </article>""")
    return f"""    <section class="section-shell section-block journey-section" id="experience" aria-labelledby="journey-title">
      <div class="journey-grid">
        <div class="journey-intro reveal">
          {marker(number)}
          <h2 id="journey-title">{h(block["title"])}</h2>
        </div>

        <div class="journey-timeline" aria-label="Experience and education timeline">
{chr(10).join(items)}
        </div>
      </div>
    </section>"""


def credentials(block, shared, number):
    certs = "\n".join(
        f'            <li><strong>{h(c["issuer"])}</strong><span>{h(c["items"])} · {h(c["year"])}</span></li>'
        for c in (shared["certifications"][key] for key in block["certifications"]))
    awards = "\n".join(
        f'            <li><strong>{h(a["title"])}</strong><em>{h(a["role"])}</em><span>{h(a["text"])}</span></li>'
        for a in (shared["awards"][key] for key in block["awards"]))
    leadership = "\n".join(
        f'            <li><strong>{h(v["title"])}</strong><em>{h(v["role"])}</em><span>{h(v["text"])}</span></li>'
        for v in shared["volunteering"])
    return f"""    <section class="section-shell section-block credentials-section" id="credentials" aria-labelledby="credentials-title">
      <div class="capability-workflow-head reveal">
        {marker(number)}
        <h2 id="credentials-title">{h(block["title"])}</h2>
      </div>

      <div class="capability-track credential-track">
        <article class="capability-stage reveal">
          <h3>Certifications</h3>
          <ul>
{certs}
          </ul>
        </article>
        <article class="capability-stage reveal" data-delay="1">
          <h3>Awards &amp; recognition</h3>
          <ul>
{awards}
          </ul>
        </article>
        <article class="capability-stage reveal" data-delay="2">
          <h3>Leadership</h3>
          <ul>
{leadership}
          </ul>
        </article>
      </div>
    </section>"""


def about(block, number, links):
    title = "<br />".join(h(t) for t in block["title"])
    link_html = "\n            ".join(links)
    return f"""    <section class="section-shell section-block about-showcase" id="about" aria-labelledby="about-title">
      <div class="about-showcase-grid">
        <div class="about-photo-panel reveal">
          <div class="about-photo-frame">
            <img src="{{root}}assets/img/portrait.webp" alt="Portrait of Ishak Seddiki" width="633" height="580" />
          </div>
        </div>
        <div class="about-showcase-copy reveal" data-delay="1">
          <span class="showcase-index">{number:02d}</span>
          <h2 id="about-title">{title}</h2>
          <p class="showcase-lead">{h(block["lead"])}</p>
          <p>{h(block["text"])}</p>
          <div class="showcase-links">
            {link_html}
          </div>
        </div>
      </div>
    </section>"""


def contact(block, person, number, cv_links):
    rows = [f'<a href="tel:{person["phone"]}">{h(person["phoneDisplay"])}</a>',
            f'<a href="{person["linkedin"]}" target="_blank" rel="noopener">LinkedIn ↗</a>'] + cv_links
    row_html = "\n            ".join(rows)
    text = f'<p>{h(block["text"])}</p>\n          ' if block.get("text") else ""  # optional sentence
    return f"""    <section class="section-shell section-block contact-showcase" id="contact" aria-labelledby="contact-title">
      <div class="contact-showcase-grid reveal">
        <div class="contact-showcase-copy">
          {marker(number, "section-marker-contact")}
          <h2 id="contact-title">{h(block["title"])}</h2>
        </div>
        <div class="contact-showcase-aside">
          {text}<a class="contact-showcase-email" href="mailto:{person["email"]}">{h(person["email"])} ↗</a>
          <div class="contact-meta-row">
            {row_html}
          </div>
        </div>
      </div>
    </section>"""


# --------------------------------------------------------------------------- whole pages

def page_urls(profile):
    if profile.get("public"):
        return "", BASE_URL, BASE_URL + "assets/img/og-portfolio.jpg"
    folder = f"p/{profile['slug']}/"
    return "../../", BASE_URL + folder, BASE_URL + folder + "preview.jpg"


def cv_href(profile):
    return profile["cv"]["href"] if profile.get("public") else profile["cv"]["file"]


def build_home(profile, shared):
    root, home_url, og_image = page_urls(profile)
    person = shared["person"]
    cv = cv_href(profile)
    cv_file = profile["cv"].get("file", "Ishak-Seddiki-CV.pdf")
    public = profile.get("public")

    order = ["work", "capabilities"] + (["focus"] if profile.get("focus") else []) + ["experience", "credentials", "about", "contact"]
    num = {name: i + 1 for i, name in enumerate(order)}

    nav = [("#work", "Work"), ("#capabilities", profile["capabilities"]["nav"])]
    if profile.get("focus"):
        nav.append(("#research", profile["focus"]["nav"]))
    nav += [("#experience", "Experience"), ("#credentials", "Credentials")]
    if public:
        nav.append(("#about", "About"))
    nav.append(("#contact", "Contact"))

    secondary = f'<a class="button button-ghost" href="{cv}" download="{cv_file}">Download CV</a>'

    view_cv = f'<a href="{cv}" target="_blank" rel="noopener">{"CV" if public else "View CV"} ↗</a>'
    about_links = [view_cv,
                   f'<a href="{person["linkedin"]}" target="_blank" rel="noopener">LinkedIn ↗</a>',
                   f'<a href="mailto:{person["email"]}">Email ↗</a>']
    contact_cv = [f'<a href="{cv}" target="_blank" rel="noopener">Open CV ↗</a>',
                  f'<a href="{cv}" download="{cv_file}">Download CV ↓</a>']

    sections = [f"""    <section class="section-shell section-block" id="work" aria-labelledby="work-title">
      <div class="section-heading reveal">
        <div>
          {marker(num["work"])}
          <h2 id="work-title">{h(profile["work"]["title"])}</h2>
        </div>
      </div>

      <div class="featured-grid" id="featuredProjects"></div>

      <div class="folder-filters" id="folderFilters" role="group" aria-label="Project filters"></div>

      <div class="project-grid" id="projectGrid"></div>
    </section>""", capabilities(profile["capabilities"], num["capabilities"])]
    if profile.get("focus"):
        sections.append(focus(profile["focus"], num["focus"]))
    sections += [experience(profile["experience"], shared, num["experience"]),
                 credentials(profile["credentials"], shared, num["credentials"]),
                 about(profile["about"], num["about"], about_links).replace("{root}", root),
                 contact(profile["contact"], person, num["contact"], contact_cv)]

    config_script = "" if public else '\n  <script src="portfolio.config.js"></script>'
    meta = profile["meta"]
    return f"""{head(profile, root=root, title=meta["title"], description=meta["description"], og_title=meta["ogTitle"],
            og_description=meta["ogDescription"], page_url=home_url, og_image=og_image,
            styles=["styles.css", "components/ui/glass-folder.css", "components/ui/arc-gallery.css"])}
<body>
  <a class="skip-link" href="#work">Skip to projects</a>
  <div class="cursor-glow" aria-hidden="true"></div>

{header(nav, cv, "#top")}

  <main>
    <section class="hero hero-spotlight section-shell" aria-labelledby="hero-title">
      <div class="hero-copy reveal">
        <h1 id="hero-title"><span>ISHAK</span> <em>SEDDIKI</em></h1>
        <p class="hero-title">{h(profile["hero"]["title"])}</p>
        <p class="hero-role">{h(profile["hero"]["lead"])}</p>
        <div class="hero-actions">
          <a class="button button-primary" href="#work">Explore selected work</a>
          {secondary}
        </div>
      </div>
      <div class="hero-visual reveal" data-delay="1">
        <div class="portrait-wrap">
          <img src="{root}assets/img/portrait.webp" alt="Portrait of Ishak Seddiki" width="633" height="580" fetchpriority="high" />
        </div>
      </div>
    </section>

{ribbon(profile["ribbon"])}

{(chr(10) + chr(10)).join(sections)}
  </main>

{FOOTER}

  <script src="{root}data/projects.js"></script>{config_script}
  <script src="{root}portfolio.js"></script>
  <script src="{root}components/ui/glass-folder.js"></script>
  <script src="{root}components/ui/arc-gallery.js"></script>
  <script>
    // Opened straight from disk: load embedded gallery pictures, which WebGL may read there.
    if (location.protocol === 'file:') document.write('<script src="{root}data/project-thumbs.js"><\\/script>');
  </script>
  <script src="{root}app.js"></script>
</body>
</html>
"""


def build_case_page(profile):
    root, home_url, og_image = page_urls(profile)
    cv = cv_href(profile)
    meta = profile["meta"]
    nav = [("index.html#work", "Work"), ("index.html#capabilities", profile["capabilities"]["nav"])]
    if profile.get("focus"):
        nav.append(("index.html#research", profile["focus"]["nav"]))
    nav += [("index.html#experience", "Experience"), ("index.html#credentials", "Credentials")]
    if profile.get("public"):
        nav.append(("index.html#about", "About"))
    nav.append(("index.html#contact", "Contact"))
    config_script = "" if profile.get("public") else '\n  <script src="portfolio.config.js" defer></script>'
    return f"""{head(profile, root=root, title=meta["caseTitle"], description=meta["caseDescription"], og_title=meta["ogTitle"],
            og_description=meta["ogDescription"], page_url=home_url + "project.html", og_image=og_image,
            styles=["styles.css", "project.css"])}
<body>
  <a class="skip-link" href="#project">Skip to case study</a>
  <div class="cursor-glow" aria-hidden="true"></div>

{header(nav, cv, "index.html")}

  <main id="project" class="section-shell case-main" tabindex="-1"></main>

{FOOTER}

  <script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js" defer></script>
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js" defer></script>
  <script src="{root}data/projects.js" defer></script>{config_script}
  <script src="{root}portfolio.js" defer></script>
  <script src="{root}charts.js" defer></script>
  <script src="{root}site.js" defer></script>
  <script src="{root}project.js" defer></script>
</body>
</html>
"""


def build_config(profile, known_ids):
    entries = []
    for entry in profile["projects"]:
        if entry["id"] not in known_ids:
            sys.exit(f"{profile['_file']}: unknown project id {entry['id']!r}")
        overrides = {k: v for k, v in entry.items() if k != "id"}
        entries.append({"id": entry["id"], **({"overrides": overrides} if overrides else {})})
    config = {
        "root": "../../",
        "projects": entries,
        "featured": profile.get("featured", []),
        "folders": profile.get("folders", []),
    }
    body = json.dumps(config, ensure_ascii=False, indent=2)
    return ("/* This portfolio's projects, their order and descriptions, and its folders.\n"
            "   Generated by scripts/build_portfolios.py from portfolios/" + profile["_file"] + " — edit that file. */\n"
            f"window.PORTFOLIO_CONFIG = {body};\n")


# One project on its own page, for sharing (LinkedIn): nothing on it links to a portfolio.
STANDALONE = {
    "folder": "co2-battery",
    "project": "co2-battery",
    "title": "Technical Study and Performance Assessment of a CO₂ Battery",
    "description": "A CO₂ Battery for the 20 MWp solar plant in Adrar, Algeria: charging and discharging cycles, "
                   "basalt heat store, CO₂ lines and P&ID.",
    "picture": "assets/img/showcase/co2-battery-v2.jpg",
}


def build_standalone(page):
    url = f"{BASE_URL}{page['folder']}/"
    config = json.dumps({"root": "../", "standalone": page["project"], "projects": [{"id": page["project"]}]})
    return f"""{head({"public": False}, root="../", title=page["title"], description=page["description"], og_title=page["title"],
            og_description=page["description"], page_url=url, og_image=url + "preview.jpg",
            styles=["styles.css", "project.css"])}
<body>
  <a class="skip-link" href="#project">Skip to case study</a>
  <div class="cursor-glow" aria-hidden="true"></div>

  <main id="project" class="section-shell case-main" tabindex="-1"></main>

{FOOTER}

  <script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js" defer></script>
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js" defer></script>
  <script>window.PORTFOLIO_CONFIG = {config};</script>
  <script src="../data/projects.js" defer></script>
  <script src="../portfolio.js" defer></script>
  <script src="../charts.js" defer></script>
  <script src="../site.js" defer></script>
  <script src="../project.js" defer></script>
</body>
</html>
"""


def build_standalone_preview(page, out_path):
    """The project film's opening picture, cut to the 1200×630 link-preview size."""
    try:
        from PIL import Image, ImageOps
    except ImportError:
        print("  Pillow is not installed: link-preview picture skipped")
        return
    img = Image.open(ROOT / page["picture"]).convert("RGB")
    ImageOps.fit(img, (1200, 630), Image.LANCZOS).save(out_path, "JPEG", quality=88, optimize=True)


NOT_FOUND = """<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex, nofollow" />
  <title>Page not found</title>
  <style>
    :root { color-scheme: light; }
    body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #F4F7FB; color: #142B45;
      font-family: Inter, ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
    main { max-width: 560px; padding: 40px 28px; }
    .code { color: #2159B5; font-size: 14px; font-weight: 800; letter-spacing: .14em; }
    h1 { margin: 14px 0 0; font-size: clamp(34px, 6vw, 54px); line-height: 1; letter-spacing: -.05em; }
    p { margin: 18px 0 0; color: #4C6279; font-size: 17px; line-height: 1.6; }
    a { display: inline-block; margin-top: 28px; padding: 14px 22px; border-radius: 999px; background: #2159B5; color: #fff;
      font-weight: 700; text-decoration: none; }
    a[hidden] { display: none; }
  </style>
</head>
<body>
  <main>
    <div class="code">404</div>
    <h1>This page does not exist.</h1>
    <p>The address may be mistyped, or the page may have moved.</p>
    <a id="home" href="/" hidden>Go to the home page</a>
  </main>
  <script>
    // Offer a way home only outside the unlisted /p/ area, so a wrong unlisted link reveals nothing.
    (function () {
      var path = location.pathname;
      if (path.indexOf('/p/') !== -1) return;
      var link = document.getElementById('home');
      var first = path.split('/')[1];
      link.href = /\\.github\\.io$/.test(location.hostname) && first ? '/' + first + '/' : '/';
      link.hidden = false;
    })();
  </script>
</body>
</html>
"""


def build_sitemap(project_ids):
    urls = [BASE_URL] + [f"{BASE_URL}project.html?id={pid}" for pid in project_ids]
    body = "\n".join(f"  <url><loc>{escape(u)}</loc></url>" for u in urls)
    return f"""<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
{body}
</urlset>
"""


def build_preview(profile, out_path):
    """A 1200×630 link-preview picture: name, headline and portrait, in the site's colours."""
    try:
        from PIL import Image, ImageDraw, ImageFont
    except ImportError:
        print("  Pillow is not installed: link-preview picture skipped")
        return
    W, H = 1200, 630
    img = Image.new("RGB", (W, H), "#F4F7FB")
    d = ImageDraw.Draw(img)
    for x in range(0, W, 48):
        d.line([(x, 0), (x, H)], fill="#E6EDF6")
    for y in range(0, H, 48):
        d.line([(0, y), (W, y)], fill="#E6EDF6")
    # The portrait fills a 420 px column on the right; the text keeps to the left 640 px.
    portrait = Image.open(ROOT / "assets/img/portrait.webp").convert("RGB")
    pw, ph = 420, H
    scale = ph / portrait.height
    portrait = portrait.resize((round(portrait.width * scale), ph), Image.LANCZOS)
    left = (portrait.width - pw) // 2
    img.paste(portrait.crop((left, 0, left + pw, ph)), (W - pw, 0))
    fonts = Path("C:/Windows/Fonts")

    def font(name, size, fallback="DejaVuSans-Bold.ttf"):
        for candidate in (fonts / name, Path(fallback)):
            try:
                return ImageFont.truetype(str(candidate), size)
            except OSError:
                continue
        return ImageFont.load_default()

    bold, regular = font("segoeuib.ttf", 92), font("segoeui.ttf", 30)
    small = font("segoeuib.ttf", 22)
    d.text((72, 92), "ISHAK", font=bold, fill="#142B45")
    d.text((72, 190), "SEDDIKI", font=bold, fill="#2159B5")
    d.rectangle([72, 318, 160, 322], fill="#118279")
    headline = profile["meta"]["headline"]
    size = 40
    while size > 26 and d.textlength(headline, font=font("segoeuib.ttf", size)) > 640:
        size -= 2
    d.text((72, 346), headline, font=font("segoeuib.ttf", size), fill="#142B45")
    words, lines, line = profile["meta"]["ogDescription"].split(), [], ""
    for w in words:
        trial = (line + " " + w).strip()
        if d.textlength(trial, font=regular) > 620:
            lines.append(line)
            line = w
        else:
            line = trial
    lines.append(line)
    for i, text in enumerate(lines[:4]):
        d.text((72, 410 + i * 38), text, font=regular, fill="#4C6279")
    d.text((72, 578), "PORTFOLIO", font=small, fill="#2159B5")
    img.save(out_path, "JPEG", quality=88, optimize=True)


def build_private_links(profiles):
    lines = ["# Unlisted portfolio links (private)", "",
             "This file is git-ignored and is not part of the website. Do not commit or publish it.", "",
             "| Portfolio | Link | CV served |", "| --- | --- | --- |"]
    for p in profiles:
        if p.get("public"):
            lines.append(f"| Main (public) | {BASE_URL} | {p['cv']['href']} |")
        else:
            lines.append(f"| {p['meta']['headline']} | {BASE_URL}p/{p['slug']}/ | {p['cv']['file']} |")
    lines += ["", "Anyone who has a link can open and share it: unlisted is not the same as password-protected.",
              "The repository on GitHub is public, so the p/ folder names can be seen there.", ""]
    return "\n".join(lines)


def main():
    shared, profiles = load_profiles()
    projects_src = (ROOT / "data/projects.js").read_text(encoding="utf-8")
    projects = json.loads(projects_src[projects_src.index("["): projects_src.rindex("]") + 1])
    known_ids = {p["id"] for p in projects}

    p_dir = ROOT / "p"
    expected = {p["slug"] for p in profiles if not p.get("public")}
    if p_dir.exists():
        for old in p_dir.iterdir():
            if old.is_dir() and old.name not in expected:
                print(f"  note: p/{old.name}/ is not in any portfolio file any more; delete it by hand if it is retired")

    for profile in profiles:
        if profile.get("public"):
            out = ROOT
        else:
            out = p_dir / profile["slug"]
            out.mkdir(parents=True, exist_ok=True)
            (out / "portfolio.config.js").write_text(build_config(profile, known_ids), encoding="utf-8")
            shutil.copyfile(ROOT / profile["cv"]["source"], out / profile["cv"]["file"])
        (out / "index.html").write_text(build_home(profile, shared), encoding="utf-8")
        (out / "project.html").write_text(build_case_page(profile), encoding="utf-8")
        preview = ROOT / "assets/img/og-portfolio.jpg" if profile.get("public") else out / "preview.jpg"
        build_preview(profile, preview)
        where = "/" if profile.get("public") else f"/p/{profile['slug']}/"
        print(f"  built {profile['meta']['headline']:<36} {where}")

    alone = ROOT / STANDALONE["folder"]
    alone.mkdir(exist_ok=True)
    (alone / "index.html").write_text(build_standalone(STANDALONE), encoding="utf-8")
    build_standalone_preview(STANDALONE, alone / "preview.jpg")
    print(f"  built {'CO₂ Battery project alone':<36} /{STANDALONE['folder']}/")

    (ROOT / "sitemap.xml").write_text(build_sitemap([p["id"] for p in projects]), encoding="utf-8")
    (ROOT / "404.html").write_text(NOT_FOUND, encoding="utf-8")
    private = ROOT / "private"
    private.mkdir(exist_ok=True)
    (private / "PORTFOLIO-LINKS.md").write_text(build_private_links(profiles), encoding="utf-8")
    print("  wrote sitemap.xml, 404.html and private/PORTFOLIO-LINKS.md")


if __name__ == "__main__":
    main()
