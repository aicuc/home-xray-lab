# Security Policy / 安全策略

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.1.x   | :white_check_mark: |
| 1.0.x   | :white_check_mark: |

## Security Architecture Highlights

- **Zero External Runtime Dependencies**: `toubi-home-xray-lab` loads zero third-party CDN scripts, fonts, or analytics trackers at runtime. Three.js is vendored locally in `src/vendor/`.
- **Strict DOM Escaping**: User-editable strings (such as property notes on the 15-minute scorecard and contributor wizard inputs) are HTML-escaped or rendered via `textContent` / Canvas 2D APIs to prevent XSS.
- **Local-Only Persistence**: Viewing checklist marks are stored strictly in the user's browser `localStorage` and never transmitted to any server.

## Reporting a Vulnerability

If you discover a security issue (e.g., DOM XSS in the viewer or path traversal in `scripts/dev-server.mjs`), please open a private GitHub Security Advisory at:
<https://github.com/aicuc/home-xray-lab/security/advisories/new>

We aim to acknowledge reports within 48 hours and ship fixes promptly.
