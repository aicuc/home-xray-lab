/**
 * Bilingual (zh / en) UI Dictionary + Concise English Engineering Summaries
 * for all 38 inspection nodes and 8 blind-test detective cases.
 */

export const UI_STRINGS = {
  zh: {
    sealTop: '透壁',
    sealBot: '审图',
    appTitle: '透壁 TouBi · 3D 房屋隐蔽工程透视沙盘',
    appSubtitle: '3D Home Plumbing & Hazard X-Ray Lab',
    wideStageOn: '⇄ 展开面板',
    wideStageOff: '⇄ 宽屏沙盘',
    stressDockTitle: '🎛️ 实况压力测试',
    stressFlushBtn: '🚽 楼上猛冲马桶',
    stressFlueBtn: '🍳 邻家爆炒排烟',
    stressTempLabel: '🌡️ 室温',
    spotToolBtn: '🔦 3D 点检实测',
    detailsToggle: '📖 物理机理与国标原文',
    modeSurface: '精装表象',
    modePlumbing: '穿墙管线透视',
    modeHazard: '串串房隐患热力',
    checklistBtn: '📋 看房清单',
    scoreUnit: '分',
    quizBtn: '🕵️ 验房侦探',
    tourStartBtn: '▶ 自动巡检',
    tourStopBtn: '⏹ 停止巡检',
    contributeBtn: '➕ 贡献避坑点',
    starBtn: '⭐ Star',
    themeNight: '蓝图夜览',
    themeDay: '硫酸纸日间',
    langToggle: '🌐 EN',
    searchKicker: 'SYMPTOM REVERSE SEARCH · 症状反查',
    nodeCountSuffix: '节点',
    searchPlaceholder: '搜症状/部位：反味、油烟、甲醛、漏水、马桶、插座…',
    quickChips: [
      { label: '反味', query: '反味' },
      { label: '阴天臭味', query: '阴天' },
      { label: '油烟串味', query: '油烟' },
      { label: '甲醛头晕', query: '甲醛' },
      { label: '串串房', query: '串串房' },
      { label: '漏水起皮', query: '漏水' },
      { label: '马桶', query: '马桶' },
      { label: '插座触电', query: '插座' }
    ],
    zoneAll: '全部空间',
    zoneBath: '卫生间',
    zoneKitchen: '厨房',
    zoneLiving: '客卧阳台',
    catAll: '全部五大工程类别 (38)',
    sevAll: '全部风险等级',
    camOverview: '全景轴测',
    camBath: '卫生间沉箱',
    camKitchen: '厨房烟道',
    camLiving: '串串房客卧',
    legendVeto: '一票否决',
    legendHigh: '高危',
    legendMed: '中度',
    legendLow: '低成本自修',
    compareDefect: '⚠ 偷工减料缺陷实况（粒子外溢）',
    compareStandard: '✓ 标准合格构造对照（50mm水封/止逆阻断）',
    tabDossier: '🔍 节点透视卷宗',
    tabChecklist: '📋 15分钟看房打勾单',
    markDefect: '⚠ 记为现场发现隐患',
    markedDefect: '⚠ 已记入看房隐患',
    markPass: '✓ 记为现场核验合格',
    markedPass: '✓ 已核验合格',
    secTest: '01 · 30秒免拆墙看房实测法（现场必查）',
    secPhysics: '02 · 隐蔽工程物理机理（为什么会臭/漏/毒）',
    secStandard: '03 · 国标合格构造对照',
    secFix: '04 · DIY自救处方与签约议价指南',
    btnShowBarrier: '在3D沙盘演示阻断 ✓',
    btnShowDefect: '切回缺陷流场 ⚠',
    costPrefix: '预估成本与决策：',
    scoreKicker: 'LIVE HEALTH SCORECARD · 房屋健康评估',
    checkedProgress: (done, total) => `已核验 ${done} / ${total}`,
    housePlaceholder: '输入看房备注（如：翠湖苑 5栋902 南向一居）',
    copyReport: '📄 复制报告',
    downloadTxt: '⬇ 导出 .txt',
    exportPoster: '🖼️ 导出高清体检图 (PNG)',
    resetChecklist: '↺ 清空',
    miniDefect: '隐患',
    miniPass: '合格',
    noMatchTitle: '未匹配到对应隐患节点',
    noMatchBody: '请尝试简短症状词，如「反味」「油烟」「甲醛」「漏水」「马桶」「插座」，或重置上方筛选条件。',
    quizExit: '退出盲测 ×',
    quizHint: '切换推荐透视',
    quizPrev: '← 上一案',
    quizNext: '下一案 →',
    contribModalTitle: '➕ 零代码贡献房屋避坑节点 (Contribute Hazard Case)',
    contribModalSub: '填写你在租房/买房/验房中遇到的真实隐蔽工程踩坑点，自动生成标准 JSON 数据节点，一键复制或提交 GitHub PR / Issue！'
  },
  en: {
    sealTop: 'TOUBI',
    sealBot: 'X-RAY',
    appTitle: 'TouBi (透壁) · 3D Home X-Ray Sandbox',
    appSubtitle: '3D Plumbing & Hazard Sandbox',
    wideStageOn: '⇄ Show Panels',
    wideStageOff: '⇄ Wide 3D',
    stressDockTitle: '🎛️ Stress Sim',
    stressFlushBtn: '🚽 Upstairs Flush',
    stressFlueBtn: '🍳 Wok Smoke Surge',
    stressTempLabel: '🌡️ Temp',
    spotToolBtn: '🔦 3D Spot-Test',
    detailsToggle: '📖 Physics & Building Code Specs',
    modeSurface: 'Cream Surface',
    modePlumbing: 'Plumbing X-Ray',
    modeHazard: 'Hazard Thermal',
    checklistBtn: '📋 Scorecard',
    scoreUnit: 'pts',
    quizBtn: '🕵️ Detective Quiz',
    tourStartBtn: '▶ Guided Tour',
    tourStopBtn: '⏹ Stop Tour',
    contributeBtn: '➕ Add Hazard / Fork',
    starBtn: '⭐ Star',
    themeNight: 'Blueprint Dark',
    themeDay: 'Vellum Light',
    langToggle: '🌐 中文',
    searchKicker: 'SYMPTOM REVERSE SEARCH · BY CLUE',
    nodeCountSuffix: 'nodes',
    searchPlaceholder: 'Search symptom: odor, smoke, formaldehyde, leak, toilet, outlet…',
    quickChips: [
      { label: 'Sewer Odor', query: 'odor' },
      { label: 'Rainy Smell', query: 'rainy' },
      { label: 'Cooking Smoke', query: 'smoke' },
      { label: 'Formaldehyde', query: 'formaldehyde' },
      { label: 'Flip-Rental', query: 'flip' },
      { label: 'Wall Seepage', query: 'seepage' },
      { label: 'Toilet', query: 'toilet' },
      { label: 'Electrical', query: 'outlet' }
    ],
    zoneAll: 'All Zones',
    zoneBath: 'Bathroom',
    zoneKitchen: 'Kitchen',
    zoneLiving: 'Living/Bed',
    catAll: 'All 5 Categories (38)',
    sevAll: 'All Severities',
    camOverview: 'Isometric All',
    camBath: 'Bath Sunken Slab',
    camKitchen: 'Kitchen Flue',
    camLiving: 'Flip-Rental Bed',
    legendVeto: 'Walk-Away Veto',
    legendHigh: 'High Risk',
    legendMed: 'Moderate',
    legendLow: 'Easy DIY',
    compareDefect: '⚠ Defect Live Plume (Leaking)',
    compareStandard: '✓ Code-Compliant Seal (50mm Trap / Valve)',
    tabDossier: '🔍 Engineering Dossier',
    tabChecklist: '📋 15-Min Viewing Scorecard',
    markDefect: '⚠ Flag Defect Found',
    markedDefect: '⚠ Defect Flagged',
    markPass: '✓ Verified Compliant',
    markedPass: '✓ Passed Inspection',
    secTest: '01 · 30-Second Non-Destructive Viewing Test',
    secPhysics: '02 · Building Physics & Failure Mechanism',
    secStandard: '03 · Building Code Standard Construction',
    secFix: '04 · DIY Fix & Rent Bargaining Guide',
    btnShowBarrier: 'Simulate 3D Code Seal ✓',
    btnShowDefect: 'Back to Defect Plume ⚠',
    costPrefix: 'Est. Cost & Action: ',
    scoreKicker: 'LIVE HEALTH SCORECARD · VIEWING VERDICT',
    checkedProgress: (done, total) => `Checked ${done} / ${total}`,
    housePlaceholder: 'Unit note (e.g. Apt 902, Oak St — 1BR South)',
    copyReport: '📄 Copy Text',
    downloadTxt: '⬇ Save .txt',
    exportPoster: '🖼️ Export 2x PNG Card',
    resetChecklist: '↺ Reset',
    miniDefect: 'Defect',
    miniPass: 'Pass',
    noMatchTitle: 'No matching inspection nodes',
    noMatchBody: 'Try keywords like "odor", "smoke", "formaldehyde", "leak", "toilet", "outlet", or reset filters above.',
    quizExit: 'Exit Quiz ×',
    quizHint: 'Suggested X-Ray View',
    quizPrev: '← Prev',
    quizNext: 'Next →',
    contribModalTitle: '➕ Zero-Code Hazard Node Generator & Fork Wizard',
    contribModalSub: 'Share a real residential plumbing, seepage, electrical, or flip-rental hazard. Live-generates valid JSON for a 1-click GitHub PR or Issue!'
  }
};

