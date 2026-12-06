/**
 * Spatial rooms/zones, defect categories, severity tiers, and 3D view modes
 * for TouBi (透壁) 3D Home X-Ray Inspection Lab.
 */

export const ZONES = [
  {
    id: 'bathroom',
    label: '卫生间湿区',
    labelEn: 'Bathroom & Wet Shaft',
    code: 'ZONE-A',
    bounds: { xMin: -4.2, xMax: -1.3, zMin: -2.8, zMax: 2.8 },
    camera: { position: [-6.2, 4.5, 4.4], target: [-2.7, 0.9, -0.4] },
    summary: '涵盖台盆下水、淋浴地漏、马桶法兰圈、沉箱二次排水、DN110排污主立管及电热水器等电位系统。'
  },
  {
    id: 'kitchen',
    label: '厨房烟气区',
    labelEn: 'Kitchen, Flue & Gas',
    code: 'ZONE-B',
    bounds: { xMin: -1.3, xMax: 1.5, zMin: -2.8, zMax: 0.4 },
    camera: { position: [0.4, 4.4, 3.8], target: [0.1, 1.3, -2.1] },
    summary: '涵盖公共烟道竖井、吊顶止逆阀、水槽溢水与洗碗机三通、厨下净水角阀及燃气表柜通风管路。'
  },
  {
    id: 'living_bedroom',
    label: '客卧起居与阳台',
    labelEn: 'Living, Bedroom & Balcony',
    code: 'ZONE-C',
    bounds: { xMin: -1.3, xMax: 4.2, zMin: -2.8, zMax: 2.8 },
    camera: { position: [6.5, 4.8, 5.8], target: [1.8, 1.0, 0.2] },
    summary: '涵盖网红“串串房”密度板衣柜、硬棕床垫、踢脚线玻璃胶、承重剪力墙钢筋、阳台配重墙及全屋强电回路。'
  }
];

export const CATEGORIES = [
  {
    id: 'drainage_odor',
    code: 'CAT-01',
    label: '下水反臭重灾区',
    labelEn: 'Drainage & Sewer Odor Backflow',
    accent: '#0ca678',
    defectAccent: '#5c940d',
    icon: '≈',
    description: '存水弯缺失、水封干涸、法兰偏心与楼上改管负压抽吸引发的厨卫下水道恶臭与蛾蚋滋生。'
  },
  {
    id: 'kitchen_flue_gas',
    code: 'CAT-02',
    label: '厨房烟道与燃气',
    labelEn: 'Public Flue & Gas Safety',
    accent: '#e67700',
    defectAccent: '#d9480f',
    icon: '♨',
    description: '公共烟道止逆阀失效串油烟、燃气密闭柜爆燃隐患与厨下慢渗泡柜。'
  },
  {
    id: 'chuanchuan_formaldehyde',
    code: 'CAT-03',
    label: '串串房与甲醛刺客',
    labelEn: 'Flip-Rental Formaldehyde & VOCs',
    accent: '#9c36b5',
    defectAccent: '#9c36b5',
    icon: '☣',
    description: '低价收购老破小极速翻新的“奶油风”障眼法：裸露密度板、脲醛胶棕垫、酸性玻璃胶与工业香薰掩味。'
  },
  {
    id: 'seepage_structure',
    code: 'CAT-04',
    label: '渗漏与建筑结构',
    labelEn: 'Water Seepage & Structural Safety',
    accent: '#1971c2',
    defectAccent: '#1864ab',
    icon: '⛆',
    description: '背水面墙皮脱落、门槛石无止水墩、外窗倒灌以及私拆承重剪力墙/阳台配重墙的结构红线。'
  },
  {
    id: 'electrical_acoustic',
    code: 'CAT-05',
    label: '电路安全与隔音',
    labelEn: 'Electrical Grounding & Acoustics',
    accent: '#c92a2a',
    defectAccent: '#c92a2a',
    icon: '⚡',
    description: '假地线、漏保失效、热水器等电位悬空、细线混接大功率回路与排污立管半夜瀑布噪音。'
  }
];

export const SEVERITY_LEVELS = {
  '致命一票否决': {
    id: 'veto',
    label: '致命一票否决',
    labelEn: 'Walk-Away Veto',
    penalty: 35,
    color: '#b02518',
    bg: 'rgba(176, 37, 24, 0.12)',
    advice: '涉及生命安全、结构违法或长周期重度甲醛污染，强烈建议直接放弃签约。'
  },
  '高危隐患': {
    id: 'high',
    label: '高危隐患',
    labelEn: 'High Hazard',
    penalty: 18,
    color: '#d9480f',
    bg: 'rgba(217, 72, 15, 0.12)',
    advice: '维修需动硬装或协调物业/楼上邻居，签约前必须写入合同由房东限期整改。'
  },
  '中度烦心': {
    id: 'medium',
    label: '中度烦心',
    labelEn: 'Moderate Nuisance',
    penalty: 9,
    color: '#b36b00',
    bg: 'rgba(179, 107, 0, 0.12)',
    advice: '影响居住舒适度但可请师傅局部修复，适合作为看房压价谈判筹码（¥100–300/月）。'
  },
  '低成本可修': {
    id: 'low',
    label: '低成本可修',
    labelEn: 'Low-Cost DIY Fix',
    penalty: 4,
    color: '#0ca678',
    bg: 'rgba(12, 166, 120, 0.12)',
    advice: '租客可网购配件 10–20 分钟无损自修，退租还可带走或留用，无需因小失大错失好房。'
  }
};

export const VIEW_MODES = [
  {
    id: 'surface',
    label: '精装表象',
    labelEn: 'Cream Surface',
    shortDesc: '模拟中介带看时的“网红奶油原木风”精装表象，管线与基材隐患均被柜体和墙漆遮蔽。'
  },
  {
    id: 'plumbing',
    label: '穿墙管线透视',
    labelEn: 'Plumbing & Rebar X-Ray',
    shortDesc: '墙体与楼板化为建筑半透蓝图玻璃，直观暴露排污立管、存水弯、止逆阀、沉箱与承重钢筋网。'
  },
  {
    id: 'hazard',
    label: '串串房隐患热力',
    labelEn: 'Formaldehyde & Seepage Thermal',
    shortDesc: '热力高亮密度板甲醛释放源、酸性玻璃胶、背水面潮霉晕圈与无地线高危插座。'
  }
];
