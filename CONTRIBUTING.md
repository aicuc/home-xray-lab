# Contributing to TouBi (透壁) / 参与贡献指南

Thank you for helping renters and homebuyers spot concealed residential hazards! / 感谢你为租房者与购房者共建开源隐蔽工程避坑知识库！

---

## 1. Zero-Code Way: Use the In-App Contributor Wizard (零代码最快贡献方式)

1. Open the live app (<https://aicuc.github.io/home-xray-lab/>) and click **`➕ 贡献避坑点 / Add Hazard`** in the top bar.
2. Fill in the room zone, category, severity, symptom keywords, and **30-second non-destructive viewing test**.
3. Click **`📝 Submit Pre-filled GitHub Issue`** (zero Git setup needed!), or click **`📋 Copy JSON`** + **`🍴 Fork & Edit nodes.js on GitHub`**.

---

## 2. Local Development & Pull Request Workflow (本地开发与提交 PR)

TouBi has **zero external npm dependencies**—only Node.js `>= 20.0.0` is required.

```bash
# 1. Fork and clone your repository
git clone https://github.com/<your-username>/home-xray-lab.git
cd home-xray-lab

# 2. Start local dev server
npm run dev

# 3. After editing src/data/nodes.js or src/data/i18n.js, rebuild the JSON artifact!
npm run build:data

# 4. Run integrity validation and unit tests (must be 100% green)
npm run check
npm test
```

### Spatial Coordinate Guidelines (`hotspot` in meters)

- **Apartment Bounds**: `x ∈ [-4.2, +4.2]`, `y ∈ [-0.42, +3.10]`, `z ∈ [-2.8, +2.8]`
  - `bathroom`: `x ∈ [-4.2, -1.3]`, `z ∈ [-2.8, +2.8]`
  - `kitchen`: `x ∈ [-1.3, +1.5]`, `z ∈ [-2.8, +0.4]`
  - `living_bedroom`: `x ∈ [+1.5, +4.2]` or front foyer `z ∈ [+0.4, +2.8]`
- Every two `hotspot` coordinates must maintain a pairwise 3D distance `>= 0.05m` (automatically verified by `npm run check`).

---

## 3. Safety & Accuracy Principles

- **Non-Destructive Viewing**: `inspect30s` tests must be safe, non-destructive, and respectful of property (flashlight, tissue, coin tap, water drain check, visual inspection).
- **Licensed Trades Only for Gas & Mains Power**: Always advise hiring certified gas utility technicians or licensed electricians for gas piping and breaker panel work.
