# Changelog

All notable changes to **TouBi (透壁) — 3D Home X-Ray Inspection Lab** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- **2 renter-observable hazard nodes (38 → 40)**:
  - `supply-pressure-drop-load` (`S-09`, Bathroom): Undersized `DN15` supply branch shared with the WC, so flushing collapses shower flow from `8 L/min` to `2 L/min` and swings the water temperature. 30-second test: full-hot shower + flush, then inspect the braided inlet hoses under the vanity.
  - `repaint-patch-active-seepage` (`S-10`, Living & Bedroom): A single freshly repainted patch that hides slow, still-active ingress—cold and tacky to the palm, with efflorescence along the skirting. Distinct from `F-03` (mould hidden under a full-wall repaint): no visible spores, the tell is temperature and damp.
- Bilingual `EN` dossiers in `src/data/i18n.js`, 3-pill compact cards in `src/data/action-pills.js`, regenerated `data/home-xray-lab.json`, and dataset count assertions updated `38 → 40` in `tests/lab.test.mjs`.

## [1.2.0] - 2026-12-07

### Added
- **Interactive 3D Environmental Stress-Test Dock (`🎛️ 实况压力测试台`)**:
  - `🚽 楼上猛冲马桶 (Upstairs Flush Siphon)`: Rushing DN110 water slug + negative-pressure multi-drain odor burst vs `50mm` water-seal barrier.
  - `🍳 邻家爆炒排烟 (Neighbor Wok Smoke Surge)`: Pressurized communal flue column + kitchen backflow vs snapping metal check-valve damper.
  - `🌡️ 关窗室温滑块 (16°C → 38°C Thermal Formaldehyde Sim)`: Dynamic multi-source HCHO/TVOC cloud off-gassing from raw MDF wardrobes, glued coir pads, and acidic caulk with live `mg/m³` overload gauge.
  - `🔦 3D 点检实测工具动画 (3D Spot-Inspection Tool FX)`: Volumetric flashlight cone, water pour droplets, 3-LED phase socket tester, and coin-tap acoustic sonar ripples on every 3D pin.
- **Procedural Web Audio Synthesizer (`src/ui/sound-fx.js`)**: Zero-dependency toilet flush gurgles, pressurized flue fan whooshes, metallic damper clicks, Geiger HCHO ticks, and coin-tap acoustics.
- **Ultra-Clean Low-Text Sandbox UI (`src/data/action-pills.js`)**: Slashed default frontend prose by 70%+ using single-row compact directory items, dynamic cross-section SVG schematics, 3 visual action pills, collapsed `<details>` reference prose, and a `⇄ 宽屏沙盘 / Wide 3D` sidebar toggle.

## [1.1.0] - 2026-12-07

### Added
- **Live Bilingual `中文 / EN` UI (`?lang=en` / `?lang=zh`)**: Instant header language toggle (`src/data/i18n.js`) translating UI chrome, view modes, scorecard verdicts, all 38 residential inspection dossiers, and 8 blind-test detective cases, plus bilingual reverse symptom search (`odor`, `smoke`, `formaldehyde`, `seepage`, etc.).
- **Guided Full-Apartment X-Ray Tour (`▶ 自动巡检 / Guided Tour`)**: Automated 6-stop camera & shader tour across Bathroom, Kitchen, Flip-Rental Bedroom, and Structural Shear Wall hazards.
- **2x Retina Blueprint Inspection Scorecard PNG Exporter (`src/ui/poster-exporter.js`)**: Generates high-resolution `1440×1920` architectural blueprint inspection cards ready for social sharing.
- **Zero-Code Contributor & Fork Wizard (`src/ui/contributor-wizard.js`)**: Interactive modal generating schema-valid node JSON with 1-click Copy, Fork & Edit `src/data/nodes.js`, and pre-filled GitHub Issue submission.
- **2x Retina WebGL Preview (`assets/preview.png`) & Social Cards**: OpenGraph & Twitter `summary_large_image` metadata, idiomatic `README.en.md`, `CONTRIBUTING.md`, `SECURITY.md`, GitHub Issue/PR templates, and `npm-publish.yml` workflow.

## [1.0.0] - 2026-12-07

### Added
- Initial public release of **TouBi (透壁)** zero-dependency Three.js 3D residential cutaway studio & `<home-xray-lab>` Web Component.
- 38 hidden-engineering inspection nodes across 5 categories (Drainage Odor, Kitchen Flue & Gas, Flip-Rental Formaldehyde, Seepage & Structure, Electrical & Acoustics) and 8 Detective Blind-Test Quiz scenarios.
- 3 interactive shader modes (`surface`, `plumbing`, `hazard`) + live `Defect vs Standard Code-Compliant` comparison toggle with animated 3D particle containment barrier.
- `localStorage`-persisted 15-Minute Viewing Scorecard & plain-text report exporter.
