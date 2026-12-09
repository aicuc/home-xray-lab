/**
 * Ultra-compact bilingual visual titles, micro-badges, 3-pill action cards,
 * inspection tool types, and environmental stress-test physics formulas for v1.2.0.
 */

export const NODE_COMPACT_CARDS = {
  'supply-pressure-drop-load': {
    shortZh: '洗澡冲马桶抢水降压',
    shortEn: 'Flush Starves the Shower',
    tagZh: '¥200 增压泵',
    tagEn: '$30 Booster',
    tool: 'water',
    pillsZh: ['🚿 开热水同时冲马桶', '💧 出水骤细水温乱跳', '🔧 ¥200 进水端加增压泵'],
    pillsEn: ['🚿 Hot shower + flush WC', '💧 Flow collapses instantly', '🔧 $30 inlet booster']
  },
  'repaint-patch-active-seepage': {
    shortZh: '单块补漆盖活渗水',
    shortEn: 'Repainted Patch Hides Seepage',
    tagZh: '房东整改',
    tagEn: 'Landlord fix',
    tool: 'tissue',
    pillsZh: ['🖐️ 手掌贴墙摸温差', '🧻 纸巾压30秒看返潮', '🔧 迎水面做防水才算修'],
    pillsEn: ['🖐️ Palm test the patch', '🧻 Tissue 30s for damp', '🔧 Wet-side repair only']
  },
  'basin-straight-pipe': {
    shortZh: '洗手盆直管无存水弯',
    shortEn: 'Vanity Missing U-Trap',
    tagZh: '¥35 自修',
    tagEn: '$7 DIY',
    tool: 'flashlight',
    pillsZh: ['🔦 照底柜看直插软管', '🌧️ 阴天沼气直涌台面', '🔧 ¥35 徒手换50mm U弯'],
    pillsEn: ['🔦 Shine under sink', '🌧️ Rainy H2S backflow', '🔧 $7 swap 50mm U-trap']
  },
  'basin-floor-gap': {
    shortZh: '台盆地排管口缺密封塞',
    shortEn: 'Unsealed Floor Pipe Gap',
    tagZh: '¥12 即封',
    tagEn: '$3 Plug',
    tool: 'flashlight',
    pillsZh: ['🔦 晃动地面插管看环缝', '🪳 臭气与蟑螂顺缝钻入', '🔧 ¥12 塞变径硅胶圈'],
    pillsEn: ['🔦 Check floor pipe gap', '🪳 Gas & roach entry', '🔧 $3 silicone bung']
  },
  'shower-drain-dry': {
    shortZh: '地漏水封干涸/浅扣碗',
    shortEn: 'Shallow Dry Floor Drain',
    tagZh: '¥25 换芯',
    tagEn: '$5 Core',
    tool: 'water',
    pillsZh: ['🪙 挑开盖板看浅塑料帽', '💨 <15mm浅水封两天干涸', '🔧 ¥25 即插磁吸T型芯'],
    pillsEn: ['🪙 Lift grate check depth', '💨 <15mm seal dries fast', '🔧 $5 drop-in T-core']
  },
  'toilet-flange-leak': {
    shortZh: '马桶法兰偏心未打胶',
    shortEn: 'Leaking Toilet Wax Flange',
    tagZh: '¥150 重装',
    tagEn: '$35 Reset',
    tool: 'water',
    pillsZh: ['🔦 照马桶后背底座缺口', '🚽 冲水瞬间底缝喷沼气', '🔧 换高分子法兰+防霉胶'],
    pillsEn: ['🔦 Check rear base gap', '🚽 Flush puffs sewer gas', '🔧 Reset polymer flange']
  },
  'toilet-shifter-clog': {
    shortZh: '马桶长扁管移位易堵',
    shortEn: 'Long Flat Toilet Shifter',
    tagZh: '高危劝退',
    tagEn: 'Avoid',
    tool: 'water',
    pillsZh: ['🧻 丢两张抽纸按冲水测', '🌀 水位猛涨下咽极慢', '🚫 暗埋扁管难修建议换房'],
    pillsEn: ['🧻 2-tissue flush test', '🌀 High swirl slow drain', '🚫 Buried pipe · Pass']
  },
  'washer-drain-overflow': {
    shortZh: '洗衣机直插地漏溢泡',
    shortEn: 'Open Washer Drain Overflow',
    tagZh: '¥35 三通',
    tagEn: '$6 Elbow',
    tool: 'water',
    pillsZh: ['👀 看软管裸插普通算子', '🫧 脱水泵压返满地泡沫', '🔧 ¥35 锁紧防溢水弯头'],
    pillsEn: ['👀 Loose hose in grate', '🫧 Spin cycle suds flood', '🔧 $6 sealed check elbow']
  },
  'upstairs-pipe-siphon': {
    shortZh: '楼上改管负压抽干水封',
    shortEn: 'Upstairs Siphon Suction',
    tagZh: '¥90 磁吸芯',
    tagEn: '$18 Valve',
    tool: 'water',
    pillsZh: ['👂 听冲水后地漏咕噜声', '🌪️ 立管负压瞬间吸干水封', '🔧 全换无水闭合磁吸芯'],
    pillsEn: ['👂 Listen for glug-glug', '🌪️ Vacuum sucks trap dry', '🔧 Waterless magnetic core']
  },
  'sunken-slab-stagnant': {
    shortZh: '沉箱积臭水缺二次排水',
    shortEn: 'Flooded Sunken Bath Slab',
    tagZh: '硬伤劝退',
    tagEn: 'Walk Away',
    tool: 'flashlight',
    pillsZh: ['👃 晴天闻干区砖缝酸臭', '🌊 地砖下40cm沉箱成死水池', '🚫 换地漏无效·直接换房'],
    pillsEn: ['👃 Wet sour grout on dry day', '🌊 40cm slab pit flooded', '🚫 Major rebuild · Pass']
  },
  'balcony-rain-sewage-mix': {
    shortZh: '阳台雨污混接泡沫倒灌',
    shortEn: 'Balcony Storm/Sewage Mix',
    tagZh: '低层慎租',
    tagEn: 'Low-Flr Risk',
    tool: 'water',
    pillsZh: ['👀 查阳台立管白垢油渍', '🌧️ 暴雨叠加洗衣水顶托反涌', '🔧 装防倒灌芯/避开二楼'],
    pillsEn: ['👀 Suds ring by PVC riser', '🌧️ Storm + suds backup', '🔧 Backwater core / avoid 2F']
  },
  'flue-valve-missing': {
    shortZh: '公共烟道缺金属止逆阀',
    shortEn: 'Missing Flue Check Valve',
    tagZh: '¥85 换阀',
    tagEn: '$15 Valve',
    tool: 'flashlight',
    pillsZh: ['🔦 推开铝扣板照烟管根部', '🌶️ 晚高峰邻家油烟高压倒灌', '🔧 ¥85 装全金属密封止逆阀'],
    pillsEn: ['🔦 Lift ceiling tile check duct', '🌶️ Dinner-hour smoke surge', '🔧 $15 metal check damper']
  },
  'flue-ceiling-gap': {
    shortZh: '吊顶内烟道墙洞漏油烟',
    shortEn: 'Unsealed Flue Wall Collar',
    tagZh: '¥55 封洞',
    tagEn: '$10 Collar',
    tool: 'flashlight',
    pillsZh: ['🖐️ 摸吊顶扣板背面黄油膜', '💨 油烟从底座外圈灌满吊顶', '🔧 贴不锈钢伴侣片+发泡胶'],
    pillsEn: ['🖐️ Greasy film on ceiling tile', '💨 Smoke leaks around collar', '🔧 Steel adapter + foam seal']
  },
  'upstairs-flue-remodel': {
    shortZh: '楼上私拆副烟道憋气',
    shortEn: 'Demolished Sub-Flue Backpressure',
    tagZh: '物业维权',
    tagEn: 'HOA Report',
    tool: 'flashlight',
    pillsZh: ['🧻 开最大档贴单层纸巾测吸力', '🔊 烟管嗡鸣鼓胀排烟受阻', '🏢 报物业核查或换高静压烟机'],
    pillsEn: ['🧻 Tissue suction test on max', '🔊 Booming duct backpressure', '🏢 HOA fix / >=900Pa hood']
  },
  'gas-cabinet-unvented': {
    shortZh: '燃气表封密闭柜无百叶',
    shortEn: 'Unvented Gas Meter Cabinet',
    tagZh: '¥30 开百叶',
    tagEn: '$6 Louver',
    tool: 'flashlight',
    pillsZh: ['👀 开表柜查百叶孔与插线板', '💥 微漏积聚密闭柜达爆炸极限', '🔧 入住前柜门开孔装透气网'],
    pillsEn: ['👀 Check cabinet vents & plugs', '💥 Trapped methane explosion risk', '🔧 Cut door vent grille ($6)']
  },
  'gas-hose-expired': {
    shortZh: '燃气胶管老化龟裂穿墙',
    shortEn: 'Cracked Rubber Gas Hose',
    tagZh: '一票否决',
    tagEn: 'Veto / Fix',
    tool: 'flashlight',
    pillsZh: ['🔦 看灶下胶管硬化与熄火针', '🐀 穿墙黄胶管易鼠咬断裂漏气', '☎️ 约燃气公司换不锈钢波纹管'],
    pillsEn: ['🔦 Stiff rubber tube / 1-pin stove', '🐀 Rodent bite gas leak hazard', '☎️ Utility stainless bellows']
  },
  'kitchen-sink-overflow': {
    shortZh: '水槽溢水孔黑霉反馊味',
    shortEn: 'Moldy Sink Overflow Slot',
    tagZh: '¥20 清洗',
    tagEn: '$4 Flush',
    tool: 'water',
    pillsZh: ['👃 凑近水槽侧方溢水孔闻味', '🦠 透明侧管结满黑油垢且接错位', '🫧 爆炸盐灌洗或换防臭下水套管'],
    pillsEn: ['👃 Sniff sink overflow slot', '🦠 Black grease slime in hose', '🫧 Percarbonate hot flush']
  },
  'under-sink-valve-seep': {
    shortZh: '厨下锌合金角阀锈脆慢渗',
    shortEn: 'Brittle Corroded Angle Valve',
    tagZh: '¥80 换铜阀',
    tagEn: '$15 Brass',
    tool: 'water',
    pillsZh: ['🧻 干纸巾擦冷热角阀查绿锈', '💦 劣质锌阀脆断墙内可淹全屋', '🔧 要求房东换精铜/304球阀角阀'],
    pillsEn: ['🧻 Dry tissue wipe valve threads', '💦 Brittle zinc snaps in wall', '🔧 Require H59 brass valves']
  },
  'wardrobe-raw-mdf': {
    shortZh: '通顶裸露密度板毒衣柜',
    shortEn: 'Raw MDF Flip Wardrobe',
    tagZh: '直接走人',
    tagEn: 'Walk Away',
    tool: 'flashlight',
    pillsZh: ['🔦 照铰链孔看棕黄纸屑板芯', '☣️ 脲醛胶超23°C持续释醛10年', '🚫 通风难除根·致命一票否决'],
    pillsEn: ['🔦 Brown sawdust in hinge hole', '☣️ HCHO off-gas 3–15 yrs >23°C', '🚫 Unfixable · Walk away!']
  },
  'baseboard-acid-glue': {
    shortZh: '踢脚线满打劣质酸性胶',
    shortEn: 'Thick Acidic Baseboard Caulk',
    tagZh: '串串房高危',
    tagEn: 'Flip Red Flag',
    tool: 'flashlight',
    pillsZh: ['👀 看墙脚毛毛虫状发黄软胶', '🧪 刺鼻醋酸与苯系TVOC挥发', '🔪 避租或全屋铲除换醇型无味胶'],
    pillsEn: ['👀 Thick yellow gummy caulk', '🧪 Acrid acetic & TVOC fumes', '🔪 Pass or strip & neutral seal']
  },
  'fresh-paint-mold-cover': {
    shortZh: '新刷劣质漆强盖黑霉斑',
    shortEn: 'Fresh Paint Over Black Mold',
    tagZh: '直接走人',
    tagEn: 'Walk Away',
    tool: 'flashlight',
    pillsZh: ['🔦 贴墙侧光扫出麻点软鼓包', '🫁 漆下黑曲霉孢子+VOC双暴击', '🚫 两个月必复发爆皮·直接拒租'],
    pillsEn: ['🔦 Raking light shows blisters', '🫁 Active mold spores + VOCs', '🚫 Immediate walk-away veto']
  },
  'aroma-camouflage': {
    shortZh: '浓烈无火香薰掩盖毒臭',
    shortEn: 'Fragrance Masking Toxins',
    tagZh: '密闭复测',
    tagEn: '12h Test',
    tool: 'flashlight',
    pillsZh: ['🍑 空房摆满白桃藤条香薰', '🧠 3分钟嗅觉钝化掩盖甲醛恶臭', '🧪 移走香薰关窗闷12h测酚试剂'],
    pillsEn: ['🍑 Heavy reed diffuser in empty apt', '🧠 Numbs nose to HCHO & sewer', '🧪 Remove & run 12h HCHO kit']
  },
  'coir-mattress-glue': {
    shortZh: '脲醛胶水粘合硬棕床垫',
    shortEn: 'Glued Coconut Coir Mattress',
    tagZh: '搬走/否决',
    tagEn: 'Remove/Veto',
    tool: 'flashlight',
    pillsZh: ['🤐 拉开床垫拉链抠棕丝胶渣', '🛏️ 紧贴口鼻整夜高浓度吸甲醛', '🚚 要求房东拉走毒垫自购弹簧垫'],
    pillsEn: ['🤐 Unzip 5cm check brittle glue', '🛏️ 8-hr nightly HCHO inhalation', '🚚 Demand removal before lease']
  },
  'spc-floor-over-damp': {
    shortZh: '不找平快铺劣质地板冒灰',
    shortEn: 'Spongy Floor Puffing Dust',
    tagZh: '串串房避坑',
    tagEn: 'Flip Pass',
    tool: 'acoustic',
    pillsZh: ['👟 重踩门口窗边看下陷冒白灰', '🦠 底部潮气闷黑长霉泵出粉尘', '🚫 基层硬伤无法小修建议筛除'],
    pillsEn: ['👟 Step hard: >5mm sink + dust', '🦠 Damp moldy subfloor underneath', '🚫 Subfloor failure · Skip']
  },
  'blackout-curtain-coating': {
    shortZh: '银胶涂层遮光帘暴晒异味',
    shortEn: 'Silver-Coated Curtain VOCs',
    tagZh: '¥80 换帘',
    tagEn: '$14 Swap',
    tool: 'flashlight',
    pillsZh: ['☀️ 翻看背面亮银胶闻酸鱼腥', '🌡️ 西晒升温50°C裂解游离甲醛', '🧺 水洗或¥80换黑丝物理遮光布'],
    pillsEn: ['☀️ Shiny silver backing smells fishy', '🌡️ Sun >50°C cracks coating VOCs', '🧺 Wash or $14 woven curtains']
  },
  'wallpaper-starch-fake': {
    shortZh: '整屋廉价PVC壁纸闷黑霉',
    shortEn: 'Mold Under Cheap PVC Wallpaper',
    tagZh: '高危避坑',
    tagEn: 'High Risk',
    tool: 'flashlight',
    pillsZh: ['🔦 揭插座旁1mm壁纸翘边瞄黑点', '🧫 不透气塑料膜闷出整片黑菌毯', '🚫 撕除需铲全屋墙·租房快逃'],
    pillsEn: ['🔦 Peek under curled outlet seam', '🧫 Vinyl traps sheet of black mold', '🚫 Full strip needed · Avoid']
  },
  'bath-waterproof-low': {
    shortZh: '淋浴防水未满1.8m背墙烂',
    shortEn: 'Shower Waterproof <1.8m Seepage',
    tagZh: '房东先修',
    tagEn: 'Fix First',
    tool: 'flashlight',
    pillsZh: ['🖐️ 摸隔壁卧室靠卫墙根潮软碱花', '💧 30cm矮防水致水汽穿透砌体', '🧱 须在迎水面补做防水切勿盲签'],
    pillsEn: ['🖐️ Feel damp chalky bedroom wall', '💧 <30cm coat wicks across brick', '🧱 Waterproof shower side first']
  },
  'window-sill-backflow': {
    shortZh: '外窗框外高内低雨水倒灌',
    shortEn: 'Window Sill Rain Backflow',
    tagZh: '¥0-300 通胶',
    tagEn: '$0-$45 Seal',
    tool: 'water',
    pillsZh: ['🫗 外滑轨倒半杯水测5秒排空', '🌧️ 排水孔堵+反坡致暴雨漫泡地板', '📎 铁丝通孔或窗外补打耐候胶'],
    pillsEn: ['🫗 Pour 1/2 cup in outer track', '🌧️ Blocked weep hole + reverse sill', '📎 Clear slot / exterior silicone']
  },
  'exterior-wall-crack': {
    shortZh: '顶楼外墙裂缝年轮水渍环',
    shortEn: 'Top-Floor Facade Leak Rings',
    tagZh: '顶楼慎租',
    tagEn: 'Avoid Top Flr',
    tool: 'flashlight',
    pillsZh: ['🔦 仰看外墙顶角黄褐色地图圈', '🌧️ 屋面卷材老化顺冷缝雨季必漏', '🏢 公维基金排队数月·租房避坑'],
    pillsEn: ['🔦 Yellow tree-ring ceiling stains', '🌧️ Roof/facade crack leaks in rain', '🏢 Slow HOA repair · Avoid']
  },
  'shear-wall-rebar-cut': {
    shortZh: '违规拆切承重剪力墙钢筋',
    shortEn: 'Severed Shear-Wall Rebar',
    tagZh: '绝对红线',
    tagEn: 'Fatal Veto',
    tool: 'acoustic',
    pillsZh: ['📐 核对户型图黑墙敲24cm混凝土', '⚠️ 切断受力主筋危及整栋抗震', '🚫 面临住建责令加固·一票否决'],
    pillsEn: ['📐 Check deed plan >20cm concrete', '⚠️ Cut rebar ruins seismic safety', '🚫 Legal liability · Walk away']
  },
  'balcony-counterweight-removed': {
    shortZh: '私拆悬挑阳台窗下配重墙',
    shortEn: 'Removed Balcony Counterweight',
    tagZh: '倾覆红线',
    tagEn: 'Fatal Veto',
    tool: 'acoustic',
    pillsZh: ['🏢 楼下看凸阳台无柱+室内矮墙被砸', '⚖️ 失去秤砣压重根部开裂倾覆风险', '🚫 重大结构安全隐患直接放弃'],
    pillsEn: ['🏢 Cantilever slab missing half-wall', '⚖️ Overturning & root crack hazard', '🚫 Collapse red line · Veto']
  },
  'floor-tile-hollow': {
    shortZh: '客厅厨卫瓷砖大面积空鼓',
    shortEn: 'Hollow Delaminated Floor Tiles',
    tagZh: '拍视频免责',
    tagEn: 'Film Waiver',
    tool: 'acoustic',
    pillsZh: ['🪙 一元硬币滑敲四角听咚咚鼓声', '💥 冬天开地暖易整排拱起炸裂', '📱 入住拍视频留证免退租背锅'],
    pillsEn: ['🪙 Coin tap corners: hollow drum', '💥 Buckles under winter heating', '📱 Film at handover for waiver']
  },
  'threshold-stone-no-dam': {
    shortZh: '门槛石缺止水墩泡烂门套',
    shortEn: 'Missing Threshold Water Dam',
    tagZh: '¥400 注浆',
    tagEn: '$60 Inject',
    tool: 'water',
    pillsZh: ['👀 盯门外左右门套底10cm发黑开花', '🧽 暗水沿4cm砂浆层虹吸漫出走廊', '🔧 湿区环氧封缝+门槛高压注浆'],
    pillsEn: ['👀 Swollen black bottom door jamb', '🧽 Mortar bed wicks water past door', '🔧 Epoxy grout + dam injection']
  },
  'ceiling-upstairs-leak': {
    shortZh: '厨卫吊顶内楼上漏水滴白华',
    shortEn: 'Upstairs Slab Leak Above Ceiling',
    tagZh: '扯皮劝退',
    tagEn: 'Walk Away',
    tool: 'flashlight',
    pillsZh: ['🔦 推开扣板照顶板管根水珠白冰柱', '⚡ 脏水滴落浴霸随时短路恶臭', '🚫 需楼上砸砖极难协调果断换房'],
    pillsEn: ['🔦 Lift tile check slab drips/crust', '⚡ Foul drips short bath electronics', '🚫 Neighbor dispute · Pass']
  },
  'outlet-missing-ground': {
    shortZh: '三孔插座假地线/零火反接',
    shortEn: 'Missing Ground / Reversed Outlet',
    tagZh: '¥12 验电器',
    tagEn: '$3 Tester',
    tool: 'electrical',
    pillsZh: ['🔌 插12元三灯验电器或看关灯幽光', '⚡ 缺PE地线致金属外壳漏电伤人', '🔧 请电工调线序并核查30mA漏保'],
    pillsEn: ['🔌 Plug 3-LED socket tester in', '⚡ Ungrounded metal chassis shock', '🔧 Fix polarity + verify RCD']
  },
  'water-heater-equipotential': {
    shortZh: '老热水器无防电墙等电位断',
    shortEn: 'Unprotected Water Heater Shock',
    tagZh: '触电红线',
    tagEn: 'Safety Veto',
    tool: 'electrical',
    pillsZh: ['🔌 查8年铭牌+防电墙+按插头Test键', '⚡ 发热管击穿无等电位致花洒带电', '🚫 不换合格新机绝不签/洗澡拔电'],
    pillsEn: ['🔌 Check <8yr tag & PRCD Test btn', '⚡ Corroded element energizes water', '🚫 Demand new unit / unplug']
  },
  'ac-wire-undersized': {
    shortZh: '1.5mm²细线混接空调烧插座',
    shortEn: 'Undersized 1.5mm² AC Circuit',
    tagZh: '跳闸火险',
    tagEn: 'Fire Risk',
    tool: 'electrical',
    pillsZh: ['👀 看空调厨房插座焦黑+总箱仅2空开', '🔥 细线满载超80°C频跳闸熔面板', '🔧 禁换大空开！补明线4mm²或避租'],
    pillsEn: ['👀 Scorched 16A socket + tiny panel', '🔥 Overheats >80°C melts faceplate', '🔧 Run 4mm² line · Avoid old wire']
  },
  'breaker-no-rcd': {
    shortZh: '强电箱无30mA漏保或T键死',
    shortEn: 'Missing or Dead 30mA RCD Breaker',
    tagZh: '¥120 必换',
    tagEn: '$22 RCBO',
    tool: 'electrical',
    pillsZh: ['🔌 开玄关配电箱按“每月按一次T键”', '⚡ 普通空开遇50mA人体触电不跳闸', '🔧 入住前必须换正品30mA漏保开关'],
    pillsEn: ['🔌 Press breaker "T" test button', '⚡ Plain MCB ignores 50mA shock', '🔧 Install 30mA RCBO before move']
  },
  'sewage-stack-no-insulation': {
    shortZh: '排污立管未包隔音棉轰鸣',
    shortEn: 'Uninsulated 70dB Sewage Pipe',
    tagZh: '¥65 自包棉',
    tagEn: '$12 Wrap',
    tool: 'acoustic',
    pillsZh: ['🔦 推开扣板看顶上裸露白色横支管', '🌊 半夜楼上冲水70分贝瀑布共振', '🔧 ¥65 自贴丁基阻尼片+吸音棉降70%'],
    pillsEn: ['🔦 Bare white PVC above drop tile', '🌊 70dB midnight flush roar', '🔧 $12 DIY butyl acoustic wrap']
  },
  'partition-wall-hollow-sound': {
    shortZh: '违规空心石膏板隔断房N+1',
    shortEn: 'Hollow Drywall N+1 Subdivided Room',
    tagZh: '零隔音劝退',
    tagEn: 'Avoid N+1',
    tool: 'acoustic',
    pillsZh: ['✊ 指关节敲四面墙听纸箱砰砰空响', '📢 隔声<28dB隔壁讲话震动全听清', '🚫 噪音崩溃+消防强拆风险果断撤'],
    pillsEn: ['✊ Knuckle knock: cardboard boom', '📢 <28dB STC zero sleep privacy', '🚫 Eviction & noise risk · Pass']
  }
};