export const SEVERITY_EN = {
  '致命一票否决': 'Walk-Away Veto',
  '高危隐患': 'High Hazard',
  '中度烦心': 'Moderate Issue',
  '低成本可修': 'Low-Cost DIY'
};

export const NODE_EN_DETAILS = {
  'supply-pressure-drop-load': {
    symptomsEn: ['low water pressure', 'shower scalding', 'flow drops when toilet flushes', 'weak shower head', 'two taps fight each other', 'heater keeps cutting out'],
    inspect30sEn: 'Run the shower at full hot, then flush the toilet: if the flow collapses to a trickle and the temperature dives, the supply branch is undersized or shares its tail with the WC. Open the vanity and check the braided inlet hoses—finger-thick DN8 hoses on one tee serving both shower and toilet confirm it.',
    mechanismEn: 'Cutting cost with a single DN15 branch to the bathroom means the shower and the WC share one tail. A flush draws 6–9 litres instantly, emptying the branch of residual pressure: shower flow drops from 8 L/min to 2 L/min and the temperature swings, while tankless heaters trip their over-temperature cut-out.',
    standardSpecEn: 'GB 50015 requires roughly 0.05–0.10 MPa at each fixture outlet; bathroom supply branches should be DN20 (PPR de25) with a dedicated heater feed rather than sharing the WC tail.',
    fixGuideEn: 'Ask the landlord to run a dedicated DN20 branch (surface-run in the ceiling or vanity, at their cost). If they refuse and the flat is otherwise good, fit a 60–120 W silent inline booster at the heater inlet (~$30, plug-in, removable at move-out) and swap in a 6 L/min head.',
    estimatedCostEn: '$17–$55 (booster pump + low-flow head, removable at move-out)'
  },
  'repaint-patch-active-seepage': {
    symptomsEn: ['cold patch on wall', 'fresh paint smell', 'baseboard paint lifting', 'efflorescence', 'one wall patch looks newer'],
    inspect30sEn: 'Press your whole palm on the faintly newer patch for 3 seconds: if it reads colder than the surrounding wall and feels damp or tacky, press a tissue for 30 seconds and check for moisture. Then look along the top edge of the skirting for white powder or lifted paint—two of the three means active seepage.',
    mechanismEn: 'A seepage patch left by the last tenant was rolled over with matching emulsion: the film hides the colour but not the water. Slow ingress keeps the patch 1–2 degrees colder and the film damp and soft, and moisture creeping down the skim coat finally leaves white salts on the skirting and lifts the paint.',
    standardSpecEn: 'JGJ 298 and JGJ/T 235 require locating the source and repairing the waterproofing on the wet side; overpainting or skim-coating the dry side is not a repair, and the finish may only be restored after a ponding or hose test.',
    fixGuideEn: 'Treat "it has been painted, so it is fine" as a non-answer: require the landlord to locate the source (usually the flat above or an external crack), repair it from the wet side and prove it with a water test before handover. If they only offer paint, put the recurrence liability in writing—or walk.',
    estimatedCostEn: '$110–$490 (wet-side waterproofing repair, landlord cost; paint alone is not a repair)'
  },
  'basin-straight-pipe': {
    symptomsEn: ['odor', 'rainy smell', 'sewer gas', 'drain flies', 'vanity smell'],
    inspect30sEn: 'Open the vanity cabinet with your phone flashlight: if a corrugated accordion hose drops straight into the floor pipe with no U/P bend, sewer gas flows freely.',
    mechanismEn: 'Low atmospheric pressure on rainy days pushes H2S and ammonia up the main sewage stack; without a >=50mm water-seal U/P-trap, gas and drain flies enter directly.',
    standardSpecEn: 'Plumbing code requires a rigid P-trap or U-trap maintaining at least a 50mm (2-inch) liquid water seal plus an airtight floor adapter.',
    fixGuideEn: 'Unscrew the accordion hose by hand and install a universal 50mm U-trap + silicone floor gasket kit in 10 minutes—no plumber required.',
    estimatedCostEn: '$5–$10 DIY kit (10-min tool-free swap)'
  },
  'basin-floor-gap': {
    symptomsEn: ['odor', 'cabinet smell', 'roaches', 'drain flies', 'floor pipe gap'],
    inspect30sEn: 'Look where the thin drain hose enters the wider PVC floor pipe inside the vanity: if you see an open annular gap around the hose, gas and roaches enter there.',
    mechanismEn: 'Even with a P-trap above, stuffing a 32mm hose loosely into a 50mm floor riser leaves an unsealed ring gap directly connected to the sewer branch.',
    standardSpecEn: 'The hose-to-riser transition must be sealed with a stepped tapered silicone anti-odor bung or neutral sanitary sealant.',
    fixGuideEn: 'Fit a tapered silicone drain-pipe sealing plug around the hose and press firmly into the 40/50mm floor collar.',
    estimatedCostEn: '$2–$4 silicone sealing plug'
  },
  'shower-drain-dry': {
    symptomsEn: ['odor', 'shower smell', 'floor drain', 'rainy smell', 'sewer gas'],
    inspect30sEn: 'Lift the metal drain grate with a coin or key: a shallow plastic bell cap (<15mm water) or dry cement bottom offers virtually zero odor protection.',
    mechanismEn: 'Old shallow bell traps hold <15mm of water that evaporates within 48 hours or gets blown through by stack pressure fluctuations.',
    standardSpecEn: 'Use a >=50mm deep water-seal trap in wet showers and a self-closing magnetic/silicone T-valve core in dry floor drains.',
    fixGuideEn: 'No tile demolition needed: measure the drain throat diameter and drop in a retrofit magnetic silicone T-valve core.',
    estimatedCostEn: '$4–$8 drop-in magnetic drain core'
  },
  'toilet-flange-leak': {
    symptomsEn: ['toilet', 'odor', 'urine smell', 'base seepage', 'sewer gas'],
    inspect30sEn: 'Shine your flashlight behind the toilet base and flush: missing/blackened perimeter silicone or damp seepage around the base signals a failed wax flange.',
    mechanismEn: 'Toilets have a built-in S-trap; 90% of toilet sewer stench leaks underneath through an off-center dried wax ring and unsealed rear base gap.',
    standardSpecEn: 'Concentric thick polymer-wax flange compressed onto the DN110 closet bend, sealed cleanly around the base with mold-resistant neutral silicone.',
    fixGuideEn: 'Have a plumber lift the bowl, replace with an extra-thick silicone-wax flange ring, and reseal the base perimeter.',
    estimatedCostEn: '$25–$45 plumber reset + polymer flange'
  },
  'toilet-shifter-clog': {
    symptomsEn: ['toilet', 'slow flush', 'frequent clog', 'gurgling', 'odor'],
    inspect30sEn: 'Drop two sheets of toilet paper and flush: if bowl water rises high and swirls sluggishly before draining, a long flat offset pipe is likely buried underneath.',
    mechanismEn: 'Flip renovations often bury narrow oval offset pipes (30–80cm) with <2% slope to relocate toilets, trapping waste and creating siphon back-odor.',
    standardSpecEn: 'Keep floor toilets on original DN110 rough-ins, or use wall-hung carrier frames / >=2.5% sloped round pipe.',
    fixGuideEn: 'Fixing buried flat shifters requires breaking floor tiles; avoid renting units that fail the 2-tissue flush test.',
    estimatedCostEn: '$300–$700+ slab rework (avoid when renting)'
  },
  'washer-drain-overflow': {
    symptomsEn: ['washer', 'washing machine', 'foam overflow', 'floor flood', 'odor'],
    inspect30sEn: 'Check where the washer hose meets the floor: if shoved loosely into an open hole in a grate, expect suds overflow during spin cycles and sewer odor daily.',
    mechanismEn: 'High-flow washer discharge overwhelms restrictive floor traps causing suds backup, while open unsealed grates vent sewer gas 24/7.',
    standardSpecEn: 'Dedicated sealed anti-backflow washer drain elbow locked onto a high-flow one-way check core.',
    fixGuideEn: 'Install a twist-lock sealed washing machine floor-drain tee/elbow adapter.',
    estimatedCostEn: '$5–$10 twist-lock sealed adapter'
  },
  'upstairs-pipe-siphon': {
    symptomsEn: ['gurgling', 'odor', 'siphon', 'upstairs flush', 'dry trap'],
    inspect30sEn: 'Listen quietly for 5 minutes or dump a bucket of water in the sink: loud "glug-glug" suction from floor drains means stack negative pressure is sucking traps dry.',
    mechanismEn: 'Illegal upstairs pipe alterations or blocked roof vents turn falling flush water into a piston that creates vacuum suction, pulling water out of your 50mm traps.',
    standardSpecEn: 'Main soil stacks require unobstructed vent stacks or Air Admittance Valves (AAV) and code-compliant sanitary tees.',
    fixGuideEn: 'Retrofit waterless mechanical magnetic/silicone check cores in drains + an under-sink AAV, and report stack violations to building management.',
    estimatedCostEn: '$15–$35 mechanical check cores + HOA inspection'
  },
  'sunken-slab-stagnant': {
    symptomsEn: ['sour smell', 'wet grout', 'sunken slab', 'seepage', 'bathroom damp'],
    inspect30sEn: 'Inspect dry-zone bathroom tile grout on sunny days: persistently dark, damp grout with a sour stagnant smell means the 40cm sunken pit below is flooded.',
    mechanismEn: 'Sunken bathroom slabs without a sloped waterproof pan and "secondary weep drain" trap shower water inside backfill gravel for years.',
    standardSpecEn: 'Sloped waterproofed sunken pan connected to a secondary weep drain into the soil stack before lightweight backfill.',
    fixGuideEn: 'Replacing surface drains cannot cure a flooded sunken slab; walk away during rental viewings.',
    estimatedCostEn: '$500–$1,200+ full slab rebuild (walk away)'
  },
  'balcony-rain-sewage-mix': {
    symptomsEn: ['balcony flood', 'suds backup', 'odor', 'storm drain', 'washer'],
    inspect30sEn: 'Check balcony corners around vertical PVC risers for dried detergent rings, grease residue, or a suspiciously cemented-over floor drain.',
    mechanismEn: 'Upstairs neighbors routing kitchen/washer greywater into rainwater downspouts causes suds and foul water to back up onto lower-floor balconies.',
    standardSpecEn: 'Strict separation of sanitary wastewater risers and storm downspouts; backwater check valves on low floors.',
    fixGuideEn: 'Verify storm/sanitary separation on 2nd–3rd floors; add a one-way backflow preventer core for minor splashback.',
    estimatedCostEn: '$8–$20 backwater valve / avoid severe low-floor mix'
  },
  'flue-valve-missing': {
    symptomsEn: ['smoke', 'cooking smell', 'chili oil', 'kitchen odor', 'range hood'],
    inspect30sEn: 'Push up one clip-in ceiling tile above the range hood and shine a light: if the foil duct enters bare brick or a greasy plastic flap, neighbor smoke will pour in.',
    mechanismEn: '20–30 apartments share one pressurized vertical exhaust shaft at dinner hour; without an airtight spring-loaded metal check valve, neighbor fumes blow backward.',
    standardSpecEn: 'Fire-rated metal flue check valve with silicone gasket and spring return bolted & sealed onto the shaft opening.',
    fixGuideEn: 'Install a heavy-duty metal dual-blade silicone-sealed flue check valve above the drop ceiling.',
    estimatedCostEn: '$12–$28 metal fire-rated check valve'
  },
  'flue-ceiling-gap': {
    symptomsEn: ['smoke', 'greasy ceiling', 'cooking smell', 'plenum leak'],
    inspect30sEn: 'Lift a kitchen ceiling panel and touch its backside: a sticky yellow oil film means smoke is leaking around the unsealed wall hole outside the duct.',
    mechanismEn: 'Wall tiles stop below drop ceilings, leaving rough brick gaps around the flue collar where pressurized smoke floods the ceiling plenum.',
    standardSpecEn: 'Level collar plate + fire-retardant foam + high-temp silicone sealing the check-valve flange airtight to the shaft wall.',
    fixGuideEn: 'Mount a stainless flue adapter plate sealed with structural silicone and foil tape before reattaching the check valve.',
    estimatedCostEn: '$8–$20 adapter collar + foil seal'
  },
  'upstairs-flue-remodel': {
    symptomsEn: ['smoke', 'hood vibration', 'weak suction', 'backpressure'],
    inspect30sEn: 'Turn the range hood to max and hold a single tissue against the intake: if it falls off while the duct booms and vibrates, shaft backpressure is severe.',
    mechanismEn: 'Neighbors demolishing secondary Venturi sub-flues to gain cabinet space create high-pressure turbulence that blocks exhaust below.',
    standardSpecEn: 'Communal dual-chamber exhaust shafts must never be narrowed or demolished.',
    fixGuideEn: 'Requires HOA enforcement or upgrading to a high-static-pressure (>=900Pa) inverter range hood.',
    estimatedCostEn: 'HOA restoration / $260+ high-pressure hood'
  },
  'gas-cabinet-unvented': {
    symptomsEn: ['gas', 'sealed cabinet', 'explosion risk', 'kitchen safety'],
    inspect30sEn: 'Open the under-counter gas meter cabinet: check if the door has ventilation louvers and verify no power strips share the same compartment.',
    mechanismEn: 'Micro-leaks from threaded gas meter unions trapped inside an unventilated cabinet can reach the 5%–15% methane explosive limit.',
    standardSpecEn: 'Gas meter enclosures require top/bottom ventilation louvers and strict separation from electrical outlets.',
    fixGuideEn: 'Have the landlord cut a circular/rectangular vent grille ($5 part) into the cabinet door before move-in.',
    estimatedCostEn: '$5–$15 aluminum cabinet vent grille'
  },
  'gas-hose-expired': {
    symptomsEn: ['gas smell', 'rotten egg', 'cracked rubber hose', 'safety veto'],
    inspect30sEn: 'Look under the gas cooktop: stiff/cracked yellow-black rubber tubing passing through cabinet walls—or burners lacking a copper flame-failure pin—is an immediate red flag.',
    mechanismEn: 'Rubber gas hoses degrade within 18 months and are vulnerable to rodent bites; concealed leaks cause fatal explosions.',
    standardSpecEn: 'Corrugated stainless-steel armored gas tubing (8–10 yr life) paired with an automatic shutoff valve and thermocouple flame-out protection.',
    fixGuideEn: 'Call the municipal gas utility to install certified armored stainless bellows tubing before signing or moving in.',
    estimatedCostEn: '$0–$25 municipal utility armored hose upgrade'
  },
  'kitchen-sink-overflow': {
    symptomsEn: ['sink smell', 'sour grease', 'overflow hole', 'dishwasher tee', 'odor'],
    inspect30sEn: 'Sniff near the rectangular overflow slot inside the kitchen sink and inspect its clear side tube underneath for black slime or downstream connection.',
    mechanismEn: 'Rotting grease biofilm inside the dark overflow hose—or connecting overflow/dishwasher branches downstream of the P-trap—vents foul air at face level.',
    standardSpecEn: 'Route overflow and dishwasher branches upstream of the 50mm P-trap with a one-way check valve.',
    fixGuideEn: 'Flush the overflow slot with warm sodium percarbonate solution or install an integrated anti-odor kitchen P-trap kit.',
    estimatedCostEn: '$3–$10 percarbonate flush / trap kit'
  },
  'under-sink-valve-seep': {
    symptomsEn: ['leak', 'seepage', 'rotted cabinet', 'corroded angle valve', 'filter crack'],
    inspect30sEn: 'Wipe dry tissue around cold/hot wall angle valves under the sink: dampness or crusty green-white corrosion on brittle zinc valves means imminent pipe snap.',
    mechanismEn: 'Cheap $1 zinc-alloy valvesturn brittle under chlorinated water pressure and snap off inside wall threads, flooding apartments.',
    standardSpecEn: 'Forged H59 brass or 304 stainless quarter-turn angle valves with intact EPDM washers.',
    fixGuideEn: 'Document corrosion before move-in and require the landlord to replace brittle zinc valves with brass/304 stainless.',
    estimatedCostEn: '$10–$28 pair of brass/304 angle valves'
  },
  'wardrobe-raw-mdf': {
    symptomsEn: ['formaldehyde', 'flip', 'sore throat', 'burning eyes', 'hives', 'wardrobe smell'],
    inspect30sEn: 'Put your head inside the closed wardrobe and inhale; then inspect hinge cup holes or drawer undersides—exposed brown fibrous sawdust core means raw high-glue MDF.',
    mechanismEn: 'Cheap flip-rental ("Chuanchuan") wardrobes use unsealed urea-formaldehyde resin MDF/particleboard that off-gasses toxic formaldehyde for 3–15 years above 23°C.',
    standardSpecEn: 'ENF/CARB-NAF grade MDI-bonded plywood/OSB panels with 6-sided PUR/laser edge banding.',
    fixGuideEn: 'Ventilation or charcoal cannot cure massive unsealed MDF off-gassing. Immediate walk-away veto!',
    estimatedCostEn: 'Walk Away Immediately (cannot be fixed cheaply)'
  },
  'baseboard-acid-glue': {
    symptomsEn: ['vinegar smell', 'formaldehyde', 'tvoc', 'yellow silicone', 'flip', 'headache'],
    inspect30sEn: 'Check along baseboards and wardrobe-to-wall seams: thick, gummy, yellowing silicone beads smelling sharply acidic indicate a 7-day flip renovation.',
    mechanismEn: 'To skip wall leveling, flip crews gun dozens of tubes of cheap solvent-cut acidic silicone containing benzene/TVOCs along wide wall gaps.',
    standardSpecEn: 'Skim-coat wall leveling with minimal joints sealed by low-VOC neutral alkoxy silicone.',
    fixGuideEn: 'Avoid freshly caulked flip units, or strip old acidic beads completely and recaulk with certified neutral zero-VOC silicone.',
    estimatedCostEn: '$25–$60 strip & recaulk with neutral silicone'
  },
  'fresh-paint-mold-cover': {
    symptomsEn: ['cough', 'mold', 'peeling paint', 'blisters', 'flip', 'asthma'],
    inspect30sEn: 'Hold your phone flashlight flat against bedroom walls (raking light): fresh white paint hiding bumps, ripples, and dark baseboard spots means active black mold painted over.',
    mechanismEn: 'Flippers roll cheap high-VOC latex directly over damp Aspergillus niger mold without fixing leaks; spores and VOCs attack airways simultaneously.',
    standardSpecEn: 'Eliminate moisture source, strip plaster to masonry, apply fungicidal primer, water-resistant putty, and zero-VOC paint.',
    fixGuideEn: 'Hidden active black mold is a severe respiratory hazard—walk away immediately.',
    estimatedCostEn: 'Walk Away Veto (active mold + VOC hazard)'
  },
  'aroma-camouflage': {
    symptomsEn: ['perfume', 'reed diffuser', 'peach scent', 'dizzy', 'flip', 'formaldehyde'],
    inspect30sEn: 'If a vacant rental smells strongly of sweet reed diffusers, place the diffuser outside in the hallway, close windows, open cabinets for 10 mins, and re-enter.',
    mechanismEn: 'Heavy synthetic fragrance induces olfactory fatigue within 3 minutes to mask stinging formaldehyde glue or chronic sewer stench.',
    standardSpecEn: 'Vacant units should smell neutral; test indoor air after 12 hours of closed-window accumulation (<=0.08 mg/m³ HCHO).',
    fixGuideEn: 'Never pay a deposit on impulse; run a 12-hour closed-room MBTH colorimetric formaldehyde test kit ($5) before signing.',
    estimatedCostEn: '$4–$6 colorimetric HCHO reagent test kit'
  },
  'coir-mattress-glue': {
    symptomsEn: ['formaldehyde', 'mattress', 'morning headache', 'rash', 'stiff pad'],
    inspect30sEn: 'Unzip the mattress inspection zipper 5cm: hard dark coconut fibers flaking brittle glue crystals with an acrid odor mean a urea-formaldehyde glue pad.',
    mechanismEn: 'Ultra-cheap stiff coir pads bind shredded fibers (even straw) with heavy urea-formaldehyde adhesive right beneath your nose for 8 hours every night.',
    standardSpecEn: 'Heat-pressed glue-free 3E polyester/coir fiber or pocket-spring mattress meeting textile safety standards.',
    fixGuideEn: 'Have the landlord haul away the glued pad (even if older apartment walls are safe) and use your own certified mattress.',
    estimatedCostEn: 'Ask landlord to remove / $90–$160 safe mattress'
  },
  'spc-floor-over-damp': {
    symptomsEn: ['dust puff', 'spongy floor', 'laminate', 'damp smell', 'flip', 'formaldehyde'],
    inspect30sEn: 'Step firmly near bedroom doorways and windows: if planks sink >5mm and puff white cement dust from seams, cheap flooring was laid right over uneven damp screed.',
    mechanismEn: 'Skipping subfloor leveling traps dampness and mold beneath cheap high-formaldehyde laminate or glued vinyl sheets while pumping dust into room air.',
    standardSpecEn: 'Level dry screed (<=3mm/2m variance) with PE moisture barrier and click-lock ENF flooring.',
    fixGuideEn: 'Subfloor failure requires tearing up the entire room floor; pass on the listing.',
    estimatedCostEn: 'Major subfloor defect · Pass on listing'
  },
  'blackout-curtain-coating': {
    symptomsEn: ['curtain smell', 'fishy odor', 'sunlight smell', 'formaldehyde'],
    inspect30sEn: 'Flip the bedroom blackout curtain over: shiny, stiff silver/white chemical backing that smells fishy or acrid when warmed by sun emits VOCs.',
    mechanismEn: 'Cheap unwashed silver-coated blackout fabrics thermally degrade at 50°C+ in direct sunlight, releasing free formaldehyde and amine odors.',
    standardSpecEn: 'High-density woven black-yarn physical blackout curtains (no chemical foam coating), pre-washed before hanging.',
    fixGuideEn: 'Soak washable curtains or swap in your own $15 woven physical blackout curtains (re-hang landlord curtains at move-out).',
    estimatedCostEn: '$0 wash / $12–$22 woven blackout curtains'
  },
  'wallpaper-starch-fake': {
    symptomsEn: ['wallpaper mold', 'plastic smell', 'peeling seam', 'flip', 'allergy'],
    inspect30sEn: 'Check wallpaper seams around outlets and baseboards: lift a tiny curled corner—black mold dots or sour chemical paste underneath are dealbreakers.',
    mechanismEn: 'Non-breathable PVC wallpaper pasted with industrial glue over damp old walls incubates sheets of black mold behind the vinyl.',
    standardSpecEn: 'Breathable low-VOC paint or breathable fabric wallcovering applied with food-grade plant-starch adhesive on dry walls (<8% moisture).',
    fixGuideEn: 'Full-room moldy PVC wallpaper cannot be spot-cleaned; skip the rental.',
    estimatedCostEn: '$450+ full wall strip & repaint (avoid)'
  },
  'bath-waterproof-low': {
    symptomsEn: ['seepage', 'leak', 'peeling wall', 'bedroom mold', 'efflorescence'],
    inspect30sEn: 'Walk to the bedroom/hallway wall directly behind the shower: feel the lower 1.2m—cool dampness, chalky white efflorescence, or warped wardrobe backing confirms failure.',
    mechanismEn: 'Skimping on shower wall waterproofing (<30cm instead of 1.8m) lets daily hot shower moisture wick through porous masonry to ruin the adjacent room.',
    standardSpecEn: 'Flexible waterproof membrane brushed up to >=1.8m height in shower zones (2.4m on light partitions) with a 48-hour flood test.',
    fixGuideEn: 'Negative-side bedroom paint will peel again within weeks; must waterproof from the shower side before signing.',
    estimatedCostEn: '$100–$500 grout crystallization or tile waterproof redo'
  },
  'window-sill-backflow': {
    symptomsEn: ['window leak', 'rain backflow', 'stained sill', 'seepage'],
    inspect30sEn: 'Slide open the window and pour half a cup of water into the outer track: check if it drains outside within 5s, and check indoor sill corners for yellow water rings.',
    mechanismEn: 'Clogged exterior weep holes combined with reverse-sloped exterior sills and cracked perimeter sealant funnel wind-driven rain onto indoor floors.',
    standardSpecEn: '>=5% outward sill slope, clear weep slots with wind baffles, and intact weatherproof silicone structural sealant.',
    fixGuideEn: 'Clear clogged weep holes with a paperclip or have exterior weatherproof silicone re-gunned before rainy season.',
    estimatedCostEn: '$0 clear weep holes / $35–$70 exterior reseal'
  },
  'exterior-wall-crack': {
    symptomsEn: ['ceiling stain', 'top floor leak', 'exterior crack', 'seepage', 'rain'],
    inspect30sEn: 'Look up at exterior ceiling corners for layered brownish-yellow "tree-ring" water stains; scratch gently—crumbly plaster means active recurring rain leaks.',
    mechanismEn: 'Aged roof bitumen membranes or cracked exterior facade insulation allow rainwater to travel along slab cold joints into top-floor ceilings.',
    standardSpecEn: 'Intact exterior envelope waterproofing maintained on the positive weather side.',
    fixGuideEn: 'Interior patching fails against exterior facade/roof leaks, and HOA facade repairs take months—avoid affected top-floor units.',
    estimatedCostEn: 'Requires HOA exterior rope-access repair (avoid)'
  },
  'shear-wall-rebar-cut': {
    symptomsEn: ['rebar', 'load-bearing wall', 'structural crack', 'seismic hazard'],
    inspect30sEn: 'Compare layout against the deed floorplan and rap thick (>=20cm) concrete walls: newly cut wide openings or horizontal chases exposing severed steel rebar are fatal violations.',
    mechanismEn: 'Cutting reinforced concrete shear walls and main tension rebar compromises building-wide seismic and gravity load paths.',
    standardSpecEn: 'Zero demolition, coring, or long horizontal chasing in structural concrete shear walls, columns, or beams.',
    fixGuideEn: 'Absolute walk-away veto for both buyers and renters; carries legal liability and $8,000+ structural restoration orders.',
    estimatedCostEn: 'Walk Away Veto · Illegal structural damage'
  },
  'balcony-counterweight-removed': {
    symptomsEn: ['balcony crack', 'cantilever', 'counterweight wall', 'structural hazard'],
    inspect30sEn: 'Check from downstairs if the balcony cantilevers out with no side pillars; upstairs, verify the half-wall under the original balcony window was not demolished flat.',
    mechanismEn: 'Older cantilevered balconies rely on the heavy masonry half-wall under the window frame as a counterweight; removing it risks slab rotation and collapse.',
    standardSpecEn: 'Cantilevered balcony counterweight walls must remain 100% intact.',
    fixGuideEn: 'Severe structural collapse risk—walk away immediately.',
    estimatedCostEn: 'Walk Away Veto · Cantilever structural hazard'
  },
  'floor-tile-hollow': {
    symptomsEn: ['hollow tile', 'cracked tile', 'popping floor', 'delamination'],
    inspect30sEn: 'Tap/slide a coin across living room floor tile corners and shower wall tiles: a hollow drum-like "dong-dong" sound indicates unbonded hollow tiles.',
    mechanismEn: 'Insufficient mortar coverage causes tiles to delaminate, buckle/shatter under winter floor heating, or fall off wet walls.',
    standardSpecEn: '<=15% hollow area per tile, <=5% hollow tiles overall, zero hollow tiles in main walkways.',
    fixGuideEn: 'Record video proof of existing hollow/cracked tiles at move-in handover so you are never charged deposit deductions; inject epoxy for buyers.',
    estimatedCostEn: '$0 handover video waiver / $25–$60 resin injection'
  },
  'threshold-stone-no-dam': {
    symptomsEn: ['rotted doorframe', 'buckled hallway floor', 'threshold leak', 'seepage'],
    inspect30sEn: 'Stand outside the bathroom door and inspect the bottom 10cm of both wooden door jambs and adjacent hallway planks for black swelling or peeling.',
    mechanismEn: 'Shower water seeps beneath bathroom tiles into the 4cm dry-pack mortar bed and wicks past thresholds lacking a waterproof concrete water-stop dam.',
    standardSpecEn: '20–30mm raised waterproof mortar dam cast beneath wet-set threshold stone with sealed jamb bases.',
    fixGuideEn: 'Seal wet-zone grout with epoxy/polyurea + high-pressure polyurethane injection under the threshold; film existing rot at move-in.',
    estimatedCostEn: '$50–$140 grout seal & threshold injection'
  },
  'ceiling-upstairs-leak': {
    symptomsEn: ['ceiling drip', 'upstairs leak', 'white stalactite', 'short circuit', 'seepage'],
    inspect30sEn: 'Push up one clip-in ceiling panel in the bathroom/kitchen and shine a light at the raw concrete slab and pipe penetrations for water drops or white mineral crusts.',
    mechanismEn: 'Failed upstairs toilet/drain waterproofing drips foul water hidden above aluminum drop ceilings, corroding bath heaters and causing electrical shorts.',
    standardSpecEn: 'Dry overhead concrete slab and sealed pipe collars with zero efflorescence or active drips.',
    fixGuideEn: 'Requires upstairs neighbor cooperation to tear up and re-waterproof their floor—walk away before signing.',
    estimatedCostEn: 'Upstairs neighbor dispute · Walk away'
  },
  'outlet-missing-ground': {
    symptomsEn: ['outlet', 'missing ground', 'tingling shock', 'reversed polarity', 'electrical'],
    inspect30sEn: 'Plug a $3 3-LED socket tester into kitchen, bath, and desk outlets—or check if LED ceiling lights glow faintly when switched off (reversed live/neutral).',
    mechanismEn: 'Bootleg wiring leaves the top PE ground pin disconnected ("fake 3-prong") or swaps Live/Neutral, leaving metal appliance chassis energized during faults.',
    standardSpecEn: 'Continuous copper PE ground conductor bonded to building earth busbar with proper Left-Neutral / Right-Live polarity.',
    fixGuideEn: 'Have a licensed electrician fix reversed polarity and verify 30mA RCD protection before operating metal-bodied appliances.',
    estimatedCostEn: '$3 socket tester / $10–$20 polarity fix'
  },
  'water-heater-equipotential': {
    symptomsEn: ['water heater', 'electric shock', 'equipotential', 'outlet', 'shower safety'],
    inspect30sEn: 'Check the electric tank heater manufacturing date (<8 yrs), look for insulated "Anti-Electric Wall" pipe fittings, press the plug Test button, and check the LEB ground box.',
    mechanismEn: 'Corroded heating elements in >8-year-old tanks energize shower water at 220V; without an internal resistor baffle and local equipotential bonding, shocks are fatal.',
    standardSpecEn: 'Certified <8-yr heater with physical anti-shock baffle, working PRCD plug, and bonded bathroom Local Equipotential Bonding (LEB) terminal.',
    fixGuideEn: 'Walk away or require replacement of expired off-brand heaters; always unplug storage electric heaters before showering in older buildings.',
    estimatedCostEn: 'Safety Veto · Require certified heater ($120–$200)'
  },
  'ac-wire-undersized': {
    symptomsEn: ['tripping breaker', 'scorched outlet', 'ac circuit', 'undersized wire', 'electrical'],
    inspect30sEn: 'Inspect AC and kitchen 16A outlets for brown heat-scorch marks and check if the main breaker panel has only 2–3 tiny breakers for the entire apartment.',
    mechanismEn: 'Sharing 1.5mm² lighting wire (or old aluminum wire) across high-draw AC and kitchen loads overheats conductors past 80°C, tripping breakers or melting sockets.',
    standardSpecEn: 'Dedicated >=4.0mm² copper branch circuits for AC units, kitchens, and bathrooms with properly sized breakers.',
    fixGuideEn: 'Never swap a 16A breaker for 32A on thin wire (fire hazard!); avoid unrenovated aluminum-wired apartments.',
    estimatedCostEn: '$50–$100 surface-conduit 4mm² line / avoid old wiring'
  },
  'breaker-no-rcd': {
    symptomsEn: ['breaker', 'no rcd', 'gfci', 'electric shock', 'outlet'],
    inspect30sEn: 'Open the hallway breaker box: verify a wide RCD/GFCI breaker with a "Push Monthly / T" button exists—and with permission, press "T" to confirm instant trip.',
    mechanismEn: 'Standard thermal-magnetic breakers (MCBs) only trip on massive overloads/shorts and will NOT trip during a lethal 50mA human electrocution.',
    standardSpecEn: '<=30mA, <=0.1s Residual Current Device (RCD / RCBO) protecting all receptacle and wet-zone circuits.',
    fixGuideEn: 'Require the landlord to have a licensed electrician install a genuine 30mA RCBO breaker before move-in.',
    estimatedCostEn: '$15–$35 genuine 30mA RCBO installation'
  },
  'sewage-stack-no-insulation': {
    symptomsEn: ['flush noise', 'waterfall pipe', 'midnight noise', 'acoustic'],
    inspect30sEn: 'Lift a bathroom ceiling panel and look at the horizontal PVC waste branch overhead: bare white PVC without black foam wrap means 70dB midnight flush roar.',
    mechanismEn: 'Thin 3.2mm PVC waste pipes radiate loud impact noise mainly through uninsulated horizontal branches hidden right above thin aluminum ceiling tiles.',
    standardSpecEn: '2mm butyl mass-loaded damping mat + 25mm closed-cell acoustic foam wrapped around vertical stacks and overhead elbows.',
    fixGuideEn: 'DIY fix without breaking wall tiles: wrap self-adhesive butyl damping sheets + acoustic foam around the exposed pipes above the drop ceiling (cuts noise ~70%).',
    estimatedCostEn: '$10–$20 DIY ceiling pipe butyl acoustic wrap'
  },
  'partition-wall-hollow-sound': {
    symptomsEn: ['thin wall', 'hollow partition', 'noise', 'illegal room', 'privacy'],
    inspect30sEn: 'Knock with your knuckles along every bedroom wall: hollow cardboard-like "boom-boom" resonance reveals an uninsulated gypsum stud partition ("N+1 subdivided room").',
    mechanismEn: 'Hollow 9mm drywall studs without rockwool provide <28dB sound isolation (normal speech is 55dB) and risk municipal code-enforcement eviction.',
    standardSpecEn: '>=100mm solid masonry block walls (>=45dB STC) or double-layer acoustic rockwool fire-rated partitions.',
    fixGuideEn: 'Avoid subdivided N+1 hollow-wall rooms in shared rentals due to zero sleep privacy and eviction risk.',
    estimatedCostEn: 'Subdivided partition · Avoid in shared rentals'
  }
};

