<div align="center">

# 透壁 (TouBi) · 3D 房屋隐蔽工程与「反味 / 漏水 / 串串房」透视排查沙盘

**Interactive 3D Home Plumbing, Odor Backflow & Rental Hazard X-Ray Inspection Lab**

**[🇺🇸 English Documentation](./README.en.md) · [🇨🇳 简体中文](./README.md) · [🚀 在线体验 (中文)](https://aicuc.github.io/home-xray-lab/) · [🌐 Live Demo (English)](https://aicuc.github.io/home-xray-lab/?lang=en)**

[![GitHub Stars](https://img.shields.io/github/stars/aicuc/home-xray-lab?style=flat-square&logo=github&color=183153)](https://github.com/aicuc/home-xray-lab/stargazers)
[![CI](https://img.shields.io/github/actions/workflow/status/aicuc/home-xray-lab/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/aicuc/home-xray-lab/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-0ca678?style=flat-square)](./LICENSE)
[![Zero Dependencies](https://img.shields.io/badge/Runtime_Deps-0_(Pure_ESM)-d9480f?style=flat-square)](./package.json)
[![Web Component](https://img.shields.io/badge/Web_Component-%3Chome--xray--lab%3E-9c36b5?style=flat-square)](./examples/embed-demo.html)

<br />

<a href="https://aicuc.github.io/home-xray-lab/">
  <img src="./assets/preview.png" alt="透壁 TouBi 3D 房屋隐蔽工程透视排查沙盘预览" width="100%" />
</a>

</div>

---

## 为什么做「透壁 TouBi」？

租房与二手房看房时，最令人崩溃的居住噩梦往往被藏在漂亮的软装表象背后（源自高频真实痛点：`#楼上私改管道导致家里恶臭#`、`#租到串串房全身过敏#`、`#卫生间一到阴天就反臭#`）：

- 中介带看时是温柔治愈的**「网红奶油原木风」**，住进去第一场阴雨天，洗手台直插波纹管与干涸浅扣碗地漏便往全屋翻涌硫化氢恶臭与蛾蚋小飞虫；
- 从不开火做饭，晚高峰吊顶内缺失止逆阀的公共烟道却把整栋楼的爆炒辣椒油烟灌满卧室；
- 茶几上甜甜的白桃无火香薰背后，藏着裸露高脲醛胶密度板通顶衣柜、胶水硬棕床垫与厚重酸性玻璃胶组成的**「串串房甲醛刺客」**。

**透壁 (TouBi)** 将一套涵盖**卫生间沉箱、厨房公共烟道与燃气、客卧起居与悬挑阳台**的住宅做成了 **零外部运行时依赖的 Three.js 3D 剖面透视沙盘与 15 分钟看房实战工具**：无需拆墙砸砖，直观透视 **38 处隐蔽工程缺陷物理机理、国标合格构造阻断对照**，以及手电筒/一杯水/一张纸巾即可完成的 **30 秒现场验房动作**。

---

## v1.2 旗舰交互亮点 (Interactive Physics Sandbox)

1. **🎛️ 实况物理压力测试台 + 3D 点检工具 (`src/scene/stress-effects.js` + `src/ui/sound-fx.js`)**
   - **`🚽 楼上猛冲马桶（负压虹吸实测）`**：触发 DN110 污水立管高速水柱下落与 Web Audio 冲水音效！在缺陷模式下直观看到 `-420 Pa` 负压瞬间抽干浅水封、厨卫多点喷涌绿色沼气；切换至 **`✓ 标准合格构造`** 再试，看 `50mm` 深水封稳固阻断 100% 沼气！
   - **`🍳 邻家爆炒排烟（烟道倒灌实测）`**：给公共烟道加压 `+380 Pa`，对比无止逆阀油烟倒灌全屋 vs 金属弹簧止逆阀“啪嗒”闭合锁死！
   - **`🌡️ 关窗室温滑块 (16°C → 38°C 甲醛热力挥发)`**：拖动温度超过 `25°C`，实时计算串串房裸露密度板衣柜、胶水硬棕垫与酸性玻璃胶的指数级甲醛释放浓度（`0.05 → 0.47 mg/m³ 超标 5.8 倍！`）并驱动紫红色 VOC 粒子云扩散。
   - **`🔦 3D 现场工具点检动画`**：点击任意 3D 隐患圆点即刻触发立体手电光束、倒水测试水珠、三灯相位验电插头（红灯报警 vs 绿灯通过）或硬币敲击空鼓声波环！
2. **极简低文字蓝图卡片 + `⇄ 宽屏沙盘`**
   - 砍掉 70%+ 冗余说明段落：左侧浓缩为单行速查表（`编号 + 短标题 + 预算微标签`），右侧升级为 **动态剖面原理图 + 3 枚实操胶囊卡片**，完整物理机理与国标条文折叠收纳于 `<details>` 抽屉。
3. **三态 3D 建筑剖面透视 + `▶ 自动巡检漫游` (`src/scene/`)**
   - `精装表象 (surface)`：还原看房时的奶油原木风表象，管路与板芯均被柜门、铝扣板吊顶和墙漆遮蔽。
   - `穿墙管线透视 (plumbing)`：墙体、柜体与楼板化为普鲁士建筑蓝图半透玻璃，暴露 DN110 排污立管、50mm 水封存水弯、沉箱二次排水、公共烟道止逆阀、燃气立管与剪力墙双层钢筋网。
   - `串串房隐患热力 (hazard)`：热力高亮裸露密度板衣柜、脲醛胶硬棕垫、酸性玻璃胶、背水面黑曲霉斑与假地线插座。
   - **`▶ 自动巡检 (Guided X-Ray Tour)`**：一键全屋自动运镜漫游六大重灾区并实时演示粒子流场。
2. **动态粒子流场与「偷工减料缺陷 vs 国标合格构造」一键实况对比**
   - 选中任意节点即刻模拟沼气、油烟、甲醛 VOC、暗渗水珠或电火花粒子的空间扩散；
   - 点击底部 **`[✓ 标准合格构造对照]`**，3D 管件实时切换为国标 50mm 水封 U 弯 / 金属密封止逆阀 / 1.8m 防水层 / 等电位接地，并直观演示粒子在密封屏障处被 100% 物理阻断！
3. **🌍 中英双语实时切换 (`?lang=en` / `?lang=zh`)**
   - 顶部一键切换 **`🌐 EN / 中文`**，全部 38 个工程节点与 8 个侦探盲测案件均内置地道英文建筑物理与验房指南。
4. **📋 15 分钟看房打勾清单 + `🖼️ 导出 2x 高清蓝图体检海报 (PNG)`**
   - `localStorage` 自动保存看房核验结果，实时计算 **0–100 房屋健康分、A–F 审图印章与议价/劝退策略**，支持一键导出 **1440×1920 高清蓝图体检卡 PNG**（适合直接分享至小红书 / 微信 / Reddit）或纯文本报告。
5. **🕵️ 验房侦探盲测 & ➕ 零代码贡献避坑点向导**
   - 内置 8 大真实踩坑案件互动破案；点击顶部 **`➕ 贡献避坑点`** 无需写代码即可实时生成符合 Schema 的节点 JSON，一键 Fork 编辑 `nodes.js` 或提交预填 GitHub Issue！
6. **可嵌入式 `<home-xray-lab>` Web Component 组件库 (`src/lib/`)**
   - 标准 Custom Element + Shadow DOM 封装，提供完整 TypeScript 类型声明 (`src/lib/index.d.ts`) 与独立 JSON 数据集 (`data/home-xray-lab.json`)。

---

## 🍴 为什么值得 Fork？（3 分钟定制你的专属看房/家装科普沙盘）

本项目采用 **100% 纯原生 ES Modules（零 Webpack/Vite 构建黑盒、零外部 CDN 依赖）**，极其适合二次定制：

1. **定制城市/地方特色户型隐患**：Fork 仓库后打开 [`src/data/nodes.js`](./src/data/nodes.js)（或直接在网页点击 `➕ 贡献避坑点` 生成 JSON），添加如「南方回南天冷凝水」「北方地暖分水器渗漏」「自建房/公寓隔断消防隐患」等专属词条。
2. **嵌入房产测评博客 / 家装避坑内训系统**：通过 `<home-xray-lab view-mode="plumbing" node="D-01">` 一行标签嵌入任意静态网页、Notion/语雀外链页或小程序 WebView。
3. **开启 GitHub Pages 即刻上线**：仓库自带 `.nojekyll`，Fork 后在 GitHub Settings -> Pages 选择 `main` 分支根目录，30 秒即可拥有你自己的在线 3D 验房实验室！

---

## 五大工程隐患矩阵 (38 Nodes Overview)

| 类别代码 | 工程大类 | 节点数 | 代表性高频隐患节点 |
| :--- | :--- | :---: | :--- |
| `CAT-01` | **下水反臭重灾区** | 9 | 洗手盆波纹管直插无存水弯、管口缺硅胶密封塞、浅扣碗地漏干涸、马桶法兰圈偏心漏气、扁管移位器、楼上改管负压抽吸破封、沉箱积水腐败 |
| `CAT-02` | **厨房烟道与燃气** | 7 | 公共烟道止逆阀缺失/装反、吊顶烟道墙洞漏烟、楼上私拆副烟道、燃气密闭柜无百叶、橡胶软管老化穿墙、水槽溢水孔黑霉、锌合金角阀脆断慢渗 |
| `CAT-03` | **串串房与甲醛刺客** | 8 | 通顶裸露密度板衣柜、踢脚线厚重酸性玻璃胶、劣质工程漆强盖黑霉斑、工业无火香薰掩味、脲醛胶硬棕床垫、快铺地板冒灰藏潮、银胶涂层遮光帘 |
| `CAT-04` | **渗漏与建筑结构** | 8 | 淋浴防水未满1.8m背水面脱落、门槛石缺止水墩泡烂门套、外窗外高内低倒灌、顶楼外墙裂缝水渍环、厨卫吊顶内楼上滴水、违规切承重墙钢筋、拆悬挑阳台配重墙 |
| `CAT-05` | **电路安全与隔音** | 6 | 全屋三孔插座假地线/零火反接、老旧电热水器无防电墙且等电位悬空、1.5mm²细线混接空调跳闸、配电箱无30mA漏保、排污立管未包阻尼隔音棉、N+1空心隔断墙 |

---

## 快速开始 / Quick Start

环境要求：Node.js `>= 20.0.0`（仅用于本地静态开发服务器与测试脚本，浏览器端无需任何打包器即可直接运行）。

```bash
git clone https://github.com/aicuc/home-xray-lab.git
cd home-xray-lab

# 启动本地零依赖开发服务器
npm run dev
# 主工作室 (中文): http://127.0.0.1:4173/
# 主工作室 (英文): http://127.0.0.1:4173/?lang=en
# Web Component 演示: http://127.0.0.1:4173/examples/embed-demo.html

# 重新构建 JSON 数据集 + 运行完整性检查与测试套件
npm run build:data
npm run check
npm test
```

---

## Web Component 与 SDK 接入指南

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

const hits = searchNodesBySymptom('阴天 反味');
const report = computeHouseHealthReport(
  { 'basin-straight-pipe': 'defect', 'wardrobe-raw-mdf': 'defect' },
  { houseName: '阳光花园 3栋1202', lang: 'zh' }
);
console.log(report.score, report.grade, report.verdictTitle);
```

---

## 🌏 Open Interactive 3D & Visual Atlas Ecosystem（开源交互式 3D 与可视化图谱矩阵）

探索同系列零依赖、高精度交互式开源科学/安全/传统营造数字沙盘：

| 项目名称 | 领域定位 | 在线体验 (Live Demo) | GitHub 仓库 |
| :--- | :--- | :--- | :--- |
| **透壁 TouBi** | 3D 房屋隐蔽工程与反味/漏水/串串房透视排查沙盘 | [aicuc.github.io/home-xray-lab](https://aicuc.github.io/home-xray-lab/) | [aicuc/home-xray-lab](https://github.com/aicuc/home-xray-lab) |
| **观穴 GuanXue** | 3D 人体经络与 361 穴位东方解剖透视交互图谱 | [aicuc.github.io/3d-acupoint-atlas](https://aicuc.github.io/3d-acupoint-atlas/) | [aicuc/3d-acupoint-atlas](https://github.com/aicuc/3d-acupoint-atlas) |
| **破门 PoMen** | 新能源汽车断电逃生、机械应急拉手与破窗救援图谱 | [aicuc.github.io/ev-escape-atlas](https://aicuc.github.io/ev-escape-atlas/) | [aicuc/ev-escape-atlas](https://github.com/aicuc/ev-escape-atlas) |
| **辨药 BianYao** | 家庭感冒/止痛 OTC 复方药同服成分叠加冲突雷达 | [aicuc.github.io/otc-conflict-radar](https://aicuc.github.io/otc-conflict-radar/) | [aicuc/otc-conflict-radar](https://github.com/aicuc/otc-conflict-radar) |
| **观构 GuanGou** | 中国古建筑木作斗栱 3D 逐层拆解与传力营造沙盘 | [aicuc.github.io/dougong-3d-atlas](https://aicuc.github.io/dougong-3d-atlas/) | [aicuc/dougong-3d-atlas](https://github.com/aicuc/dougong-3d-atlas) |

---

## 工程与安全免责声明 / Disclaimer

1. **科普与初筛定位**：本项目提供的三维建筑管线模型、症状反查信息及「15 分钟看房健康分」仅作居住工程常识科普与看房现场非破坏性初筛参考，**不构成且不能替代**具备 CMA 资质机构的室内空气质量检测报告（GB/T 18883 / GB 50325）、持证验房师勘验或建筑结构安全鉴定。
2. **燃气与强电红线**：凡涉及管道天然气拆改、燃具连接管安装及强电配电箱漏电保护器施工，**严禁非专业人员私自拆卸改装**，请联系当地燃气集团官方热线或持证电工处理。

---

## 参与贡献与开源协议 / Contributing & License

欢迎提交真实看房踩坑案例或 3D 构件改进！详见 [CONTRIBUTING.md](./CONTRIBUTING.md)。
本项目采用 [MIT License](./LICENSE) 开源；内置 Three.js 遵循其 [MIT License](./licenses/THREE-LICENSE.txt)。如果本项目帮你在租房/买房时避开了一个大坑，欢迎点亮右上角 **⭐ Star** 分享给更多朋友！
