<div align="center">

# TouBi (透壁) — Interactive 3D Home Plumbing, Odor Backflow & Rental Hazard X-Ray Lab

**Zero-Dependency Three.js Residential Cutaway, Sewer/Flue Particle Simulator & 15-Minute Non-Destructive Viewing Inspector**

**[🇺🇸 English](./README.en.md) · [🇨🇳 简体中文](./README.md) · [🌐 Launch English Live Demo](https://aicuc.github.io/home-xray-lab/?lang=en) · [🚀 中文在线版](https://aicuc.github.io/home-xray-lab/)**

[![GitHub Stars](https://img.shields.io/github/stars/aicuc/home-xray-lab?style=flat-square&logo=github&color=183153)](https://github.com/aicuc/home-xray-lab/stargazers)
[![CI](https://img.shields.io/github/actions/workflow/status/aicuc/home-xray-lab/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/aicuc/home-xray-lab/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-0ca678?style=flat-square)](./LICENSE)
[![Zero Dependencies](https://img.shields.io/badge/Runtime_Deps-0_(Pure_ESM)-d9480f?style=flat-square)](./package.json)
[![Web Component](https://img.shields.io/badge/Web_Component-%3Chome--xray--lab%3E-9c36b5?style=flat-square)](./examples/embed-demo.html)

<br />

<a href="https://aicuc.github.io/home-xray-lab/?lang=en">
  <img src="./assets/preview.png" alt="TouBi 3D Home Plumbing & Hazard X-Ray Lab Screenshot" width="100%" />
</a>

</div>

---

## What Problem Does TouBi Solve?

Renters and first-time homebuyers routinely sign leases or mortgages based on a 10-minute look at fresh paint and trendy minimalist cabinetry—only to discover weeks later:

- **Rainy-Day Sewer Gas Surges**: Corrugated accordion drain hoses shoved straight into floor risers without a 50mm (2-inch) liquid P/U-trap seal, unsealed toilet wax rings, or illegal upstairs pipe modifications creating negative-pressure siphon suction (`glug-glug` dry traps).
- **Neighbor Cooking Smoke Backflow**: Missing or grease-jammed backdraft dampers hidden above kitchen drop ceilings where 20+ apartments share a pressurized vertical exhaust shaft.
- **"Flip-Rental" Formaldehyde & Mold Traps (*Chuanchuan* Units)**: Investor-flipped apartments masking raw urea-formaldehyde MDF wardrobes, glued coconut-coir mattresses, acidic silicone caulk, and painted-over *Aspergillus niger* black mold behind sweet reed diffusers.
- **Lethal Electrical & Structural Red Lines**: Bootleg "fake 3-prong" outlets with disconnected PE ground wires, unbonded electric water heaters, dead RCD/GFCI test buttons, or severed rebar in load-bearing concrete shear walls.

**TouBi (`透壁`, literally *"See Through Walls"*)** is a zero-dependency, offline-ready **Three.js 3D architectural cutaway studio + embeddable `<home-xray-lab>` Web Component**. It lets anyone X-ray 38 real residential hidden-engineering defects, watch animated sewer/smoke/VOC/seepage particle plumes, toggle code-compliant 50mm traps & check valves to see physical containment in real time, and run a **15-minute non-destructive viewing checklist** using nothing more than a phone flashlight, a coin, a tissue, and a cup of water.

---

## Highlight Features (v1.2.0 Interactive Physics Sandbox)

- **🎛️ Hands-On 3D Environmental Stress-Test Dock + Procedural Web Audio (`src/scene/stress-effects.js`)**:
  - **`🚽 Upstairs Flush Siphon`**: Fires a rushing water slug down the DN110 soil stack (`-420 Pa` vacuum suction)—watch shallow traps get sucked dry and erupt sewer gas in `Defect` mode vs holding 100% airtight in `50mm Code-Compliant` mode!
  - **`🍳 Wok Smoke Surge`**: Pressurizes the communal kitchen exhaust shaft (`+380 Pa`)—watch grease smoke blast into the ceiling plenum vs snapping the spring-loaded metal check damper shut!
  - **`🌡️ Closed-Room Temp Slider (16°C → 38°C Formaldehyde Sim)`**: Drag temperature past `25°C` to watch exponential urea-formaldehyde off-gassing (`0.05 → 0.47 mg/m³`, `5.8x` over safe limit) billow from flip-rental MDF wardrobes & coir pads.
  - **`🔦 3D Spot-Inspection Tool FX`**: Clicking any 3D hazard beacon triggers an immediate volumetric flashlight cone, water-pour test, 3-LED phase socket tester, or coin-tap acoustic sonar ring!
- **Low-Text Visual Blueprint Cards + `⇄ Wide 3D` Mode**:
  - Slashed default text density by 70%+ with single-row directory tags, live SVG cross-section schematics, and 3 compact visual action pills (with full building physics & code citations tucked cleanly inside `<details>`).
- **3 Interactive Shader / Cutaway Modes + `▶ Guided X-Ray Tour`**:
  - `Cream Surface`: Simulates how a staged flip-rental hides defects behind opaque doors, drop ceilings, and fresh paint.
  - `Plumbing X-Ray`: Turns walls, slabs, and cabinets into translucent Prussian blueprint glass—revealing the DN110 soil stack, sunken bathroom pan, 50mm U-traps, communal flue check valve, gas riser, cold/hot PPR lines, and double-layer steel rebar!
  - `Hazard Thermal`: Highlights off-gassing raw MDF boards, glued coir pads, acidic caulk beads, negative-side damp mold halos, and ungrounded outlets.
- **Live `Defect Plume ⚠` vs `Code-Compliant Seal ✓` Physics Switch**:
  - Watch 150 swirling particle sprites leak from failed traps/seals into living areas—then flip to **Code-Compliant Seal** to swap in a 50mm U-trap, spring-loaded metal check valve, 1.8m waterproof membrane, or PE ground bus and see the plume halted 100% behind the glowing containment barrier.
- **Instant `🌐 EN / 中文` Bilingual UI (`?lang=en` / `?lang=zh`)**:
  - Full English and Chinese localization across all 38 engineering dossiers, reverse symptom search (`odor`, `smoke`, `formaldehyde`, `seepage`, `toilet`, `outlet`), 8 blind-test detective cases, and exported reports.
- **15-Minute Viewing Scorecard + 2x Retina Blueprint PNG Exporter**:
  - Flag defects or verified passes on your phone during an apartment tour (`localStorage` persisted) to compute a **0–100 House Health Score, Grade A–F architect stamp, and rent-bargaining / walk-away advice**, then export a crisp `1440×1920` blueprint scorecard PNG or `.txt` report.
- **Zero-Code Contributor & Fork Wizard**:
  - Click `➕ Add Hazard / Fork` in the header to fill out a simple form, preview live schema-validated JSON, and submit a 1-click GitHub PR or pre-filled Issue.
- **Zero External Runtime Dependencies**:
  - Pure native ES Modules + vendored Three.js r170 (`src/vendor/`). No bundler required, zero CDN tracking requests, strict CSP friendly, and ships as an installable `<home-xray-lab>` Shadow DOM Web Component.

---

## Why Fork This? (Customize in 3 Minutes)

Because TouBi has **zero build-step lock-in**, you can customize and self-host your own regional inspection lab in minutes:

1. **Localize for Your Building Codes (IRC / IPC / Eurocode / AS3500)**: Edit [`src/data/nodes.js`](./src/data/nodes.js) (or use the in-app `➕ Add Hazard` generator) to add region-specific checks like *radon sump vents*, *polybutylene / PEX manifold leaks*, *S-trap siphonage*, *lead service lines*, or *knob-and-tube wiring*.
2. **Embed in Home-Buying Guides or Inspector Portals**: Drop `<home-xray-lab view-mode="plumbing" node="D-01"></home-xray-lab>` into any static site, Astro/Next/Vite app, or educational blog.
3. **Instant GitHub Pages Deploy**: `.nojekyll` is pre-configured—fork the repo, enable GitHub Pages from `main / (root)`, and your live 3D studio is online in 30 seconds.

---

## Quick Start

Requires Node.js `>= 20.0.0` (used only for the local static dev server and `node:test` suite—no `npm install` needed!).

```bash
git clone https://github.com/aicuc/home-xray-lab.git
cd home-xray-lab

# Start local zero-dependency dev server
npm run dev
# English Studio:   http://127.0.0.1:4173/?lang=en
# Chinese Studio:   http://127.0.0.1:4173/?lang=zh
# Embed Demo:       http://127.0.0.1:4173/examples/embed-demo.html

# Rebuild JSON dataset, verify integrity & run unit tests
npm run build:data
npm run check
npm test
```

---

## Embed `<home-xray-lab>` Web Component & JS SDK

```html
<script type="importmap">
  {
    "imports": {
      "three": "./node_modules/toubi-home-xray-lab/src/vendor/three.module.js"
    }
  }
</script>
<script type="module">
  import 'toubi-home-xray-lab/viewer';
</script>

<home-xray-lab
  view-mode="plumbing"
  compare-mode="defect"
  node="basin-straight-pipe"
  style="height: 520px;"
></home-xray-lab>
```

```js
import {
  searchNodesBySymptom,
  computeHouseHealthReport
} from 'toubi-home-xray-lab/data';

const hits = searchNodesBySymptom('rainy odor');
const report = computeHouseHealthReport(
  { 'basin-straight-pipe': 'defect', 'wardrobe-raw-mdf': 'defect' },
  { houseName: 'Apt 902, Oak St', lang: 'en' }
);
console.log(report.score, report.grade, report.verdictTitle);
```

---

## 🌏 Open Interactive 3D & Visual Atlas Ecosystem

Explore sibling zero-dependency interactive 3D & visual engineering atlases by **aicuc**:

| Project | Focus | Live Demo | GitHub Repository |
| :--- | :--- | :--- | :--- |
| **TouBi (透壁)** | 3D Home Plumbing, Odor Backflow & Rental Hazard X-Ray Lab | [aicuc.github.io/home-xray-lab](https://aicuc.github.io/home-xray-lab/?lang=en) | [aicuc/home-xray-lab](https://github.com/aicuc/home-xray-lab) |
| **GuanXue (观穴)** | Interactive 3D Human Meridian & 361 Acupoint Anatomical Atlas | [aicuc.github.io/3d-acupoint-atlas](https://aicuc.github.io/3d-acupoint-atlas/) | [aicuc/3d-acupoint-atlas](https://github.com/aicuc/3d-acupoint-atlas) |
| **PoMen (破门)** | EV Power-Loss Emergency Mechanical Latch & Window Escape Atlas | [aicuc.github.io/ev-escape-atlas](https://aicuc.github.io/ev-escape-atlas/) | [aicuc/ev-escape-atlas](https://github.com/aicuc/ev-escape-atlas) |
| **BianYao (辨药)** | OTC Cold & Painkiller Ingredient Overlap & Overdose Radar | [aicuc.github.io/otc-conflict-radar](https://aicuc.github.io/otc-conflict-radar/) | [aicuc/otc-conflict-radar](https://github.com/aicuc/otc-conflict-radar) |
| **GuanGou (观构)** | 3D Classical Chinese Timber Dougong Bracket & Load-Path Lab | [aicuc.github.io/dougong-3d-atlas](https://aicuc.github.io/dougong-3d-atlas/) | [aicuc/dougong-3d-atlas](https://github.com/aicuc/dougong-3d-atlas) |

---

## Engineering & Safety Disclaimer

1. **Educational & Non-Destructive Screening Only**: TouBi is an educational visualization and preliminary apartment-viewing aid. It **does not replace** certified indoor air quality laboratory testing, licensed home inspections, or structural engineering assessments.
2. **Gas & Electrical Safety**: Never attempt DIY modifications on municipal natural gas piping, shutoff valves, or main electrical breaker panels—always hire a licensed utility technician or certified electrician.

---

## Contributing & License

Contributions of regional plumbing quirks, rental red flags, translations, and 3D fixtures are warmly welcome! See [CONTRIBUTING.md](./CONTRIBUTING.md).
Released under the [MIT License](./LICENSE) (vendored Three.js under [MIT License](./licenses/THREE-LICENSE.txt)). If TouBi helps you dodge a bad lease or understand how your home works behind the drywall, please **⭐ Star** the repo!
