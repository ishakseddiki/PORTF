# Validation report: multi-portfolio build (16 Dec 2026)

Tested in headless Chrome, with the site served exactly as GitHub Pages serves it
(`https://ishakseddiki.github.io/Portfolio/`, folder addresses open their `index.html`, unknown
addresses return `404.html` with status 404). Each page was opened directly by its address, as
a visitor following a shared link or refreshing would.

| Check | Main | AI & ML | Chemical Process | Chemical R&D |
| --- | --- | --- | --- | --- |
| Opens directly by its address | ✓ | ✓ | ✓ | ✓ |
| Projects shown | 15 | 10 | 12 | 11 |
| Links leaving the portfolio (other than LinkedIn, email, phone) | none | none | none | none |
| Mentions of any unlisted address in the page | none | none | none | none |
| Logo, "Back to projects", Previous / Next stay inside the portfolio | ✓ | ✓ | ✓ | ✓ |
| A project outside the portfolio shows "not found", linking back to the same portfolio | ✓ | ✓ | ✓ | ✓ |
| CV link returns its own PDF (200, application/pdf) | ✓ | ✓ | ✓ | ✓ |
| `noindex, nofollow` on home and case pages | no (public) | ✓ | ✓ | ✓ |
| Own title, description, `og:` tags and preview picture (200) | ✓ | ✓ | ✓ | ✓ |
| No sideways scrolling at 1440, 820 and 390 px wide | ✓ | ✓ | ✓ | ✓ |
| Console errors | none | none | none | none |
| Opens from disk (file://) with the WebGL gallery | ✓ | ✓ | ✓ | ✓ |

Unknown addresses:

| Address | Result |
| --- | --- |
| A wrong `/p/<code>/` | 404, no link to any other page |
| `/nothing-here` | 404, link to the main portfolio |
| `/portfolios/…json`, `/private/…` | 404: the deployment workflow publishes neither folder |

Other checks: JavaScript syntax of every script; `sitemap.xml` lists only the main portfolio's
16 pages; `index.html`, `project.html`, `sitemap.xml` and the shared scripts contain no `/p/`
address.

Not testable locally, to check after the first deployment:

- GitHub Pages adds the trailing slash itself when a `/p/<code>` link is opened without one.
- Link previews: paste each link into LinkedIn's Post Inspector
  (linkedin.com/post-inspector) to see the preview and refresh LinkedIn's cache.
- The GSAP animations on case-study pages load from jsDelivr, which the offline test could not
  reach; the pages are complete without them.

Known limits (see docs/PORTFOLIOS.md): GitHub Pages cannot send `X-Robots-Tag`; the GitHub
repository is public, so the `p/` folder names are visible there; an unlisted link is not a
password.
