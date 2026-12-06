# 透壁 (TouBi) · 3D 房屋隐蔽工程与「反味 / 漏水 / 串串房」透视排查沙盘

**TouBi — Interactive 3D Home Plumbing, Odor Backflow & Rental Hazard X-Ray Inspection Lab**

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-183153?style=flat-square)](https://aicuc.github.io/home-xray-lab/)
[![License: MIT](https://img.shields.io/badge/License-MIT-0ca678?style=flat-square)](./LICENSE)
[![Zero Dependencies](https://img.shields.io/badge/Runtime_Dependencies-Zero-d9480f?style=flat-square)](./package.json)
[![Nodes: 38](https://img.shields.io/badge/Inspection_Nodes-38-9c36b5?style=flat-square)](./data/home-xray-lab.json)

- **在线体验 (Live Studio)**: <https://aicuc.github.io/home-xray-lab/>
- **仓库地址 (Repository)**: <https://github.com/aicuc/home-xray-lab>

---

## 为什么做「透壁 TouBi」？ / Why TouBi?

租房与二手房看房时，最令人崩溃的居住噩梦往往藏在精装表象背后（源自真实高频热议痛点：`#楼上私改管道导致家里恶臭#`、`#租到串串房全身过敏#`、`#卫生间一到阴天就反臭#`）：

- 中介带看时是温柔治愈的**「网红奶油原木风」**，住进去第一场阴雨天，洗手台直插波纹管与干涸浅扣碗地漏便往全屋翻涌硫化氢臭气与蛾蚋小飞虫；
- 从不开火做饭，晚高峰吊顶内缺失止逆阀的公共烟道却把整栋楼的爆炒辣椒油烟灌满卧室；
- 茶几上甜甜的白桃无火香薰背后，藏着裸露高脲醛胶密度板通顶衣柜、胶水硬棕床垫与厚重酸性玻璃胶组成的**「串串房甲醛刺客」**。

**透壁 (TouBi)** 将一套包含**卫生间沉箱、厨房公共烟道与燃气、客卧起居与悬挑阳台**的典型住宅做成了 **零外部运行时依赖的 3D 剖面透视沙盘与 15 分钟看房实战工具**：无需拆墙砸砖，直观透视 38 处隐蔽工程缺陷物理机理、国标合格构造阻断对照，以及手电筒/一杯水/一张纸巾即可完成的 **30 秒现场验房动作**。

---

## 核心特性 / Key Features

1. **三态 3D 建筑剖面透视 (`src/scene/`)**
   - `精装表象 (surface)`：还原看房时的奶油原木风表象，管路与板芯均被柜门、铝扣板吊顶和墙漆遮蔽。
   - `穿墙管线透视 (plumbing)`：墙体、柜体与楼板化为普鲁士建筑蓝图半透玻璃，完整暴露 DN110 排污立管、50mm U型水封存水弯、沉箱二次排水、公共烟道止逆阀、冷热给水管与剪力墙双层钢筋网。
   - `串串房隐患热力 (hazard)`：热力高亮裸露密度板衣柜、脲醛胶硬棕垫、酸性玻璃胶、背水面黑曲霉斑与假地线插座。
2. **动态流场粒子与「缺陷 vs 国标合格构造」一键实况对比**
   - 选中任意节点即刻模拟下水沼气、油烟、甲醛 VOC、暗渗水珠或电火花粒子的空间扩散路径；
   - 点击底部 **`[✓ 标准合格构造对照]`**，3D 管件实时切换为国标 50mm 水封 U 弯 / 金属密封止逆阀 / 1.8m 防水层 / 等电位接地，并演示流体粒子在密封屏障处被 100% 物理阻断！
3. **症状反查引擎与 38 节点工程知识库 (`src/data/`)**
   - 支持直接按体感症状检索：`反味`、`阴天`、`油烟`、`甲醛`、`串串房`、`漏水`、`洗衣机`、`马桶`、`插座`。
   - 覆盖五大核心类别共 **38 个结构化节点**（含物理机理、国标条款、30秒免拆看房实测法、DIY 整改处方与议价/劝退成本区间）。
4. **📋 15 分钟看房实战打勾清单 (`#checklistDrawer`)**
   - 本地持久化 (`localStorage`) 记录现场核验结果，实时计算 **0–100 房屋健康分、A–F 评级印章与议价/一票否决劝退策略**，支持一键复制或下载 `.txt` 纯文本验房报告。
5. **🕵️ 验房侦探盲测 (`#quizToggleBtn`)**
   - 内置 8 个真实租房/买房踩坑案件，根据现场气味、声音与细节线索在 3D 房间内点击锁定头号病灶。
6. **可嵌入式 `<home-xray-lab>` Web Component 组件库 (`src/lib/`)**
   - 标准 Custom Element + Shadow DOM 封装，带完整 TypeScript 类型声明 (`src/lib/index.d.ts`) 与独立 JSON 数据集产物 (`data/home-xray-lab.json`)。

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

## 快速开始 / Quick Start (Zero Dependencies)

环境要求：Node.js `>= 20.0.0`（仅用于本地静态开发服务器与测试脚本，浏览器端无需任何打包构建即可原生运行 ES Modules）。

```bash
# 1. 启动本地开发预览服务器
npm run dev
# 访问 http://127.0.0.1:4173/ (完整工作室)
# 访问 http://127.0.0.1:4173/examples/embed-demo.html (Web Component 嵌入示例)

# 2. 重新生成结构化 JSON 数据集 (data/home-xray-lab.json)
npm run build:data

# 3. 运行工程完整性校验与自动化单元测试
npm run check
npm test
```

---

## Web Component 与 SDK 接入指南 / Library Usage

### 1. HTML 原生嵌入 `<home-xray-lab>`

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

### 2. 纯数据与评分 SDK 调用 (`toubi-home-xray-lab/data`)

```js
import {
  searchNodesBySymptom,
  computeHouseHealthReport
} from 'toubi-home-xray-lab/data';

// 症状反查
const odorNodes = searchNodesBySymptom('阴天 反味');

// 计算 15 分钟看房健康评分与议价建议
const report = computeHouseHealthReport(
  {
    'basin-straight-pipe': 'defect',
    'wardrobe-raw-mdf': 'defect',
    'breaker-no-rcd': 'pass'
  },
  { houseName: '阳光花园 3栋1202' }
);

console.log(report.score, report.grade, report.verdictTitle);
console.log(report.plainTextReport);
```

---

## 目录结构 / Project Structure

```text
home-xray-lab/
├── index.html                  # 透壁主工作室应用入口 (100dvh 建筑硫酸纸与普鲁士蓝图界面)
├── data/
│   └── home-xray-lab.json      # 构建生成的 38 节点 + 8 盲测案件完整 JSON 数据集
├── examples/
│   └── embed-demo.html         # <home-xray-lab> Web Component 独立嵌入演示页
├── src/
│   ├── app.js                  # 工作室交互控制器
│   ├── styles.css              # 建筑手稿硫酸纸 & 普鲁士蓝图视觉样式系统
│   ├── data/                   # 分区、38 隐患节点、盲测题库与健康分评估纯函数 SDK
│   ├── scene/                  # Three.js 多房间剖面模型、流场粒子屏障系统与相机控制
│   ├── ui/                     # 15分钟看房打勾持久化仓库 & 侦探盲测状态机
│   ├── lib/                    # <home-xray-lab> Web Component 与 TypeScript 类型声明
│   └── vendor/                 # 本地内置 Three.js r170 ES Module & OrbitControls
├── scripts/                    # 数据构建、零依赖完整性检查与本地静态服务器
├── tests/                      # Node 原生测试套件 (node:test)
└── licenses/                   # 第三方开源许可证明细 (Three.js MIT License)
```

---

## 工程与安全免责声明 / Engineering Disclaimer

1. **科普与初筛定位**：本项目（透壁 TouBi）提供的三维建筑管线模型、症状反查信息及「15 分钟看房健康分」仅作居住常识科普与租房/看房现场快速初筛参考，**不构成且不能替代**具备 CMA 资质机构的室内空气质量检测报告（GB/T 18883 / GB 50325）、正规验房师全面勘验或持证建筑结构安全鉴定。
2. **燃气与强电红线操作规范**：凡涉及管道天然气拆改、阀门更换、燃具连接管安装及入户强电配电箱漏电保护器施工，**严禁非专业人员私自拆卸改装**，务必联系当地燃气集团官方服务热线或持有特种作业操作证的专业电工处理。
3. **结构安全守则**：严禁任何形式的承重剪力墙、梁、柱及悬挑阳台配重墙拆改行为。

---

## 开源协议 / License

本项目代码与原创数据集采用 [MIT License](./LICENSE) 开源；内置渲染引擎 Three.js 遵循其 [MIT License](./licenses/THREE-LICENSE.txt)。
