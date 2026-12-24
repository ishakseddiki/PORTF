/*
 * CO₂ Battery case study — datasets.
 *
 * Every number below is copied from the report "Technical Study and Performance
 * Assessment of a CO₂ Battery" (I. Seddiki, S. Souhil, University of Boumerdes).
 * `src` names the table or section it comes from. Values marked `derived` are
 * arithmetic on reported numbers (shown with the formula), never new results.
 *
 * Kept as a plain object on window so the page also works when opened from disk.
 */
window.CO2_CASE = {
  meta: {
    title: 'Technical Study and Performance Assessment of a CO₂ Battery',
    subtitle: 'Thermodynamic process simulation, transient thermal energy storage, hydraulic analysis and industrial process design.',
    reportTitle: 'Technical Study and Performance Assessment of a CO₂ Battery',
    authors: ['Ishak Seddiki', 'Souhil Sid'],
    author: 'Ishak Seddiki',
    mentor: 'Souhil Sid',
    domain: 'CO₂ Battery, Energy Storage and Process Engineering',
    affiliation: 'University of Boumerdes, Faculty of Hydrocarbons and Chemistry',
    location: 'Adrar, Algeria',
    type: 'Collaborative computational engineering and technical feasibility study',
    status: 'Simulation-based engineering assessment',
    categories: ['Renewable energy engineering', 'Long-duration energy storage', 'Chemical and process engineering',
      'Multiphysics modeling', 'Industrial R&D', 'Thermodynamic systems', 'Flow assurance'],
    software: ['Aspen Plus', 'COMSOL Multiphysics', 'PIPESIM 2026.2', 'AutoCAD Plant 3D']
  },

  // Opening of the page: three key numbers and a short four-step story (same layout as the other projects).
  numbers: [
    ['60 MWh', 'Nominal storage design'],
    ['11.94 MW', 'Modeled gross turbine output'],
    ['882 t', 'CO₂ processed per cycle']
  ],
  story: [
    { label: 'Context', title: 'Solar power peaks at noon, demand continues after sunset',
      text: 'The <b>20 MWp</b> plant in Adrar produces about <b>98–100 MWh</b> a day, mostly around midday, in a desert where the air reaches 35–45 °C.' },
    { label: 'Goal', title: 'Store 60 MWh and return it as 10 MW for 6 hours',
      text: 'Use a CO₂ battery: it needs no special geology and avoids the ageing of electrochemical cells.' },
    { label: 'What we did', title: 'One storage cycle studied in four tools',
      text: 'Aspen Plus for the thermodynamic cycle, COMSOL for the basalt heat store, PIPESIM for the pipe hydraulics and AutoCAD Plant 3D for the P&amp;ID.' },
    { label: 'Result', title: '11.94 MW from the turbine over 6 hours',
      text: 'Charging uses about <b>18.24 MW</b> for 4.5 h (<b>82.1 MWh</b>); discharge gives <b>71.65 MWh</b> gross while cycling <b>882 t</b> of CO₂.' }
  ],

  designBasis: [
    ['Installed PV capacity', '20 MWp', 'Table 1'],
    ['Annual reference PV production', '≈ 35.9 GWh', 'Section I, ref. [15]'],
    ['Average daily PV production', '98–100 MWh/day', 'Table 1'],
    ['Nominal battery capacity', '60 MWh', 'Table 1'],
    ['Nominal discharge power', '10 MW', 'Table 1'],
    ['Charging duration', '4.5 h', 'Section III.1.A'],
    ['Discharging duration', '6 h', 'Table 1'],
    ['Assumed design round-trip efficiency', '70 %', 'Table 1'],
    ['Estimated design charging energy', '86 MWh/day', 'Table 1'],
    ['Estimated daily design energy margin', '12–14 MWh/day', 'Table 1'],
    ['Base ambient temperature', '35 °C', 'Table 1'],
    ['Summer design temperature', '45 °C', 'Table 1']
  ],

  charging: {
    conditions: [
      ['Inlet pressure', '2.5 bar'],
      ['Inlet temperature', '38 °C'],
      ['Total process mass flow', '200,000 kg/h'],
      ['CO₂ mass fraction', '98 wt.%'],
      ['Compressor isentropic efficiency (assumed)', '0.95'],
      ['Charging duration', '4.5 h']
    ],
    inlet: { p: 2.5, T: 38 },
    stages: [
      { name: 'COMP1', p: 5, T: 91.04, P: 2.616 },
      { name: 'COMP2', p: 15, T: 186.83, P: 5.031 },
      { name: 'COMP3', p: 85, T: 372.62, P: 10.598 }
    ],
    tesOutlet: { p: 85, T: 370 },
    coolerOutlet: { p: 85, T: 25 },
    totals: [
      ['Total compression power', '≈ 18.24 MW', 'Section III.1.A'],
      ['Compression energy (4.5 h)', '82.1 MWh', 'Section III.1.A'],
      ['Process fluid per cycle', '900 t', 'Section III.1.A'],
      ['CO₂ processed per cycle', '882 t', 'Table 3']
    ],
    src: 'Table 2 and Section III.1.A'
  },

  storage: [
    ['Storage pressure', '85 bar'],
    ['Storage temperature', '25 °C'],
    ['Vapor fraction', '0'],
    ['Liquid fraction', '1'],
    ['CO₂ processed per cycle', '882 t']
  ],

  discharge: [
    ['Initial storage pressure', '85 bar'],
    ['Initial storage temperature', '25 °C'],
    ['Discharge mass flow rate', '150,000 kg/h'],
    ['Pump outlet pressure', '110 bar'],
    ['Pump efficiency (Aspen Plus)', '0.90'],
    ['Preheater outlet temperature', '60 °C'],
    ['Turbine outlet pressure', '4 bar'],
    ['Turbine outlet temperature', '77.09 °C'],
    ['Isentropic outlet temperature', '60.81 °C'],
    ['Turbine isentropic efficiency (assumed)', '0.95'],
    ['Gross turbine power', '11.9415 MW'],
    ['Pressure-reduction outlet', '2.5 bar'],
    ['Final heat exchanger temperature', '38 °C'],
    ['Discharge duration', '6 h'],
    ['Gross turbine energy', '71.65 MWh']
  ],

  energy: { compression: 82.1, turbine: 71.65, nominal: 60, compPower: 18.24, turbPower: 11.94, tCharge: 4.5, tDischarge: 6 },

  tes: {
    geometry: [
      ['Geometry', '2D axisymmetric (r–z)'],
      ['Packed-bed radius', '6 m'],
      ['Packed-bed height', '10.1 m'],
      ['Bed volume', '1,142.3 m³'],
      ['Vessel wall thickness', '0.20 m'],
      ['Particle diameter', '0.03 m'],
      ['Bed porosity', '0.40'],
      ['Solid volume fraction', '0.60'],
      ['Ambient temperature', '35 °C'],
      ['External heat-transfer coefficient', '5 W/(m²·K)']
    ],
    materials: [
      { name: 'Basalt', role: 'Solid storage medium', rho: 2900, cp: 840, k: 2.2 },
      { name: 'High-pressure CO₂', role: 'Heat-transfer fluid (fixed model properties)', rho: 120, cp: 1700, k: 0.04 },
      { name: 'Ceramic fiber insulation', role: 'Vessel insulation', rho: 128, cp: 1000, k: 0.05 }
    ],
    // Table 7: time (h), reported TES temperature (°C), reported stored thermal energy (MWh_th)
    charging: [
      [0.0, 40.00, 0.00], [0.5, 56.09, 7.46], [1.0, 86.39, 21.51], [1.5, 118.15, 36.24], [2.0, 150.06, 51.04],
      [2.5, 181.97, 65.84], [3.0, 213.89, 80.65], [3.5, 245.76, 95.43], [4.0, 277.25, 110.03], [4.5, 307.16, 123.90]
    ],
    // Section III.2.D narrative: time (h), reported temperature (°C)
    narrative: [[0.0, 40.00], [0.5, 327.06], [1.0, 367.26], [1.5, 371.22], [2.0, 371.67], [4.5, 371.82]],
    // Table 9: discharge time (h), TES temperature (°C)
    discharge: [
      [0.0, 305.22], [0.5, 305.55], [1.0, 305.39], [2.0, 305.45], [3.0, 305.35],
      [4.0, 305.14], [4.5, 304.40], [5.0, 301.01], [5.5, 290.38], [6.0, 266.59]
    ],
    dischargeParams: [
      ['CO₂ inlet temperature', '60 °C', 'Model input'],
      ['CO₂ mass flow rate', '41.67 kg/s', 'Model input'],
      ['Volumetric flow rate', '0.347 m³/s', 'Reported estimate'],
      ['Superficial velocity', '0.00307 m/s', 'Reported estimate'],
      ['Initial available thermal energy', '123 MWhₜₕ', 'Assumption'],
      ['Average thermal power', '20.5 MWₜₕ', 'Reported estimate'],
      ['Estimated TES outlet temperature', '341.1 °C', 'Reported estimate']
    ]
  },

  pipesim: {
    charging: [
      { fl: 'FL', d: 48, L: 50, dp: 0.009, v: 60.75, evr: 0.242 },
      { fl: 'FL1', d: 30, L: 33, dp: 0.025, v: 60.68, evr: 0.387 },
      { fl: 'FL2', d: 22, L: 33, dp: 0.050, v: 46.78, evr: 0.463 },
      { fl: 'FL3', d: 18, L: 50, dp: 0.051, v: 16.74, evr: 0.339 },
      { fl: 'FL4', d: 12, L: 33, dp: 0.089, v: 13.75, evr: 0.460 },
      { fl: 'FL5', d: 8, L: 50, dp: 0.545, v: 15.29, evr: 0.728 }
    ],
    discharging: [
      { fl: 'FL', dp: 0.026, v: 4.49, evr: 0.232 },
      { fl: 'FL1', dp: 0.057, v: 5.83, evr: 0.312 },
      { fl: 'FL2', dp: 0.256, v: 26.36, evr: 0.662 },
      { fl: 'FL3', dp: 0.007, v: 28.24, evr: 0.190 },
      { fl: 'FL4', dp: 0.001, v: 16.31, evr: 0.087 },
      { fl: 'FL5', dp: 0.002, v: 29.14, evr: 0.116 }
    ]
  },

  references: [
    'M. Mercangöz, J. Hemrle, L. Kaufmann, A. Z’Graggen and C. Ohler, “Electrothermal energy storage with transcritical CO₂ cycles,” Energy, vol. 45, pp. 407–415, 2012. [6]',
    'M. Morandin, F. Maréchal, M. Mercangöz and F. Buchter, “Conceptual design of a thermo-electrical energy storage system based on heat integration of thermodynamic cycles — Part A,” Energy, vol. 45, pp. 375–385, 2012. [7]',
    'R. Fernandez, R. Chacartegui, A. Becerra, B. Calderón and M. Carvalho, “Transcritical carbon dioxide charge-discharge energy storage with integration of solar energy,” JSDEWES, vol. 7, no. 3, pp. 444–465, 2019. [8]',
    'M. Astolfi, D. Rizzi, E. Macchi and C. Spadacini, “A novel energy storage system based on carbon dioxide unique thermodynamic properties,” J. Eng. Gas Turbines Power, vol. 144, no. 8, 2022, doi: 10.1115/1.4054750. [9]',
    'A.-S. Kyriakides, A. Stoikos, D. Trigkas et al., “Modelling and evaluation of CO₂-based electrothermal energy storage system,” Chemical Engineering Transactions, vol. 103, pp. 505–510, 2023. [11]',
    'M. Marchionni and R. Cipollone, “Liquid CO₂ and liquid air energy storage systems: A thermodynamic analysis,” Energies, vol. 16, Art. no. 4941, 2023. [12]',
    'T. Dai, C. Xu, M. Qiu, Q. Shi, D. Kong and T. Xin, “Thermodynamic modeling and dynamic performance analysis of the liquid CO₂ storage tank within the liquid CO₂ energy storage system,” Journal of Energy Storage, vol. 130, Art. no. 117358, 2025. [13]',
    'N. Aoun, “Performance analysis of a 20 MW grid-connected photovoltaic installation in Adrar, South of Algeria,” IntechOpen, 2020, doi: 10.5772/intechopen.89511. [15]',
    'SLB, “PIPESIM Steady-State Multiphase Flow Simulator,” 2026. [16]',
    'ANSI/ISA-5.1, Instrumentation Symbols and Identification, International Society of Automation. [18]',
    'ISO 10628-2, Diagrams for the Chemical and Petrochemical Industry — Part 2: Graphical Symbols. [19]'
  ]
};
