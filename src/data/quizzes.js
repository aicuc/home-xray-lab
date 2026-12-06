/**
 * 8 Real-world Renter & Homebuyer Blind-Test Detective Cases ("验房侦探盲测").
 * Users inspect clues in the scenario prompt and click the exact 3D hotspot in the apartment.
 */

export const DETECTOR_QUIZZES = [
  {
    id: 'quiz-rainy-bathroom-stench',
    caseCode: 'CASE-01',
    title: '阴雨天洗手台突现下水道臭味与小飞虫',
    prompt: '租客反馈：平时还好，但一到阴雨天或刮风前，卫生间洗手台附近就涌出一股浓烈下水道恶臭，镜前还总趴着黑色心形翅膀小飞虫（蛾蚋）。打开台盆柜看了一眼，发现一根白色塑料波纹管直接插进地面的PVC管口。请在 3D 沙盘中点击最核心的漏臭源头节点！',
    primaryTargetId: 'basin-straight-pipe',
    acceptableIds: ['basin-straight-pipe', 'basin-floor-gap'],
    recommendedView: 'plumbing',
    clueTags: ['阴天气压低', '蛾蚋滋生', '波纹管直插'],
    explanation: '洗手盆采用廉价波纹管直插且底部未加硅胶防臭塞，既无 50mm 水封阻隔硫化氢气体，管口缝隙又直通排污支管。更换带 50mm 存水弯下水器 + 变径硅胶密封塞（约 ¥35）即可立竿见影断绝反臭。'
  },
  {
    id: 'quiz-chuanchuan-perfume-wardrobe',
    caseCode: 'CASE-02',
    title: '奶油风新装修房里的浓烈白桃香薰',
    prompt: '周末看房遇到一套刚挂牌的“首次出租奶油风精装一居”，茶几上摆着两瓶满满的无火香薰，呆了十分钟感觉嗓子发干、眼睛微刺痛；凑近卧室整面通顶无拉手衣柜边缘，看到厚厚一圈发黄玻璃胶，柜门铰链孔里露出棕黄色碎末内芯。请在 3D 房间点击“一票否决”头号毒源！',
    primaryTargetId: 'wardrobe-raw-mdf',
    acceptableIds: ['wardrobe-raw-mdf', 'aroma-camouflage', 'baseboard-acid-glue'],
    recommendedView: 'hazard',
    clueTags: ['香薰掩味', '眼干嗓子疼', '铰链孔棕黄碎屑'],
    explanation: '这是典型的“串串房”甲醛刺客组合拳：用廉价工业香薰钝化嗅觉，实则通顶衣柜采用高脲醛胶裸露密度板/劣质颗粒板制作，甲醛释放周期长达 3–15 年，通风无法短期解决，务必一票否决直接走人！'
  },
  {
    id: 'quiz-upstairs-flush-gurgle',
    caseCode: 'CASE-03',
    title: '楼上一冲马桶，自家地漏就“咕噜咕噜”冒臭气',
    prompt: '热搜同款噩梦：明明刚给淋浴地漏灌满水，结果半夜听到楼上邻居冲水声后，自家卫生间地漏突然发出“咕噜咕噜”吸气声，紧接着臭味翻涌上来。请在 3D 管线透视模式下点击造成水封被瞬间抽干的罪魁祸首！',
    primaryTargetId: 'upstairs-pipe-siphon',
    acceptableIds: ['upstairs-pipe-siphon', 'shower-drain-dry'],
    recommendedView: 'plumbing',
    clueTags: ['冲水咕噜响', '负压虹吸破封', '楼上私改管路'],
    explanation: '楼上装修私自改动排污支管或封堵通气立管后，大股水流高速下落会在立管局部形成强负压（虹吸抽吸），把你家地漏存水弯里的水瞬间吸走破封。应急可换“磁吸/重力T型闭合防臭芯”（无水也能机械闭合阻气），并联动产生物业排查管道。'
  },
  {
    id: 'quiz-kitchen-chili-smoke',
    caseCode: 'CASE-04',
    title: '从不开火做饭，满屋却是邻居家爆炒辣椒味',
    prompt: '平时只点外卖从不开火，但每晚 18:30 做饭高峰期，厨房甚至客厅都弥漫着浓重的爆炒辣椒油烟味，打开自家油烟机反而更呛。推开厨房铝扣板吊顶检修口往上看，烟管直接塞进墙洞。请点击需要立刻检修的节点！',
    primaryTargetId: 'flue-valve-missing',
    acceptableIds: ['flue-valve-missing', 'flue-ceiling-gap', 'upstairs-flue-remodel'],
    recommendedView: 'plumbing',
    clueTags: ['做饭高峰串油烟', '吊顶内漏烟', '止逆阀失效'],
    explanation: '公共烟道在晚高峰处于正压状态，若吊顶内未安装金属密封烟道止逆阀（或塑料旧阀油垢卡死无法闭合、墙洞瓷砖圈未打胶密封），邻居家油烟就会顺烟管和吊顶缝隙倒灌全屋。'
  },
  {
    id: 'quiz-bedroom-wall-peeling',
    caseCode: 'CASE-05',
    title: '卧室靠墙踢脚线发黑鼓包，翻新漆下藏黑霉',
    prompt: '看房时发现卧室与卫生间共用的那堵隔墙下半截颜色比别处更白（像是刚补过漆），用手电筒侧光一照全是细小鼓包，凑近墙角闻到一股湿冷土腥霉味。请在 3D 沙盘点击导致这面墙反复霉变的隐蔽工程根源（或遮盖点）！',
    primaryTargetId: 'bath-waterproof-low',
    acceptableIds: ['bath-waterproof-low', 'fresh-paint-mold-cover', 'threshold-stone-no-dam'],
    recommendedView: 'hazard',
    clueTags: ['背水面起皮', '侧光鼓包', '防水高度不足'],
    explanation: '淋浴区墙面防水层未按国标刷满 1.8m 高度（或漏刷），洗澡水汽长年穿透砌体渗透到隔壁卧室“背水面”，串串房二房东往往只刮腻子刷劣质漆遮盖，入住一两个月就会再次爆皮长满黑曲霉。'
  },
  {
    id: 'quiz-shower-tingle-shock',
    caseCode: 'CASE-06',
    title: '老小区储水式电热水器与悬空的黄绿线',
    prompt: '看一套老小区翻新房，卫生间挂着一台没有品牌标识的老旧圆桶电热水器，进出水口直接连金属软管无隔电管段，洗手台下方墙面小盒子里有一根黄绿双色铜线悬空没接。请在 3D 沙盘点击这个致命触电隐患点！',
    primaryTargetId: 'water-heater-equipotential',
    acceptableIds: ['water-heater-equipotential', 'outlet-missing-ground', 'breaker-no-rcd'],
    recommendedView: 'hazard',
    clueTags: ['无防电墙', '等电位端子悬空', '洗澡触电红线'],
    explanation: '储水式电热水器加热管一旦老化击穿漏电，若无“防电墙”物理衰减电阻且卫生间局部等电位联结（LEB）悬空失效、插座缺地线，花洒水流将直接带电危及生命！属于看房致命一票否决项。'
  },
  {
    id: 'quiz-gas-sealed-cabinet',
    caseCode: 'CASE-07',
    title: '为了美观全密封的燃气表地柜与发硬黄胶管',
    prompt: '房东炫耀厨房橱柜刚换了全新无孔平板门，打开水槽旁密不透风的柜门，一股淡淡臭鸡蛋加橡胶味扑面而来——燃气表被严严实实封在柜内，一根发硬开裂的黄色橡胶管直接穿过橱柜背板孔洞。请点击燃气高危节点！',
    primaryTargetId: 'gas-hose-expired',
    acceptableIds: ['gas-hose-expired', 'gas-cabinet-unvented'],
    recommendedView: 'plumbing',
    clueTags: ['密闭无百叶', '橡胶管龟裂穿墙', '燃气积聚风险'],
    explanation: '燃气表具橱柜严禁完全密闭（必须留百叶通风口），且老式橡胶软管使用寿命仅 18 个月、严禁穿墙穿柜板，鼠咬或老化微漏积聚在密闭柜内遇到电火花极易爆燃。必须更换为燃气公司认证的不锈钢波纹管并加装百叶。'
  },
  {
    id: 'quiz-cut-shear-wall',
    caseCode: 'CASE-08',
    title: '为了显敞亮新开的墙体宽门洞与裸露断筋',
    prompt: '看一套二手学区房，房东说把原本暗厅旁厚达 24cm 的混凝土墙打通了一半做开放式吧台，敲击断面声音极其沉闷坚硬，切口边缘还能看到被切割机齐根切断的粗螺纹钢筋头。请在 3D 沙盘点击该违法结构破坏点！',
    primaryTargetId: 'shear-wall-rebar-cut',
    acceptableIds: ['shear-wall-rebar-cut', 'balcony-counterweight-removed'],
    recommendedView: 'plumbing',
    clueTags: ['24cm混凝土厚墙', '切断螺纹主筋', '结构安全红线'],
    explanation: '擅自拆除或开洞剪力承重墙、切断受力主筋严重破坏整栋住宅抗震结构安全，不仅存在安全隐患，接手业主还可能面临住建执法部门责令原样加固恢复及高额罚单，看房遇到务必一票否决！'
  }
];
