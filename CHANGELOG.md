# Changelog

All notable changes to **TouBi (透壁) — 3D Home X-Ray Inspection Lab** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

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
