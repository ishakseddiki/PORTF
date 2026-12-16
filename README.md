# Ishak Seddiki — Chemical Engineering & R&D Portfolio

A static, host-ready engineering portfolio created from Ishak Seddiki's supplied project descriptions, project media, portrait and CV.

## Four portfolios from one site

The site holds the public main portfolio and three unlisted portfolios (AI and Machine
Learning Engineer, Chemical Process Engineer, Chemical R&D Engineer), each with its own
address, CV, texts and project selection, and no links between them. `index.html`,
`project.html` and the `p/` folders are generated from `portfolios/*.json` by
`python scripts/build_portfolios.py`. See [docs/PORTFOLIOS.md](docs/PORTFOLIOS.md) for how to
update them and add another one. The unlisted links are kept only on your computer, in
`private/PORTFOLIO-LINKS.md`.

## Portfolio contents

- `index.html` + `app.js` + `styles.css`: the original home page design, with
  featured projects, glass-folder filters (`components/ui/glass-folder.*`) and
  the projects in two compact rows of a curved WebGL gallery
  (`components/ui/arc-gallery.*`). A folder swaps both rows to that domain's
  projects, split between the rows so none shows twice. Each panel opens its
  project page, whose "Back to projects" button returns to the same folder, row
  positions and page position. Where WebGL can't run, the original card grid
  shows instead. Opened straight from disk (`file://`), browsers block WebGL
  from reading picture files, so the gallery uses the embedded copies in
  `data/project-thumbs.js`; rebuild them with
  `python scripts/make_project_thumbs.py` after changing a project picture.
- `project.html` + `project.js` + `project.css`: one page per project
  (`project.html?id=refinery`) in the same design. Each page has the project film,
  key figures, method, charts and diagrams, results, the software recording and
  the limits of each model.
- `data/projects.js`: all project content in one place. Add or edit a project here.
- `charts.js`: bar charts, model comparisons, target ranges, process-flow
  diagrams, equation blocks and tables, animated with GSAP ScrollTrigger (loaded
  from jsDelivr; the pages work without it).
- `assets/video/showcase/`: a 30 s, 1920×1080 film for each of the 15 projects,
  with posters in `assets/img/showcase/`. Nine films come from the per-project Remotion projects
  (`*-video/`). The other six (refinery, methane–CO₂, CO₂ corrosion,
  hydrodealkylation, heat exchanger, Solarinc) come from `portfolio-videos/`, a shared Remotion + Three.js project with one composition
  per film. The films use only figures from `data/projects.js`. Any chart without
  documented data carries an "illustrative" label.
- No framework, package manager or build step.

## Project content sources

The case studies are edited from the supplied project descriptions. Results retain
their documented evaluation scope; proposed work is listed under next development.

| Case study | Supplied description |
| --- | --- |
| Integrated refinery | `re.docx` |
| Zeolite synthesis | `zeo.docx` |
| Baffled heat exchanger | `exch.docx` |
| Organic solubility | `so.docx` |
| VCM production | `vinyl.docx` |
| CO₂ corrosion | `corr.docx` |
| Oil degradation | `oil.docx` |
| Distillation prediction | `distt.docx` |
| Toluene hydrodealkylation | `alky.docx` |
| Methane–CO₂ conversion | `reactor.docx` |
| CO₂ Battery | `CO2.docx` |
| Solarinc | `Solarinc.docx` |
| Hydrocracking, methane decomposition, corrosion inhibition | `Ishak_Seddiki_CV.pdf` (Dec 2026) |

The hydrocracking conversion and yields (78.94%; 36.77 / 26.52 / 1.43 wt%) are documented
Aspen HYSYS simulation results supplied with the hydrocracking film brief (December 2026).

The refinery demo in `assets/video/integrated-refinery.mp4` is the supplied
`refnry.mp4` recording (approximately 25 seconds, 3840×2160). It is remuxed for
progressive playback without re-encoding its video or audio. Its poster is taken
from the new recording. The hydrodealkylation cover is taken from its existing
COMSOL demo to match the corrected reaction description.

The original Word documents and source videos remain local references and are
excluded from Git; the website runs from its HTML, CSS, JavaScript and `assets/`.

## Contact

- **Name:** Ishak Seddiki
- **Role:** Chemical Engineer / Chemical R&D & Process Engineer
- **Location:** Blida, Algeria
- **Email:** seddikiishak298@gmail.com
- **Phone:** +213 697 475 496
- **LinkedIn:** linkedin.com/in/ishak-seddiki-920243305/

## Run locally

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Hosting

The portfolio is automatically deployed from `main` with GitHub Actions:

https://ishakseddiki.github.io/Portfolio/