export const QUIZ_EN_DETAILS = {
  'quiz-rainy-bathroom-stench': {
    titleEn: 'Rainy-Day Sewer Stench & Drain Flies by the Vanity',
    promptEn: 'On cloudy/rainy days, foul sewer gas surges around the bathroom sink and tiny heart-winged drain flies appear on the mirror. Inside the cabinet, a corrugated hose drops straight into the PVC floor pipe. Click the primary odor source in 3D!',
    clueTagsEn: ['Low Barometric Pressure', 'Drain Flies', 'Straight Hose'],
    explanationEn: 'A straight corrugated hose with no 50mm U-trap water seal or floor gasket vents H2S sewer gas directly into the room. A $7 retrofit U-trap + silicone bung cures it in 10 minutes.'
  },
  'quiz-chuanchuan-perfume-wardrobe': {
    titleEn: 'Sweet Peach Diffusers Inside a Brand-New "Cream-Style" Flip',
    promptEn: 'Two full reed diffusers sit on the table of a newly listed flip apartment. Within 10 minutes your eyes sting and throat feels dry; hinge holes inside the floor-to-ceiling wardrobe expose raw brown sawdust board and thick yellow silicone. Click the #1 walk-away toxin source!',
    clueTagsEn: ['Fragrance Camouflage', 'Burning Eyes', 'Raw MDF Core'],
    explanationEn: 'Classic flip-rental ("Chuanchuan") trap: heavy fragrance masks unsealed urea-formaldehyde MDF wardrobes that off-gas for 3–15 years. Immediate walk-away veto!'
  },
  'quiz-upstairs-flush-gurgle': {
    titleEn: 'Upstairs Neighbor Flushes -> Your Floor Drain Gurgles & Stinks',
    promptEn: 'Right after refilling your shower floor drain trap, an upstairs toilet flush triggers a loud "glug-glug" suction sound in your drain followed by sewer stench. Click the hidden pipe culprit in Plumbing X-Ray mode!',
    clueTagsEn: ['Gurgling Suction', 'Negative-Pressure Siphon', 'Upstairs Remodel'],
    explanationEn: 'Illegal upstairs pipe modifications create piston-like negative pressure in the main stack that sucks your water trap dry. Retrofit waterless magnetic T-valve cores to block gas mechanically.'
  },
  'quiz-kitchen-chili-smoke': {
    titleEn: 'Never Cooked Once, Yet the Apartment Smells Like Stir-Fried Chili',
    promptEn: 'Every evening at 6:30 PM, neighbors’ spicy cooking fumes fill your kitchen and bedroom. Lifting a kitchen ceiling panel reveals the range-hood foil duct stuffed straight into a rough hole in the communal shaft. Click the missing component!',
    clueTagsEn: ['Dinner-Hour Smoke', 'Plenum Leak', 'Missing Check Valve'],
    explanationEn: 'Communal flue shafts run positive pressure during peak cooking hours. Installing a spring-loaded metal check valve + sealed collar plate blocks backflow completely.'
  },
  'quiz-bedroom-wall-peeling': {
    titleEn: 'Repainted Bedroom Wall Blistering & Smelling Musty Along Baseboard',
    promptEn: 'The bedroom wall shared with the shower looks freshly patched white, yet raking phone light reveals tiny blisters and a cold musty odor near the skirting board. Click the root waterproofing failure!',
    clueTagsEn: ['Negative-Side Damp', 'Raking-Light Blisters', 'Low Waterproofing'],
    explanationEn: 'Shower waterproofing brushed below the mandatory 1.8m code height lets moisture wick across the partition wall, breeding black mold beneath cosmetic repainting.'
  },
  'quiz-shower-tingle-shock': {
    titleEn: 'Aged Storage Electric Water Heater & Dangling Green-Yellow Wire',
    promptEn: 'An unbranded 10-year-old electric tank water heater connects directly via bare metal hoses, while a yellow-green ground wire hangs disconnected inside the wall box below. Click this lethal electrocution hazard!',
    clueTagsEn: ['No Anti-Shock Baffle', 'Unbonded Equipotential', 'Lethal Shock'],
    explanationEn: 'If a corroded heating element shorts 220V into tank water without an insulating baffle, working RCD, or local equipotential bonding, shower water becomes lethal.'
  },
  'quiz-gas-sealed-cabinet': {
    titleEn: 'Airtight Gas Meter Cabinet & Stiff Cracked Yellow Rubber Hose',
    promptEn: 'Opening a sleek unvented kitchen base cabinet releases a faint sulfur-rubber smell: the gas meter is sealed inside with zero vents, and a hardened rubber hose passes through the cabinet panel. Click the gas red-line node!',
    clueTagsEn: ['Unvented Cabinet', 'Cracked Rubber Hose', 'Explosion Risk'],
    explanationEn: 'Expired rubber gas hoses passing through partitions inside unventilated cabinets risk rodent damage and explosive methane accumulation. Upgrade to armored stainless bellows + cabinet vents.'
  },
  'quiz-cut-shear-wall': {
    titleEn: 'Wide Bar Cutout in a 24cm Concrete Wall Exposing Severed Rebar',
    promptEn: 'To brighten a dark living room, the seller cut half of a 24cm solid concrete wall into an open bar; severed ribbed steel rebar stubs are visible along the cut edge. Click this illegal structural violation!',
    clueTagsEn: ['24cm Concrete Wall', 'Severed Main Rebar', 'Seismic Violation'],
    explanationEn: 'Cutting load-bearing shear walls and main steel rebar compromises seismic safety and triggers mandatory municipal structural restoration orders. Walk away!'
  }
};
