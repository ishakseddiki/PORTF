/*
 * CO₂ Battery — full engineering case study.
 * project.js loads this file (with data.js and charts.js) when the project has
 * caseModule: "co2-battery", then calls CaseModules['co2-battery'].render().
 * All numbers come from window.CO2_CASE (data.js); see that file for sources.
 */
(() => {
  'use strict';

  const D = window.CO2_CASE;
  const { fmt } = window.CaseCharts;
  const C = { charge: '#2159B5', discharge: '#118279', thermal: '#D9622B', elec: '#D99A1E', co2: '#1B9AC1', ink: '#142B45', grey: '#8597AB' };

  const tbl = (head, rows, cls = '') => `<div class="cx-table-wrap"><table class="cx-table ${cls}"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const kv = rows => `<dl class="cx-kv">${rows.map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl>`;
  const head = (n, kicker, title, lead) => `<header class="cx-head"><span class="cx-num">${n}</span><div><span class="cx-kicker">${kicker}</span><h2>${title}</h2>${lead ? `<p>${lead}</p>` : ''}</div></header>`;
  const chart = id => `<figure class="cx-chart" data-chart="${id}"></figure>`;
  const note = (title, body, tone = '') => `<aside class="cx-note ${tone}"><strong>${title}</strong><p>${body}</p></aside>`;

  // ------------------------------------------------------------------------------------------
  // Illustrations (inline SVG)
  // ------------------------------------------------------------------------------------------
  function heroSVG() {
    const panels = [];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) {
      const x = 40 + c * 50 + r * 12, y = 352 + r * 30;
      panels.push(`<polygon points="${x},${y} ${x + 44},${y} ${x + 36},${y + 20} ${x - 8},${y + 20}" fill="#1E4E8C" stroke="#7FB0E3" stroke-width="1"/>`);
      panels.push(`<line x1="${x + 18}" y1="${y}" x2="${x + 14}" y2="${y + 20}" stroke="#7FB0E3" stroke-width=".6" opacity=".6"/>`);
    }
    const tanks = [0, 1, 2].map(i => {
      const x = 905 + i * 38;
      return `<rect x="${x}" y="330" width="30" height="140" rx="15" fill="url(#hgSteel)" stroke="#9FB3C8"/><text class="lbl-s" x="${x + 15}" y="486" text-anchor="middle">V-201${'ABC'[i]}</text>`;
    }).join('');
    return `<svg class="cx-hero-art" viewBox="0 190 1200 350" role="img" aria-labelledby="heroArtTitle">
      <title id="heroArtTitle">Conceptual visualization of a CO₂ Battery beside a photovoltaic plant in a desert setting</title>
      <defs>
        <linearGradient id="hgSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1A2C"/><stop offset="1" stop-color="#16314F"/></linearGradient>
        <linearGradient id="hgSteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8FA3B8"/><stop offset=".45" stop-color="#E4EBF2"/><stop offset="1" stop-color="#7C90A6"/></linearGradient>
        <linearGradient id="hgTes" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E4622A"/><stop offset=".48" stop-color="#E9A23B"/><stop offset=".62" stop-color="#3E78C4"/><stop offset="1" stop-color="#1F4D8F"/></linearGradient>
        <radialGradient id="hgSun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#F7C66A" stop-opacity=".9"/><stop offset="1" stop-color="#F7C66A" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="1200" height="540" fill="url(#hgSky)"/>
      <circle cx="1060" cy="250" r="60" fill="url(#hgSun)"/>
      <circle cx="1060" cy="250" r="17" fill="#F7C66A" opacity=".85"/>
      <path d="M0 400 Q150 340 320 380 T640 370 T980 360 T1200 380 V540 H0Z" fill="#203A57" opacity=".7"/>
      <path d="M0 440 Q240 400 520 430 T1200 420 V540 H0Z" fill="#2A4563" opacity=".55"/>
      <rect x="0" y="470" width="1200" height="70" fill="#26405D"/>
      <line x1="0" y1="470" x2="1200" y2="470" stroke="#3D5B7C"/>
      ${panels.join('')}
      <text class="lbl" x="150" y="345" text-anchor="middle">20 MWp PV plant</text>
      <!-- electrical: PV to compressor motors -->
      <path class="flow flow-elec" d="M300 395 H360 V300 H660" fill="none" stroke="${C.elec}" stroke-width="3"/>
      <!-- dome -->
      <path d="M352 470 A82 96 0 0 1 516 470 Z" fill="#E8EEF5" stroke="#B9C8D8"/>
      <path d="M380 470 A54 90 0 0 1 488 470 M410 470 A24 92 0 0 1 458 470 M362 430 H506 M372 400 H496 M392 372 H476" fill="none" stroke="#B9C8D8" stroke-width="1"/>
      <text class="lbl" x="434" y="358" text-anchor="middle">Low-pressure CO₂ dome</text>
      <!-- compressors -->
      <g>
        <path d="M540 470 V432 L576 440 V462 Z" fill="url(#hgSteel)"/><rect x="546" y="414" width="22" height="16" rx="3" fill="#5D7590"/>
        <path d="M592 470 V438 L622 444 V462 Z" fill="url(#hgSteel)"/><rect x="596" y="420" width="20" height="16" rx="3" fill="#5D7590"/>
        <path d="M638 470 V444 L662 448 V464 Z" fill="url(#hgSteel)"/><rect x="641" y="426" width="18" height="16" rx="3" fill="#5D7590"/>
        <line x1="557" y1="414" x2="557" y2="300" stroke="${C.elec}" stroke-width="2" opacity=".8"/>
        <line x1="606" y1="420" x2="606" y2="300" stroke="${C.elec}" stroke-width="2" opacity=".8"/>
        <line x1="650" y1="426" x2="650" y2="300" stroke="${C.elec}" stroke-width="2" opacity=".8"/>
        <text class="lbl" x="600" y="500" text-anchor="middle">3-stage compression</text>
      </g>
      <!-- TES -->
      <rect x="712" y="250" width="66" height="220" rx="30" fill="url(#hgTes)" stroke="#C9D5E2" stroke-width="2"/>
      <rect x="704" y="244" width="82" height="232" rx="36" fill="none" stroke="#C9D5E2" stroke-opacity=".35" stroke-width="6"/>
      <text class="lbl" x="745" y="232" text-anchor="middle">Packed-bed TES</text>
      <!-- heat exchangers -->
      <rect x="812" y="410" width="70" height="30" rx="14" fill="url(#hgSteel)"/>
      <path d="M822 425 h50" stroke="#5D7590" stroke-dasharray="4 4"/>
      <text class="lbl" x="847" y="398" text-anchor="middle">Heat exchangers</text>
      <!-- storage vessels -->
      ${tanks}
      <text class="lbl" x="962" y="316" text-anchor="middle">Liquid CO₂ storage</text>
      <!-- pump, turbine, generator -->
      <circle cx="1046" cy="452" r="14" fill="url(#hgSteel)"/><path d="M1040 446 L1054 452 L1040 458Z" fill="#5D7590"/>
      <path d="M1074 462 L1074 430 L1116 412 L1116 470 Z" fill="url(#hgSteel)"/>
      <rect x="1122" y="428" width="44" height="36" rx="6" fill="#5D7590"/><text x="1144" y="451" text-anchor="middle" class="lbl-s" fill="#fff">G</text>
      <text class="lbl" x="1112" y="398" text-anchor="middle">Pump · turbine · generator</text>
      <!-- grid -->
      <path d="M1180 470 L1170 330 L1190 330 Z M1166 350 H1194 M1162 370 H1198" fill="none" stroke="#9FB3C8" stroke-width="2"/>
      <path class="flow flow-elec" d="M1166 446 H1180 V356" fill="none" stroke="${C.elec}" stroke-width="3"/>
      <!-- CO2 pipelines -->
      <path class="flow flow-co2" d="M516 462 H540 M576 452 H592 M622 455 H638 M662 456 H690 V330 H712" fill="none" stroke="${C.co2}" stroke-width="3"/>
      <path class="flow flow-co2" d="M778 330 H800 V425 H812 M882 425 H895 V360 H905" fill="none" stroke="${C.co2}" stroke-width="3"/>
      <path class="flow flow-co2" d="M1019 455 H1032 M1060 452 H1074" fill="none" stroke="${C.co2}" stroke-width="3" opacity=".9"/>
      <path class="flow flow-hot" d="M1095 470 V508 H434 V470" fill="none" stroke="${C.thermal}" stroke-width="2.5" opacity=".85"/>
      <text class="lbl-s" x="760" y="524" text-anchor="middle">Low-pressure return to dome</text>
      <g class="cx-hero-key" transform="translate(24 204)">
        <rect width="250" height="86" rx="12" fill="#0B1A2C" opacity=".72" stroke="#2E4A69"/>
        <line x1="16" y1="24" x2="48" y2="24" stroke="${C.elec}" stroke-width="3"/><text class="lbl-s" x="58" y="28">Electrical energy</text>
        <line x1="16" y1="46" x2="48" y2="46" stroke="${C.co2}" stroke-width="3"/><text class="lbl-s" x="58" y="50">CO₂ circulation</text>
        <line x1="16" y1="68" x2="48" y2="68" stroke="${C.thermal}" stroke-width="3"/><text class="lbl-s" x="58" y="72">Thermal energy / hot CO₂</text>
      </g>
    </svg>`;
  }

  // Interactive process flow diagram ------------------------------------------------------------
  const NODES = {
    pv: { name: 'Photovoltaic plant', mode: 'Charging (energy source)', rows: [['Installed capacity', '20 MWp'], ['Average production', '98–100 MWh/day'], ['Annual reference production', '≈ 35.9 GWh']], src: 'Table 1; Section I, ref. [15]' },
    dome: { name: 'Low-pressure CO₂ dome', mode: 'Both modes', rows: [['Charging inlet to COMP1', '2.5 bar · 38 °C'], ['Process flow (charging)', '200,000 kg/h · 98 wt.% CO₂'], ['Return after discharge', '2.5 bar valve outlet · 38 °C after final exchanger']], src: 'Section III.1.A; Table 4' },
    c1: { name: 'COMP1 — first compression stage', mode: 'Charging', rows: [['Pressure', '2.5 → 5 bar'], ['Outlet temperature', '91.04 °C'], ['Power', '2.616 MW (14.3 %)'], ['Isentropic efficiency', '0.95 (assumed)']], src: 'Table 2' },
    c2: { name: 'COMP2 — second compression stage', mode: 'Charging', rows: [['Pressure', '5 → 15 bar'], ['Outlet temperature', '186.83 °C'], ['Power', '5.031 MW (27.6 %)'], ['Isentropic efficiency', '0.95 (assumed)']], src: 'Table 2' },
    c3: { name: 'COMP3 — third compression stage', mode: 'Charging', rows: [['Pressure', '15 → 85 bar'], ['Outlet temperature', '372.62 °C'], ['Power', '10.598 MW (58.1 %)'], ['Isentropic efficiency', '0.95 (assumed)']], src: 'Table 2' },
    tes: { name: 'Packed-bed thermal energy storage', mode: 'Both modes', rows: [['Charging inlet (COMSOL)', '372 °C · 85 bar · 55.56 kg/s'], ['Aspen TES block outlet', '370 °C · 85 bar'], ['Discharge inlet (COMSOL)', '60 °C · 41.67 kg/s'], ['Discharge bed temperature', '305.22 → 266.59 °C over 6 h'], ['Storage medium', 'Basalt, ε = 0.40, d = 0.03 m']], src: 'Tables 2, 5, 8 and 9' },
    cool: { name: 'Final cooler / condenser (CON)', mode: 'Charging', rows: [['Outlet', '85 bar · 25 °C'], ['Vapor fraction', '0 (liquid)'], ['Cooling duty and power', 'Not reported — open design item']], src: 'Table 2' },
    tank: { name: 'High-pressure liquid CO₂ storage (V-201A)', mode: 'Both modes', rows: [['Storage condition', '85 bar · 25 °C'], ['Phase', 'Vapor fraction 0, liquid fraction 1'], ['CO₂ per cycle', '882 t'], ['Protection', 'Pressure safety valve and vent (P&ID)']], src: 'Table 3; Section III.4' },
    pump: { name: 'High-pressure CO₂ pump', mode: 'Discharging', rows: [['Pressure', '85 → 110 bar'], ['Mass flow', '150,000 kg/h'], ['Efficiency', '0.90 in Aspen Plus · 0.95 in PIPESIM'], ['Pump power', 'Not reported']], src: 'Tables 4 and 12' },
    pre: { name: 'Preheater (PREHT)', mode: 'Discharging', rows: [['Outlet temperature', '60 °C'], ['Next step', 'Heat recovery from the TES']], src: 'Table 4' },
    trb: { name: 'Expansion turbine (TRB)', mode: 'Discharging', rows: [['Outlet pressure', '4 bar'], ['Outlet temperature', '77.09 °C (isentropic 60.81 °C)'], ['Isentropic efficiency', '0.95 (assumed)'], ['Gross power', '11.9415 MW'], ['Gross energy (6 h)', '71.65 MWh']], src: 'Table 4; Section III.1.B' },
    gen: { name: 'Generator and grid connection', mode: 'Discharging', rows: [['Gross turbine energy', '71.65 MWh per 6 h discharge'], ['Generator losses', 'Not modeled']], src: 'Table 4' },
    val: { name: 'Pressure-reduction valve (VAL)', mode: 'Discharging', rows: [['Pressure', '4 → 2.5 bar']], src: 'Table 4' },
    hx: { name: 'Final heat exchanger (EXCH)', mode: 'Discharging', rows: [['Outlet temperature', '38 °C'], ['Destination', 'Low-pressure side of the cycle']], src: 'Table 4' }
  };

  function pfdSVG() {
    const comp = (x, key, label) => `<g class="pfd-node m-c" data-node="${key}" tabindex="0" role="button" aria-label="${NODES[key].name}">
        <path d="M${x - 30} 268 V212 L${x + 30} 226 V254 Z" fill="#fff" stroke="${C.ink}" stroke-width="1.6"/>
        <circle cx="${x}" cy="158" r="15" fill="#fff" stroke="${C.ink}" stroke-width="1.4"/><text x="${x}" y="163" text-anchor="middle" class="t-s">M</text>
        <line x1="${x}" y1="173" x2="${x}" y2="214" stroke="${C.ink}" stroke-width="1.4"/>
        <text x="${x}" y="292" text-anchor="middle" class="t-b">${label}</text></g>`;
    const tag = (x, y, s, cls, anchor = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" class="t-tag ${cls}">${s}</text>`;
    return `<svg class="pfd" viewBox="0 0 1100 610" role="img" aria-labelledby="pfdTitle">
      <title id="pfdTitle">CO₂ Battery process flow diagram for charging and discharging</title>
      <defs>
        <marker id="arC" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${C.co2}"/></marker>
        <marker id="arE" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${C.elec}"/></marker>
        <marker id="arT" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${C.thermal}"/></marker>
        <linearGradient id="pfdTes" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2B27A"/><stop offset=".55" stop-color="#F7DCC2"/><stop offset="1" stop-color="#DCE7F5"/></linearGradient>
      </defs>
      <!-- electrical -->
      <g class="m-c">
        <path class="pfd-line e" d="M190 58 H560 V120 H230 M340 120 V143 M450 120 V143 M230 120 V143" fill="none"/>
        ${tag(380, 50, 'PV electricity to compressor motors · 18.24 MW', 'e')}
      </g>
      <g class="m-d">
        <path class="pfd-line e" d="M470 556 H1040" fill="none" marker-end="url(#arE)"/>
        <path class="pfd-line e" d="M760 556 V512" fill="none" marker-end="url(#arE)"/>
        ${tag(1040, 576, 'Electricity to grid · 11.94 MW gross', 'e', 'end')}
      </g>
      <!-- CO2 charging line -->
      <g class="m-c">
        <path class="pfd-line c" d="M170 240 H200" marker-end="url(#arC)"/>
        <path class="pfd-line c" d="M260 240 H310" marker-end="url(#arC)"/>
        <path class="pfd-line c" d="M370 240 H420" marker-end="url(#arC)"/>
        <path class="pfd-line c hot" d="M480 240 H556" marker-end="url(#arT)"/>
        <path class="pfd-line c" d="M644 240 H683" marker-end="url(#arC)"/>
        <path class="pfd-line c" d="M737 240 H826" marker-end="url(#arC)"/>
        ${tag(185, 230, '2.5 bar · 38 °C', 'c', 'start')}
        ${tag(285, 230, '5 bar · 91 °C', 'c')}
        ${tag(395, 230, '15 bar · 187 °C', 'c')}
        ${tag(518, 230, '85 bar · 373 °C', 't')}
        ${tag(664, 230, '370 °C', 'c')}
        ${tag(782, 230, '85 bar · 25 °C', 'c')}
        ${tag(782, 258, 'liquid', 'c')}
      </g>
      <!-- CO2 discharging line -->
      <g class="m-d">
        <path class="pfd-line c" d="M826 440 H782" marker-end="url(#arC)"/>
        <path class="pfd-line c" d="M738 440 H713" marker-end="url(#arC)"/>
        <path class="pfd-line c" d="M667 440 H646" marker-end="url(#arC)"/>
        <path class="pfd-line c hot" d="M556 440 H500" marker-end="url(#arT)"/>
        <path class="pfd-line c" d="M440 440 H384" marker-end="url(#arC)"/>
        <path class="pfd-line c" d="M336 440 H280" marker-end="url(#arC)"/>
        <path class="pfd-line c" d="M222 440 H172" marker-end="url(#arC)"/>
        ${tag(804, 430, '85 bar', 'c')}
        ${tag(726, 430, '110 bar', 'c')}
        ${tag(656, 430, '60 °C', 'c')}
        ${tag(527, 430, 'reheated', 't')}
        ${tag(412, 430, '4 bar · 77 °C', 'c')}
        ${tag(308, 430, '2.5 bar', 'c')}
        ${tag(196, 430, '38 °C', 'c')}
      </g>
      <!-- thermal links -->
      <g class="m-c"><path class="pfd-line t" d="M600 262 V300" marker-end="url(#arT)"/>${tag(612, 288, 'heat stored', 't', 'start')}</g>
      <g class="m-d"><path class="pfd-line t" d="M600 380 V418" marker-end="url(#arT)"/>${tag(612, 404, 'heat returned', 't', 'start')}</g>
      <g class="m-c"><path class="pfd-line t" d="M710 214 V178" marker-end="url(#arT)"/>${tag(710, 170, 'heat rejected', 't')}</g>
      <g class="m-d"><path class="pfd-line t" d="M251 466 V500" marker-end="url(#arT)"/>${tag(251, 516, 'heat rejected', 't')}</g>

      <!-- nodes -->
      <g class="pfd-node m-c" data-node="pv" tabindex="0" role="button" aria-label="${NODES.pv.name}">
        <rect x="40" y="30" width="150" height="56" rx="10" fill="#FFF7E6" stroke="${C.elec}" stroke-width="1.6"/>
        <text x="115" y="54" text-anchor="middle" class="t-b">PV plant</text><text x="115" y="72" text-anchor="middle" class="t-s">20 MWp · Adrar</text></g>
      <g class="pfd-node" data-node="dome" tabindex="0" role="button" aria-label="${NODES.dome.name}">
        <path d="M40 480 V250 A65 70 0 0 1 170 250 V480 Z" fill="#EEF3F9" stroke="${C.ink}" stroke-width="1.6"/>
        <text x="105" y="350" text-anchor="middle" class="t-b">CO₂ dome</text><text x="105" y="368" text-anchor="middle" class="t-s">low pressure</text></g>
      ${comp(230, 'c1', 'COMP1')}${comp(340, 'c2', 'COMP2')}${comp(450, 'c3', 'COMP3')}
      <g class="pfd-node" data-node="tes" tabindex="0" role="button" aria-label="${NODES.tes.name}">
        <rect x="556" y="200" width="88" height="280" rx="40" fill="url(#pfdTes)" stroke="${C.thermal}" stroke-width="1.8"/>
        <text x="600" y="336" text-anchor="middle" class="t-b">TES</text><text x="600" y="354" text-anchor="middle" class="t-s">basalt bed</text></g>
      <g class="pfd-node m-c" data-node="cool" tabindex="0" role="button" aria-label="${NODES.cool.name}">
        <circle cx="710" cy="240" r="26" fill="#fff" stroke="${C.ink}" stroke-width="1.6"/><path d="M688 252 L700 228 L710 252 L720 228 L732 252" fill="none" stroke="${C.ink}" stroke-width="1.4"/>
        <text x="710" y="292" text-anchor="middle" class="t-b">Cooler</text></g>
      <g class="pfd-node" data-node="tank" tabindex="0" role="button" aria-label="${NODES.tank.name}">
        <rect x="826" y="200" width="92" height="280" rx="44" fill="#E3EDF9" stroke="${C.ink}" stroke-width="1.6"/>
        <rect x="830" y="300" width="84" height="176" rx="38" fill="#B9D2EF"/>
        <text x="872" y="262" text-anchor="middle" class="t-b">V-201A</text><text x="872" y="280" text-anchor="middle" class="t-s">liquid CO₂</text></g>
      <g class="pfd-node m-d" data-node="pump" tabindex="0" role="button" aria-label="${NODES.pump.name}">
        <circle cx="760" cy="440" r="22" fill="#fff" stroke="${C.ink}" stroke-width="1.6"/><path d="M750 428 L774 440 L750 452Z" fill="${C.ink}"/>
        <circle cx="760" cy="497" r="14" fill="#fff" stroke="${C.ink}" stroke-width="1.4"/><text x="760" y="502" text-anchor="middle" class="t-s">M</text><line x1="760" y1="462" x2="760" y2="483" stroke="${C.ink}" stroke-width="1.4"/>
        <text x="806" y="500" text-anchor="start" class="t-b">Pump</text></g>
      <g class="pfd-node m-d" data-node="pre" tabindex="0" role="button" aria-label="${NODES.pre.name}">
        <circle cx="690" cy="440" r="23" fill="#fff" stroke="${C.ink}" stroke-width="1.6"/><path d="M670 450 L680 430 L690 450 L700 430 L710 450" fill="none" stroke="${C.thermal}" stroke-width="1.4"/>
        <text x="690" y="488" text-anchor="middle" class="t-b">Preheater</text></g>
      <g class="pfd-node m-d" data-node="trb" tabindex="0" role="button" aria-label="${NODES.trb.name}">
        <path d="M500 426 L440 404 V476 L500 454 Z" fill="#fff" stroke="${C.ink}" stroke-width="1.6"/>
        <text x="470" y="398" text-anchor="middle" class="t-b">Turbine</text></g>
      <g class="pfd-node m-d" data-node="gen" tabindex="0" role="button" aria-label="${NODES.gen.name}">
        <line x1="470" y1="476" x2="470" y2="530" stroke="${C.ink}" stroke-width="1.4"/>
        <circle cx="470" cy="546" r="18" fill="#fff" stroke="${C.ink}" stroke-width="1.6"/><text x="470" y="551" text-anchor="middle" class="t-b">G</text></g>
      <g class="pfd-node m-d" data-node="val" tabindex="0" role="button" aria-label="${NODES.val.name}">
        <path d="M336 426 L384 454 V426 L336 454 Z" fill="#fff" stroke="${C.ink}" stroke-width="1.6"/>
        <text x="360" y="482" text-anchor="middle" class="t-b">Valve</text></g>
      <g class="pfd-node m-d" data-node="hx" tabindex="0" role="button" aria-label="${NODES.hx.name}">
        <rect x="222" y="420" width="58" height="40" rx="8" fill="#fff" stroke="${C.ink}" stroke-width="1.6"/><path d="M228 440 H274 M234 430 L268 450" stroke="${C.ink}" stroke-width="1.2"/>
        <text x="251" y="398" text-anchor="middle" class="t-b">Final HX</text></g>
      <text x="40" y="604" class="t-s">Schematic of the modeled operating principle. Animation shows the direction of flow only; it is not connected to a live simulation.</text>
    </svg>`;
  }

  function tesSVG() {
    const parts = [];
    for (let y = 168; y < 452; y += 14) for (let x = 112 + ((y / 14) % 2) * 7; x < 408; x += 14) parts.push(`<circle cx="${x}" cy="${y}" r="4.2"/>`);
    const hs = (n, x, y, key) => `<g class="tes-hs" data-hs="${key}" tabindex="0" role="button" aria-label="${key}"><circle cx="${x}" cy="${y}" r="13"/><text x="${x}" y="${y + 4.5}" text-anchor="middle">${n}</text></g>`;
    return `<svg class="tes-art" viewBox="0 0 560 620" role="img" aria-labelledby="tesArtTitle">
      <title id="tesArtTitle">Annotated cross-section of the packed-bed thermal energy storage vessel</title>
      <defs>
        <linearGradient id="tesBed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C8442A"/><stop offset=".36" stop-color="#E58A2E"/><stop offset=".5" stop-color="#E9C46A"/><stop offset=".6" stop-color="#5B8FD0"/><stop offset="1" stop-color="#244E92"/></linearGradient>
        <pattern id="tesIns" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#EEF1F4"/><line x1="0" y1="0" x2="0" y2="8" stroke="#C7CFD8" stroke-width="3"/></pattern>
        <clipPath id="tesClip"><path d="M100 150 L240 72 H280 L420 150 V460 L280 538 H240 L100 460 Z"/></clipPath>
      </defs>
      <path d="M84 146 L234 58 H286 L436 146 V464 L286 552 H234 L84 464 Z" fill="url(#tesIns)" stroke="#8C99A8" stroke-width="1.5"/>
      <path d="M100 150 L240 72 H280 L420 150 V460 L280 538 H240 L100 460 Z" fill="url(#tesBed)"/>
      <g clip-path="url(#tesClip)" fill="#000" opacity=".16">${parts.join('')}</g>
      <rect x="100" y="246" width="320" height="58" fill="#fff" opacity=".16"/>
      <rect x="240" y="16" width="40" height="44" fill="#DDE4EC" stroke="#8C99A8"/><rect x="240" y="552" width="40" height="44" fill="#DDE4EC" stroke="#8C99A8"/>
      <path d="M260 0 V40" stroke="${C.thermal}" stroke-width="3" marker-end="url(#arT2)"/><path d="M260 572 V614" stroke="${C.charge}" stroke-width="3" marker-end="url(#arB2)"/>
      <defs><marker id="arT2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="${C.thermal}"/></marker><marker id="arB2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="${C.charge}"/></marker></defs>
      <line x1="260" y1="60" x2="260" y2="552" stroke="#fff" stroke-dasharray="6 6" opacity=".8"/>
      <text x="266" y="520" class="tes-t w">axis r = 0</text>
      <!-- dimensions -->
      <path d="M260 488 H420" stroke="#142B45" stroke-width="1.2"/><path d="M420 482 V494 M260 482 V494" stroke="#142B45"/>
      <text x="340" y="482" text-anchor="middle" class="tes-t">r = 6 m</text>
      <path d="M470 150 V460" stroke="#142B45" stroke-width="1.2"/><path d="M464 150 H476 M464 460 H476" stroke="#142B45"/>
      <text x="482" y="310" class="tes-t">H ≈ 10.1 m</text>
      <text x="482" y="328" class="tes-t s">bed</text>
      ${hs(1, 300, 30, 'inlet')}${hs(2, 150, 200, 'bed')}${hs(3, 380, 276, 'front')}${hs(4, 76, 380, 'insulation')}${hs(5, 300, 586, 'outlet')}
    </svg>`;
  }

  const TES_HS = {
    inlet: ['1 · Hot CO₂ inlet (charging)', 'During charging, CO₂ from the compression train enters at about 372 °C and 85 bar with 200,000 kg/h (55.56 kg/s). In the discharge model the flow is 150,000 kg/h (41.67 kg/s) at a 60 °C inlet temperature. Table 5 and Table 8.'],
    bed: ['2 · Basalt packed bed', 'Sensible-heat storage in basalt particles of 0.03 m diameter. Porosity 0.40, solid volume fraction 0.60, bed radius 6 m, height 10.1 m and volume 1,142.3 m³. Basalt: 2900 kg/m³, 840 J/(kg·K), 2.2 W/(m·K). Tables 5 and 6.'],
    front: ['3 · Thermal-front region', 'The zone where the temperature changes sharply between the heated and the colder part of the bed. It moves through the bed as heat passes from the flowing CO₂ to the basalt. The colours in this drawing are conceptual, not a COMSOL result.'],
    insulation: ['4 · Wall and ceramic-fiber insulation', 'A 0.20 m external wall was added to the selected boundaries, and a ceramic-fiber insulation layer surrounds the vessel (128 kg/m³, 1000 J/(kg·K), 0.05 W/(m·K)). Heat losses to the 35 °C ambient use h = 5 W/(m²·K). Tables 5 and 6.'],
    outlet: ['5 · CO₂ outlet', 'Cooled CO₂ leaves the bed towards the final cooler during charging. The report gives an estimated TES outlet temperature of 341.1 °C for discharge, which is a reported estimate (Table 8).']
  };

  function storageSVG() {
    return `<svg class="store-art" viewBox="0 0 340 430" role="img" aria-labelledby="storeTitle">
      <title id="storeTitle">Cross-section of the high-pressure liquid CO₂ storage vessel V-201A</title>
      <rect x="90" y="60" width="120" height="320" rx="60" fill="#E6EEF8" stroke="#142B45" stroke-width="2"/>
      <rect x="96" y="66" width="108" height="308" rx="54" fill="#9CC0EA"/>
      <path d="M150 60 V24 M138 24 H162 M150 24 V8" stroke="#142B45" stroke-width="2" fill="none"/>
      <path d="M150 8 H200" stroke="#142B45" stroke-width="2" stroke-dasharray="4 3"/>
      <text x="206" y="12" class="st-t s">vent</text><text x="170" y="34" class="st-t s">PSV</text>
      <path d="M30 120 H90" stroke="${C.charge}" stroke-width="3"/><text x="30" y="110" class="st-t s">from cooler</text>
      <path d="M150 380 V404 H260" stroke="${C.discharge}" stroke-width="3"/><text x="214" y="420" class="st-t s">to pump</text>
      <text x="150" y="196" text-anchor="middle" class="st-t b">V-201A</text>
      <text x="150" y="216" text-anchor="middle" class="st-t">liquid CO₂</text>
      <g transform="translate(222 110)"><text class="st-t b" y="0">85 bar</text><text class="st-t" y="18">25 °C</text><text class="st-t" y="44">vapor fraction 0</text><text class="st-t" y="62">liquid fraction 1</text><text class="st-t" y="88">882 t CO₂</text><text class="st-t" y="106">per cycle</text></g>
    </svg>`;
  }

  function energyHTML() {
    const row = (title, value, segs) => `<div class="eb-item"><div class="eb-lbl"><b>${title}</b><span>${value}</span></div><div class="eb-track">${segs.map(([w, c, hatch]) => `<i style="width:${w}%;--c:${c}"${hatch ? ' class="hatch"' : ''}></i>`).join('')}</div></div>`;
    return `<div class="eb">
      ${row('PV production', '98–100 MWh/day · measured average, Table 1', [[100, '#C98A12']])}
      ${row('Design charging energy', '≈ 86 MWh/day, plus a 12–14 MWh/day margin', [[86, C.charge], [14, '#C98A12', 1]])}
      ${row('Design delivery', '60 MWh (10 MW × 6 h), with ≈ 26 MWh design losses at 70 % RTE (86 − 60)', [[60, C.discharge], [26, '#8597AB', 1]])}
      <p class="cx-cap">Bar lengths are proportional to the design-basis values (Table 1). These are design targets, not simulation results.</p>
    </div>`;
  }

  function dayHTML() {
    const pos = (h0, h1) => `left:${(h0 / 24) * 100}%;width:${((h1 - h0) / 24) * 100}%`;
    return `<div class="day">
      <div class="day-track">
        <span class="day-pv" style="${pos(6, 18)}">Daytime PV</span>
        <span class="day-c" style="${pos(9.75, 14.25)}">Charge 4.5 h</span>
        <span class="day-d" style="${pos(18, 24)}">Discharge 6 h</span>
      </div>
      <div class="day-ticks">${[0, 6, 12, 18, 24].map(h => `<span style="left:${(h / 24) * 100}%">${String(h).padStart(2, '0')}:00</span>`).join('')}</div>
      <p class="cx-cap">Illustrative placement in the day; the report does not give a dispatch schedule.</p>
    </div>`;
  }

  // ------------------------------------------------------------------------------------------
  // Page
  // ------------------------------------------------------------------------------------------
  function render(ctx) {
    const A = ctx.asset;
    const img = (file, alt, cap) => `<figure class="cx-fig"><button type="button" class="cx-zoom" data-full="${A('assets/img/co2-battery/' + file)}" data-cap="${cap}" aria-label="Open full size: ${alt}"><img src="${A('assets/img/co2-battery/' + file)}" alt="${alt}" loading="lazy"></button><figcaption>${cap}</figcaption></figure>`;
    const ch = D.charging, E = D.energy;
    const nav = [['cx-overview', 'Overview'], ['cx-basis', 'Design basis'], ['cx-architecture', 'Architecture'], ['cx-workflow', 'Workflow'],
      ['cx-aspen', 'Aspen Plus'], ['cx-comsol', 'COMSOL'], ['cx-pipesim', 'PIPESIM'], ['cx-pid', 'P&ID'], ['cx-dashboard', 'Dashboard'],
      ['cx-audit', 'Limitations'], ['cx-outcomes', 'Outcomes'], ['cx-roadmap', 'Roadmap'], ['cx-docs', 'Documentation']];
    const kpi = (k, kind) => `<div class="cx-kpi cx-kpi--${kind}" title="${k.label} — source: report ${k.src}"><strong data-count="${k.value}" data-dec="${k.decimals}">${fmt(k.value, k.decimals)}</strong><span class="u">${k.unit}</span><span class="l">${k.label}</span></div>`;

    return `
    <article class="cx" id="cxTop">
      <section class="cx-hero">
        <div class="cx-hero-copy">
          <p class="cx-cats">${D.meta.categories.join(' · ')}</p>
          <h1 id="caseTitle">${D.meta.title}</h1>
          <p class="cx-sub">${D.meta.subtitle}</p>
          <dl class="cx-meta">
            <div><dt>Location</dt><dd>${D.meta.location}</dd></div>
            <div><dt>Project type</dt><dd>${D.meta.type}</dd></div>
            <div><dt>Status</dt><dd>${D.meta.status}</dd></div>
            <div><dt>Authors</dt><dd>${D.meta.authors.join(' and ')} · ${D.meta.affiliation}</dd></div>
          </dl>
        </div>
        <figure class="cx-hero-figure">
          ${heroSVG()}
          <figcaption><b>Conceptual engineering visualization.</b> Not an existing or constructed facility. Equipment proportions are schematic.</figcaption>
        </figure>
        <div class="cx-kpis">
          <div class="cx-kpi-group"><h3>Nominal design basis <small>targets from Table 1</small></h3><div class="cx-kpi-row">${D.kpis.design.map(k => kpi(k, 'design')).join('')}</div></div>
          <div class="cx-kpi-group"><h3>Simulated performance <small>Aspen Plus results</small></h3><div class="cx-kpi-row">${D.kpis.modeled.map(k => kpi(k, 'model')).join('')}</div></div>
        </div>
      </section>

      <nav class="cx-toc" aria-label="Case study sections"><ul>${nav.map(([id, l]) => `<li><a href="#${id}">${l}</a></li>`).join('')}</ul></nav>

      <section class="cx-section" id="cx-overview">
        ${head('01', 'Executive overview', 'A utility-scale thermo-mechanical store for desert solar power')}
        <div class="cx-cols">
          <div class="cx-prose">
            <p>This study assesses the integration of a nominal <b>10 MW / 60 MWh closed-loop CO₂ energy storage system</b> with the existing <b>20 MWp photovoltaic plant in Adrar, Algeria</b>. It sizes the store against the plant's measured daily production rather than its nameplate rating, and examines how a CO₂-based cycle would behave in a hot desert climate.</p>
            <p>The system stores surplus PV electricity by compressing CO₂ in three stages, recovering the heat of compression in a basalt packed-bed thermal store and holding the cooled CO₂ as a liquid at 85 bar. During discharge, the liquid is pumped to 110 bar, reheated with the stored heat and expanded through a turbine to generate electricity, before returning to the low-pressure dome.</p>
            <p>The work brings together four simulation and design environments. <b>Aspen Plus</b> resolves the steady-state thermodynamic cycle, <b>COMSOL Multiphysics</b> the transient behavior of the packed bed, <b>PIPESIM</b> the hydraulics of the CO₂ network, and <b>AutoCAD Plant 3D</b> the preliminary piping and instrumentation diagram. The result is a coherent technical baseline. It quantifies compression demand, gross turbine output, thermal-store response and line losses, and it states openly which questions are still unresolved.</p>
          </div>
          <aside class="cx-card">
            <h3>Study at a glance</h3>
            ${kv([['Scope', 'Steady-state cycle, transient TES, steady hydraulics, preliminary P&ID'], ['Software', D.meta.software.join(' · ')], ['Planned extension', 'OLGA transient flow (no results reported)'], ['Authorship', `Collaborative study by ${D.meta.authors.join(' and ')}. Individual contributions are not itemised here.`]])}
          </aside>
        </div>
      </section>

      <section class="cx-section" id="cx-basis">
        ${head('02', 'Engineering challenge and design basis', 'Shifting solar energy into the evening under desert conditions', 'Solar output peaks at midday, while demand continues after sunset. Storing several hours of PV energy at utility scale calls for a technology without geological constraints or the degradation profile of electrochemical cells. In Adrar, it also has to cope with ambient temperatures that make CO₂ cooling and liquefaction harder.')}
        <div class="cx-cols">
          <div>${tbl(['Parameter', 'Value', 'Source'], D.designBasis)}</div>
          <div class="cx-stack">
            <figure class="cx-panel"><h4>Daily design energy budget</h4>${energyHTML()}</figure>
            <figure class="cx-panel"><h4>Operating concept</h4>${dayHTML()}</figure>
            ${note('The 45 °C case', 'The report adopts 45 °C as a summer design condition. No separate simulation results are reported for it, so every result on this page refers to the 35 °C base case.')}
          </div>
        </div>
      </section>

      <section class="cx-section" id="cx-architecture">
        ${head('03', 'Interactive system architecture', 'The complete CO₂ Battery cycle', 'Choose a mode to see its path. Select any component to see its modeled operating conditions and the report table they come from.')}
        <div class="pfd-wrap is-charge" data-pfd>
          <div class="pfd-controls" role="tablist" aria-label="Operating mode">
            <button type="button" role="tab" aria-selected="true" data-mode="charge">Charging</button>
            <button type="button" role="tab" aria-selected="false" data-mode="discharge">Discharging</button>
            <button type="button" role="tab" aria-selected="false" data-mode="both">Full cycle</button>
          </div>
          <ul class="pfd-key"><li><i class="e"></i>Electrical energy</li><li><i class="c"></i>CO₂ circulation</li><li><i class="t"></i>Thermal energy / hot CO₂</li></ul>
          <div class="pfd-grid">
            <div class="pfd-scroll">${pfdSVG()}</div>
            <aside class="pfd-info" aria-live="polite"></aside>
          </div>
          <ol class="pfd-seq" data-seq></ol>
        </div>
      </section>

      <section class="cx-section" id="cx-workflow">
        ${head('04', 'Multidisciplinary engineering workflow', 'Four tools, one consistent set of operating conditions', 'Parameters were carried from one model to the next by hand. The models are not coupled automatically, do not run as a co-simulation and do not form a digital twin.')}
        <ol class="wf">
          ${WORKFLOW.map(([t, d, takes, gives], i) => `<li class="wf-step${i === WORKFLOW.length - 1 ? ' wf-final' : ''}"><span class="wf-n">${String(i + 1).padStart(2, '0')}</span><span class="wf-tool">${t}</span><p>${d}</p>${takes ? `<p class="wf-io"><b>Takes</b>${takes}</p>` : ''}${gives ? `<p class="wf-io"><b>Passes on</b>${gives}</p>` : ''}</li>`).join('')}
        </ol>
        <p class="wf-ext"><b>Planned extension:</b> OLGA for transient flow in the CO₂ network during mode changes. The report describes its role, but it gives no quantitative OLGA results, so none are shown here.</p>
      </section>

      <section class="cx-section" id="cx-aspen">
        ${head('05', 'Aspen Plus · thermodynamic process simulation', 'Charging, storage and discharging cycles')}
        <h3 class="cx-h3">5.1 Charging cycle</h3>
        <div class="cx-cols">
          ${img('aspen-charging.png', 'Aspen Plus charging flowsheet', 'Original Aspen Plus charging flowsheet: CO₂ feed, COMP1–COMP3, TES1, condenser (CON) and storage tank. Report, Section III.1.A.')}
          <div class="cx-stack">${kv(ch.conditions)}
            ${tbl(['Stage', 'Outlet pressure (bar)', 'Outlet temperature (°C)', 'Power (MW)'], ch.stages.map(s => [s.name, fmt(s.p, 0), fmt(s.T, 2), fmt(s.P, 3)]), 'num')}
          </div>
        </div>
        <div class="cx-grid2">${chart('g1')}${chart('g2')}${chart('g3')}${chart('g4')}</div>
        <div class="cx-figures">${ch.totals.map(([l, v, s]) => `<div class="cx-fact"><strong>${v}</strong><span>${l}</span><small>${s}</small></div>`).join('')}</div>
        ${note('Where the compression power goes', 'COMP3, which raises the pressure from 15 to 85 bar, takes about 58.1 % of the total compression power (10.598 of 18.245 MW). Intercooling, alternative pressure ratios and stage arrangement around this stage are the main levers for future process improvement.')}

        <h3 class="cx-h3">5.2 High-pressure CO₂ storage</h3>
        <div class="cx-cols cx-cols--store">
          <figure class="cx-panel cx-store">${storageSVG()}<figcaption>Schematic vessel cross-section with the modeled storage conditions (Table 3).</figcaption></figure>
          <div class="cx-prose">
            <p>After the TES and final cooling, the CO₂ reaches the tank at <b>85 bar and 25 °C</b>, and Aspen Plus returns a vapor fraction of 0. At this condition the CO₂ is a dense liquid: the pressure is above the critical pressure (≈ 73.8 bar) and the temperature is below the critical temperature (≈ 31.1 °C). That gives a far higher storage density than gas-phase storage, which is the basis of the compact high-pressure inventory of <b>882 t of CO₂ per cycle</b>.</p>
            <p>Reaching 25 °C when the ambient air is at 35–45 °C cannot be done with passive air cooling alone. It needs a cooling system, such as chilled water or refrigeration, whose duty and electrical demand the report does not quantify. That cooling load is an open design item and must be counted in any net round-trip efficiency.</p>
            ${kv(D.storage)}
          </div>
        </div>

        <h3 class="cx-h3">5.3 Discharging cycle</h3>
        <div class="cx-cols">
          ${img('aspen-discharging.png', 'Aspen Plus discharge flowsheet', 'Original Aspen Plus discharge flowsheet: liquid CO₂, pump, preheater (PREHT), TES, turbine (TRB), valve (VAL) and final exchanger (EXCH). Report, Section III.1.B.')}
          ${tbl(['Parameter', 'Value'], D.discharge)}
        </div>
        <div class="cx-grid2">${chart('g5')}${chart('g6')}</div>
        ${chart('g7')}
      </section>

      <section class="cx-section" id="cx-comsol">
        ${head('06', 'COMSOL Multiphysics · transient thermal energy storage', 'Packed-bed TES behavior during charging and discharging', 'The storage region is modeled as a porous medium with separate solid (basalt) and fluid (CO₂) properties. Heat is stored as sensible heat in the basalt. As hot CO₂ flows through the bed it heats the particles, and a thermal front forms and travels along the bed. Discharge reverses the process: cooler CO₂ takes the heat back.')}
        <h3 class="cx-h3">6.1 TES geometry</h3>
        <div class="cx-cols cx-cols--tes">
          <div class="tes-wrap">${tesSVG()}<p class="cx-cap">Schematic cross-section after the report's 2D axisymmetric geometry. Colours are conceptual.</p></div>
          <div class="cx-stack">
            <aside class="tes-info cx-card" aria-live="polite"></aside>
            ${tbl(['Parameter', 'Value'], D.tes.geometry)}
          </div>
        </div>

        <h3 class="cx-h3">6.2 Material selection</h3>
        ${tbl(['Material', 'Function', 'Density (kg/m³)', 'Heat capacity (J/(kg·K))', 'Thermal conductivity (W/(m·K))'], D.tes.materials.map(m => [m.name, m.role, fmt(m.rho, 0), fmt(m.cp, 0), String(m.k)]), 'num l2')}
        <div class="cx-figures cx-figures--3">
          <div class="cx-fact"><strong>Basalt</strong><span>High density and heat capacity give a large volumetric heat capacity for sensible storage. It is thermally stable at the temperatures involved.</span></div>
          <div class="cx-fact"><strong>High-pressure CO₂</strong><span>Carries the heat in and out of the bed. The model uses fixed properties (dynamic viscosity 3 × 10⁻⁵ Pa·s), although real CO₂ properties vary strongly with temperature and pressure.</span></div>
          <div class="cx-fact"><strong>Ceramic fiber</strong><span>Low conductivity limits heat loss from the hot bed to the 35 °C ambient over the storage period.</span></div>
        </div>

        <h3 class="cx-h3">6.3 Thermal charging results</h3>
        <div class="cx-grid2">${chart('g8')}${chart('g9')}</div>
        ${chart('g10')}
        ${note('Two temperature series need reconciliation', 'Table 7 and the narrative of Section III.2.D report different TES temperatures at the same times: 56.09 °C against 327.06 °C at 0.5 h, and 307.16 °C against 371.82 °C at 4.5 h. The report does not define either series as a volume-average, outlet or local probe temperature. Both are shown as reported until the original COMSOL outputs are re-examined. No intermediate values have been added.', 'warn')}

        <h3 class="cx-h3">6.4 Thermal-front visualization</h3>
        <div class="cx-cols">
          <div class="cx-gallery">
            ${img('comsol-mesh.png', 'COMSOL finite-element mesh of the TES', 'Original COMSOL mesh of the axisymmetric TES geometry. Report, Section III.2.')}
            ${img('comsol-temperature.png', 'COMSOL temperature field in the TES', 'Original COMSOL temperature contour showing the hot region and gradient in the packed bed. Report, Section III.2.D.')}
          </div>
          <figure class="cx-panel front">
            <h4>How a thermal front moves (conceptual)</h4>
            <div class="front-bed" data-front><div class="front-fill"></div><span class="front-in">hot CO₂ in</span><span class="front-out">to cooler</span></div>
            <div class="front-scale"><span>40 °C</span><i></i><span>372 °C</span></div>
            <button type="button" class="cx-btn" data-front-toggle>Pause</button>
            <figcaption>Conceptual visualization, not a COMSOL result. It shows a hot zone entering at the inlet and moving through the bed during charging. The colour scale spans the model's initial (40 °C) and inlet (≈ 372 °C) temperatures.</figcaption>
          </figure>
        </div>

        <h3 class="cx-h3">6.5 Thermal discharging results</h3>
        <div class="cx-cols cx-cols--wide">
          ${chart('g11')}
          <div class="cx-stack">
            <div class="cx-figures cx-figures--col">
              <div class="cx-fact"><strong>305.22 °C</strong><span>Initial bed temperature</span></div>
              <div class="cx-fact"><strong>≈ 305 °C</strong><span>Nearly constant for the first 4 h</span></div>
              <div class="cx-fact"><strong>266.59 °C</strong><span>Temperature after 6 h</span></div>
              <div class="cx-fact"><strong>38.63 K</strong><span>Reduction from start to end of discharge</span></div>
            </div>
            <details class="cx-card cx-details" open><summary>Discharge model parameters (Table 8)</summary>${tbl(['Quantity', 'Value', 'Nature'], D.tes.dischargeParams)}</details>
          </div>
        </div>
      </section>

      <section class="cx-section" id="cx-pipesim">
        ${head('07', 'PIPESIM · hydraulic and flow-assurance analysis', 'Steady-state behavior of the CO₂ transport network', 'Both networks were rebuilt in PIPESIM 2026.2 to check frictional losses, velocities and erosional velocity ratios between the main process units.')}
        <div class="cx-cols">
          <div><h3 class="cx-h3">7.1 Charging network</h3>${tbl(['Flowline', 'Diameter (in)', 'Length (ft)', 'Δp (psi)', 'Velocity (ft/s)', 'EVR'], D.pipesim.charging.map(r => [r.fl, r.d, r.L, fmt(r.dp, 3), fmt(r.v, 2), fmt(r.evr, 3)]), 'num')}<p class="cx-cap">Tables 10 and 11.</p></div>
          <div><h3 class="cx-h3">7.2 Discharging network</h3>${tbl(['Flowline', 'Δp (psi)', 'Velocity (ft/s)', 'EVR'], D.pipesim.discharging.map(r => [r.fl, fmt(r.dp, 3), fmt(r.v, 2), fmt(r.evr, 3)]), 'num')}<p class="cx-cap">Table 13.</p></div>
        </div>
        <div class="cx-figures">
          <div class="cx-fact"><strong>≈ 0.053 bar</strong><span>Total charging pressure drop (0.769 psi)</span></div>
          <div class="cx-fact"><strong>≈ 0.024 bar</strong><span>Total discharging pressure drop (0.349 psi)</span></div>
          <div class="cx-fact"><strong>0.728</strong><span>Maximum charging EVR (FL5)</span></div>
          <div class="cx-fact"><strong>0.662</strong><span>Maximum discharging EVR (FL2)</span></div>
        </div>
        <div class="cx-grid2">${chart('g12')}${chart('g13')}${chart('g14')}${chart('g15')}</div>
        <div class="cx-prose cx-prose--wide">
          <p><b>Why the line losses are small.</b> The flowlines are short (33–50 ft), and their diameters were matched to the volumetric flow at each pressure level. Frictional losses therefore stay below 1 psi per line, while the compressors, pump, expander and pressure-reduction valve change the pressure by tens of bar. <b>FL5</b>, the smallest charging line at 8 in, carries about 71 % of the charging loss (0.545 of 0.769 psi). <b>FL2</b>, the hot high-pressure line after heating, carries about 73 % of the discharging loss (0.256 of 0.349 psi). Every erosional velocity ratio stays below 1.</p>
          <p>These are preliminary steady-state checks. They do not establish mechanical integrity, compliance with piping codes or final line sizing, all of which belong to detailed engineering.</p>
        </div>
      </section>

      <section class="cx-section" id="cx-pid">
        ${head('08', 'AutoCAD Plant 3D · industrial process design', 'From simulation outputs to a preliminary P&ID', 'The P&ID follows the same process sequence as the simulations. It shows the principal equipment, the HP and LP CO₂ lines, instrumentation, isolation and control valves, and pressure protection.')}
        <div class="pid">
          <div class="pid-view" data-pid tabindex="0" aria-label="P&ID viewer. Use the buttons, mouse wheel or drag to zoom and pan.">
            <img src="${A('assets/img/co2-battery/plant3d-pid.png')}" alt="Original AutoCAD Plant 3D piping and instrumentation diagram of the CO₂ Battery" draggable="false">
          </div>
          <div class="pid-bar">
            <button type="button" class="cx-btn" data-pid-act="in" aria-label="Zoom in">+</button>
            <button type="button" class="cx-btn" data-pid-act="out" aria-label="Zoom out">−</button>
            <button type="button" class="cx-btn" data-pid-act="reset">Reset</button>
            <button type="button" class="cx-btn" data-pid-act="full">Fullscreen</button>
            <span>Original drawing from the report (Section III.4), shown at its supplied resolution.</span>
          </div>
          <div class="pid-groups" role="tablist" aria-label="Equipment groups">${PID_GROUPS.map((g, i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-pid-group="${i}">${g[0]}</button>`).join('')}</div>
          <div class="pid-detail cx-card" aria-live="polite"></div>
        </div>
      </section>

      <section class="cx-section" id="cx-dashboard">
        ${head('09', 'Integrated performance dashboard', 'Headline results by discipline', 'Hover over or focus on a value to see its definition and source.')}
        <div class="dash">${DASH.map(([t, items]) => `<div class="dash-card"><h3>${t}</h3><ul>${items.map(([v, l, tip]) => `<li tabindex="0" data-tip="${tip}"><strong>${v}</strong><span>${l}</span></li>`).join('')}</ul></div>`).join('')}</div>
      </section>

      <section class="cx-section" id="cx-audit">
        ${head('10', 'Scientific accuracy and engineering limitations', 'Technical consistency audit', 'Before presenting the results, every reported value was checked against the others. The values are shown as reported, and nothing has been adjusted to look better. Items that do not reconcile are listed here for follow-up.')}
        <div class="audit">${AUDIT.map(([t, s, b]) => `<div class="audit-item audit-${s}"><span class="audit-tag">${s === 'open' ? 'To reconcile' : s === 'limit' ? 'Limitation' : 'Clarification'}</span><h3>${t}</h3><p>${b}</p></div>`).join('')}</div>
      </section>

      <section class="cx-section" id="cx-outcomes">
        ${head('11', 'Main engineering outcomes', 'What this study demonstrates')}
        <ul class="outcomes">${OUTCOMES.map(([t, b]) => `<li><h3>${t}</h3><p>${b}</p></li>`).join('')}</ul>
      </section>

      <section class="cx-section" id="cx-roadmap">
        ${head('12', 'Future R&D roadmap', 'From a simulation baseline to a validated design')}
        <div class="road">
          <div class="road-done"><h3>Completed in this study</h3><ul><li>Aspen Plus charging and discharging cycles</li><li>COMSOL transient TES, charge and discharge</li><li>PIPESIM steady-state charging and discharging networks</li><li>AutoCAD Plant 3D preliminary P&ID</li></ul></div>
          <ol class="road-next">${ROADMAP.map(([t, b]) => `<li><h3>${t}</h3><p>${b}</p></li>`).join('')}</ol>
        </div>
      </section>

      <section class="cx-section" id="cx-docs">
        ${head('13', 'Research documentation', 'Source report and references')}
        <div class="cx-cols">
          <div class="cx-card">
            ${kv([['Original title', D.meta.reportTitle], ['Authors', `${D.meta.authors.join(', ')} · ${D.meta.affiliation}`], ['Method', 'Steady-state Aspen Plus cycle model → transient COMSOL packed-bed TES → steady-state PIPESIM networks → AutoCAD Plant 3D P&ID, with operating conditions passed between models by hand'], ['Software', `${D.meta.software.join(', ')}; OLGA planned`], ['Original figures used', 'Charging architecture (Fig. 1, redrawn), Aspen Plus charging and discharge flowsheets, COMSOL mesh, COMSOL temperature contour, AutoCAD Plant 3D P&ID'], ['Report file', 'The full report is not published on this page.']])}
          </div>
          <div><h3 class="cx-h3">Selected references cited in the report</h3><ol class="refs">${D.references.map(r => `<li>${r}</li>`).join('')}</ol></div>
        </div>
      </section>
    </article>
    <dialog class="cx-lightbox"><button type="button" class="cx-lb-close" aria-label="Close">×</button><img alt=""><p></p></dialog>`;
  }

  const WORKFLOW = [
    ['Design basis', 'PV production, nominal power and duration, design RTE and ambient conditions.', '', '10 MW · 60 MWh · 4.5 h charge / 6 h discharge · 35 °C'],
    ['Aspen Plus', 'Steady-state cycle: mass and energy balances, compression, liquefaction, pumping, heating and expansion.', '200,000 / 150,000 kg/h · 98 wt.% CO₂', 'TES inlets 372 °C · 85 bar · 55.56 kg/s and 60 °C · 41.67 kg/s; stage pressures'],
    ['COMSOL Multiphysics', 'Transient porous-medium heat transfer and thermal-front propagation in the packed-bed TES.', 'Inlet conditions from Aspen Plus', 'Bed temperature histories for charge and discharge'],
    ['PIPESIM 2026.2', 'Steady-state hydraulics: pressure losses, velocities, diameters and erosional velocity ratios.', 'Pressures set close to Aspen Plus: 5 / 15 / 85 / 110 / 4 / 2.5 bar', 'Line diameters (48 → 8 in) and HP/LP split'],
    ['AutoCAD Plant 3D', 'P&ID: equipment, connectivity, instrumentation, valves and preliminary pressure protection.', 'Process sequence and pipe sizes', 'Engineering representation of the system'],
    ['Integrated assessment', 'A combined reading of all results and an open list of items still to reconcile.', '', '']
  ];

  const PID_GROUPS = [
    ['Compression train', 'Three compressors in series raise the CO₂ from the dome to storage pressure, with pressure indication around each stage.', [['COMP1', '2.5 → 5 bar · 2.616 MW'], ['COMP2', '5 → 15 bar · 5.031 MW'], ['COMP3', '15 → 85 bar · 10.598 MW']]],
    ['Storage vessel V-201A', 'The high-pressure liquid CO₂ storage bank. The vessel ties into the HP line with isolation valves, a pressure safety valve and a vent connection for overpressure relief.', [['Condition', '85 bar · 25 °C · liquid'], ['Inventory', '882 t CO₂ per cycle']]],
    ['Thermal energy storage', 'Packed-bed TES between charging and discharging sides, with temperature measurement around the bed.', [['Charging inlet', '≈ 372 °C · 85 bar'], ['Discharge inlet', '60 °C · 41.67 kg/s']]],
    ['Heat exchangers', 'Final cooler (charging) and preheater and final exchanger (discharge), with temperature instruments.', [['Cooler outlet', '25 °C at 85 bar'], ['Preheater outlet', '60 °C'], ['Final HX outlet', '38 °C']]],
    ['Pump and turbine', 'HP pump and expansion turbine on the discharge side, each with pressure indication.', [['Pump', '85 → 110 bar'], ['Turbine', '→ 4 bar · 11.94 MW gross']]],
    ['HP and LP lines', 'Separate high- and low-pressure lines, sized from the hydraulic model.', [['Charging lines', '48 → 8 in'], ['LP return', '2.5 bar after the valve']]],
    ['Instrumentation', 'Pressure around the compressors, pump, vessel, expander and pressure-reduction section; temperature around the TES and heat exchangers; flow measurement in both modes.', [['Practice', 'ANSI/ISA-5.1 tagging [18]']]],
    ['Valves and protection', 'Isolation and control valves on the principal lines, pressure safety valve and vent on the storage vessel.', [['Symbols', 'ISO 10628-2 [19]']]]
  ];

  const DASH = [
    ['Thermodynamic performance', [
      ['18.24 MW', 'Compression power', 'Sum of COMP1–COMP3 shaft power, Aspen Plus. Table 2 / Section III.1.A.'],
      ['82.1 MWh', 'Compression energy', '18.24 MW × 4.5 h charging. Section III.1.A.'],
      ['11.94 MW', 'Gross turbine output', 'Turbine shaft power before generator, pump and auxiliary losses. Table 4.'],
      ['71.65 MWh', 'Gross turbine energy', '11.9415 MW × 6 h. Table 4.']]],
    ['Operating conditions', [
      ['85 bar', 'Storage pressure', 'Liquid CO₂ storage condition. Table 3.'],
      ['110 bar', 'Pump outlet pressure', 'Discharge pump outlet. Table 4.'],
      ['25 °C', 'Storage temperature', 'After TES and final cooling; vapor fraction 0. Table 3.'],
      ['372.62 °C', 'COMP3 outlet temperature', 'Highest temperature in the charging train. Table 2.']]],
    ['Thermal performance', [
      ['6 h', 'TES discharge simulation', 'COMSOL transient discharge duration. Table 8.'],
      ['≈ 305 °C', 'Initial discharge plateau', 'Bed temperature stays within 305.14–305.55 °C up to 4 h. Table 9.'],
      ['266.59 °C', 'Final discharge temperature', 'At 6.0 h. Table 9.'],
      ['38.63 K', 'Discharge temperature reduction', '305.22 − 266.59 °C. Derived from Table 9.']]],
    ['Hydraulic performance', [
      ['0.053 bar', 'Charging pressure drop', 'Sum of six flowlines, 0.769 psi. Table 11.'],
      ['0.024 bar', 'Discharging pressure drop', 'Sum of six flowlines, 0.349 psi. Table 13.'],
      ['0.728', 'Max charging EVR', 'FL5, 8 in line. Below the reference value of 1. Table 11.'],
      ['0.662', 'Max discharging EVR', 'FL2. Below the reference value of 1. Table 13.']]]
  ];

  const AUDIT = [
    ['87.3 % is not the round-trip efficiency', 'clar', '71.65 / 82.1 = 87.3 % compares gross turbine energy with compressor energy only. It leaves out pump power, cooling and liquefaction energy, motor and generator losses, TES losses and auxiliary loads. It must not be reported as round-trip efficiency.'],
    ['70 % RTE is a design assumption', 'clar', 'The 70 % round-trip efficiency in Table 1 is a sizing assumption used to estimate the 86 MWh/day charging energy. It is not a result the model has shown.'],
    ['Stored heat exceeds compression energy', 'open', 'Table 7 reports 123.90 MWhₜₕ stored after 4.5 h, more than the 82.1 MWhₑ of compression energy. This needs a full energy balance covering initial inventory, reference temperature, boundary conditions and any additional heat inputs. Arithmetic check: the energy column equals the basalt sensible heat ρ·c·(1 − ε)·V·(T − 40 °C) ≈ 0.464 MWh/K × ΔT, using the Table 7 temperatures. The Aspen TES1 block, by contrast, cools the CO₂ only from 372.62 to 370 °C. The 123.90 MWhₜₕ value is therefore not treated as validated recovered energy.'],
    ['Two TES charging temperature series', 'open', 'Table 7 (40 → 307.16 °C) and the Section III.2.D narrative (40 → 371.82 °C) disagree at every shared time. The temperature definition behind each series must be confirmed from the COMSOL outputs.'],
    ['Discharge starting temperature', 'open', 'The discharge model starts at 305.22 °C. That is close to the Table 7 end-of-charge value (307.16 °C) but well below the narrative value (371.82 °C), so the link between the charge and discharge runs should be documented.'],
    ['Pump efficiency differs between models', 'open', 'The pump efficiency is 0.90 in Aspen Plus (Table 4) and 0.95 in PIPESIM (Table 12).'],
    ['PIPESIM and Aspen Plus boundary conditions', 'open', 'Converted values from the PIPESIM sections: the low-pressure side is 21.76 psia ≈ 1.5 bar against 2.5 bar in Aspen Plus. The discharge source is 1305 psia ≈ 90 bar at 100.4 °F (38 °C), against 85 bar and 25 °C. The expander outlet is 69.5 °F ≈ 20.8 °C, against 77.09 °C. The heater outlet is 584.6 °F ≈ 307 °C, while Aspen Plus does not report a turbine-inlet temperature.'],
    ['TES outlet temperature estimate', 'open', 'With the reported inputs, T_out = 60 °C + 20.5 MW / (41.67 kg/s × 1700 J/(kg·K)) ≈ 349.4 °C, not the reported 341.1 °C. 341.1 °C would correspond to about 19.9 MWₜₕ. The estimate should be recalculated.'],
    ['Cooling under desert conditions', 'limit', 'Storage at 25 °C with 35–45 °C ambient air needs active cooling. Its duty and electrical demand are not quantified and would lower the net efficiency.'],
    ['Fixed CO₂ properties', 'limit', 'COMSOL uses constant CO₂ properties (120 kg/m³, 1700 J/(kg·K), 0.04 W/(m·K), 3 × 10⁻⁵ Pa·s) between 40 and 372 °C at 85 bar, where real properties vary considerably.'],
    ['No plant-level dynamic validation', 'limit', 'The cycle is modeled at steady state and the TES as a separate transient model. No integrated dynamic plant model and no OLGA results are reported.'],
    ['No experimental validation', 'limit', 'All results come from simulation. No pilot or laboratory data has been compared with the models.']
  ];

  const OUTCOMES = [
    ['Multidisciplinary process workflow', 'A single CO₂ Battery concept carried consistently through thermodynamic, thermal, hydraulic and P&ID models.'],
    ['Preliminary utility-scale sizing', 'A 10 MW / 60 MWh store sized from the measured output of a real 20 MWp PV plant and a stated design RTE.'],
    ['Thermodynamic characterization', 'Pressures, temperatures, phases and powers resolved for both charging and discharging.'],
    ['Compression power distribution', 'COMP3 identified as the dominant consumer (≈ 58 %), which locates the main improvement lever.'],
    ['Compression heat recovery', 'Charging delivers hot CO₂ at about 372 °C as a heat source for the TES, which is reused before expansion.'],
    ['Transient packed-bed behavior', 'Bed temperature evolution and thermal-front development during charging, and a nearly flat plateau with a late decline during discharge.'],
    ['High-pressure CO₂ hydraulics', 'Line losses below 0.06 bar and erosional velocity ratios below 1 in both modes.'],
    ['Preliminary industrial design', 'Simulation outputs turned into a P&ID with instrumentation, isolation and pressure protection.'],
    ['Critical review of results', 'Inconsistencies and missing loads identified and set out as concrete next steps.']
  ];

  const ROADMAP = [
    ['Plant-level mass and energy balance', 'Close the balance across compression, TES, cooling, storage, pumping and expansion.'],
    ['TES dataset reconciliation', 'Confirm the temperature definitions and the stored-energy basis from the COMSOL outputs.'],
    ['Net round-trip efficiency', 'Include pump, cooling, motor and generator losses and auxiliary loads.'],
    ['Cooling system for desert conditions', 'Size the duty and power needed to store at 25 °C with 35–45 °C ambient air.'],
    ['Real-fluid CO₂ properties', 'Use temperature- and pressure-dependent property models in the TES and network models.'],
    ['Dynamic CO₂ transport in OLGA', 'Simulate mode changes, start-up and shutdown in the network.'],
    ['Integrated plant dynamics', 'Couple the cycle, TES and storage tank in one transient model.'],
    ['Thermodynamic and exergy optimization', 'Revisit pressure ratios, intercooling and TES sizing.'],
    ['Advanced process control', 'Develop control and operating strategies for the daily cycle.'],
    ['Techno-economic and environmental assessment', 'Estimate costs and environmental indicators once the performance figures are consolidated.'],
    ['Experimental and pilot-scale validation', 'Compare model predictions with measured TES and cycle data.']
  ];

  // ------------------------------------------------------------------------------------------
  // Charts
  // ------------------------------------------------------------------------------------------
  function chartSpecs() {
    const ch = D.charging, st = ch.stages, tes = D.tes, ps = D.pipesim;
    const total = st.reduce((a, s) => a + s.P, 0);
    const presCats = ['Inlet', 'COMP1', 'COMP2', 'COMP3'];
    const chg = ps.charging.map(r => r.fl);
    const tipLine = (xu, yu, xd = 1, yd = 2) => (d, s) => `<b>${s.name}</b><span>${fmt(d[0], xd)} ${xu} · ${fmt(d[1], yd)} ${yu}</span>`;
    const tipCat = (cats, unit, yd) => (d, s) => `<b>${cats[d[0]].replace('\n', ' ')}</b><span>${s.name}: ${fmt(d[1], yd)} ${unit}</span>`;
    return {
      g1: { num: 'Graph 1', title: 'Multistage compression pressure profile', type: 'line', file: 'co2-battery-pressure-profile',
        x: { cats: presCats, label: 'Compression stage outlet' }, y: { label: 'Pressure (bar)', min: 0, max: 90, decimals: 0 },
        series: [{ name: 'Outlet pressure', color: C.charge, step: true, labels: true, data: [[0, 2.5, '2.5'], [1, 5, '5'], [2, 15, '15'], [3, 85, '85']] }],
        tip: tipCat(presCats, 'bar', 1), source: 'Report Table 2 and Section III.1.A (Aspen Plus).',
        table: { head: ['Point', 'Pressure (bar)'], rows: [['Inlet', '2.5'], ['COMP1 outlet', '5'], ['COMP2 outlet', '15'], ['COMP3 outlet', '85']] } },
      g2: { num: 'Graph 2', title: 'Temperature evolution across compression', type: 'line', file: 'co2-battery-compression-temperature',
        x: { cats: presCats, label: 'Compression stage outlet' }, y: { label: 'Temperature (°C)', min: 0, max: 400, decimals: 0 },
        series: [{ name: 'Outlet temperature', color: C.thermal, labels: true, data: [[0, 38, '38'], [1, 91.04, '91.04'], [2, 186.83, '186.83'], [3, 372.62, '372.62']] }],
        tip: tipCat(presCats, '°C', 2), source: 'Report Table 2 and Section III.1.A (Aspen Plus).',
        table: { head: ['Point', 'Temperature (°C)'], rows: [['Inlet', '38'], ['COMP1 outlet', '91.04'], ['COMP2 outlet', '186.83'], ['COMP3 outlet', '372.62']] } },
      g3: { num: 'Graph 3', title: 'Compression power distribution', type: 'bar', file: 'co2-battery-compression-power',
        cats: st.map(s => s.name), x: { label: 'Compressor stage' }, y: { label: 'Power (MW)', max: 12, decimals: 0 },
        series: [{ name: 'Power', color: ['#6E9BD8', '#3E77C6', C.charge], values: st.map(s => s.P), fmt: v => fmt(v, 3) }],
        tip: b => `<b>${b.cat}</b><span>${fmt(b.v, 3)} MW</span>`, source: 'Report Table 2 (Aspen Plus).',
        table: { head: ['Stage', 'Power (MW)'], rows: st.map(s => [s.name, fmt(s.P, 3)]) } },
      g4: { num: 'Graph 4', title: 'Compressor energy demand breakdown', type: 'donut', file: 'co2-battery-compression-share',
        items: st.map((s, i) => ({ name: s.name, value: s.P, color: ['#9DBCE6', '#4F84CC', C.charge][i] })), center: ['≈ 18.24 MW', 'total compression'],
        tip: b => `<b>${b.name}</b><span>${fmt(b.v, 3)} MW · ${fmt(b.share, 1)} %</span>`, source: 'Report Table 2. Shares computed from the unrounded stage powers (total 18.245 MW).',
        table: { head: ['Stage', 'Power (MW)', 'Share (%)'], rows: st.map(s => [s.name, fmt(s.P, 3), fmt(100 * s.P / total, 2)]) } },
      g5: { num: 'Graph 5', title: 'Charging and discharging pressure architecture', type: 'line', file: 'co2-battery-pressure-architecture',
        x: { cats: ['Dome\ninlet', 'COMP1', 'COMP2', 'COMP3', 'TES', 'Cooler', 'Storage', 'Pump', 'Turbine', 'Valve'], label: 'Equipment outlet (charging → discharging)' },
        y: { label: 'Pressure (bar)', min: 0, max: 120, decimals: 0 },
        series: [
          { name: 'Charging', color: C.charge, step: true, data: [[0, 2.5], [1, 5], [2, 15], [3, 85], [4, 85], [5, 85]] },
          { name: 'Discharging', color: C.discharge, step: true, data: [[6, 85], [7, 110], [8, 4], [9, 2.5]] }],
        tip: tipCat(['Dome inlet', 'COMP1', 'COMP2', 'COMP3', 'TES', 'Cooler', 'Storage', 'Pump', 'Turbine', 'Valve'], 'bar', 1),
        source: 'Report Tables 2, 3 and 4 (Aspen Plus). Only reported outlet pressures are plotted; the preheater and TES outlet pressures on the discharge side are not reported.',
        table: { head: ['Mode', 'Equipment', 'Outlet pressure (bar)'], rows: [['Charging', 'Dome / COMP1 inlet', '2.5'], ['Charging', 'COMP1', '5'], ['Charging', 'COMP2', '15'], ['Charging', 'COMP3', '85'], ['Charging', 'TES', '85'], ['Charging', 'Cooler', '85'], ['Discharging', 'Storage', '85'], ['Discharging', 'Pump', '110'], ['Discharging', 'Turbine', '4'], ['Discharging', 'Valve', '2.5']] } },
      g6: { num: 'Graph 6', title: 'Charging energy vs gross recovered energy', type: 'bar', file: 'co2-battery-energy-comparison',
        cats: ['Compression\nenergy', 'Gross turbine\nenergy', 'Nominal design\ndelivery'], x: { label: '' }, y: { label: 'Energy (MWh)', max: 100, decimals: 0 },
        series: [{ name: 'Energy', color: [C.charge, C.discharge, '#8597AB'], values: [82.1, 71.65, 60], fmt: v => String(v) }],
        tip: b => `<b>${b.cat}</b><span>${fmt(b.v, 2)} MWh</span>`,
        source: 'Report Section III.1 and Table 1. The 71.65 / 82.1 = 87.3 % ratio is gross turbine-to-compressor energy, not round-trip efficiency.',
        table: { head: ['Quantity', 'MWh', 'Nature'], rows: [['Compression energy', '82.1', 'Modeled (18.24 MW × 4.5 h)'], ['Gross turbine energy', '71.65', 'Modeled (11.9415 MW × 6 h)'], ['Nominal design delivery', '60', 'Design target (10 MW × 6 h)']] } },
      g7: { num: 'Graph 7', title: 'Charging and discharging power profile', sub: 'Illustrative operating schedule built from the steady-state power values. It is not a measured or simulated time series.', type: 'line', file: 'co2-battery-power-schedule', ratio: 0.36,
        x: { label: 'Elapsed operating time (h) — charging, then discharging (standby not shown)', min: 0, max: 10.5, ticks: [0, 1.5, 3, 4.5, 6, 7.5, 9, 10.5], decimals: 1 }, y: { label: 'Power (MW)', min: -20, max: 15, decimals: 0 },
        bands: [{ x0: 0, x1: 4.5, label: 'Charging · electricity consumed', short: 'Charging', color: C.charge }, { x0: 4.5, x1: 10.5, label: 'Discharging · gross output', short: 'Discharging', color: C.discharge }],
        series: [
          { name: 'Compression power (consumed)', color: C.charge, step: true, area: true, markers: true, data: [[0, -18.24], [4.5, -18.24]] },
          { name: 'Gross turbine power (produced)', color: C.discharge, step: true, area: true, data: [[4.5, 11.94], [10.5, 11.94]] }],
        tip: (d, s) => `<b>${s.name}</b><span>${fmt(Math.abs(d[1]), 2)} MW at t = ${fmt(d[0], 1)} h</span>`,
        source: 'Report Section III.1 (Aspen Plus steady-state values: 18.24 MW for 4.5 h, 11.94 MW for 6 h).',
        table: { head: ['Period', 'Duration (h)', 'Power (MW)', 'Energy (MWh)'], rows: [['Charging', '4.5', '18.24 (consumed)', '82.1'], ['Discharging', '6', '11.94 (gross)', '71.65']] } },
      g8: { num: 'Graph 8', title: 'TES charging temperature evolution (Table 7)', type: 'line', file: 'co2-battery-tes-charging-temperature',
        x: { label: 'Charging time (h)', min: 0, max: 4.5, ticks: [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5], decimals: 1 }, y: { label: 'TES temperature (°C)', min: 0, max: 400, decimals: 0 },
        series: [{ name: 'Table 7 TES temperature', color: C.thermal, data: tes.charging.map(r => [r[0], r[1]]) }],
        tip: tipLine('h', '°C'), source: 'Report Table 7 (COMSOL). Markers are reported values; lines only join them.',
        table: { head: ['Time (h)', 'TES temperature (°C)'], rows: tes.charging.map(r => [fmt(r[0], 1), fmt(r[1], 2)]) } },
      g9: { num: 'Graph 9', title: 'Thermal energy accumulation (Table 7)', type: 'line', file: 'co2-battery-tes-energy',
        x: { label: 'Charging time (h)', min: 0, max: 4.5, ticks: [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5], decimals: 1 }, y: { label: 'Stored thermal energy (MWhₜₕ)', min: 0, max: 140, decimals: 0 },
        series: [{ name: 'Reported stored thermal energy', color: '#B4502A', area: true, data: tes.charging.map(r => [r[0], r[2]]) }],
        tip: tipLine('h', 'MWhₜₕ'), source: 'Report Table 7 (COMSOL). The 123.90 MWhₜₕ end value awaits energy-balance reconciliation (see Section 10).',
        table: { head: ['Time (h)', 'Stored thermal energy (MWhₜₕ)'], rows: tes.charging.map(r => [fmt(r[0], 1), fmt(r[2], 2)]) } },
      g10: { num: 'Graph 10', title: 'Comparison of reported TES temperature series', type: 'line', file: 'co2-battery-tes-series-comparison', ratio: 0.42,
        x: { label: 'Charging time (h)', min: 0, max: 4.5, ticks: [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5], decimals: 1 }, y: { label: 'Reported temperature (°C)', min: 0, max: 400, decimals: 0 },
        refY: [{ v: 372, label: 'CO₂ inlet ≈ 372 °C', color: '#8597AB' }],
        series: [
          { name: 'Table 7 series', color: C.thermal, data: tes.charging.map(r => [r[0], r[1]]) },
          { name: 'Section III.2.D narrative series (no values reported between 2.0 and 4.5 h)', color: C.charge, dash: '7 5', hollow: true, data: tes.narrative }],
        tip: tipLine('h', '°C'), source: 'Report Table 7 and Section III.2.D text. The two series are not interchangeable, and their definitions need reconciliation.',
        table: { head: ['Time (h)', 'Table 7 (°C)', 'Narrative (°C)'], rows: tes.charging.map(r => { const n = tes.narrative.find(x => x[0] === r[0]); return [fmt(r[0], 1), fmt(r[1], 2), n ? fmt(n[1], 2) : '—']; }) } },
      g11: { num: 'Graph 11', title: 'Transient TES discharge temperature', type: 'line', file: 'co2-battery-tes-discharge',
        x: { label: 'Discharge time (h)', min: 0, max: 6, ticks: [0, 1, 2, 3, 4, 5, 6], decimals: 0 }, y: { label: 'TES temperature (°C)', min: 240, max: 320, decimals: 0 },
        bands: [{ x0: 0, x1: 4, label: 'Nearly stable ≈ 305 °C', short: '≈ 305 °C', color: C.discharge }],
        notes: [{ x: 0, y: 305.22, text: '305.22 °C', dx: 10, dy: 22 }, { x: 6, y: 266.59, text: '266.59 °C', anchor: 'end', dx: -12, dy: 4 }],
        series: [{ name: 'Table 9 TES temperature', color: C.thermal, data: tes.discharge }],
        tip: tipLine('h', '°C'), source: 'Report Table 9 (COMSOL). Markers are reported values; lines only join them.',
        table: { head: ['Discharge time (h)', 'TES temperature (°C)'], rows: tes.discharge.map(r => [fmt(r[0], 1), fmt(r[1], 2)]) } },
      g12: { num: 'Graph 12', title: 'Pressure drop across flowlines', type: 'bar', file: 'co2-battery-pressure-drop',
        cats: chg, x: { label: 'Flowline' }, y: { label: 'Pressure drop (psi)', max: 0.6, decimals: 1 },
        series: [{ name: 'Charging', color: C.charge, values: ps.charging.map(r => r.dp), fmt: v => fmt(v, 3) }, { name: 'Discharging', color: C.discharge, values: ps.discharging.map(r => r.dp), fmt: v => fmt(v, 3) }],
        tip: b => `<b>${b.cat} · ${b.name}</b><span>${fmt(b.v, 3)} psi</span>`, source: 'Report Tables 11 and 13 (PIPESIM 2026.2).',
        table: { head: ['Flowline', 'Charging Δp (psi)', 'Discharging Δp (psi)'], rows: chg.map((f, i) => [f, fmt(ps.charging[i].dp, 3), fmt(ps.discharging[i].dp, 3)]) } },
      g13: { num: 'Graph 13', title: 'Flow velocity distribution', type: 'bar', file: 'co2-battery-velocity',
        cats: chg, x: { label: 'Flowline' }, y: { label: 'Mean velocity (ft/s)', max: 70, decimals: 0 },
        series: [{ name: 'Charging', color: C.charge, values: ps.charging.map(r => r.v), fmt: v => fmt(v, 1) }, { name: 'Discharging', color: C.discharge, values: ps.discharging.map(r => r.v), fmt: v => fmt(v, 1) }],
        tip: b => `<b>${b.cat} · ${b.name}</b><span>${fmt(b.v, 2)} ft/s (${fmt(b.v * 0.3048, 2)} m/s)</span>`, source: 'Report Tables 11 and 13 (PIPESIM 2026.2).',
        table: { head: ['Flowline', 'Charging (ft/s)', 'Discharging (ft/s)'], rows: chg.map((f, i) => [f, fmt(ps.charging[i].v, 2), fmt(ps.discharging[i].v, 2)]) } },
      g14: { num: 'Graph 14', title: 'Erosional velocity ratio assessment', type: 'bar', file: 'co2-battery-evr',
        cats: chg, x: { label: 'Flowline' }, y: { label: 'Erosional velocity ratio (–)', max: 1.2, decimals: 1 },
        refY: [{ v: 1, label: 'Reference threshold EVR = 1' }],
        series: [{ name: 'Charging', color: C.charge, values: ps.charging.map(r => r.evr), fmt: v => fmt(v, 2) }, { name: 'Discharging', color: C.discharge, values: ps.discharging.map(r => r.evr), fmt: v => fmt(v, 2) }],
        tip: b => `<b>${b.cat} · ${b.name}</b><span>EVR ${fmt(b.v, 3)}</span>`, source: 'Report Tables 11 and 13 (PIPESIM 2026.2).',
        table: { head: ['Flowline', 'Charging EVR', 'Discharging EVR'], rows: chg.map((f, i) => [f, fmt(ps.charging[i].evr, 3), fmt(ps.discharging[i].evr, 3)]) } },
      g15: { num: 'Graph 15', title: 'Charging pipeline diameter profile', type: 'bar', file: 'co2-battery-diameters',
        cats: chg, x: { label: 'Charging flowline (in flow order)' }, y: { label: 'Inside diameter (in)', max: 50, decimals: 0 },
        series: [{ name: 'Inside diameter', color: ['#9DBCE6', '#7FA6DD', '#5F8FD2', '#4078C6', '#2D66B9', C.charge], values: ps.charging.map(r => r.d), fmt: v => `${v} in` }],
        tip: b => { const r = ps.charging[b.i]; return `<b>${b.cat}</b><span>${r.d} in · ${r.L} ft long</span>`; }, source: 'Report Table 10 (PIPESIM charging model).',
        table: { head: ['Flowline', 'Inside diameter (in)', 'Length (ft)', 'Roughness (in)'], rows: ps.charging.map((r, i) => [r.fl, r.d, r.L, i < 4 ? '0.0018' : '0.001']) } }
    };
  }

  // ------------------------------------------------------------------------------------------
  // Behaviour
  // ------------------------------------------------------------------------------------------
  function init(root) {
    const specs = chartSpecs();
    root.querySelectorAll('[data-chart]').forEach(el => window.CaseCharts.mount(el, specs[el.dataset.chart]));

    // process flow diagram
    const pfd = root.querySelector('[data-pfd]');
    const info = pfd.querySelector('.pfd-info');
    const seq = pfd.querySelector('[data-seq]');
    const SEQ = {
      charge: ['PV electricity', 'CO₂ dome', 'COMP1', 'COMP2', 'COMP3', 'Thermal energy recovery (TES)', 'Final cooling', 'HP liquid CO₂ storage'],
      discharge: ['Liquid CO₂ storage', 'Pump', 'Preheater', 'Heat recovery from TES', 'Expansion turbine', 'Electricity generation', 'Pressure reduction', 'Final cooling', 'LP CO₂ return'],
      both: ['Charging by day: compress, store heat, liquefy', 'Discharging later: pump, reheat, expand, return']
    };
    const showNode = key => {
      const n = NODES[key];
      info.innerHTML = `<span class="cx-kicker">${n.mode}</span><h3>${n.name}</h3>${kv(n.rows)}<p class="cx-src">Source: report ${n.src}</p>`;
      pfd.querySelectorAll('.pfd-node').forEach(g => g.classList.toggle('is-active', g.dataset.node === key));
    };
    const setMode = mode => {
      pfd.classList.remove('is-charge', 'is-discharge', 'is-both');
      pfd.classList.add(`is-${mode}`);
      pfd.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.mode === mode)));
      seq.innerHTML = SEQ[mode].map(s => `<li>${s}</li>`).join('');
      showNode(mode === 'discharge' ? 'trb' : 'c3');
    };
    pfd.querySelector('.pfd-controls').addEventListener('click', e => { const b = e.target.closest('[data-mode]'); if (b) setMode(b.dataset.mode); });
    pfd.querySelectorAll('.pfd-node').forEach(g => {
      g.addEventListener('click', () => showNode(g.dataset.node));
      g.addEventListener('mouseenter', () => showNode(g.dataset.node));
      g.addEventListener('focus', () => showNode(g.dataset.node));
      g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showNode(g.dataset.node); } });
    });
    setMode('charge');

    // TES hotspots
    const tesInfo = root.querySelector('.tes-info');
    const showHs = key => {
      const [t, b] = TES_HS[key];
      tesInfo.innerHTML = `<h3>${t}</h3><p>${b}</p>`;
      root.querySelectorAll('.tes-hs').forEach(h => h.classList.toggle('is-active', h.dataset.hs === key));
    };
    root.querySelectorAll('.tes-hs').forEach(h => {
      ['click', 'mouseenter', 'focus'].forEach(ev => h.addEventListener(ev, () => showHs(h.dataset.hs)));
    });
    showHs('bed');

    // conceptual thermal front
    const front = root.querySelector('[data-front]');
    root.querySelector('[data-front-toggle]').addEventListener('click', e => {
      const paused = front.classList.toggle('is-paused');
      e.target.textContent = paused ? 'Play' : 'Pause';
    });

    // P&ID viewer
    const view = root.querySelector('[data-pid]');
    const pimg = view.querySelector('img');
    let z = 1, tx = 0, ty = 0;
    const apply = () => { pimg.style.transform = `translate(${tx}px, ${ty}px) scale(${z})`; };
    const zoom = (f, cx = view.clientWidth / 2, cy = view.clientHeight / 2) => {
      const nz = Math.min(5, Math.max(1, z * f));
      tx = cx - (cx - tx) * (nz / z); ty = cy - (cy - ty) * (nz / z); z = nz;
      if (z === 1) { tx = 0; ty = 0; }
      apply();
    };
    view.addEventListener('wheel', e => { e.preventDefault(); const r = view.getBoundingClientRect(); zoom(e.deltaY < 0 ? 1.2 : 1 / 1.2, e.clientX - r.left, e.clientY - r.top); }, { passive: false });
    let drag = null;
    view.addEventListener('pointerdown', e => { if (z === 1) return; drag = { x: e.clientX - tx, y: e.clientY - ty }; view.setPointerCapture(e.pointerId); view.classList.add('is-drag'); });
    view.addEventListener('pointermove', e => { if (!drag) return; tx = e.clientX - drag.x; ty = e.clientY - drag.y; apply(); });
    view.addEventListener('pointerup', () => { drag = null; view.classList.remove('is-drag'); });
    view.addEventListener('keydown', e => { if (e.key === '+' || e.key === '=') zoom(1.2); if (e.key === '-') zoom(1 / 1.2); if (e.key === '0') { z = 1; tx = ty = 0; apply(); } });
    root.querySelector('.pid-bar').addEventListener('click', e => {
      const act = e.target.closest('[data-pid-act]')?.dataset.pidAct;
      if (act === 'in') zoom(1.3); else if (act === 'out') zoom(1 / 1.3);
      else if (act === 'reset') { z = 1; tx = ty = 0; apply(); }
      else if (act === 'full') { if (document.fullscreenElement) document.exitFullscreen(); else view.requestFullscreen?.(); }
    });
    const pidDetail = root.querySelector('.pid-detail');
    const showGroup = i => {
      const [t, b, rows] = PID_GROUPS[i];
      pidDetail.innerHTML = `<h3>${t}</h3><p>${b}</p>${kv(rows)}`;
      root.querySelectorAll('[data-pid-group]').forEach(x => x.setAttribute('aria-selected', String(Number(x.dataset.pidGroup) === i)));
    };
    root.querySelector('.pid-groups').addEventListener('click', e => { const b = e.target.closest('[data-pid-group]'); if (b) showGroup(Number(b.dataset.pidGroup)); });
    showGroup(0);

    // lightbox for original figures
    const lb = document.querySelector('.cx-lightbox');
    root.addEventListener('click', e => {
      const b = e.target.closest('.cx-zoom');
      if (!b) return;
      lb.querySelector('img').src = b.dataset.full;
      lb.querySelector('img').alt = b.querySelector('img').alt;
      lb.querySelector('p').textContent = b.dataset.cap;
      lb.showModal();
    });
    lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('.cx-lb-close')) lb.close(); });

    // KPI counters (subtle; skipped with reduced motion)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(entries => entries.forEach(en => {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        const el = en.target, target = Number(el.dataset.count), dec = Number(el.dataset.dec);
        const t0 = performance.now();
        const step = t => {
          const k = Math.min(1, (t - t0) / 1300), e = 1 - Math.pow(1 - k, 3);
          el.textContent = fmt(target * e, dec);
          if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }), { threshold: 0.4 });
      root.querySelectorAll('[data-count]').forEach(el => io.observe(el));
    } else {
      root.classList.add('is-static');
    }

    // highlight the current section in the in-page nav
    const links = [...root.querySelectorAll('.cx-toc a')];
    if ('IntersectionObserver' in window) {
      const so = new IntersectionObserver(entries => entries.forEach(en => {
        if (!en.isIntersecting) return;
        links.forEach(a => a.classList.toggle('is-on', a.getAttribute('href') === `#${en.target.id}`));
      }), { rootMargin: '-40% 0px -55% 0px' });
      root.querySelectorAll('.cx-section').forEach(s => so.observe(s));
    }
  }

  window.CaseModules = window.CaseModules || {};
  window.CaseModules['co2-battery'] = { render, init };
})();