/**
 * Computes closed-room formaldehyde (HCHO) concentration in mg/m³ (GB/T 18883 limit = 0.08 mg/m³)
 * as a function of room temperature (16°C .. 38°C) and construction mode ('defect' vs 'standard').
 * Urea-formaldehyde resin hydrolysis doubles roughly every ~6.5°C above 19°C.
 */
export function computeFormaldehydeConcentration(tempC = 22, compareMode = 'defect') {
  const clampedT = Math.max(14, Math.min(42, Number(tempC) || 22));
  const limit = 0.08;

  if (compareMode === 'standard') {
    // ENF MDI-bonded zero-added-formaldehyde boards stay safely below 0.035 mg/m³ even at 38°C
    const val = Number((0.014 * Math.pow(1.045, clampedT - 16)).toFixed(3));
    return {
      tempC: clampedT,
      mgPerM3: val,
      limit,
      ratio: Number((val / limit).toFixed(1)),
      overLimit: false,
      level: 'safe'
    };
  }

  // Flip-rental ("Chuanchuan") raw MDF + glued coir mattress + acidic caulk exponential curve:
  // 16°C -> 0.048 | 20°C -> 0.074 | 23°C -> 0.103 | 26°C -> 0.142 | 30°C -> 0.219 | 35°C -> 0.354 | 38°C -> 0.468
  const raw = 0.048 * Math.pow(1.114, clampedT - 16);
  const val = Number(Math.min(0.55, raw).toFixed(2));
  const ratio = Number((val / limit).toFixed(1));
  const overLimit = val > limit;
  const level = val >= 0.24 ? 'extreme' : val > limit ? 'over' : 'watch';

  return {
    tempC: clampedT,
    mgPerM3: val,
    limit,
    ratio,
    overLimit,
    level
  };
}
