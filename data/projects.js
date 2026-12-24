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
    "subtitle": "A complete oil refinery built as one connected computer model in Aspen HYSYS: 450.7 tonnes of crude oil per hour turned into fuel components, with the refinery making part of its own hydrogen.",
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
    "story": [
      {
        "label": "Context",
        "title": "Most of the barrel needs more than distillation",
        "text": "When Basrah Medium crude is distilled, <b>63.7%</b> leaves the first column as heavy residue. Turning it into fuels takes a chain of units that depend on each other."
      },
      {
        "label": "Goal",
        "title": "One connected model, not ten separate units",
        "text": "Each unit receives the real product of the unit before it, so yields, product quality and hydrogen can be studied across the whole refinery."
      },
      {
        "label": "What I did",
        "title": "Built the full processing chain in Aspen HYSYS V11",
        "text": "Crude assay, atmospheric and vacuum columns, three conversion units (hydrocracking, FCC, visbreaking) and four upgrading units (hydrotreating, reforming, isomerization, alkylation)."
      },
      {
        "label": "Result",
        "title": "A connected refinery with measurable performance",
        "text": "<b>77.6 wt%</b> hydrocracker conversion, <b>RON ≈ 108</b> reformate, <b>4,095 Sm³/h</b> of hydrogen, and naphtha sulfur cut from about 99 ppmw to near zero."
      }
    ],
    "overview": "Crude oil is a mixture of thousands of molecules, and a refinery is a chain of units that separates it and converts it into fuels. I built that whole chain as one connected simulation in Aspen HYSYS V11, from the incoming crude to petrol, diesel and jet-fuel components. Because each unit feeds the next, the model shows how a change in one place moves through the rest of the refinery.",
    "challenge": "Simulating one unit is routine; connecting ten is not. Each unit describes the oil in its own way, so the cuts passed between units must stay consistent, and the hydrogen made in one unit has to match what the others consume. The task was to keep the whole chain coherent and to record honestly where it still needs checking.",
    "build": "I described the crude (Basrah Medium) from its laboratory assay, prepared it with heating and washing, and split it by boiling range in an atmospheric column and a vacuum column. The heavy cuts go to three conversion units that break large molecules into smaller ones; the light cuts go to four units that clean them and raise their octane. The reformer also produces hydrogen for the rest of the plant.",
    "outcome": "The model processes about 450.7 t/h of crude. Almost two-thirds leaves the first column as heavy residue, which is why the conversion units matter. The hydrocracker converts about 77.6 wt% of its feed, the reformer makes petrol blend stock with an octane number near 108 plus about 4,095 Sm³/h of hydrogen, and the naphtha treater removes almost all of the sulfur (from about 99 ppm). These are simulation results; refinery-wide balances still need final checks.",
    "glossary": [
      [
        "Distillation column",
        "A tall vessel that separates a liquid mixture by boiling point: light products leave at the top, heavy ones at the bottom."
      ],
      [
        "Hydrocracking",
        "Breaking heavy oil molecules into lighter fuels using hydrogen and a catalyst."
      ],
      [
        "Octane number (RON)",
        "How well petrol resists knocking in an engine; the higher, the better."
      ],
      [
        "Reformer",
        "A unit that rearranges naphtha molecules to raise their octane and releases hydrogen as a by-product."
      ]
    ],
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
        "caption": "Read left to right: heavy cuts go to the conversion units, light naphtha is cleaned and upgraded, and hydrogen from the reformer goes back to the units that use it."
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
        "caption": "What the first column makes from 450.7 t/h of crude. The long last bar is heavy residue: most of the barrel still needs further processing."
      },
      {
        "type": "bars",
        "title": "Aromatics in the reformate",
        "unit": "wt%",
        "data": [
          [
            "Benzene",
            9.2
          ],
          [
            "Toluene",
            10.8
          ],
          [
            "Xylenes",
            11.9
          ],
          [
            "All aromatics (total)",
            53.5
          ]
        ],
        "caption": "About half of the reformate is aromatic molecules, which is where its high octane comes from. A final petrol blend would have to respect legal limits on benzene and total aromatics."
      }
    ],
    "trailer": "assets/video/showcase/refinery.mp4",
    "trailerPoster": "assets/img/showcase/refinery.jpg"
  },
  {
    "id": "zeolite",
    "number": "02",
    "title": "AI-Driven Zeolite Synthesis Prediction",
    "subtitle": "A machine-learning model that predicts which zeolite crystal structure a synthesis recipe will produce, so chemists can choose promising experiments before going to the lab.",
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
    "story": [
      {
        "label": "Context",
        "title": "Thousands of zeolites are possible, only 255 have been made",
        "text": "Zeolites are porous crystals used as catalysts and filters. Finding the recipe for a new structure takes many slow laboratory trials."
      },
      {
        "label": "Goal",
        "title": "Predict the structure before the experiment",
        "text": "Learn from past synthesis records which crystal structure a recipe will give, so the most promising recipes are tested first."
      },
      {
        "label": "What I did",
        "title": "Trained three models on gel, conditions and template",
        "text": "Inputs combine the gel chemistry, crystallization temperature and time, and descriptors of the template molecule. I compared a neural network, a random forest and XGBoost."
      },
      {
        "label": "Result",
        "title": "XGBoost predicts the right structure 76% of the time",
        "text": "XGBoost reached <b>0.76</b> accuracy and weighted F1; the random forest recognized rare structures best (macro recall <b>0.63</b>)."
      }
    ],
    "overview": "Zeolites are porous crystals used as catalysts and molecular filters. Thousands of structures are possible on paper, but only 255 have ever been made, partly because finding the right recipe takes many slow laboratory trials. I trained models on past synthesis records to predict which structure a recipe will give, so the most promising experiments can be tried first.",
    "challenge": "Past synthesis records are incomplete, written in different ways, and dominated by a few common structures while many others appear only a handful of times. Many records also have no structure assigned at all. The model had to learn from this uneven data without throwing that information away.",
    "build": "I combined three kinds of input: the chemical make-up of the starting gel, the crystallization temperature and time, and a numerical description of the organic template molecule that steers the crystal's shape, generated from its SMILES text code. I kept the most useful inputs, filled gaps statistically, kept records without a structure as their own class, and compared a neural network, a random forest and XGBoost.",
    "outcome": "XGBoost predicted the right structure class 76% of the time, ahead of the random forest (73%) and the neural network (61%). The random forest was best at recognizing rare structures (macro recall 0.63). Both views matter: a model can look accurate overall while still missing the uncommon structures that are often the most interesting.",
    "glossary": [
      [
        "Zeolite",
        "A crystal full of molecule-sized pores, used as a catalyst and as a molecular sieve."
      ],
      [
        "OSDA (template molecule)",
        "An organic molecule added to the synthesis gel that steers which pore structure forms."
      ],
      [
        "Accuracy and F1 score",
        "Accuracy is the share of correct predictions. F1 balances how many predictions are right with how many true cases are found; 1.0 is perfect."
      ],
      [
        "Macro average",
        "A score averaged equally over all classes, so rare classes count as much as common ones."
      ]
    ],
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
        "decimals": 2,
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
        "caption": "Higher is better for every score. The two tree-based models beat the neural network on this table-style data; macro scores are lower for all three because rare structures are harder to predict."
      },
      {
        "type": "bars",
        "title": "Synthesis records per structure class",
        "unit": "Number of synthesis routes, ten largest classes",
        "data": [
          [
            "Failed",
            6137
          ],
          [
            "MFI",
            2244
          ],
          [
            "CHA",
            1418
          ],
          [
            "*BEA",
            1164
          ],
          [
            "AFI",
            914
          ],
          [
            "MTW",
            593
          ],
          [
            "LTA",
            556
          ],
          [
            "FAU",
            546
          ],
          [
            "MOR",
            489
          ],
          [
            "MWW",
            464
          ]
        ],
        "caption": "How many records each structure class has: one large group without an assigned structure and a long tail of rare structures."
      }
    ],
    "trailer": "assets/video/showcase/zeolite.mp4",
    "trailerPoster": "assets/img/showcase/zeolite.jpg"
  },
  {
    "id": "exchanger",
    "number": "03",
    "title": "3D CFD & Thermal Analysis of a Baffled Heat Exchanger",
    "subtitle": "A 3D computer simulation of how hot water warms cold air inside a shell-and-tube heat exchanger, and how the internal baffles trade better heating for extra pressure loss.",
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
    "story": [
      {
        "label": "Context",
        "title": "Baffles improve heating but cost pressure",
        "text": "In a shell-and-tube exchanger, baffles make the air zig-zag across the tubes. That improves heating but adds resistance and dead zones."
      },
      {
        "label": "Goal",
        "title": "See both effects in one 3D model",
        "text": "Show where the air flows, where it heats up and how much pressure the baffles cost."
      },
      {
        "label": "What I did",
        "title": "3D CFD model with turbulent flow and heat transfer",
        "text": "Built in COMSOL with real water, air and steel properties, a k–ε turbulence model, thin-layer tube walls and a mesh refined near the walls."
      },
      {
        "label": "Result",
        "title": "Faster air for a small pressure loss",
        "text": "With water at <b>80 °C</b> and air at <b>5 °C</b>, the air speeds up from 1 to about <b>1.2–1.3 m/s</b> in the gaps for only <b>≈ 10.5 Pa</b> of pressure loss."
      }
    ],
    "overview": "A shell-and-tube heat exchanger passes one fluid through tubes and another around them, so heat moves through the tube walls without the fluids mixing. I built a three-dimensional COMSOL model of one, with hot water in the tubes and cold air outside, to see where the air flows, where it heats up and what the baffles inside cost in pressure.",
    "challenge": "Baffles are plates that force the air to zig-zag across the tubes. That improves contact and heating, but it also adds resistance, so the fan has to push harder, and it can leave dead zones where the air barely moves. The model needed to show both effects in the same picture.",
    "build": "I drew the geometry, gave water, air and steel their real material properties, and solved the turbulent air flow together with heat transfer (a k–ε turbulence model coupled with heat transfer in fluids). The tube walls are modelled as thin heat-resisting layers, and the mesh is refined near the walls, where temperature and velocity change fastest.",
    "outcome": "With water entering at 80 °C and air at 5 °C, the baffles speed the air up from 1 m/s to about 1.2–1.3 m/s in the narrow gaps, for a pressure loss of only about 10.5 Pa. Coloured streamlines show the air warming into the mid-teens °C along its path. These are local results for one case, not a full rating of the exchanger.",
    "glossary": [
      [
        "Baffle",
        "A plate inside the shell that redirects the flow back and forth across the tubes."
      ],
      [
        "CFD",
        "Computational fluid dynamics: solving the equations of fluid flow on a computer."
      ],
      [
        "Pressure drop",
        "The pressure lost as a fluid flows through equipment; more pressure drop means more pump or fan power."
      ],
      [
        "k–ε model",
        "A standard way of approximating turbulence in flow simulations."
      ]
    ],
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
        ],
        "caption": "Heat moves from the hot water, through the steel tube wall, into the cold air."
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
        "caption": "The baffles squeeze the air through narrow gaps and speed it up by about a quarter. Faster air picks up heat better but costs pressure."
      }
    ],
    "trailer": "assets/video/showcase/exchanger.mp4",
    "trailerPoster": "assets/img/showcase/exchanger.jpg"
  },
  {
    "id": "solubility",
    "number": "04",
    "title": "Organic Solubility Prediction with Molecular ML",
    "subtitle": "A machine-learning model that predicts how well an organic compound dissolves in a solvent, learned from 54,273 laboratory measurements, to screen solvents before running experiments.",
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
    "story": [
      {
        "label": "Context",
        "title": "Choosing a solvent usually means many experiments",
        "text": "Measuring how well a compound dissolves in each candidate solvent is slow and repetitive laboratory work."
      },
      {
        "label": "Goal",
        "title": "Rule out poor solvents on a computer first",
        "text": "Predict solubility from the compound, the solvent and the temperature."
      },
      {
        "label": "What I did",
        "title": "Trained four models on 54,273 measurements",
        "text": "Each molecule became seven RDKit descriptors, plus temperature; 80/20 train–test split, bootstrap uncertainty and an extra experimental check."
      },
      {
        "label": "Result",
        "title": "The neural network explains 91% of the variation",
        "text": "Test <b>R² = 0.9122</b> with almost the same error as in training, and an average error of <b>0.00458</b> on the extra experimental data."
      }
    ],
    "overview": "Choosing a solvent for a reaction, a purification or a medicine usually means measuring solubility again and again. I trained machine-learning models on 54,273 published measurements (BigSolDB) to predict solubility from the structure of the compound, the structure of the solvent and the temperature, so poor combinations can be ruled out on a computer first.",
    "challenge": "Solubility depends on both molecules and on temperature at once, and the data came from many sources. The molecules had to be turned into numbers a model can use, bad records removed, and the models tested on data they had never seen, including how far each prediction can be trusted.",
    "build": "I converted each molecule's SMILES text code into seven chemical descriptors with RDKit, covering size, polarity, water affinity, hydrogen bonding and flexibility, then added temperature and cleaned the records. Four models were trained on 80% of the data and tested on the other 20%. The best one was also checked with a bootstrap ensemble for uncertainty and on an extra set of experimental data.",
    "outcome": "A neural network (MLP) gave the best results: on unseen test data it explains about 91% of the variation in solubility (R² = 0.9122), with almost the same error as in training, so it is not simply memorizing. On the extra experimental set its average error was 0.00458. The Gaussian process model failed on a dataset this large (R² = 0.23).",
    "glossary": [
      [
        "SMILES",
        "A short line of text that describes a molecule's structure."
      ],
      [
        "Descriptor",
        "A number calculated from a molecule, such as its weight or polarity, used as a model input."
      ],
      [
        "R²",
        "How much of the variation in the data the model explains; 1.0 is perfect."
      ],
      [
        "RMSE and MAE",
        "The typical size of the prediction error; lower is better."
      ]
    ],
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
        "caption": "Share of the variation explained on unseen test data (higher is better). The neural network leads; the Gaussian process does not cope with a dataset of this size."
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
        "caption": "Typical prediction error on the same test data (lower is better)."
      }
    ],
    "trailer": "assets/video/showcase/solubility.mp4",
    "trailerPoster": "assets/img/showcase/solubility.jpg"
  },
  {
    "id": "vcm",
    "number": "05",
    "title": "Integrated Vinyl Chloride Monomer Production",
    "subtitle": "A connected Aspen HYSYS model of a plant making vinyl chloride, the building block of PVC, that reuses its own by-products and produces about 45 tonnes per hour.",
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
    "story": [
      {
        "label": "Context",
        "title": "PVC starts with vinyl chloride",
        "text": "VCM is made by turning ethylene and chlorine into EDC, then cracking the EDC into VCM and hydrogen chloride."
      },
      {
        "label": "Goal",
        "title": "Model the whole plant with its recycle loops",
        "text": "The HCl and unconverted EDC are reused inside the plant, so every loop has to balance at the same time."
      },
      {
        "label": "What I did",
        "title": "Three reactions and three recycle loops in Aspen HYSYS V11",
        "text": "Direct chlorination, oxychlorination and EDC cracking, with compression, quenching and the columns that separate HCl, EDC and VCM."
      },
      {
        "label": "Result",
        "title": "45.2 t/h of VCM with all loops closed",
        "text": "The converged model produces <b>45,170 kg/h</b> of VCM while reusing its own HCl and EDC."
      }
    ],
    "overview": "Vinyl chloride monomer (VCM) is the raw material for PVC plastic. It is made in two steps: ethylene and chlorine are first combined into ethylene dichloride (EDC), which is then cracked by heat into VCM and hydrogen chloride (HCl). I modelled the full plant in Aspen HYSYS V11, including the loops that send unused material back to be used again.",
    "challenge": "The plant is a set of linked loops. The HCl released when EDC is cracked feeds another reaction step (oxychlorination), and EDC that did not crack is purified and sent back. All these loops have to balance at the same time, or the simulation does not converge.",
    "build": "I modelled the three reaction steps (direct chlorination, oxychlorination and EDC cracking), together with feed mixing, compression, heating, quenching and the columns that separate HCl, EDC and VCM. Three recycle loops connect them: EDC recovery, EDC returned from the VCM purification, and HCl returned to oxychlorination.",
    "outcome": "The converged model produces about 45,170 kg/h of VCM (45.2 t/h) with all three recycle loops closed. It shows how reusing HCl and EDC ties the plant together, and gives a base for studying raw-material use, separation load and utilities.",
    "glossary": [
      [
        "VCM",
        "Vinyl chloride monomer: the small molecule that is joined into long chains to make PVC."
      ],
      [
        "EDC",
        "Ethylene dichloride: the intermediate that is cracked to make VCM."
      ],
      [
        "Oxychlorination",
        "A reaction that turns ethylene, HCl and oxygen into EDC, reusing the plant's own HCl."
      ],
      [
        "Recycle loop",
        "A stream that returns unreacted or by-product material to an earlier step."
      ]
    ],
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
        ],
        "caption": "The three reactions: two routes make EDC, and cracking turns EDC into VCM and HCl."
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
        "caption": "Read left to right. The three recycle loops (RCY-1, RCY-2, RCY-3) send EDC and HCl back so little material is wasted."
      }
    ],
    "trailer": "assets/video/showcase/vcm.mp4",
    "trailerPoster": "assets/img/showcase/vcm.jpg"
  },
  {
    "id": "corrosion",
    "number": "06",
    "title": "CO₂ Corrosion of Carbon Steel",
    "subtitle": "A computer model showing how CO₂ dissolved in water corrodes carbon-steel pipes, and how fast the steel is lost as CO₂ pressure and temperature rise.",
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
    "story": [
      {
        "label": "Context",
        "title": "CO₂ in water attacks steel pipes",
        "text": "Dissolved CO₂ forms a weak acid that corrodes carbon steel, a major cause of pipeline failures in oil and gas."
      },
      {
        "label": "Goal",
        "title": "Predict steel loss from CO₂ pressure and temperature",
        "text": "Link the chemistry next to the steel surface to the millimetres of steel lost each year."
      },
      {
        "label": "What I did",
        "title": "Electrochemical model of a 50 µm surface layer",
        "text": "Built in COMSOL 6.3 with ion transport, CO₂–water equilibria and the iron and hydrogen surface reactions; run for 8 CO₂ pressures at 20, 50 and 80 °C."
      },
      {
        "label": "Result",
        "title": "Five times faster corrosion at 80 °C",
        "text": "At 3 bar CO₂ the rate rises from <b>0.5 mm/year</b> at 20 °C to <b>1.3 mm/year</b> at 50 °C and <b>2.6–2.7 mm/year</b> at 80 °C."
      }
    ],
    "overview": "When CO₂ dissolves in water it forms a weak acid that attacks carbon steel, a major cause of pipeline failures in oil and gas. I built an electrochemical model in COMSOL 6.3 that follows the chemistry in the thin layer of water next to the steel and turns the corrosion current into millimetres of steel lost per year.",
    "challenge": "The water touching the steel is not the same as the bulk water: reactions at the surface change its acidity and its concentrations. To predict corrosion, the model had to resolve those changes in a 50 µm layer and link them to the electrical current that dissolves the iron.",
    "build": "I modelled the 50 µm water layer next to the steel: how dissolved species move (diffusion and migration in the electric field), the CO₂–water chemical equilibria, and the two surface reactions, iron dissolving and hydrogen forming. I then ran the model for eight CO₂ pressures from 0.01 to 3 bar, each at 20, 50 and 80 °C.",
    "outcome": "At 3 bar CO₂, the predicted corrosion rate climbs from about 0.5 mm/year at 20 °C to 1.3 mm/year at 50 °C and 2.6–2.7 mm/year at 80 °C, roughly five times faster. The pH and concentration profiles show the local conditions behind this trend. The model has not yet been compared with experiments.",
    "glossary": [
      [
        "Corrosion rate (mm/year)",
        "How much steel thickness is lost each year."
      ],
      [
        "CO₂ partial pressure",
        "The part of the gas pressure due to CO₂; the higher it is, the more CO₂ dissolves in the water."
      ],
      [
        "Diffusion layer",
        "The thin film of liquid at the metal surface where concentrations differ from the bulk."
      ],
      [
        "Nernst–Planck equation",
        "Describes how dissolved ions move, both by diffusion and in an electric field."
      ]
    ],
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
        "caption": "Same CO₂ pressure (3 bar), three temperatures: going from 20 to 80 °C makes the steel corrode about five times faster."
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
        ],
        "caption": "Iron dissolves at the steel surface while hydrogen ions take up the released electrons."
      }
    ],
    "trailer": "assets/video/showcase/corrosion.mp4",
    "trailerPoster": "assets/img/showcase/corrosion.jpg"
  },
  {
    "id": "oil",
    "number": "07",
    "title": "Oil Degradation & Condition Monitoring",
    "subtitle": "A machine-learning model that estimates how worn a machine's lubricating oil is from sensor readings, so the oil can be changed when needed rather than on a fixed schedule.",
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
    "story": [
      {
        "label": "Context",
        "title": "Worn oil damages machines",
        "text": "Lubricating oil degrades with heat, particles and water, yet it is often changed on a fixed schedule."
      },
      {
        "label": "Goal",
        "title": "Estimate oil condition from sensor readings",
        "text": "Predict an Oil Degradation Index so the oil is changed when it is actually worn."
      },
      {
        "label": "What I did",
        "title": "Neural network on 258,646 sensor records",
        "text": "Checked missing data (oil flow absent in about 23% of records), flagged inputs that could leak the answer and trained an MLP with an uncertainty indicator."
      },
      {
        "label": "Result",
        "title": "94% of the variation explained on test data",
        "text": "Test <b>R² = 0.940</b>, close to the training score of <b>0.955</b>, so the model is not just memorizing its data."
      }
    ],
    "overview": "Lubricating oil wears out as it heats up, collects particles and absorbs water, and worn oil damages machines. I trained a neural network on 258,646 sensor records to estimate an Oil Degradation Index from measurements such as humidity, temperature, viscosity and particle contamination, supporting condition-based maintenance.",
    "challenge": "Real sensor data are messy: oil flow was missing in about 23% of records and several other sensors in about 5%, with some extreme readings. There was also a hidden trap: three recorded oil-health values are partly used to calculate the index itself, so a model using them could look accurate without truly predicting anything.",
    "build": "I grouped the 19 recorded variables by what they physically measure, checked the missing and extreme values, flagged the three parameters at risk of leaking the answer, prepared the data and trained a multilayer perceptron (MLP) neural network that also reports an uncertainty indicator.",
    "outcome": "The model explains about 94% of the variation in the index on test data (R² = 0.940), close to its training score (0.955), so it generalizes within this dataset. The real proof for maintenance use is the next step: testing it on data from later dates or from other machines.",
    "glossary": [
      [
        "Oil Degradation Index",
        "A single number that summarizes how worn the oil is."
      ],
      [
        "Target leakage",
        "When a model's inputs secretly contain the answer, which makes it look better than it really is."
      ],
      [
        "MLP (neural network)",
        "A model made of layers of simple calculations that learns patterns from examples."
      ],
      [
        "R²",
        "The share of the variation the model explains; 1.0 is perfect."
      ]
    ],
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
        "caption": "Share of records missing each measurement. Oil flow is missing in almost a quarter of records, so the way gaps are filled matters most for that sensor."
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
        "caption": "Training and test scores are close, which means the model is not just memorizing its training data."
      }
    ],
    "trailer": "assets/video/showcase/oil.mp4",
    "trailerPoster": "assets/img/showcase/oil.jpg"
  },
  {
    "id": "distillation",
    "number": "08",
    "title": "Distillation Vapour-Pressure Prediction Platform",
    "subtitle": "A simple web app that predicts a distillation column's vapour pressure from 17 operating readings, with live charts so an operator can test changes before making them.",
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
    "story": [
      {
        "label": "Context",
        "title": "Some quality values arrive only after lab tests",
        "text": "Column operators watch many readings, but vapour pressure is not measured directly in real time."
      },
      {
        "label": "Goal",
        "title": "A what-if tool for operators",
        "text": "Predict vapour pressure from 17 process readings and let users test a change before making it."
      },
      {
        "label": "What I did",
        "title": "Regression model inside a Streamlit app",
        "text": "Linear regression on 253 operating points, saved in ONNX format and served in an app with a column drawing and temperature profiles."
      },
      {
        "label": "Result",
        "title": "R² ≈ 0.95 with instant predictions",
        "text": "Typical error of <b>1.05</b> (MAE) on the available data; edited inputs update the prediction at once, for example to <b>58.10</b> or <b>48.33</b>."
      }
    ],
    "overview": "Operators of a distillation column watch many temperatures, flows and pressures, but some quality values are only known after laboratory tests. I trained a model on 253 recorded operating points to predict the column's vapour pressure from 17 process readings, and put it in a Streamlit web app where a user can change the inputs and see the prediction straight away.",
    "challenge": "The 17 readings move together and are strongly related, and the result had to be usable by someone who does not write code. The task was to learn the combined relationship and package it as a tool that answers the question: what happens if I change this?",
    "build": "I analysed the dataset, fitted a linear regression model and saved it in ONNX format, so the app loads it instantly without retraining. The Streamlit app shows a drawing of the column, the current and reference temperature profiles, and the predicted vapour pressure as the inputs are edited.",
    "outcome": "On the available data the model explains about 95% of the variation in vapour pressure (R² ≈ 0.95), with a typical error of about 1.05 (MAE). Two demonstration input sets gave predictions of 58.10 and 48.33, showing the what-if workflow in action. A separate test set is still needed before relying on it in operation.",
    "glossary": [
      [
        "Vapour pressure",
        "The pressure at which a liquid starts to boil at a given temperature; a key measure of product quality."
      ],
      [
        "Linear regression",
        "A model that predicts a value as a weighted sum of the inputs."
      ],
      [
        "ONNX",
        "A standard file format for trained models that many programs can run."
      ],
      [
        "Streamlit",
        "A Python tool for building simple interactive web apps."
      ]
    ],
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
        ],
        "caption": "R² close to 1 means a close fit; MAE and RMSE are typical errors in the target's own units."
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
        ],
        "caption": "From recorded plant data to a screen an operator can use."
      }
    ],
    "trailer": "assets/video/showcase/distillation.mp4",
    "trailerPoster": "assets/img/showcase/distillation.jpg"
  },
  {
    "id": "hda",
    "number": "09",
    "title": "Toluene Hydrodealkylation in a Membrane Reactor",
    "subtitle": "A reactor simulation comparing two ways of feeding hydrogen to turn toluene into benzene: all of it at the inlet, or part of it gradually through a membrane wall.",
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
    "story": [
      {
        "label": "Context",
        "title": "Benzene from toluene, with an unwanted side reaction",
        "text": "Toluene reacts with hydrogen to make benzene, but some of the benzene turns into biphenyl."
      },
      {
        "label": "Goal",
        "title": "Compare two ways of feeding hydrogen",
        "text": "All hydrogen at the inlet, or part of it added gradually through a membrane wall, compared on a fair basis."
      },
      {
        "label": "What I did",
        "title": "Non-isothermal reactor model in COMSOL",
        "text": "Five chemicals, temperature-dependent kinetics and an energy balance; in the membrane case hydrogen enters through the wall, driven by <b>0.5 atm</b>."
      },
      {
        "label": "Result",
        "title": "A fair basis for comparing the two designs",
        "text": "Profiles of every chemical and of the temperature along the reactor, with conversion, selectivity and total hydrogen use defined for both cases."
      }
    ],
    "overview": "Benzene, a basic chemical for plastics and fibres, can be made by reacting toluene with hydrogen. I modelled this reactor in COMSOL and compared the usual design, where all the hydrogen enters at the start, with a membrane reactor that also feeds hydrogen in gradually through its wall as the reaction uses it up.",
    "challenge": "A side reaction turns some of the benzene into biphenyl, an unwanted heavier product, so converting more toluene is not enough: the benzene must survive. The membrane also adds extra hydrogen, so a fair comparison has to separate the benefit of spreading hydrogen out from the benefit of simply adding more of it.",
    "build": "I built a plug-flow reactor model (the gas moves through the tube like a train of thin slices) with the five chemicals involved, temperature-dependent reaction rates and an energy balance, because the reactions change the temperature and the temperature changes the reactions. In the membrane case, hydrogen enters through the wall, driven by a 0.5 atm pressure difference (2.5 atm outside, 2 atm inside).",
    "outcome": "The model calculates how each chemical and the temperature change along the reactor for both designs, and defines fair measures for comparing them: toluene conversion, benzene yield and selectivity, and total hydrogen use. It is a framework for the comparison; a final numerical winner is not yet reported.",
    "glossary": [
      [
        "Hydrodealkylation",
        "Removing a side group from a molecule with hydrogen; here toluene loses its methyl group and becomes benzene."
      ],
      [
        "Membrane reactor",
        "A reactor whose wall lets one gas, here hydrogen, pass in along its length."
      ],
      [
        "Selectivity",
        "The share of the reacted feed that becomes the wanted product."
      ],
      [
        "Plug-flow reactor",
        "A tube reactor in which the gas moves forward without mixing back."
      ]
    ],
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
        ],
        "caption": "The wanted reaction makes benzene; the side reaction turns benzene into biphenyl and can run both ways."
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
        ],
        "caption": "Same reactor, two hydrogen strategies."
      },
      {
        "type": "flow",
        "title": "Why temperature and chemistry are solved together",
        "columns": [
          [
            "Temperature"
          ],
          [
            "Reaction rates"
          ],
          [
            "Composition"
          ],
          [
            "Heat released"
          ],
          [
            "New temperature"
          ]
        ],
        "caption": "Each step feeds the next, so the model solves the temperature and the chemistry at the same time instead of fixing the temperature."
      }
    ],
    "trailer": "assets/video/showcase/hda.mp4",
    "trailerPoster": "assets/img/showcase/hda.jpg"
  },
  {
    "id": "methane-co2-carbon",
    "number": "10",
    "title": "Catalytic Methane–CO₂ Conversion to Syngas & Carbon",
    "subtitle": "A reactor model that turns two greenhouse gases, methane and CO₂, into syngas and solid carbon, built so that catalysts and operating conditions can be screened automatically.",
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
    "story": [
      {
        "label": "Context",
        "title": "Two greenhouse gases, two useful products",
        "text": "Methane and CO₂ can react into syngas (H₂ + CO) while also forming solid carbon."
      },
      {
        "label": "Goal",
        "title": "Screen catalysts and conditions automatically",
        "text": "Judge conversion, gas quality, carbon and catalyst life together, without setting up each case by hand."
      },
      {
        "label": "What I did",
        "title": "A COMSOL reactor model used as a test bench",
        "text": "Dry reforming plus two carbon-forming reactions, coupled with heat, flow and transport; carbon build-up changes the porosity of the bed."
      },
      {
        "label": "Result",
        "title": "Every candidate scored on the same basis",
        "text": "The model returns conversion, H₂ and CO output, carbon yield and signs of deactivation, ready for design of experiments and Bayesian optimization."
      }
    ],
    "overview": "Methane and CO₂ are both greenhouse gases. Over a catalyst they can react into syngas, a mix of hydrogen and carbon monoxide used to make fuels and chemicals, while also forming solid carbon that could become a valuable material. I built a COMSOL reactor model of this process and set it up as an automatic test bench for comparing catalysts and operating conditions.",
    "challenge": "The goals compete. More conversion and more carbon sound good, but carbon that builds up blocks the catalyst's pores, slows the gas and shortens the catalyst's life. A useful screening tool has to judge conversion, gas quality, carbon and catalyst stability together, including how the bed changes as carbon accumulates.",
    "build": "I coupled the reactions (dry reforming plus two carbon-forming routes) with heat transfer, gas flow and mass transport through the porous catalyst bed, and linked carbon build-up to changes in the bed's porosity and permeability. Candidate catalysts and conditions can be fed in automatically; the model returns conversion, hydrogen and CO output, carbon yield and signs of deactivation, ready for design of experiments and Bayesian optimization.",
    "outcome": "The result is a working simulation test bench that scores every candidate on the same basis, so trade-offs between syngas, carbon and catalyst life can be compared systematically. No optimum catalyst or experimentally confirmed carbon structure has been reported yet.",
    "glossary": [
      [
        "Syngas",
        "A mixture of hydrogen (H₂) and carbon monoxide (CO), a starting point for fuels and chemicals."
      ],
      [
        "Dry reforming",
        "Reacting methane with CO₂, instead of steam, to make syngas."
      ],
      [
        "Boudouard reaction",
        "Carbon monoxide turning into solid carbon and CO₂."
      ],
      [
        "Bayesian optimization",
        "A search method that places each next test where it is most likely to improve the result."
      ]
    ],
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
        ],
        "caption": "Dry reforming makes syngas; methane decomposition and the Boudouard reaction deposit solid carbon."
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
        "loop": "Next candidate",
        "caption": "Each candidate runs through the same reactor model and is scored on the same outputs."
      }
    ],
    "trailer": "assets/video/showcase/methane-co2-carbon.mp4",
    "trailerPoster": "assets/img/showcase/methane-co2-carbon.jpg"
  },
  {
    "id": "co2-battery",
    "number": "11",
    "title": "CO₂ Battery — Integrated Energy Storage Engineering",
    "subtitle": "Multidisciplinary computational assessment of a nominal 60 MWh CO₂-based energy storage system integrated with a 20 MWp solar photovoltaic plant, combining thermodynamic simulation, transient heat transfer, hydraulic analysis and industrial process design.",
    "caseModule": "co2-battery",
    "category": "process",
    "filters": [
      "process",
      "multiphysics"
    ],
    "tags": [
      "Aspen Plus",
      "COMSOL Multiphysics",
      "PIPESIM",
      "AutoCAD Plant 3D",
      "Energy Storage"
    ],
    "image": "assets/img/co2-battery-plant.webp",
    "featured": true,
    "metrics": [
      [
        "60 MWh",
        "Nominal design"
      ],
      [
        "11.94 MW",
        "Modeled gross turbine output"
      ],
      [
        "882 t",
        "CO₂ per cycle"
      ]
    ],
    "overview": "Collaborative technical study (with Souhil Sid, project mentor and technical guide, University of Boumerdes) of a nominal 10 MW / 60 MWh closed-loop CO₂ Battery coupled with the existing 20 MWp PV plant in Adrar, Algeria. Aspen Plus models the charging and discharging cycles, COMSOL the transient packed-bed TES, PIPESIM the CO₂ network hydraulics, and AutoCAD Plant 3D the preliminary P&ID.",
    "challenge": "Shift daytime PV energy into the evening at utility scale under hot desert conditions (35 °C base case, 45 °C design case), where CO₂ cooling and liquefaction become harder.",
    "build": "Three-stage compression to 85 bar with compression-heat storage in a basalt packed bed, liquid CO₂ storage at 25 °C, then pumping to 110 bar, reheating and turbine expansion, followed by steady-state hydraulic checks and a P&ID.",
    "outcome": "Compression demand of 18.24 MW (82.1 MWh over 4.5 h) and a gross turbine output of 11.94 MW (71.65 MWh over 6 h) for 882 t of CO₂ per cycle. Line losses are 0.053 bar (charging) and 0.024 bar (discharging). The 87.3 % turbine-to-compressor energy ratio is not a round-trip efficiency.",
    "methodology": [
      "Aspen Plus steady-state charging and discharging cycles.",
      "COMSOL 2D axisymmetric porous-medium TES model, charge and discharge.",
      "PIPESIM 2026.2 steady-state charging and discharging networks.",
      "AutoCAD Plant 3D preliminary P&ID."
    ],
    "engineering": [
      "Charging: 2.5 → 5 → 15 → 85 bar; 200,000 kg/h; 4.5 h.",
      "Storage: 85 bar, 25 °C, liquid.",
      "Discharging: 85 → 110 bar pump, 4 bar turbine outlet; 150,000 kg/h; 6 h.",
      "TES: basalt bed, r = 6 m, H = 10.1 m, porosity 0.40."
    ],
    "results": [
      "Compression power 18.24 MW; COMP3 ≈ 58.1 % of it.",
      "Gross turbine output 11.94 MW; 71.65 MWh over 6 h.",
      "TES discharge temperature 305.22 → 266.59 °C over 6 h.",
      "Total line losses 0.053 bar (charging) and 0.024 bar (discharging)."
    ],
    "tools": [
      "Aspen Plus",
      "COMSOL Multiphysics",
      "PIPESIM",
      "AutoCAD Plant 3D"
    ],
    "future": "Plant-level energy balance, TES dataset reconciliation, net round-trip efficiency, cooling design for desert conditions, OLGA transient flow and experimental validation.",
    "note": "Simulation-based assessment. The 70 % round-trip efficiency is a design assumption, and no net round-trip efficiency has been calculated.",
    "trailer": "assets/video/showcase/co2-battery-v2.mp4",
    "trailerPoster": "assets/img/showcase/co2-battery-v2.jpg"
  },
  {
    "id": "solarinc",
    "number": "12",
    "title": "Solarinc — AI-Powered Solar Digital Twin",
    "subtitle": "A smart monitoring concept for solar plants that compares what the panels should produce with what they do produce, then points to the fault, its cost and the fix.",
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
    "story": [
      {
        "label": "Context",
        "title": "Solar losses are easy to miss",
        "text": "Dust, heat, ageing and badly aimed trackers lower output, especially in hot, dusty regions."
      },
      {
        "label": "Goal",
        "title": "Turn a drop in output into a clear decision",
        "text": "Tell operators where the problem is, how serious it is, how much energy it costs and what to do."
      },
      {
        "label": "What I did",
        "title": "Designed a digital-twin monitoring platform",
        "text": "Plant sensors, weather data, a digital twin, machine-learning forecasts, anomaly detection, image inspection and tracker checks in one workflow."
      },
      {
        "label": "Result",
        "title": "A complete route from data to maintenance",
        "text": "Presented as a platform design; forecasting accuracy and savings still need to be measured in the field."
      }
    ],
    "overview": "Solar panels lose output to dust, heat, ageing and badly aimed trackers, and the losses are easy to miss. Solarinc is a platform concept that builds a digital twin (a live computer copy) of a solar plant, compares expected and measured production, and turns any gap into a clear maintenance decision. It is aimed especially at hot, dusty regions.",
    "challenge": "Many causes can lower production at the same time: sunlight, panel temperature, dust, weather, wear and tracker angle. Saying that output is down is not enough; operators need to know where the problem is, how serious it is, how much energy it costs and what to do.",
    "build": "I designed the platform around sensor data from the plant (IoT), weather data, a digital twin of the system, machine-learning models for yield forecasting and anomaly detection, image analysis for visual inspection, and checks on solar-tracker positioning. Together they link monitoring with prediction and practical advice.",
    "outcome": "Solarinc defines a complete route from raw plant data to a maintenance decision. It is presented as a platform design: forecasting accuracy, recovered energy and cost savings have not yet been measured in the field.",
    "glossary": [
      [
        "Digital twin",
        "A computer model kept in step with a real system through live data."
      ],
      [
        "IoT",
        "Connected sensors that send their measurements over the internet."
      ],
      [
        "Soiling",
        "Dust and dirt on the panels that block sunlight."
      ],
      [
        "Anomaly detection",
        "Automatically spotting readings that do not match normal behaviour."
      ]
    ],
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
        ],
        "caption": "Data comes in on the left; the platform turns it into a decision on the right."
      },
      {
        "type": "flow",
        "title": "From a problem to an action",
        "columns": [
          [
            "Where is the problem?"
          ],
          [
            "How serious is it?"
          ],
          [
            "How much energy is lost?"
          ],
          [
            "What action to take?"
          ]
        ],
        "caption": "The four questions the platform is designed to answer for every deviation it finds."
      }
    ],
    "trailer": "assets/video/showcase/solarinc.mp4",
    "trailerPoster": "assets/img/showcase/solarinc.jpg"
  },
  {
    "id": "hydrocracking",
    "title": "Hydrocracking Process Modeling and AI Optimization",
    "subtitle": "An Aspen HYSYS model of a hydrocracker, the unit that turns heavy oil into petrol and diesel, linked to AI that chooses which simulations to run so good operating conditions are found faster.",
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
    "story": [
      {
        "label": "Context",
        "title": "More conversion is not always better",
        "text": "Running a hydrocracker harder raises conversion but also hydrogen use, and the diesel yield eventually stops rising."
      },
      {
        "label": "Goal",
        "title": "Find good operating conditions in fewer simulations",
        "text": "Avoid testing every combination in a slow, detailed simulator."
      },
      {
        "label": "What I did",
        "title": "Aspen HYSYS model linked to AI optimization",
        "text": "Varied temperature, pressure, hydrogen-to-oil ratio, LHSV and recycle; active learning and Bayesian optimization choose each next run."
      },
      {
        "label": "Result",
        "title": "78.94% conversion and a working optimization loop",
        "text": "<b>36.77 wt%</b> naphtha, <b>26.52 wt%</b> distillate and only <b>1.43 wt%</b> heavy residue in the documented case."
      }
    ],
    "overview": "A hydrocracker uses hydrogen and a catalyst to break heavy oil into lighter, more valuable fuels. I simulated the full unit in Aspen HYSYS and connected it to machine-learning optimization, which decides where the next simulation is most useful instead of testing every combination.",
    "challenge": "The operating settings interact. Running hotter or harder raises conversion but also hydrogen use, and the most valuable product, diesel-range distillate, does not keep rising with conversion. Testing every combination in a detailed simulator takes too long, so the search had to be smarter than a grid.",
    "build": "I built the unit in Aspen HYSYS (feed preparation, reactors, separation, hydrogen recycle and product recovery) and varied reactor temperature, pressure, hydrogen-to-oil ratio, space velocity (LHSV) and recycle ratio. The results trained active-learning and Bayesian-optimization models that place each new run where it teaches the most, with several goals at once: conversion, valuable yield and hydrogen use.",
    "outcome": "The documented simulation converts 78.94% of the feed, giving 36.77 wt% naphtha (petrol range), 26.52 wt% distillate (diesel and jet range) and only 1.43 wt% heavy residue. Around it sits a working loop between simulator and optimizer that concentrates runs where performance is high. No final optimum or plant savings are claimed.",
    "glossary": [
      [
        "Conversion",
        "The share of the heavy feed that is broken down into lighter products."
      ],
      [
        "LHSV",
        "Liquid hourly space velocity: how quickly the feed passes over the catalyst; lower means longer contact."
      ],
      [
        "Active learning",
        "Letting the model choose which new data point would teach it the most."
      ],
      [
        "Multi-objective optimization",
        "Searching for the best compromises between goals that conflict."
      ]
    ],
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
        "caption": "The optimizer chooses each next HYSYS run instead of sweeping a full grid."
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
        ],
        "caption": "The settings the study changes, and the results it tracks."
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
        "caption": "Product yields from the documented simulation at 78.94% conversion; light gases and other cuts make up the rest."
      }
    ],
    "trailer": "assets/video/showcase/hydrocracking.mp4",
    "trailerPoster": "assets/img/showcase/hydrocracking.jpg"
  },
  {
    "id": "methane-decomposition",
    "title": "Multiphysics Modeling and Multi-Objective Bayesian Optimization of Catalytic Methane Decomposition for Hydrogen Production",
    "subtitle": "AI-guided reactor design for making hydrogen from methane without CO₂: 15 COMSOL simulations found conditions with 46% more hydrogen and 24% less clogging of the catalyst bed.",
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
    "story": [
      {
        "label": "Context",
        "title": "Hydrogen without CO₂, but carbon clogs the bed",
        "text": "Splitting methane gives hydrogen and solid carbon, and the carbon fills the catalyst pores."
      },
      {
        "label": "Goal",
        "title": "The most hydrogen with the least clogging, in few runs",
        "text": "Two opposing goals, and every test is a long reactor simulation."
      },
      {
        "label": "What I did",
        "title": "COMSOL reactor linked to Bayesian optimization (BoTorch)",
        "text": "6 starting designs, then 3 rounds of 3 chosen by Gaussian-process models, over 500–1000 K and a starting porosity of 0.30–0.60."
      },
      {
        "label": "Result",
        "title": "+46% hydrogen and −24% clogging in 15 runs",
        "text": "<b>216.76 µmol/s</b> of hydrogen with a <b>25.41%</b> porosity loss, against 148.26 µmol/s and 33.64% for the best starting design."
      }
    ],
    "overview": "Methane can be split into hydrogen and solid carbon, which makes hydrogen without releasing CO₂. I coupled a COMSOL reactor model with multi-objective Bayesian optimization (BoTorch) to find the best operating conditions. In only 15 full simulations it found a design that makes 46.21% more hydrogen while clogging the catalyst bed 24.45% less than the best starting design.",
    "challenge": "The carbon produced stays in the reactor: it covers the nickel catalyst, fills the pores and slows the gas. The conditions that make the most hydrogen can also clog the bed fastest. Every design therefore has two opposing goals, the most hydrogen and the least loss of open space (porosity), and every test is a long simulation, so the search had to succeed in very few runs.",
    "build": "I built a 2D model of a packed bed of Ni/Al₂O₃ catalyst coupling reaction, heat transfer, gas flow, carbon deposition and catalyst deactivation over 35,000 s of operation. Python links it to BoTorch: 6 starting designs spread evenly over the search space (Sobol sampling), then 3 rounds of 3 designs chosen by Gaussian-process models of both goals. The search covered 500–1000 K and a starting porosity of 0.30–0.60.",
    "outcome": "All 15 simulations converged and 11 lie on the Pareto front, the set of best compromises. The chosen design (1000 K, starting porosity 0.60) produces 216.76 µmol/s of hydrogen with a 25.41% porosity loss, against 148.26 µmol/s and 33.64% for the best starting design. The optimizer learned that a more open bed gives both more hydrogen and less clogging. These are numerical results, not yet tested experimentally.",
    "glossary": [
      [
        "Bayesian optimization",
        "A search method that uses a statistical model of past results to pick the most promising next test."
      ],
      [
        "Pareto front",
        "The set of designs where one goal cannot get better without the other getting worse."
      ],
      [
        "Porosity",
        "The share of empty space between catalyst particles, through which the gas flows."
      ],
      [
        "Gaussian process",
        "A statistical model that predicts a result together with how uncertain that prediction is."
      ]
    ],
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
        "caption": "Each dot is one simulation: higher means more hydrogen, further right means more clogging. The line joins the best compromises; five low-temperature designs overlap near zero."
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
        "caption": "The selected design beats the best starting design on both goals (starting design: 998.8 K, porosity 0.331; selected: 1000 K, porosity 0.60)."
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
    "subtitle": "A physics-based model of how a corrosion inhibitor protects steel pipelines from CO₂ attack, built to find the smallest dose that still protects the pipe.",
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
    "story": [
      {
        "label": "Context",
        "title": "Inhibitor dosing is a balance",
        "text": "Too little inhibitor lets pipelines corrode; too much wastes chemicals and money."
      },
      {
        "label": "Goal",
        "title": "Find the smallest dose that still protects",
        "text": "Explain protection from the physics, then search for the best dose."
      },
      {
        "label": "What I did",
        "title": "Coverage-based corrosion model in COMSOL",
        "text": "Ion transport, inhibitor adsorption and electrochemistry, so only uncovered steel corrodes; plus sensitivity studies and a Bayesian dose optimizer."
      },
      {
        "label": "Result",
        "title": "A physics model ready to guide dosing",
        "text": "Protection follows from surface coverage, not from a fitted curve. No optimized dose has been reported yet."
      }
    ],
    "overview": "Oil and gas pipelines are protected by inhibitors: chemicals injected into the flow that stick to the steel and shield it. I built a COMSOL model that follows a TOFA–DETA imidazoline inhibitor from the liquid to the steel surface and links how much of the surface it covers to the corrosion rate, then designed an optimization method to find a dose that protects the pipe with less chemical.",
    "challenge": "Too little inhibitor lets corrosion through; too much wastes money and chemicals. Protection depends on how the molecules travel to the steel, how long they stay attached and how much surface they cover, which makes it a combined transport and electrochemistry problem.",
    "build": "I extended my CO₂ corrosion model with the movement of dissolved species (Nernst–Planck transport), the inhibitor attaching to and leaving the surface, and the electrochemical reactions, so that only uncovered steel corrodes. I ran parameter and sensitivity studies on concentration, diffusion, coverage and reaction speed, checked the numerics, and designed a Bayesian optimization method that uses the model to choose the dose.",
    "outcome": "The model explains protection from the physics, how much of the surface is covered, instead of fitting a curve to data, and it is ready to act as the evaluator for dose optimization. No optimized dose or protection efficiency has been reported yet.",
    "glossary": [
      [
        "Corrosion inhibitor",
        "A chemical that sticks to metal and slows corrosion."
      ],
      [
        "Imidazoline (TOFA–DETA)",
        "A common oilfield inhibitor made from tall-oil fatty acids and diethylenetriamine."
      ],
      [
        "Surface coverage (θ)",
        "The fraction of the steel surface covered by inhibitor molecules, from 0 to 1."
      ],
      [
        "Adsorption",
        "Molecules attaching to a surface."
      ]
    ],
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
        ],
        "caption": "Coverage (θ) links the inhibitor chemistry to the corrosion rate: only uncovered steel corrodes."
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
        "loop": "Repeat until the dosing window converges",
        "caption": "The model scores each candidate dose; the optimizer picks the next dose to try."
      }
    ],
    "trailer": "assets/video/showcase/corrosion-inhibition.mp4",
    "trailerPoster": "assets/img/showcase/corrosion-inhibition.jpg"
  }
];
