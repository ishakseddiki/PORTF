# Ishak Seddiki — Chemical Engineering & R&D Portfolio

A static, host-ready engineering portfolio created from Ishak Seddiki's supplied project descriptions, project media, portrait and CV.

## Portfolio contents

- Responsive engineering portfolio with project filtering, reveal interactions and detailed modal case studies.
- **12 engineering case studies** spanning process simulation, COMSOL multiphysics, scientific machine learning, materials informatics, renewable energy and long-duration energy storage.
- Expanded descriptions for every project: project overview, engineering challenge, methodology/workflow, engineering configuration, key results, software/deliverables, validation notes and next-development steps.
- New **CO₂ Battery & Packed-Bed Thermal Energy Storage** case study using the supplied plant image and detailed CO₂ Battery project document.
- Local project images and seven web-optimized demo videos.
- CV-grounded Ishak Seddiki profile, Sonatrach experience, education and contact information.
- Downloadable Ishak Seddiki CV.
- No framework, package manager or build step required.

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
