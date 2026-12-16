/*
 * Project content shared by the home page (app.js) and the project pages
 * (project.js). The first twelve entries are the original case studies,
 * unchanged; 13–15 come from the December 2026 CV.
 *
 * trailer: 30 s showcase film (assets/video/showcase); video: software recording.
 * visuals: chart and diagram specs drawn by charts.js.
 */
window.PROJECTS = [
  {
    "id": "refinery",
    "number": "01",
    "title": "Integrated Petroleum Refinery Simulation",
    "subtitle": "Aspen HYSYS V11 refinery model linking Basrah Medium crude preparation, CDU/VDU separation, conversion, gasoline upgrading and hydrogen production at 450.7 t/h crude throughput.",
    "category": "process",
    "filters": [
      "process"
    ],
    "tags": [
      "Aspen HYSYS V11",
      "Refinery",
      "Process Integration",
      "Crude Assay"
    ],
    "image": "assets/img/refinery-hero.webp",
    "poster": "assets/img/refinery-poster.jpg?v=20261206",
    "video": "assets/video/integrated-refinery.mp4?v=20261206",
    "featured": true,
    "metrics": [
      [
        "450.7 t/h",
        "Crude feed"
      ],
      [
        "≈108",
        "Reformate RON"
      ],
      [
        "4,095 Sm³/h",
        "Net H₂ production"
      ]
    ],
    "overview": "I developed an integrated Aspen HYSYS V11 refinery flowsheet covering crude characterization, atmospheric and vacuum distillation, hydrocracking, FCC, visbreaking, naphtha hydrotreating, catalytic reforming, light-naphtha isomerization and alkylation. Upstream products feed downstream units, allowing material flows, product quality and hydrogen integration to be examined within one refinery architecture.",
    "challenge": "Connecting refinery units requires consistent petroleum fractions, component-to-lump transitions, reaction sets and operating conditions. The main challenge was to preserve these relationships across separation and conversion sections while identifying settings that still require engineering validation.",
    "build": "I characterized Basrah Medium crude, built crude preheating and water-conditioning operations, and connected the CDU and VDU to catalytic and thermal upgrading sections. I also modelled naphtha treatment and gasoline-component production, including the reformer as an internal hydrogen source.",
    "outcome": "The documented case processes approximately 450.7 t/h of crude. Recorded section results include about 77.6 wt% hydrocracker conversion, reformate RON near 108 and net reformer hydrogen production of approximately 4,095 Sm³/h. These are simulation results for the recorded settings; refinery-wide yields remain subject to component-mapping and balance checks.",
    "methodology": [
      "Generated petroleum pseudo-components from the Basrah Medium crude assay and conditioned the feed before the CDU.",
      "Modelled atmospheric separation with side stripping, then routed atmospheric residue to deep-vacuum fractionation.",
      "Connected hydrocracking, FCC and visbreaking to represent heavy-feed conversion and residue upgrading.",
      "Added NHT, reforming, isomerization and alkylation to study naphtha treatment, gasoline components and hydrogen generation.",
      "Reviewed stream connectivity, operating conditions, product properties and refinery-transition warnings."
    ],
    "engineering": [
      "CDU: approximately 450,700 kg/h crude at 343.3 °C; recorded cuts include 67.0 t/h naphtha, 39.4 t/h kerosene, 42.8 t/h diesel, 12.9 t/h AGO and 287.2 t/h atmospheric bottoms.",
      "VDU: approximately 404.4 °C feed temperature; displayed top/bottom pressures of −0.947/−0.931 bar(g).",
      "Hydrocracker: two reactors with approximately two and three catalyst beds; bed inlets near 371 °C and selected outlets near 410 °C.",
      "FCC: approximately 20.8 t/h feed and a recorded regenerator dense-bed temperature near 745.6 °C.",
      "Reformer: WABT near 495 °C, C5+ liquid yield near 73.15 wt% and hydrogen yield near 2.36 wt%."
    ],
    "results": [
      "Hydrocracker conversion: approximately 77.6 wt%; the configured boiling-cut basis must accompany interpretation.",
      "Reformate RON: approximately 108; net reformer hydrogen: approximately 4,095 Sm³/h.",
      "NHT: simulated sulfur decreased from approximately 98.99 ppmw toward near-zero under the recorded settings.",
      "Alkylation: recorded RON/MON of approximately 87.3/85.8, with cooling required as the reactor temperature rises from about 18.5 to 30 °C.",
      "The connected flowsheet provides a basis for subsequent energy integration, hydrogen-network analysis and optimization."
    ],
    "tools": [
      "Aspen HYSYS V11",
      "Crude-assay characterization",
      "Refinery reactor models",
      "Distillation and recycle",
      "Material and energy balances"
    ],
    "future": "Complete stream and energy-balance reconciliation, petroleum-lump transitions, reaction-set checks and pressure verification before optimization. Further development can add utility and hydrogen networks, sour-stream treatment, final blending, economics and Python-based sensitivity studies.",
    "note": "Several sections converged, but petroleum-lump mapping and a two-phase calculation warning remain validation items. The displayed NHT and isomerization pressures, around 0.41–0.42 bar(g), also require verification. The hydrogen figure is reformer output, not a validated refinery-wide hydrogen surplus.",
    "videoFit": "contain",
    "visuals": [
      {
        "type": "flow",
        "title": "How the units connect",
        "columns": [
          [
            "Crude assay",
            "Preheat and desalting"
          ],
          [
            "Atmospheric column (CDU)"
          ],
          [
            "Vacuum column (VDU)",
            "Naphtha hydrotreater"
          ],
          [
            "Hydrocracker",
            "FCC",
            "Visbreaker",
            "Reformer",
            "Isomerization"
          ],
          [
            "Alkylation",
            "Gasoline components",
            "Hydrogen to consumers"
          ]
        ],
        "caption": "Heavy cuts go to conversion; naphtha goes through hydrotreating to reforming and isomerization, and the reformer’s hydrogen returns to the hydroprocessing units."
      },
      {
        "type": "bars",
        "title": "Atmospheric column product cuts",
        "unit": "t/h",
        "data": [
          [
            "Naphtha",
            67
          ],
          [
            "Kerosene",
            39.4
          ],
          [
            "Diesel",
            42.8
          ],
          [
            "Atmospheric gas oil",
            12.9
          ],
          [
            "Atmospheric residue",
            287.2
          ]
        ],
        "caption": "Recorded CDU product rates for 450.7 t/h of Basrah Medium crude. Most of the barrel leaves as residue, which is why the vacuum and conversion sections matter."
      }
    ],
    "trailer": "assets/video/showcase/refinery.mp4",
    "trailerPoster": "assets/img/showcase/refinery.jpg"
  },
  {
    "id": "zeolite",
    "number": "02",
    "title": "AI-Driven Zeolite Synthesis Prediction",
    "subtitle": "Materials-informatics workflow predicting zeolite framework class from precursor-gel composition, hydrothermal conditions and OSDA molecular descriptors, with unsuccessful records retained as a separate class.",
    "category": "ai",
    "filters": [
      "ai",
      "materials"
    ],
    "tags": [
      "Materials Informatics",
      "XGBoost",
      "SMILES",
      "Multiclass Classification"
    ],
    "image": "assets/img/zeolite-hero.webp",
    "caseImage": "assets/img/zeolite-performance.svg",
    "caseImageAlt": "ZeoSyn model-performance comparison and top ten framework-class distribution",
    "caseImageCaption": "Model comparison and dataset context: XGBoost reached 0.76 accuracy and 0.76 weighted F1, while the class distribution shows a large failed-synthesis group and substantial framework imbalance.",
    "featured": true,
    "metrics": [
      [
        "0.76",
        "XGBoost accuracy"
      ],
      [
        "0.76",
        "Weighted F1"
      ],
      [
        "0.63",
        "RF macro recall"
      ]
    ],
    "overview": "I developed a multiclass machine-learning workflow to predict the zeolite framework associated with a hydrothermal synthesis recipe. The input space combines gel chemistry, crystallization conditions and molecular information about the organic structure-directing agent (OSDA), supporting computational prioritization of candidate experiments.",
    "challenge": "Historical synthesis records are incomplete and heterogeneous, and framework classes have unequal representation. The task was to construct a useful common feature space while retaining information from records without an assigned framework.",
    "build": "I selected informative synthesis routes, represented OSDAs using SMILES-derived descriptors, integrated composition and operating variables, applied feature selection and iterative imputation, and compared DNN, Random Forest and XGBoost classifiers.",
    "outcome": "XGBoost achieved the highest reported overall accuracy and weighted F1, both 0.76. Random Forest achieved the highest macro recall, 0.63. The comparison shows why overall classification performance and recovery of less frequent classes should be considered together.",
    "methodology": [
      "Retained experiments with usable OSDA/SMILES information or sufficiently complete synthesis conditions, including routes without an OSDA.",
      "Combined OSDA descriptors with gel ratios such as Si/Al, Na⁺/Si, OSDA/Si and H₂O/Si, plus crystallization temperature and time.",
      "Selected informative variables and used iterative imputation to complete missing predictor values.",
      "Used the reported Code1 framework as the target; records without an assigned framework were labelled Failed in the source workflow.",
      "Compared three classifiers using accuracy and macro/weighted precision, recall and F1."
    ],
    "engineering": [
      "Inputs combine chemical composition, hydrothermal conditions and OSDA molecular characteristics.",
      "Correlation heatmaps and normalized boxplots were used to inspect redundancy, variable ranges and heterogeneous distributions.",
      "Macro metrics give equal importance to each class; weighted metrics reflect the observed class distribution.",
      "The supplied report does not specify the DNN architecture, training hyperparameters or data-split protocol."
    ],
    "results": [
      "DNN: accuracy 0.61; macro precision/recall/F1 of 0.49/0.56/0.50; weighted F1 0.59.",
      "Random Forest: accuracy 0.73; macro precision/recall/F1 of 0.60/0.63/0.59; weighted F1 0.73.",
      "XGBoost: accuracy 0.76; macro precision/recall/F1 of 0.64/0.59/0.60; weighted F1 0.76."
    ],
    "tools": [
      "Python",
      "XGBoost",
      "Random Forest",
      "Deep Neural Network",
      "SMILES / molecular descriptors",
      "Iterative imputation"
    ],
    "future": "Document the split and preprocessing protocol, audit the Failed labels, and evaluate class-wise performance on independent synthesis records before extending the workflow to uncertainty-aware ranking or active learning.",
    "note": "Failed is the source dataset’s label for missing framework assignments; those labels need checking before every unassigned record is interpreted as a confirmed experimental failure. The reported scores describe the documented model comparison.",
    "visuals": [
      {
        "type": "grouped",
        "title": "Model comparison",
        "series": [
          "Accuracy",
          "Macro F1",
          "Weighted F1"
        ],
        "groups": [
          [
            "DNN",
            [
              0.61,
              0.5,
              0.59
            ]
          ],
          [
            "Random Forest",
            [
              0.73,
              0.59,
              0.73
            ]
          ],
          [
            "XGBoost",
            [
              0.76,
              0.6,
              0.76
            ]
          ]
        ],
        "max": 1,
        "caption": "Tree ensembles outperform the neural network on this tabular data. Macro F1 stays lower for every model because rare frameworks are harder to recover."
      },
      {
        "type": "figure",
        "src": "assets/img/zeolite-performance.svg",
        "alt": "Model performance comparison and framework class distribution",
        "caption": "Class distribution: a large Failed group and a long tail of rare frameworks."
      }
    ],
    "trailer": "assets/video/showcase/zeolite.mp4",
    "trailerPoster": "assets/img/showcase/zeolite.jpg"
  },
  {
    "id": "exchanger",
    "number": "03",
    "title": "3D CFD & Thermal Analysis of a Baffled Heat Exchanger",
    "subtitle": "Steady-state COMSOL study coupling k–ε turbulent flow and heat transfer in a baffled shell-and-tube exchanger, with thin-layer wall resistance and near-wall diagnostics.",
    "category": "multiphysics",
    "filters": [
      "multiphysics"
    ],
    "tags": [
      "COMSOL",
      "CFD",
      "Heat Transfer",
      "k–ε"
    ],
    "image": "assets/img/exchanger-hero.webp",
    "poster": "assets/img/exchanger-poster.jpg",
    "video": "assets/video/heat-exchanger-cfd.mp4",
    "featured": false,
    "metrics": [
      [
        "80 °C",
        "Hot-water inlet"
      ],
      [
        "5 °C",
        "Cold-air inlet"
      ],
      [
        "≈10.5 Pa",
        "Shell-side ΔP"
      ]
    ],
    "overview": "I built a three-dimensional COMSOL model to investigate flow distribution and heat transfer in a baffled shell-and-tube exchanger. The study follows the interaction between hot water, cold shell-side air and steel heat-transfer surfaces, including the influence of baffles on mixing and hydraulic resistance.",
    "challenge": "Redirecting air across the tube bundle improves contact with heat-transfer surfaces but also creates pressure losses, wakes and low-velocity regions. The model examines this thermal–hydraulic trade-off and the near-wall treatment needed to interpret the solution.",
    "build": "I defined the geometry and named domain/boundary selections, assigned water, air and AISI 4340 steel properties, and coupled Turbulent Flow k–ε with Heat Transfer in Fluids through Nonisothermal Flow. Thin Layer features represent wall thermal resistance, while local refinement and boundary-layer meshing support the stationary solution.",
    "outcome": "The displayed case shows shell-side acceleration to roughly 1.2–1.3 m/s and a pressure difference near 10.5 Pa. Temperature-coloured streamlines show air warming from 5 °C into the mid-teen °C range in parts of the flow path. These are local simulation observations, rather than a measured outlet temperature or a validated overall exchanger rating.",
    "methodology": [
      "Created the shell, tube bundle, nozzles and baffles, with explicit fluid, inlet, outlet, wall and symmetry selections.",
      "Assigned fluid properties and steel-wall thermal resistance using the Thin Layer representation.",
      "Coupled velocity and temperature fields through the Nonisothermal Flow multiphysics interface.",
      "Used free tetrahedra, local/corner refinement and boundary-layer elements; symmetry and mirrored results reduced the computational domain.",
      "Solved a stationary study and inspected velocity, pressure, temperature, wall resolution and wall lift-off."
    ],
    "engineering": [
      "Hot-water inlet: 80 °C and approximately 0.1 m/s.",
      "Shell-side air inlet: 5 °C and approximately 1 m/s; inlet temperature difference: 75 K.",
      "Thermal pathway: water convection → steel-wall resistance → air convection.",
      "The stationary model describes steady operation; start-up and shutdown are outside its scope.",
      "Wall lift-off is a turbulence wall-treatment diagnostic, not structural movement."
    ],
    "results": [
      "Local shell-side velocity: approximately 1.2–1.3 m/s in restricted passages.",
      "Displayed shell-side pressure difference: approximately 10.5 Pa.",
      "Combined temperature and streamline plots identify baffle-directed flow and progressive local air heating.",
      "The available report does not provide a completed mesh-independence study or numerical overall U/effectiveness results."
    ],
    "tools": [
      "COMSOL Multiphysics",
      "Turbulent Flow k–ε",
      "Heat Transfer in Fluids",
      "Nonisothermal Flow",
      "Thin Layer and boundary-layer meshing"
    ],
    "future": "Quantify heat duty, energy-balance closure, LMTD, overall U and effectiveness. Establish mesh independence and compare against exchanger correlations before assessing alternative baffle spacing, cuts and pumping-power penalties.",
    "note": "Thin-layer thermal resistance is used for the metallic walls; the model should not be presented as an explicitly meshed solid-wall simulation throughout. Reported temperatures and pressure differences belong to the displayed case.",
    "visuals": [
      {
        "type": "flow",
        "title": "Thermal path",
        "columns": [
          [
            "Hot water, 80 °C"
          ],
          [
            "Convection inside tubes"
          ],
          [
            "Steel wall (thin layer)"
          ],
          [
            "Convection to shell air"
          ],
          [
            "Air, 5 °C inlet"
          ]
        ]
      },
      {
        "type": "bars",
        "title": "Shell-side air velocity",
        "unit": "m/s",
        "data": [
          [
            "Inlet",
            1
          ],
          [
            "Restricted passages",
            1.3,
            "1.2–1.3"
          ]
        ],
        "caption": "Baffles accelerate the air by roughly a quarter in the narrow passages."
      }
    ],
    "trailer": "assets/video/showcase/exchanger.mp4",
    "trailerPoster": "assets/img/showcase/exchanger.jpg"
  },
  {
    "id": "solubility",
    "number": "04",
    "title": "Organic Solubility Prediction with Molecular ML",
    "subtitle": "RDKit descriptor-based regression across 54,273 BigSolDB measurements, comparing four models with an 80/20 train–test split, bootstrap uncertainty and an additional holdout evaluation.",
    "category": "ai",
    "filters": [
      "ai",
      "materials"
    ],
    "tags": [
      "RDKit",
      "BigSolDB",
      "MLP",
      "Uncertainty Quantification"
    ],
    "image": "assets/img/solubility-hero.webp",
    "metrics": [
      [
        "54,273",
        "Measurements"
      ],
      [
        "0.9122",
        "MLP test R²"
      ],
      [
        "0.00458",
        "External MAE"
      ]
    ],
    "overview": "I developed a cheminformatics workflow to predict organic-compound solubility from solute structure, solvent structure and temperature. The objective was to support solvent-selection and separation studies by screening combinations computationally before exhaustive experimental measurement.",
    "challenge": "Solubility reflects interacting molecular and thermal effects. The project needed chemical representations for both molecules, consistent record cleaning and model comparison that considered unseen-data performance and prediction dispersion.",
    "build": "I converted solute and solvent SMILES into seven RDKit descriptors per molecule, added temperature, removed invalid/incomplete records and compared MLP, Random Forest, XGBoost and Gaussian Process Regression. The selected MLP was also assessed using a bootstrap ensemble and an additional experimental holdout.",
    "outcome": "The MLP provided the best test performance among the compared configurations, with R² = 0.9122 and RMSE = 0.0303. Its reported uncertainty changed from 0.0114 in training to 0.0117 in testing, while the additional holdout produced MAE = 0.00458.",
    "methodology": [
      "Used BigSolDB records: 54,273 measurements, 830 compounds and 138 solvents over 243.15–403.15 K at atmospheric pressure.",
      "Calculated molecular weight, LogP, TPSA, H-bond donors/acceptors, aromatic rings and rotatable bonds for both solute and solvent.",
      "Combined the 14 descriptors with temperature to form 15 inputs; screened invalid SMILES and incomplete descriptor rows.",
      "Inspected normalized distributions, correlations and scatter plots, then used a random 80% training / 20% testing split.",
      "Benchmarked four regressors, estimated bootstrap-ensemble dispersion and evaluated the selected model on an additional holdout."
    ],
    "engineering": [
      "The target is the experimental solubility value supplied by the dataset.",
      "The feature representation captures molecular size, polarity, hydrophobicity, hydrogen bonding and flexibility.",
      "The random observation split evaluates held-out measurements; compound- or scaffold-wise transfer is a separate validation task.",
      "Bootstrap dispersion provides an uncertainty indicator; interval calibration was not established in the supplied description."
    ],
    "results": [
      "MLP: train/test R² = 0.9230/0.9122; train/test RMSE = 0.0291/0.0303.",
      "Random Forest: test R² = 0.8925 and RMSE = 0.0335.",
      "XGBoost: test R² = 0.8581 and RMSE = 0.0385; GPR: test R² = 0.2262 and RMSE = 0.0898.",
      "MLP train/test ensemble uncertainty: 0.0114/0.0117; additional holdout MAE: 0.00458."
    ],
    "tools": [
      "Python",
      "RDKit",
      "BigSolDB",
      "MLP",
      "Random Forest",
      "XGBoost",
      "Gaussian Process Regression",
      "Bootstrap UQ"
    ],
    "future": "Specify the target scale, holdout size and chemical overlap, then add compound/scaffold-wise evaluation and calibrated prediction intervals to assess extrapolation to new chemistry.",
    "note": "The source specifies an 80/20 random split but does not establish the solubility target’s units/transformation or the chemical independence of the additional holdout. Error magnitudes should be read on the reported target scale.",
    "visuals": [
      {
        "type": "bars",
        "title": "Test R² by model",
        "unit": "R²",
        "max": 1,
        "data": [
          [
            "MLP",
            0.9122
          ],
          [
            "Random Forest",
            0.8925
          ],
          [
            "XGBoost",
            0.8581
          ],
          [
            "Gaussian process",
            0.2262
          ]
        ],
        "caption": "The neural network leads; the Gaussian process does not scale to this dataset size and feature space."
      },
      {
        "type": "bars",
        "title": "Test RMSE by model",
        "unit": "RMSE",
        "data": [
          [
            "MLP",
            0.0303
          ],
          [
            "Random Forest",
            0.0335
          ],
          [
            "XGBoost",
            0.0385
          ],
          [
            "Gaussian process",
            0.0898
          ]
        ],
        "caption": "Lower is better."
      }
    ],
    "trailer": "assets/video/showcase/solubility.mp4",
    "trailerPoster": "assets/img/showcase/solubility.jpg"
  },
  {
    "id": "vcm",
    "number": "05",
    "title": "Integrated Vinyl Chloride Monomer Production",
    "subtitle": "Integrated Aspen HYSYS V11 flowsheet connecting direct chlorination, oxychlorination, EDC purification and cracking, with VCM recovery and three internal recycle systems.",
    "category": "process",
    "filters": [
      "process"
    ],
    "tags": [
      "Aspen HYSYS V11",
      "VCM",
      "Reaction + Separation",
      "Recycle"
    ],
    "image": "assets/img/vcm-hero.webp",
    "poster": "assets/img/vcm-poster.jpg",
    "video": "assets/video/vcm.mp4",
    "metrics": [
      [
        "45.2 t/h",
        "VCM product"
      ],
      [
        "3",
        "Major reaction routes"
      ],
      [
        "HCl + EDC",
        "Internal recycle"
      ]
    ],
    "overview": "I developed an integrated vinyl chloride monomer (VCM) process model in Aspen HYSYS V11. The flowsheet produces ethylene dichloride (EDC) through direct chlorination and oxychlorination, purifies and cracks the EDC, then recovers VCM while returning HCl and unconverted EDC to the process.",
    "challenge": "The reaction and separation sections are coupled through material recycles. HCl generated during cracking supplies oxychlorination, while recovered EDC returns upstream; these loops must converge together with feed conditioning, purification and product recovery.",
    "build": "I modelled feed mixing, compression, heating, the three reaction routes, EDC recovery, quenching, HCl separation and VCM/EDC purification. Three recycle operations connect EDC recovery, downstream EDC return and HCl return within the same flowsheet.",
    "outcome": "The documented converged case reports a final VCM product rate of approximately 45,170 kg/h (45.2 t/h). The model demonstrates the material links between EDC production, cracking, purification and internal reactant recovery.",
    "methodology": [
      "Direct chlorination: C₂H₄ + Cl₂ → C₂H₄Cl₂.",
      "Oxychlorination: C₂H₄ + 2 HCl + ½ O₂ → C₂H₄Cl₂ + H₂O.",
      "Combined and purified the EDC-containing reaction streams before cracking.",
      "EDC cracking: C₂H₄Cl₂ → C₂H₃Cl + HCl, followed by cooling/quenching.",
      "Separated HCl in COLUMN1 and VCM from heavier EDC-containing material in COLUMN2.",
      "Converged RCY-1 (EDC recovery), RCY-2 (downstream EDC recycle) and RCY-3 (HCl return)."
    ],
    "engineering": [
      "A principal ethylene stream is approximately 832 kmol/h (23,340 kg/h), 25 °C and 152 kPa.",
      "Direct-chlorination Reactor 1 is shown near 60 °C.",
      "The documented Reactor 2 volume is approximately 1,053 m³; Reactor 3 volume is approximately 23.43 m³.",
      "The model includes ethylene, chlorine, EDC, HCl, oxygen, water, VCM and nitrogen.",
      "Recovered HCl is reused as an oxychlorination reactant; recovered EDC is returned rather than discarded."
    ],
    "results": [
      "Recorded VCM product rate: approximately 45.2 t/h.",
      "Three major reaction routes and three recycle operations are represented in one integrated simulation.",
      "The flowsheet provides a platform for studying feed utilization, separation loads and utility requirements."
    ],
    "tools": [
      "Aspen HYSYS V11",
      "Reaction sets",
      "Distillation & separation",
      "Recycle convergence",
      "Heat exchange / compression"
    ],
    "future": "Extend the case with utility integration, impurity/by-product treatment, equipment sizing, control studies and economic assessment.",
    "note": "The production rate and equipment values describe the supplied simulation case. They do not establish plant operating performance or an optimized production gain.",
    "visuals": [
      {
        "type": "equations",
        "title": "Reaction routes",
        "items": [
          [
            "C₂H₄ + Cl₂ → C₂H₄Cl₂",
            "Direct chlorination"
          ],
          [
            "C₂H₄ + 2 HCl + ½ O₂ → C₂H₄Cl₂ + H₂O",
            "Oxychlorination"
          ],
          [
            "C₂H₄Cl₂ → C₂H₃Cl + HCl",
            "EDC thermal cracking"
          ]
        ]
      },
      {
        "type": "flow",
        "title": "Process sequence",
        "columns": [
          [
            "Direct chlorination",
            "Oxychlorination"
          ],
          [
            "EDC purification"
          ],
          [
            "EDC cracking furnace"
          ],
          [
            "Quench"
          ],
          [
            "HCl column"
          ],
          [
            "VCM column"
          ]
        ],
        "loop": "HCl returns to oxychlorination; unconverted EDC returns to purification",
        "caption": "Three recycle operations (RCY-1, RCY-2, RCY-3) close the loops."
      }
    ],
    "trailer": "assets/video/showcase/vcm.mp4",
    "trailerPoster": "assets/img/showcase/vcm.jpg"
  },
  {
    "id": "corrosion",
    "number": "06",
    "title": "CO₂ Corrosion of Carbon Steel",
    "subtitle": "Stationary COMSOL 6.3 electrochemical model coupling CO₂–water chemistry, Nernst–Planck transport and electrode kinetics across a 50 µm steel-adjacent electrolyte layer.",
    "category": "multiphysics",
    "filters": [
      "multiphysics"
    ],
    "tags": [
      "COMSOL 6.3",
      "Electrochemistry",
      "Nernst–Planck",
      "Parametric Sweep"
    ],
    "image": "assets/img/corrosion-hero.webp",
    "poster": "assets/img/corrosion-poster.jpg",
    "video": "assets/video/co2-corrosion.mp4",
    "metrics": [
      [
        "0.01–3 bar",
        "CO₂ sweep"
      ],
      [
        "20–80 °C",
        "Temperature sweep"
      ],
      [
        "≈2.6–2.7 mm/y",
        "CR at 3 bar, 80 °C"
      ]
    ],
    "overview": "I developed a one-dimensional corrosion model to investigate how CO₂ partial pressure and temperature affect carbon-steel penetration rate and near-surface electrolyte chemistry. The model couples dissolved-species transport, chemical equilibria and anodic/cathodic reactions.",
    "challenge": "Steel-surface conditions can differ from the bulk solution because reactions create concentration and potential gradients. The study needed to resolve those gradients while linking corrosion current to an engineering material-loss rate.",
    "build": "I used COMSOL 6.3’s Tertiary Current Distribution, Nernst–Planck interface, imposed bulk concentrations at one end of the diffusion layer and coupled electrode kinetics at the steel boundary. Stationary parametric sweeps covered eight CO₂ pressures and three temperatures.",
    "outcome": "At approximately 3 bar CO₂, the simulated corrosion rate rises from about 0.5 mm/year at 20 °C to 1.3 mm/year at 50 °C and 2.6–2.7 mm/year at 80 °C. Species and pH profiles expose the local chemical conditions behind this trend within the investigated range.",
    "methodology": [
      "Defined a 50 µm electrolyte layer between the steel surface and the bulk solution.",
      "Represented CO₂ dissolution, carbonic-acid chemistry and water dissociation with CO₂(aq), H₂CO₃, HCO₃⁻, H⁺, OH⁻ and Fe²⁺.",
      "Coupled diffusion and ionic migration with electrolyte potential and concentration-dependent electrode kinetics.",
      "Applied Fe → Fe²⁺ + 2 e⁻ and cathodic hydrogen reduction at the steel boundary.",
      "Converted corrosion current to penetration rate using Faraday’s law and compared stationary pressure/temperature cases."
    ],
    "engineering": [
      "CO₂ pressure sweep: 0.01, 0.1, 0.5, 1.0, 1.5, 2.0, 2.5 and 3.0 bar.",
      "Temperature sweep: 293.15, 323.15 and 353.15 K (20, 50 and 80 °C).",
      "Rate conversion uses two electrons per dissolved Fe atom, steel density near 7,850 kg/m³ and iron molar mass of 55.845 g/mol.",
      "Outputs include corrosion rate, species profiles, surface/bulk pH, electrolyte potential and electrochemical response."
    ],
    "results": [
      "At 3 bar CO₂: approximately 0.5 mm/year at 20 °C, 1.3 mm/year at 50 °C and 2.6–2.7 mm/year at 80 °C.",
      "Predicted rate increases with pressure and temperature across the reported cases.",
      "Local reaction and transport gradients distinguish surface chemistry from the bulk electrolyte."
    ],
    "tools": [
      "COMSOL Multiphysics 6.3",
      "Tertiary Current Distribution, Nernst–Planck",
      "Stationary study",
      "Parametric sweep",
      "Faraday-law rate conversion"
    ],
    "future": "Compare against corrosion measurements and investigate scale precipitation, salinity and flow-dependent mass transfer before extending the model to pipeline conditions.",
    "note": "The results belong to a stationary 1D diffusion-layer model. The supplied description does not establish experimental validation or a resolved pipeline-flow calculation.",
    "visuals": [
      {
        "type": "bars",
        "title": "Corrosion rate at 3 bar CO₂",
        "unit": "mm/year",
        "data": [
          [
            "20 °C",
            0.5
          ],
          [
            "50 °C",
            1.3
          ],
          [
            "80 °C",
            2.65,
            "2.6–2.7"
          ]
        ],
        "caption": "Raising the temperature from 20 to 80 °C increases the predicted rate roughly fivefold at the same CO₂ pressure."
      },
      {
        "type": "equations",
        "title": "Electrode reactions",
        "items": [
          [
            "Fe → Fe²⁺ + 2e⁻",
            "Anodic dissolution"
          ],
          [
            "2H⁺ + 2e⁻ → H₂",
            "Cathodic hydrogen reduction"
          ],
          [
            "CR = i_corr · M / (n · F · ρ)",
            "Faraday-law penetration rate"
          ]
        ]
      }
    ],
    "trailer": "assets/video/showcase/corrosion.mp4",
    "trailerPoster": "assets/img/showcase/corrosion.jpg"
  },
  {
    "id": "oil",
    "number": "07",
    "title": "Oil Degradation & Condition Monitoring",
    "subtitle": "Multi-sensor MLP regression estimating an Oil Degradation Index from condition-monitoring measurements, with data-quality analysis, target-leakage screening and an uncertainty indicator.",
    "category": "ai",
    "filters": [
      "ai"
    ],
    "tags": [
      "MLP",
      "Predictive Maintenance",
      "Sensor Data",
      "Uncertainty"
    ],
    "image": "assets/img/oil-hero.webp",
    "metrics": [
      [
        "258,646",
        "Observations"
      ],
      [
        "0.940",
        "Test R²"
      ],
      [
        "0.85",
        "Test RMSE"
      ]
    ],
    "overview": "I developed a supervised regression workflow to estimate lubricant degradation from heterogeneous sensor measurements. The study combines rheological, physicochemical, contamination and operating-condition indicators into an Oil Degradation Index prediction.",
    "challenge": "Oil condition depends on interacting variables, while industrial sensor records contain missing and extreme values. A further concern is target integrity: some recorded oil-health parameters are involved in calculating the degradation index itself.",
    "build": "I structured approximately 258,646 observations with 19 recorded variables, audited missingness and extreme readings, organized predictors by engineering meaning and developed an MLP regression model. The workflow also examined leakage risks associated with oh_parama, oh_paramb and oh_paramc and reported a prediction-uncertainty indicator.",
    "outcome": "The documented model achieved train/test R² of approximately 0.955/0.940 and RMSE of 0.77/0.85, with reported mean uncertainty near 0.658. These values describe performance under the supplied evaluation procedure; time-based or independent-machine testing remains a further validation step.",
    "methodology": [
      "Consolidated humidity, oil flow, temperature, cleanliness, particle counts, viscosity, density, dielectric response and oil-health measurements.",
      "Audited missing data, inconsistent records, extreme readings and numerical scales.",
      "Identified oh_parama, oh_paramb and oh_paramc as potential leakage sources because of their involvement in the target calculation.",
      "Organized predictors into moisture/operating conditions, contamination, rheology, physicochemical properties and thermal context.",
      "Prepared the numerical inputs, fitted an MLP, compared training and held-out test errors and retained the reported uncertainty indicator."
    ],
    "engineering": [
      "Dataset: approximately 258,646 observations and 19 recorded variables, including the oh_od degradation target.",
      "Missingness: approximately 23% for oil flow, 5% for viscosity/density/dielectric measurements and 1% for oil-health temperature.",
      "An independent-sensor formulation is preferred to avoid reconstructing the target from its own calculation parameters.",
      "The report does not specify the final predictor list, exact imputation/scaling procedures, MLP architecture or uncertainty-estimation method."
    ],
    "results": [
      "Training: R² ≈ 0.955 and RMSE ≈ 0.77.",
      "Testing: R² ≈ 0.940 and RMSE ≈ 0.85.",
      "Reported mean prediction uncertainty: approximately 0.658.",
      "The limited train–test gap supports consistency under the documented split, without establishing transfer to future machines or oil batches."
    ],
    "tools": [
      "Python",
      "MLP regression",
      "Industrial condition-monitoring data",
      "Data-quality analysis",
      "Uncertainty assessment"
    ],
    "future": "Confirm the final predictors and preprocessing from the implementation, then add chronological splits, independent machine/oil-batch evaluation, uncertainty calibration and drift monitoring.",
    "note": "The source identifies leakage-prone parameters but does not confirm their exclusion from the scored model. The reported uncertainty is an indicator; its statistical construction and calibration are not documented.",
    "visuals": [
      {
        "type": "bars",
        "title": "Missing data by measurement",
        "unit": "% missing",
        "data": [
          [
            "Oil flow",
            23
          ],
          [
            "Viscosity, density, dielectric",
            5
          ],
          [
            "Oil-health temperature",
            1
          ]
        ],
        "caption": "Oil flow is missing in almost a quarter of records, so imputation choices matter for that sensor."
      },
      {
        "type": "grouped",
        "title": "Training versus testing",
        "series": [
          "R²",
          "RMSE"
        ],
        "groups": [
          [
            "Training",
            [
              0.955,
              0.77
            ]
          ],
          [
            "Testing",
            [
              0.94,
              0.85
            ]
          ]
        ],
        "caption": "Performance holds on the test split, with a modest rise in error."
      }
    ],
    "trailer": "assets/video/showcase/oil.mp4",
    "trailerPoster": "assets/img/showcase/oil.jpg"
  },
  {
    "id": "distillation",
    "number": "08",
    "title": "Distillation Vapour-Pressure Prediction Platform",
    "subtitle": "Python/Streamlit application deploying a 17-input ONNX linear regressor, with a column schematic, temperature profiles and interactive vapour-pressure estimates.",
    "category": "ai",
    "filters": [
      "ai",
      "process"
    ],
    "tags": [
      "Python",
      "Streamlit",
      "ONNX",
      "Distillation"
    ],
    "image": "assets/img/distillation-poster.jpg",
    "poster": "assets/img/distillation-poster.jpg",
    "video": "assets/video/distillation-ml.mp4",
    "metrics": [
      [
        "253",
        "Observations"
      ],
      [
        "17",
        "Process inputs"
      ],
      [
        "≈0.95",
        "R² on available dataset"
      ]
    ],
    "overview": "I developed a data-driven application that predicts the VapourPressure target from a distillation-column operating dataset. The interface places the estimate alongside a visual column representation and temperature-profile comparison.",
    "challenge": "Temperature, flow, pressure-related and controller measurements vary together and are often correlated. The task was to learn their combined statistical relationship with the target and package the fitted model into an accessible engineering interface.",
    "build": "I analysed 253 observations with 17 process inputs, fitted a linear regression model and exported it to ONNX. A Streamlit application passes edited operating values to the saved model and displays the prediction, current/reference temperature profiles and a temperature-spread diagnostic.",
    "outcome": "The exported model reports approximately R² = 0.95, MAE = 1.05 and RMSE = 1.53 over the available dataset. Demonstrated input changes produced predictions near 58.10 and 48.33, showing the interactive inference workflow.",
    "methodology": [
      "Inspected variable ranges, descriptive statistics, input correlations and relationships with VapourPressure.",
      "Modelled the target using all 17 numerical process inputs in the required ONNX input order.",
      "Exported the fitted linear regressor with 17 coefficients, one intercept and one output.",
      "Integrated saved-model inference into Streamlit and linked the numerical result to the column schematic.",
      "Displayed current/reference temperature profiles and a separate temperature-spread indicator."
    ],
    "engineering": [
      "Inputs: Temp1, FlowC1, Temp2, TempC1, Temp3, TempC3, Temp4, PressureC1, OC1, Temp7, Temp8, TempC9, FlowC2, Temp10, FlowC4, Temp11 and Temp12.",
      "Dataset: 253 observations; prediction target: VapourPressure.",
      "Strong input correlations limit interpretation of individual coefficients as independent physical effects.",
      "The estimator learns dataset relationships; it does not implement an Antoine, Raoult or equation-of-state calculation."
    ],
    "results": [
      "Available-dataset performance: R² ≈ 0.95, MAE ≈ 1.05 and RMSE ≈ 1.53.",
      "Saved ONNX inference avoids retraining when the application starts.",
      "The demonstration connects operating-input changes to immediate numerical and visual feedback."
    ],
    "tools": [
      "Python",
      "Streamlit",
      "ONNX",
      "Linear Regression",
      "Interactive visualization"
    ],
    "future": "Establish a separate test or chronological dataset, document target units and input limits, and compare predictions against thermodynamic calculations before operational use.",
    "note": "The supplied description does not establish an independent test dataset. The reported scores therefore describe available-dataset fit, and the prediction examples are retained without an assumed pressure unit.",
    "visuals": [
      {
        "type": "table",
        "title": "Fit on the available dataset",
        "rows": [
          [
            "R²",
            "≈0.95"
          ],
          [
            "MAE",
            "≈1.05"
          ],
          [
            "RMSE",
            "≈1.53"
          ],
          [
            "Model",
            "Linear regression, exported to ONNX"
          ]
        ]
      },
      {
        "type": "flow",
        "title": "From data to operator screen",
        "columns": [
          [
            "253 column records"
          ],
          [
            "Linear model, 17 inputs"
          ],
          [
            "ONNX export"
          ],
          [
            "Streamlit app"
          ],
          [
            "Prediction and temperature profile"
          ]
        ]
      }
    ],
    "trailer": "assets/video/showcase/distillation.mp4",
    "trailerPoster": "assets/img/showcase/distillation.jpg"
  },
  {
    "id": "hda",
    "number": "09",
    "title": "Toluene Hydrodealkylation in a Membrane Reactor",
    "subtitle": "Non-isothermal COMSOL plug-flow comparison of inlet-only and membrane-assisted hydrogen delivery, coupling SRK thermodynamics, reaction kinetics and species/energy balances.",
    "category": "multiphysics",
    "filters": [
      "multiphysics",
      "process"
    ],
    "tags": [
      "COMSOL",
      "Hydrodealkylation",
      "Reaction Engineering",
      "Membrane Reactor"
    ],
    "image": "assets/img/hda-poster.jpg",
    "poster": "assets/img/hda-poster.jpg",
    "video": "assets/video/hda-membrane-reactor.mp4",
    "metrics": [
      [
        "1200 K",
        "Reference inlet T"
      ],
      [
        "2 atm",
        "Reactor pressure"
      ],
      [
        "50.66 kPa",
        "Membrane Δp"
      ]
    ],
    "overview": "I modelled the hydrodealkylation of toluene to benzene and compared a conventional tubular reactor with a hydrogen-permeable membrane reactor. The study examines how distributed hydrogen addition changes species and temperature profiles while accounting for a competing reversible biphenyl pathway.",
    "challenge": "Toluene conversion alone does not describe reactor performance: benzene can be consumed through biphenyl formation, and extra membrane hydrogen changes both reactant distribution and total hydrogen supply. The comparison must account for conversion, selectivity and hydrogen utilization together.",
    "build": "I used COMSOL’s Reaction Engineering interface for a gas-phase, non-isothermal PFR containing toluene, hydrogen, benzene, methane and biphenyl. SRK mixture properties, Arrhenius kinetics, a pressure-driven hydrogen source and the energy balance are solved along reactor volume.",
    "outcome": "The model generates species, reaction-rate and temperature profiles for the two feeding configurations and defines conversion, benzene yield/selectivity and hydrogen-use indicators. It provides a framework for evaluating distributed feeding; the supplied description does not report a numerical improvement in yield or conversion.",
    "methodology": [
      "Primary reaction: C₇H₈ + H₂ → C₆H₆ + CH₄.",
      "Secondary reaction: 2 C₆H₆ ⇌ C₁₂H₁₀ + H₂.",
      "Used reactor volume as the independent coordinate for species-flow and non-isothermal energy balances.",
      "Coupled SRK thermodynamic properties to temperature-dependent kinetics and reaction enthalpies.",
      "Compared zero wall addition with a distributed hydrogen source dependent on membrane area, pressure difference and shell-side concentration.",
      "Included hydrogen-carried enthalpy and tracked total inlet-plus-membrane hydrogen supply for a fair comparison."
    ],
    "engineering": [
      "Reference inlet temperature: 1,200 K; reactor pressure: 2 atm; shell-side hydrogen pressure: 2.5 atm.",
      "Inlet toluene and hydrogen flows: 10 mol/s each; inlet H₂/toluene ratio: 1.",
      "Membrane driving pressure: 0.5 atm, approximately 50.66 kPa.",
      "Primary kinetics: first order in toluene and half order in normalized hydrogen concentration; activation energy: 228.2 kJ/mol.",
      "Outputs are plotted against reactor volume (m³), with concentration in mol/m³ and temperature in K."
    ],
    "results": [
      "Direct comparison of inlet-only and distributed hydrogen delivery within one reaction/thermodynamic framework.",
      "Profiles track toluene consumption, benzene and methane formation, biphenyl behaviour and thermal evolution.",
      "Total hydrogen accounting separates a distribution effect from the effect of adding more reactant."
    ],
    "tools": [
      "COMSOL Multiphysics",
      "Reaction Engineering",
      "Soave–Redlich–Kwong EOS",
      "Non-isothermal PFR",
      "Membrane source and energy balances"
    ],
    "future": "Quantify performance under equal total hydrogen input, study membrane/operating sensitivities and extend to radial transport or shell-side hydrodynamics where needed.",
    "note": "This is a reaction-engineering PFR model. It does not resolve membrane pores, radial velocity fields or full 2D/3D shell-side transport.",
    "videoFit": "contain",
    "visuals": [
      {
        "type": "equations",
        "title": "Reactions",
        "items": [
          [
            "C₇H₈ + H₂ → C₆H₆ + CH₄",
            "Hydrodealkylation"
          ],
          [
            "2 C₆H₆ ⇌ C₁₂H₁₀ + H₂",
            "Reversible biphenyl formation"
          ]
        ]
      },
      {
        "type": "table",
        "title": "Two hydrogen feeding strategies",
        "rows": [
          [
            "Conventional PFR",
            "All hydrogen enters with the toluene"
          ],
          [
            "Membrane reactor",
            "Hydrogen permeates along the reactor, driven by 0.5 atm"
          ],
          [
            "Fair comparison",
            "Total hydrogen supplied is tracked in both cases"
          ]
        ]
      }
    ],
    "trailer": "assets/video/showcase/hda.mp4",
    "trailerPoster": "assets/img/showcase/hda.jpg"
  },
  {
    "id": "methane-co2-carbon",
    "number": "10",
    "title": "Catalytic Methane–CO₂ Conversion to Syngas & Carbon",
    "subtitle": "COMSOL multiphysics reactor evaluator coupling dry reforming, carbon-forming pathways, transport and catalyst-bed changes for automated catalyst and operating-condition screening.",
    "category": "multiphysics",
    "filters": [
      "multiphysics",
      "process",
      "materials"
    ],
    "tags": [
      "COMSOL",
      "Dry Reforming",
      "Syngas",
      "Carbon Materials",
      "Catalyst Screening"
    ],
    "image": "assets/img/methane-co2-reactor.png",
    "metrics": [
      [
        "CH₄ + CO₂",
        "Reaction feed"
      ],
      [
        "Syngas + C",
        "Target products"
      ],
      [
        "COMSOL",
        "Reactor evaluator"
      ]
    ],
    "overview": "I developed a COMSOL reactor model to investigate methane–CO₂ conversion into syngas while tracking solid-carbon formation. The project combines catalytic reaction engineering with a computational evaluation workflow for comparing catalyst formulations and operating conditions.",
    "challenge": "Gas conversion, H₂/CO ratio, carbon formation and catalyst stability create competing objectives. Carbon accumulation can alter bed porosity, permeability and transport, so catalyst screening needs to consider both reaction performance and evolving bed behaviour.",
    "build": "I coupled reaction kinetics, heat and mass transfer, fluid flow and porous-media behaviour. Catalyst-dependent inputs and operating conditions can be supplied to the evaluator, which returns conversion, production, carbon-yield and deactivation indicators for comparison.",
    "outcome": "The work provides an automated simulation-evaluation framework for studying syngas/carbon trade-offs and catalyst behaviour. The supplied description establishes the model architecture and screening capability without reporting numerical conversion gains, an optimum catalyst or experimentally verified carbon structure.",
    "methodology": [
      "Dry reforming: CH₄ + CO₂ ⇌ 2 CO + 2 H₂.",
      "Carbon-forming routes include CH₄ → C(s) + 2 H₂ and 2 CO ⇌ C(s) + CO₂.",
      "Coupled reaction, fluid/porous-media transport and thermal behaviour in the reactor.",
      "Represented carbon-accumulation effects on catalyst-bed porosity, permeability and transport.",
      "Structured automated candidate inputs and output extraction for repeatable catalyst/process evaluation."
    ],
    "engineering": [
      "Candidate inputs include catalyst composition/support, kinetics, temperature, pressure, inlet composition, gas velocity, porosity and permeability.",
      "Outputs include CH₄/CO₂ conversion, H₂/CO production and ratio, carbon yield, reaction rate and deactivation indicators.",
      "The evaluator is intended to support DOE, ML, Bayesian optimization and multi-objective optimization.",
      "Solid-carbon formation is an R&D objective alongside syngas production; graphene-like structure remains a characterization question."
    ],
    "results": [
      "Established a common evaluator for comparing catalyst and operating-condition candidates.",
      "Linked carbon formation to catalyst-bed changes rather than treating deposition as a standalone output.",
      "Defined objectives balancing conversion, syngas ratio, useful carbon production and catalyst stability."
    ],
    "tools": [
      "COMSOL Multiphysics",
      "Catalytic reaction kinetics",
      "Heat and mass transport",
      "Porous-media flow",
      "Automated simulation evaluation"
    ],
    "future": "Run documented screening/optimization campaigns and validate conversion, H₂/CO ratio, carbon yield and deactivation against experiments, including characterization of the recovered carbon.",
    "note": "The model tracks carbon formation. A graphene/graphitic product claim requires carbon-structure evidence; no quantified experimental yield or completed optimization result is given in the supplied description.",
    "visuals": [
      {
        "type": "equations",
        "title": "Reaction network",
        "items": [
          [
            "CH₄ + CO₂ ⇌ 2 CO + 2 H₂",
            "Dry reforming"
          ],
          [
            "CH₄ → C(s) + 2 H₂",
            "Methane decomposition"
          ],
          [
            "2 CO ⇌ C(s) + CO₂",
            "Boudouard reaction"
          ]
        ]
      },
      {
        "type": "flow",
        "title": "Screening workflow",
        "columns": [
          [
            "Catalyst and operating candidate"
          ],
          [
            "COMSOL reactor model"
          ],
          [
            "Conversion, H₂/CO, carbon, deactivation"
          ],
          [
            "DOE and Bayesian optimization"
          ]
        ],
        "loop": "Next candidate"
      }
    ],
    "trailer": "assets/video/showcase/methane-co2-carbon.mp4",
    "trailerPoster": "assets/img/showcase/methane-co2-carbon.jpg"
  },
  {
    "id": "co2-battery",
    "number": "11",
    "title": "CO₂ Battery & Packed-Bed Thermal Energy Storage",
    "subtitle": "10 MW / 60 MWh CO₂ storage study integrating Aspen Plus cycle simulation, COMSOL transient packed-bed TES, PIPESIM/OLGA flow analysis and Plant 3D engineering.",
    "category": "process",
    "filters": [
      "process",
      "multiphysics"
    ],
    "tags": [
      "Aspen Plus",
      "COMSOL",
      "PIPESIM / OLGA",
      "Plant 3D",
      "Energy Storage"
    ],
    "image": "assets/img/co2-battery-plant.webp",
    "featured": true,
    "metrics": [
      [
        "10 MW / 60 MWh",
        "Target system"
      ],
      [
        "≈69.3%",
        "Optimized RTE"
      ],
      [
        "~6 h",
        "Storage duration"
      ]
    ],
    "overview": "I developed an engineering model of a CO₂ Battery targeting 10 MW output and 60 MWh storage, or approximately six hours. The workflow follows compression, heat recovery, liquefaction, storage, liquid pumping, reheating and turbine expansion, then extends to thermal storage, piping and plant arrangement.",
    "challenge": "The cycle combines large pressure/density changes, phase transitions and recovered compression heat. Thermodynamic performance therefore needs to be considered alongside TES utilization, hydraulic losses, transient operation and equipment connectivity.",
    "build": "I modelled charge/discharge cycles in Aspen Plus, a transient CO₂/solid packed-bed TES in COMSOL, steady hydraulics in PIPESIM and transient flow scenarios in OLGA. I also developed PFD/P&ID content and a preliminary equipment/piping layout in AutoCAD Plant 3D.",
    "outcome": "The optimized simulation case reports approximately 69.3% round-trip efficiency, within the investigated 65–70% target range. The turbine train was configured for approximately 10 MW combined electrical output. The result is a simulation/design workflow; detailed equipment and operating validation remain subsequent tasks.",
    "methodology": [
      "Charge: gas storage → multi-stage compression → intercooling/heat recovery → TES → condensation → liquid CO₂ storage.",
      "Discharge: liquid storage → high-pressure pumping → heating/evaporation with recovered heat → turbine generation → gas storage.",
      "Calculated compressor/pump power, heat-exchanger duties, turbine output and CO₂ temperature, pressure, enthalpy and vapour fraction.",
      "Resolved packed-bed temperature profiles and thermal-front propagation over charge/discharge cycles.",
      "Extended the process through steady/transient hydraulics, instrumentation concepts and preliminary layout."
    ],
    "engineering": [
      "Charging/discharging flows: approximately 200,000/170,000 kg/h CO₂.",
      "High-pressure conditions: approximately 85–110 bar; discharge liquid pump outlet near 110 bar.",
      "TES hot-side temperature: approximately 180 °C.",
      "Source RTE definition: electrical energy recovered divided by electrical energy consumed during charging.",
      "P&ID concepts include PT/TT/FT/LT measurements and pressure/flow/temperature control valves."
    ],
    "results": [
      "Reported optimized-case RTE: approximately 69.3%.",
      "Design target: 10 MW / 60 MWh, corresponding to approximately six hours.",
      "Compression heat is stored for reuse in reheating the discharge CO₂ stream.",
      "The workflow connects cycle thermodynamics, transient TES, transport analysis and preliminary plant engineering."
    ],
    "tools": [
      "Aspen Plus",
      "COMSOL Multiphysics",
      "PIPESIM",
      "OLGA",
      "AutoCAD Plant 3D",
      "PFD / P&ID"
    ],
    "future": "Develop detailed equipment sizing, renewable integration, control design, HAZOP/HAZID and techno-economics/LCOS. Document cycle durations, storage inventory and electrical/auxiliary boundaries alongside any further RTE comparison.",
    "note": "The 10 MW / 60 MWh rating is a design target and 69.3% is a simulation-case result. The supplied description does not fully specify auxiliary-load accounting or provide an independently verified plant efficiency.",
    "visuals": [
      {
        "type": "range",
        "title": "Round-trip efficiency against the target",
        "min": 55,
        "max": 80,
        "band": [
          65,
          70
        ],
        "bandLabel": "Target range 65–70%",
        "marker": 69.3,
        "markerLabel": "Optimized case 69.3%",
        "unit": "%"
      },
      {
        "type": "flow",
        "title": "Charge cycle",
        "columns": [
          [
            "Gas storage"
          ],
          [
            "Multi-stage compression"
          ],
          [
            "Heat recovery to TES"
          ],
          [
            "Condensation"
          ],
          [
            "Liquid CO₂ storage"
          ]
        ]
      },
      {
        "type": "flow",
        "title": "Discharge cycle",
        "columns": [
          [
            "Liquid CO₂ storage"
          ],
          [
            "High-pressure pump (≈110 bar)"
          ],
          [
            "Evaporation with stored heat"
          ],
          [
            "Turbine, ≈10 MW"
          ],
          [
            "Gas storage"
          ]
        ]
      },
      {
        "type": "bars",
        "title": "CO₂ mass flow by mode",
        "unit": "kg/h",
        "data": [
          [
            "Charging",
            200000,
            "≈200,000"
          ],
          [
            "Discharging",
            170000,
            "≈170,000"
          ]
        ]
      }
    ],
    "trailer": "assets/video/showcase/co2-battery.mp4",
    "trailerPoster": "assets/img/showcase/co2-battery.jpg"
  },
  {
    "id": "solarinc",
    "number": "12",
    "title": "Solarinc — AI-Powered Solar Digital Twin",
    "subtitle": "Solar digital-twin and monitoring concept combining IoT measurements, machine learning, visual inspection and smart-tracker analytics for photovoltaic asset management.",
    "category": "ai",
    "filters": [
      "ai",
      "multiphysics"
    ],
    "tags": [
      "Solar Digital Twin",
      "AI / ML",
      "IoT",
      "Computer Vision",
      "Predictive Analytics"
    ],
    "image": "assets/img/solarinc-hero.png",
    "poster": "assets/img/solarinc-hero.png",
    "video": "assets/video/solarinc-demo.mp4",
    "videoFit": "contain",
    "featured": false,
    "metrics": [
      [
        "AI + IoT",
        "Integrated intelligence"
      ],
      [
        "Digital Twin",
        "PV system model"
      ],
      [
        "Predictive",
        "Asset management"
      ]
    ],
    "overview": "I developed Solarinc as a solar-asset monitoring and digital-twin concept that combines environmental, electrical and operational information. Its objective is to compare expected and observed photovoltaic behaviour and turn performance deviations into useful maintenance and operating decisions.",
    "challenge": "Irradiance, module temperature, dust, weather, degradation and tracker position can affect production together. The platform needs to connect a detected deviation with its location, severity, likely energy impact and a practical next action.",
    "build": "I structured the platform around IoT telemetry, a digital representation of the PV system, performance forecasting, anomaly/degradation analysis, visual-inspection inputs and smart-tracker evaluation. The workflow links monitoring with prediction and engineering interpretation.",
    "outcome": "Solarinc defines an integrated route from asset data to fault/loss assessment and maintenance support. The supplied material describes the platform and its intended capabilities; quantified forecasting accuracy, recoverable energy and operating savings are not reported.",
    "methodology": [
      "Collect irradiance, ambient/module temperature, weather, orientation/tracker angles, electrical output and historical records.",
      "Compare measurements with expected digital-twin behaviour to identify deviations.",
      "Use ML workflows for yield forecasting, performance prediction, anomaly detection and degradation analysis.",
      "Complement telemetry with images and visual-inspection information.",
      "Relate detected issues to location, severity, estimated loss and recommended action; evaluate tracker-position inefficiency."
    ],
    "engineering": [
      "Target conditions include soiling, overheating, abnormal production, degradation, tracking errors and equipment anomalies.",
      "Intended users include solar operators, engineers, maintenance teams and energy managers.",
      "The concept addresses hot and arid environments where heat, dust and variable weather affect performance.",
      "Predictive monitoring and tracker analysis depend on representative operational records and validation."
    ],
    "results": [
      "Defined a common workflow for monitoring, forecasting, anomaly analysis and digital-twin interpretation.",
      "Connected asset-level deviations with proposed loss assessment and maintenance decisions.",
      "Established a development path toward predictive solar-asset management and smart tracking."
    ],
    "tools": [
      "Artificial Intelligence / Machine Learning",
      "Digital Twins",
      "IoT telemetry",
      "Computer Vision",
      "Predictive Analytics",
      "Smart Solar Tracking",
      "3D visualization"
    ],
    "future": "Connect longer-term field records, validate forecasts and labelled fault events, and quantify energy recovery, maintenance benefit and tracker performance under representative conditions.",
    "note": "The supplied description presents the platform architecture and intended functions. Production-scale performance and quantified savings require field validation.",
    "links": [
      {
        "label": "Visit the Solarinc YouTube channel",
        "url": "https://www.youtube.com/channel/UCumgfVBYbT2C--e2d4pnZiA"
      }
    ],
    "visuals": [
      {
        "type": "flow",
        "title": "Platform architecture",
        "columns": [
          [
            "Field sensors and images"
          ],
          [
            "Digital twin: expected output"
          ],
          [
            "Deviation and anomaly detection"
          ],
          [
            "Loss estimate and location"
          ],
          [
            "Maintenance or tracker action"
          ]
        ]
      }
    ],
    "trailer": "assets/video/showcase/solarinc.mp4",
    "trailerPoster": "assets/img/showcase/solarinc.jpg"
  },
  {
    "id": "hydrocracking",
    "title": "Hydrocracking Process Modeling and AI Optimization",
    "subtitle": "Aspen HYSYS hydrocracking workflow coupled with active learning, Bayesian and multi-objective optimization to locate high-performance operating regions in fewer simulation runs.",
    "category": "process",
    "filters": [
      "process",
      "ai"
    ],
    "tags": [
      "Aspen HYSYS",
      "Hydrocracking",
      "Bayesian Optimization",
      "Active Learning"
    ],
    "image": "assets/img/showcase/hydrocracking-plant.jpg",
    "metrics": [
      [
        "78.94%",
        "Hydrocarbon conversion"
      ],
      [
        "36.77 wt%",
        "Naphtha yield"
      ],
      [
        "26.52 wt%",
        "Distillate yield"
      ]
    ],
    "overview": "I developed an integrated Aspen HYSYS simulation workflow for the hydrocracking process, covering feed preparation, reaction, separation, hydrogen circulation and product recovery, and connected it to data-driven optimization so that operating studies need fewer rigorous simulation runs.",
    "challenge": "Hydrocracker performance depends on several variables that interact: hotter or harder operation raises conversion but also hydrogen consumption, and the most valuable product, middle distillate, does not rise with conversion forever. Sweeping every combination in a rigorous simulator is slow, so the search has to be smarter than a grid.",
    "build": "Built the unit in Aspen HYSYS: feed preparation, reaction, separation, hydrogen circulation and product recovery. Ran parametric studies on reactor temperature, pressure, hydrogen-to-oil ratio, LHSV and recycle ratio. Tracked conversion, middle-distillate yield, hydrogen consumption and product specifications for each case. Used the simulation results as training data and connected the model to active learning and Bayesian optimization, so each new run is placed where it is most informative. Framed the problem as multi-objective to expose the trade-off between conversion, valuable yield and hydrogen use.",
    "outcome": "The documented Aspen HYSYS simulation reaches 78.94% hydrocarbon conversion, with 36.77 wt% naphtha, 26.52 wt% distillate and 1.43 wt% heavy residue. Around it sits a working simulation-to-optimizer loop that generates consistent process data for comparative operating studies. The optimizer concentrates runs in high-performance regions instead of spreading them over a full grid, cutting the number of simulations needed.",
    "methodology": [
      "Built the unit in Aspen HYSYS: feed preparation, reaction, separation, hydrogen circulation and product recovery.",
      "Ran parametric studies on reactor temperature, pressure, hydrogen-to-oil ratio, LHSV and recycle ratio.",
      "Tracked conversion, middle-distillate yield, hydrogen consumption and product specifications for each case.",
      "Used the simulation results as training data and connected the model to active learning and Bayesian optimization, so each new run is placed where it is most informative.",
      "Framed the problem as multi-objective to expose the trade-off between conversion, valuable yield and hydrogen use."
    ],
    "engineering": [
      "Design variables: Reactor temperature, pressure, H₂/oil ratio, LHSV, recycle ratio",
      "Objectives: Conversion, middle-distillate yield, hydrogen consumption, product specifications",
      "Simulator: Aspen HYSYS hydrocracking flowsheet",
      "Search: Active learning with Bayesian and multi-objective optimization"
    ],
    "results": [
      "Hydrocarbon conversion: 78.94% in the documented Aspen HYSYS simulation.",
      "Product yields: 36.77 wt% naphtha, 26.52 wt% distillate and 1.43 wt% heavy residue.",
      "A working simulation-to-optimizer loop that generates consistent process data for comparative operating studies.",
      "The optimizer concentrates runs in high-performance regions instead of spreading them over a full grid, cutting the number of simulations needed."
    ],
    "tools": [
      "Aspen HYSYS",
      "Python",
      "Active learning",
      "Bayesian optimization",
      "Multi-objective optimization"
    ],
    "future": "Report the Pareto set with its operating windows, compare the optimizer’s run count against a full design of experiments, and check the optimum against plant or literature data.",
    "note": "Conversion and yields are documented Aspen HYSYS simulation results, not optimized values. No final optimum, numerical savings or plant validation have been reported, so none are claimed here. The optimizer replay in the film runs on an illustrative test function.",
    "number": "13",
    "visuals": [
      {
        "type": "flow",
        "title": "Simulation and optimization loop",
        "columns": [
          [
            "Choose operating point"
          ],
          [
            "Aspen HYSYS hydrocracker"
          ],
          [
            "Conversion, yields, H₂ use, specs"
          ],
          [
            "Update surrogate model"
          ],
          [
            "Acquisition picks next point"
          ]
        ],
        "loop": "Repeat until the high-performance region is located",
        "caption": "Active learning and Bayesian optimization decide where the next HYSYS run is spent."
      },
      {
        "type": "table",
        "title": "What is varied and what is measured",
        "rows": [
          [
            "Reactor temperature",
            "Conversion"
          ],
          [
            "Pressure",
            "Middle-distillate yield"
          ],
          [
            "Hydrogen-to-oil ratio",
            "Hydrogen consumption"
          ],
          [
            "LHSV",
            "Product specifications"
          ],
          [
            "Recycle ratio",
            "Overall process performance"
          ]
        ]
      },
      {
        "type": "bars",
        "title": "Simulated product yields",
        "unit": "wt%",
        "data": [
          [
            "Naphtha",
            36.77
          ],
          [
            "Distillate",
            26.52
          ],
          [
            "Heavy residue",
            1.43
          ]
        ],
        "caption": "Documented Aspen HYSYS yields at 78.94% hydrocarbon conversion. The remaining mass (gases and other cuts) is not broken out in the source."
      }
    ],
    "trailer": "assets/video/showcase/hydrocracking.mp4",
    "trailerPoster": "assets/img/showcase/hydrocracking.jpg"
  },
  {
    "id": "methane-decomposition",
    "title": "Multiphysics Modeling and Multi-Objective Bayesian Optimization of Catalytic Methane Decomposition for Hydrogen Production",
    "subtitle": "AI-driven framework coupling a COMSOL Ni/Al₂O₃ packed-bed reactor model with BoTorch multi-objective Bayesian optimization, balancing hydrogen generation against the loss of bed porosity caused by carbon deposition.",
    "category": "multiphysics",
    "filters": [
      "multiphysics",
      "ai"
    ],
    "tags": [
      "COMSOL",
      "BoTorch",
      "Hydrogen",
      "Multi-Objective BO",
      "Pareto Front"
    ],
    "image": "assets/img/showcase/methane-decomposition.jpg",
    "metrics": [
      [
        "+46.21%",
        "Hydrogen generation rate, 148.26 → 216.76 µmol/s"
      ],
      [
        "−24.45%",
        "Relative porosity loss, 33.64 → 25.41%"
      ],
      [
        "15",
        "COMSOL simulations: 6 Sobol + 9 Bayesian"
      ]
    ],
    "overview": "I developed an AI-driven framework that couples COMSOL Multiphysics with multi-objective Bayesian optimization for methane decomposition over Ni/Al₂O₃. In 15 full reactor simulations it found an operating point that raises the hydrogen generation rate by 46.21% while cutting the relative porosity loss of the catalyst bed by 24.45%, compared with the best starting design.",
    "challenge": "Methane decomposition makes hydrogen without CO₂, but the carbon it produces stays in the bed. It covers the nickel, fills the pores and changes the flow, so the conditions that give the most hydrogen can also clog the catalyst fastest. Each design has to be judged on two goals that pull in opposite directions: maximum hydrogen generation and minimum loss of bed porosity. Every evaluation is a full transient multiphysics simulation, so the search has to find good designs in very few runs.",
    "build": "Built a 2D axisymmetric packed-bed reactor model in COMSOL coupling reaction kinetics, heat transfer in porous media, Brinkman flow, species transport, carbon deposition and catalyst deactivation, solved to t = 35,000 s. Linked COMSOL to Python so every design proposed by the optimizer runs as a full simulation. Started from 6 Sobol samples, then ran 3 adaptive batches of 3 designs (q = 3) chosen by BoTorch on Gaussian process surrogates of both objectives. Searched operating temperature (500–1000 K) and initial bed porosity (0.30–0.60).",
    "outcome": "All 15 simulations converged. After the last batch, 11 of the 15 designs lie on the Pareto front. The selected solution, 1000 K with an initial porosity of 0.60, gives 216.76 µmol/s of hydrogen with a 25.41% relative porosity loss, against 148.26 µmol/s and 33.64% for the best initial design (998.8 K, porosity 0.331): +46.21% hydrogen and −24.45% porosity loss.",
    "methodology": [
      "Built a 2D axisymmetric COMSOL model of the Ni/Al₂O₃ packed bed: reaction kinetics, heat transfer in porous media, Brinkman flow, species transport, carbon deposition and catalyst deactivation.",
      "Defined the two objectives at t = 35,000 s: hydrogen generation rate (volume integral of porosity × H₂ reaction rate) and relative porosity loss (volume-averaged (ε₀ − ε)/ε₀).",
      "Linked COMSOL to Python so each proposed design runs as a full transient simulation and returns both objectives.",
      "Sampled 6 initial designs with a Sobol sequence over 500–1000 K and initial porosity 0.30–0.60.",
      "Fitted a BoTorch Gaussian process surrogate on both objectives, with normalized inputs and standardized outputs, and proposed 3 new designs per batch.",
      "Ran 3 adaptive batches (9 designs), updated the surrogates after each batch, and extracted the non-dominated set to choose the operating point."
    ],
    "engineering": [
      "Catalyst: Ni/Al₂O₃ packed bed",
      "Model: COMSOL Multiphysics, 2D axisymmetric, transient to t = 35,000 s",
      "Physics: Heat transfer in porous media, Brinkman flow, species transport, carbon deposition, catalyst deactivation",
      "Design variables: Operating temperature 500–1000 K; initial bed porosity 0.30–0.60",
      "Objectives: Maximize H₂ generation rate; minimize relative porosity loss",
      "Optimizer: BoTorch multi-objective Bayesian optimization, Gaussian process surrogate",
      "Budget: 6 Sobol + 3 batches × 3 Bayesian designs = 15 simulations"
    ],
    "results": [
      "All 15 COMSOL simulations converged.",
      "11 of the 15 designs are non-dominated: the final Pareto front runs from almost no hydrogen and no porosity loss at low temperature to 216.76 µmol/s at 25.41% loss.",
      "Selected solution (highest hydrogen on the front): 1000 K, initial porosity 0.60, H₂ rate 216.76 µmol/s, relative porosity loss 25.41%, final mean porosity 0.448.",
      "Initial reference (highest hydrogen among the Sobol samples): 998.8 K, initial porosity 0.331, H₂ rate 148.26 µmol/s, relative porosity loss 33.64%, final mean porosity 0.220.",
      "Hydrogen generation rate +46.21% and relative porosity loss −24.45% versus the initial reference.",
      "The optimizer moved toward a more open bed: five of the nine Bayesian designs sit at the upper porosity bound of 0.60. At 1000 K, raising the initial porosity from 0.475 to 0.60 (runs 7 and 9) gave more hydrogen (191.04 → 216.76 µmol/s) and a smaller porosity loss (29.18 → 25.41%).",
      "Below about 800 K the hydrogen rate stays under 6 µmol/s, so the useful trade-off lies between roughly 870 and 1000 K.",
      "Re-solving the selected and reference cases in COMSOL reproduced their recorded results."
    ],
    "tools": [
      "COMSOL Multiphysics",
      "Python",
      "BoTorch",
      "Gaussian processes",
      "Sobol sampling",
      "Pareto-front analysis"
    ],
    "future": "Validate the selected operating window experimentally, extend the campaign with more batches and design variables such as feed composition and flow rate, and move toward a self-driving laboratory where the optimizer schedules real reactor experiments.",
    "note": "These are numerical results from one reactor model and a 15-run campaign; they have not yet been validated against experiments. The final porosity comparison also reflects the different initial porosity of the two cases. The 3D reactor, pore-scale and laboratory scenes in the film are illustrative renderings; the charts and fields come from the simulations.",
    "number": "14",
    "visuals": [
      {
        "type": "scatter",
        "title": "Pareto front: hydrogen vs porosity loss",
        "x": {
          "label": "Relative porosity loss (%)",
          "min": 0,
          "max": 35,
          "step": 5
        },
        "y": {
          "label": "H₂ generation rate (µmol/s)",
          "min": 0,
          "max": 240,
          "step": 40
        },
        "series": [
          {
            "name": "6 Sobol initial",
            "shape": "circle",
            "points": [
              [
                33.64,
                148.26
              ],
              [
                0.0,
                0.0
              ],
              [
                0.01,
                0.05
              ],
              [
                5.86,
                39.99
              ],
              [
                0.77,
                5.16
              ],
              [
                0.07,
                0.57
              ]
            ]
          },
          {
            "name": "9 Bayesian optimization",
            "shape": "diamond",
            "points": [
              [
                29.18,
                191.04
              ],
              [
                0.0,
                0.0
              ],
              [
                25.41,
                216.76
              ],
              [
                11.28,
                99.56
              ],
              [
                17.8,
                154.8
              ],
              [
                5.44,
                48.6
              ],
              [
                0.0,
                0.0
              ],
              [
                14.49,
                127.06
              ],
              [
                0.31,
                1.41
              ]
            ]
          }
        ],
        "front": [
          [
            0.0,
            0.0
          ],
          [
            0.0,
            0.0
          ],
          [
            0.01,
            0.05
          ],
          [
            0.07,
            0.57
          ],
          [
            0.31,
            1.41
          ],
          [
            0.77,
            5.16
          ],
          [
            5.44,
            48.6
          ],
          [
            11.28,
            99.56
          ],
          [
            14.49,
            127.06
          ],
          [
            17.8,
            154.8
          ],
          [
            25.41,
            216.76
          ]
        ],
        "frontLabel": "Pareto front (11 designs)",
        "marks": [
          {
            "at": [
              25.41,
              216.76
            ],
            "label": "Selected solution",
            "side": "left"
          },
          {
            "at": [
              33.64,
              148.26
            ],
            "label": "Initial reference",
            "side": "left"
          }
        ],
        "caption": "H₂ rate and porosity loss at t = 35,000 s for all 15 simulations. The line joins the non-dominated designs; it is not an interpolation. Five low-temperature designs overlap near the origin."
      },
      {
        "type": "grouped",
        "title": "Selected solution vs initial reference",
        "perGroup": true,
        "series": [
          "Initial reference",
          "Selected solution"
        ],
        "groups": [
          [
            "H₂ rate (µmol/s)",
            [
              148.26,
              216.76
            ]
          ],
          [
            "Relative porosity loss (%)",
            [
              33.64,
              25.41
            ]
          ],
          [
            "Final mean porosity (%)",
            [
              21.99,
              44.75
            ]
          ]
        ],
        "caption": "Initial reference: 998.8 K, ε₀ 0.331. Selected solution: 1000 K, ε₀ 0.60."
      },
      {
        "type": "equations",
        "title": "Chemistry and objectives",
        "items": [
          [
            "CH₄ ⇌ C(s) + 2 H₂",
            "Endothermic; favoured at high temperature"
          ],
          [
            "H₂ rate = ∫ ε · R_H₂ dV",
            "Hydrogen generation at t = 35,000 s"
          ],
          [
            "Porosity loss = ⟨(ε₀ − ε) / ε₀⟩",
            "Volume-averaged, in percent"
          ]
        ]
      },
      {
        "type": "flow",
        "title": "Optimization loop",
        "columns": [
          [
            "BoTorch proposes 3 designs (T, ε₀)"
          ],
          [
            "COMSOL reactor simulation to 35,000 s"
          ],
          [
            "H₂ rate and porosity loss"
          ],
          [
            "Refit GP surrogates"
          ],
          [
            "Update the Pareto front"
          ]
        ],
        "loop": "6 Sobol starting designs, then 3 adaptive batches of 3"
      }
    ],
    "trailer": "assets/video/showcase/methane-decomposition.mp4",
    "trailerPoster": "assets/img/showcase/methane-decomposition.jpg"
  },
  {
    "id": "corrosion-inhibition",
    "title": "Physics-Based Modeling and Bayesian Optimization of CO₂ Corrosion Inhibition in Oil and Gas Pipelines",
    "subtitle": "COMSOL framework coupling electrochemical kinetics, Nernst–Planck transport and inhibitor adsorption–desorption for TOFA–DETA imidazoline, with Bayesian optimization of the dosing strategy.",
    "category": "multiphysics",
    "filters": [
      "multiphysics",
      "ai"
    ],
    "tags": [
      "COMSOL",
      "Corrosion Inhibition",
      "Nernst–Planck",
      "Bayesian Optimization"
    ],
    "image": "assets/img/showcase/corrosion-inhibition.jpg",
    "metrics": [
      [
        "TOFA–DETA",
        "Imidazoline inhibitor"
      ],
      [
        "θ",
        "Surface coverage modelled"
      ],
      [
        "Dose",
        "Optimization target"
      ]
    ],
    "overview": "I developed a COMSOL Multiphysics framework to investigate and optimize CO₂-induced corrosion inhibition in carbon-steel pipelines, linking inhibitor transport and adsorption to the electrochemical corrosion rate and searching for dosing strategies that protect the steel with less chemical.",
    "challenge": "Inhibitor is injected continuously into pipelines, so too little lets corrosion through and too much wastes chemical. Protection depends on how the molecules reach the steel, how long they stay adsorbed and how much surface they cover, which is a coupled transport and electrochemistry problem.",
    "build": "Extended the CO₂ corrosion model with electrochemical kinetics, Nernst–Planck transport and dynamic adsorption–desorption of the inhibitor. Linked surface coverage to the corrosion current so uncovered steel carries the reaction. Ran parametric and sensitivity studies on inhibitor concentration, molecular diffusion, coverage and kinetics, with numerical verification. Designed a Bayesian optimization method to choose dosing that maximizes protection while limiting chemical use.",
    "outcome": "A physics-based model that explains protection through coverage instead of fitting an efficiency curve. A dosing optimization method that uses the model as its evaluator.",
    "methodology": [
      "Extended the CO₂ corrosion model with electrochemical kinetics, Nernst–Planck transport and dynamic adsorption–desorption of the inhibitor.",
      "Linked surface coverage to the corrosion current so uncovered steel carries the reaction.",
      "Ran parametric and sensitivity studies on inhibitor concentration, molecular diffusion, coverage and kinetics, with numerical verification.",
      "Designed a Bayesian optimization method to choose dosing that maximizes protection while limiting chemical use."
    ],
    "engineering": [
      "Inhibitor: 1-(2-aminoethyl)-2-alkyl-2-imidazoline from tall-oil fatty acid and diethylenetriamine",
      "Physics: Electrode kinetics, Nernst–Planck transport, adsorption–desorption",
      "Studied parameters: Concentration, diffusion, surface coverage, kinetics",
      "Optimization goal: Better protection, lower chemical consumption, more reliable operation"
    ],
    "results": [
      "A physics-based model that explains protection through coverage instead of fitting an efficiency curve.",
      "A dosing optimization method that uses the model as its evaluator."
    ],
    "tools": [
      "COMSOL Multiphysics",
      "Nernst–Planck transport",
      "Adsorption–desorption kinetics",
      "Bayesian optimization"
    ],
    "future": "Calibrate adsorption constants against inhibitor test data, then report the optimized dosing window and its sensitivity to flow and temperature.",
    "note": "No optimized dose or protection efficiency has been reported yet. The surrogate and acquisition curves in the trailer are illustrative.",
    "number": "15",
    "visuals": [
      {
        "type": "equations",
        "title": "Model relations",
        "items": [
          [
            "CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻",
            "CO₂ hydration chemistry"
          ],
          [
            "Fe → Fe²⁺ + 2e⁻   ·   2H⁺ + 2e⁻ → H₂",
            "Anodic and cathodic reactions"
          ],
          [
            "θ = K_ads·C / (1 + K_ads·C)",
            "Langmuir surface coverage"
          ],
          [
            "i_corr ∝ (1 − θ)",
            "Corrosion carried by uncovered steel"
          ]
        ]
      },
      {
        "type": "flow",
        "title": "Dose optimization loop",
        "columns": [
          [
            "Candidate dose"
          ],
          [
            "COMSOL corrosion model"
          ],
          [
            "Corrosion rate and inhibitor use"
          ],
          [
            "Update surrogate"
          ],
          [
            "Choose next dose"
          ]
        ],
        "loop": "Repeat until the dosing window converges"
      }
    ],
    "trailer": "assets/video/showcase/corrosion-inhibition.mp4",
    "trailerPoster": "assets/img/showcase/corrosion-inhibition.jpg"
  }
];
