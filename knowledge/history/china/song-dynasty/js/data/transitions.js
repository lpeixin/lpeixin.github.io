(function (global) {
  'use strict';

  var SongData = (global.SongData = global.SongData || {});

  // 1. 四大王朝转折点阶段（模块四高亮舞台）
  SongData.TURNING_STAGES = [
    {
      id: 'stage-founding',
      period: '960 – 979',
      title: '一 · 建立北宋与大一统',
      theme: 'stage-north',
      nodes: [
        {
          year: 960,
          title: '陈桥兵变',
          emperorId: 'taizu',
          summary: '赵匡胤黄袍加身代周建宋，定都汴京，结束五代乱世。'
        },
        {
          year: 961,
          title: '杯酒释兵权',
          emperorId: 'taizu',
          summary: '和平解除禁军宿将兵权，确立枢密院与三衙分权及重文抑武国策。'
        },
        {
          year: 963,
          title: '先南后北统一战争',
          emperorId: 'taizu',
          summary: '平定荆南、后蜀、南汉、南唐，至979年太宗灭北汉完成基本统一。'
        }
      ]
    },
    {
      id: 'stage-reform',
      period: '1004 – 1094',
      title: '二 · 北宋中兴与党争',
      theme: 'stage-gold',
      nodes: [
        {
          year: 1004,
          title: '澶渊之盟',
          emperorId: 'zhenzong',
          summary: '宋真宗渡河亲征与辽订约，换取百年和平与南北经济文化高度繁荣。'
        },
        {
          year: 1043,
          title: '庆历新政',
          emperorId: 'renzong',
          summary: '范仲淹、欧阳修推行十项改革以治三冗，遭保守派阻挠年余而罢。'
        },
        {
          year: 1069,
          title: '王安石变法与元祐更化',
          emperorId: 'shenzong',
          summary: '熙宁富国强兵与元祐司马光尽废新法剧烈拉锯，引发长期新旧党争。'
        }
      ]
    },
    {
      id: 'stage-jingkang',
      period: '1120 – 1130',
      title: '三 · 北宋灭亡与南宋建立',
      theme: 'stage-cinnabar',
      nodes: [
        {
          year: 1120,
          title: '海上之盟',
          emperorId: 'huizong',
          summary: '徽宗联金灭辽反暴露军事虚弱，为金兵大举南侵打开通道。'
        },
        {
          year: 1127,
          title: '靖康之变',
          emperorId: 'qinzong',
          summary: '金军攻破汴京掳走徽钦二帝，北宋灭亡，两宋历史由此分水岭。'
        },
        {
          year: 1127,
          title: '应天登基与建炎南渡',
          emperorId: 'gaozong',
          summary: '康王赵构即位于应天府，历经江淮转战最终定都临安延续宋祚。'
        }
      ]
    },
    {
      id: 'stage-resistance',
      period: '1140 – 1279',
      title: '四 · 南宋抗战与崖山终结',
      theme: 'stage-cinnabar',
      nodes: [
        {
          year: 1141,
          title: '岳飞北伐与绍兴和议',
          emperorId: 'gaozong',
          summary: '岳家军郾城大捷后遭十二金牌召回遇害，宋金划淮为界形成南北对峙。'
        },
        {
          year: 1161,
          title: '采石矶之战与隆兴北伐',
          emperorId: 'xiaozong',
          summary: '虞允文采石退敌保住江南；孝宗归宗后发动隆兴北伐并开创乾淳之治。'
        },
        {
          year: 1234,
          title: '端平入洛与襄阳之战',
          emperorId: 'lizong',
          summary: '联蒙灭金后入洛失利引发宋蒙血战；1273年襄樊陷落致长江门户洞开。'
        },
        {
          year: 1279,
          title: '崖山海战',
          emperorId: 'modi',
          summary: '陆秀夫负八岁末帝赵昺投海殉国，十万军民随葬，大宋三百一十九年终结。'
        }
      ]
    }
  ];

  // 2. 王朝兴衰指数曲线（960–1279，用于模块一 D3 叠加曲线）
  SongData.FORTUNE_CURVE = [
    { year: 960, score: 62, label: '陈桥建宋', emperorId: 'taizu', note: '赵匡胤代周建宋，结束五代战乱，百废待兴。' },
    { year: 965, score: 70, label: '平定后蜀', emperorId: 'taizu', note: '先南后北进展顺利，财赋源源输入汴京。' },
    { year: 975, score: 78, label: '平灭南唐', emperorId: 'taizu', note: '南方诸国相继平定，国家气象昂扬。' },
    { year: 979, score: 72, label: '灭北汉/高梁河败绩', emperorId: 'taizong', note: '形式统一天下，但北伐幽州惨败，燕云难复。' },
    { year: 986, score: 65, label: '雍熙北伐受挫', emperorId: 'taizong', note: '杨业殉国，宋对辽从此由攻转守。' },
    { year: 1000, score: 74, label: '咸平之治', emperorId: 'zhenzong', note: '经济人口快速恢复，江南农业与瓷业勃兴。' },
    { year: 1004, score: 79, label: '澶渊之盟', emperorId: 'zhenzong', note: '虽纳岁币却换来宋辽百余年和平红利与边贸繁荣。' },
    { year: 1022, score: 80, label: '仁宗继位·刘娥听政', emperorId: 'renzong', note: '朝纲稳健，官办交子问世，商品经济腾飞。' },
    { year: 1043, score: 84, label: '庆历新政·仁宗盛治', emperorId: 'renzong', note: '虽有宋夏战事困扰，但名臣群星璀璨，文化科技登顶。' },
    { year: 1060, score: 88, label: '嘉祐盛世峰值', emperorId: 'renzong', note: '人口破亿、岁入巨富，理学、文学与四大发明集中爆发。' },
    { year: 1069, score: 82, label: '熙宁变法启幕', emperorId: 'shenzong', note: '王安石变法充实国库、熙河开边，但朝堂党争裂痕加深。' },
    { year: 1082, score: 68, label: '永乐城之败', emperorId: 'shenzong', note: '西夏战事重挫二十万军民，神宗痛悼早逝。' },
    { year: 1086, score: 71, label: '元祐更化', emperorId: 'zhezong', note: '高太后垂帘暂稳人心，然尽废新法埋下政局反复之患。' },
    { year: 1098, score: 73, label: '平夏城大捷', emperorId: 'zhezong', note: '西军重创西夏，但绍圣党争残酷流放元祐名臣。' },
    { year: 1110, score: 60, label: '崇宁政和表面繁华', emperorId: 'huizong', note: '宣和画院与汝窑达到美学巅峰，而蔡京花石纲掏空民力。' },
    { year: 1120, score: 42, label: '方腊起义与海上之盟', emperorId: 'huizong', note: '东南动荡叠加错误联金战略，北宋国防危机一触即发。' },
    { year: 1127, score: 15, label: '靖康之变（分水岭）', emperorId: 'qinzong', note: '汴京陷落、二帝北狩，北宋覆亡，宋高宗南渡应天。' },
    { year: 1131, score: 34, label: '建炎南渡暂稳', emperorId: 'gaozong', note: '黄天荡阻敌与岳飞收复建康，南宋勉强站稳江淮。' },
    { year: 1141, score: 48, label: '绍兴和议与岳飞遇害', emperorId: 'gaozong', note: '以称臣纳币与冤杀忠良换取偏安，江南经济逐步复苏。' },
    { year: 1161, score: 56, label: '采石矶大捷', emperorId: 'gaozong', note: '虞允文挫败完颜亮南侵，南宋度过最大生存危机。' },
    { year: 1162, score: 66, label: '孝宗即位·平反岳飞', emperorId: 'xiaozong', note: '皇位重归太祖系，士气大振。' },
    { year: 1178, score: 78, label: '乾淳之治巅峰', emperorId: 'xiaozong', note: '政治清明、江南海外贸易与朱陆理学空前繁荣，南宋极盛。' },
    { year: 1194, score: 61, label: '绍熙内禅', emperorId: 'guangzong', note: '父子失和引发政局震荡，外戚韩侂胄开启权臣时代。' },
    { year: 1207, score: 46, label: '开禧北伐惨败', emperorId: 'ningzong', note: '草率北伐溃败，杀韩侂胄函首订嘉定和议，国威大损。' },
    { year: 1224, score: 49, label: '史弥远专权与理宗继位', emperorId: 'lizong', note: '政风冗腐，然理学渐获官方推崇，孟珙等名将崛起。' },
    { year: 1234, score: 53, label: '联蒙灭金与端平入洛', emperorId: 'lizong', note: '虽雪靖康之耻，却失去金国缓冲并在入洛败绩后直面蒙古铁骑。' },
    { year: 1259, score: 41, label: '钓鱼城毙蒙哥与鄂州危机', emperorId: 'lizong', note: '川蜀山城军民力挽狂澜，然贾似道欺君专权埋下祸根。' },
    { year: 1273, score: 22, label: '襄樊陷落', emperorId: 'duzong', note: '六年苦守绝援城破，长江防线门户洞开。' },
    { year: 1276, score: 11, label: '临安献降·海上流亡', emperorId: 'gongdi', note: '恭帝降元，陆秀夫、张世杰拥立二王转战闽粤海上。' },
    { year: 1279, score: 4, label: '崖山海战 · 王朝终结', emperorId: 'modi', note: '陆秀夫负帝投海，十万军民殉国，大宋319年画上句号。' }
  ];

  // 3. 同期北方并立政权对照条（精准对齐 960–1279 年轴）
  SongData.NORTHERN_REGIMES = [
    {
      id: 'reg-liao',
      name: '辽（契丹）',
      start: 960, // 实际916–1125，在宋轴上从960展示起
      end: 1125,
      actualSpan: '916–1125',
      color: '#5B7065',
      summary: '雄踞幽云十六州与草原，与北宋在1004年订立澶渊之盟对峙百余年，1125年为金所灭。'
    },
    {
      id: 'reg-xixia',
      name: '西夏（党项）',
      start: 1038,
      end: 1227,
      actualSpan: '1038–1227',
      color: '#9E7B43',
      summary: '李元昊建大夏于河西，与北宋长期拉锯（庆历和议），1227年亡于蒙古。'
    },
    {
      id: 'reg-jin',
      name: '金（女真）',
      start: 1115,
      end: 1234,
      actualSpan: '1115–1234',
      color: '#B83B3B',
      summary: '完颜阿骨打建国，1125灭辽、1127靖康灭北宋，与南宋划淮对峙百年，1234年被宋蒙联合灭亡。'
    },
    {
      id: 'reg-mongol',
      name: '大蒙古国 / 元',
      start: 1206,
      end: 1279,
      actualSpan: '1206 建国 · 1271 改元',
      color: '#3A4046',
      summary: '成吉思汗统一漠北，灭西夏灭金后全力南下，忽必烈建元并经襄樊、临安、崖山灭亡南宋。'
    }
  ];

  // 4. 皇室世系树数据（太祖系 vs 太宗系，完整体现双系传承与关键转折）
  SongData.SUCCESSION_TREE = {
    nodes: [
      { id: 'st-hongyin', name: '赵弘殷', label: '宋宣祖（父）', branch: 'root', x: 500, y: 45, isEmperor: false, desc: '后周检校司徒，太祖赵匡胤、太宗赵光义之父。' },

      // 第一代皇帝：太祖与太宗
      { id: 'taizu', name: '宋太祖 赵匡胤', label: '第1帝 · 960–976', branch: 'taizu', x: 255, y: 145, isEmperor: true, emperorId: 'taizu', desc: '太祖系始祖，陈桥兵变建宋。临终「烛影斧声」传位弟赵光义。' },
      { id: 'taizong', name: '宋太宗 赵光义', label: '第2帝 · 976–997', branch: 'taizong', x: 745, y: 145, isEmperor: true, emperorId: 'taizong', desc: '太宗系始祖，凭「金匮之盟」兄终弟及，开启太宗系统治北宋八帝与南宋高宗。' },

      // 太宗系主干（北宋 3–9 帝 + 高宗）
      { id: 'zhenzong', name: '宋真宗 赵恒', label: '第3帝 · 997–1022', branch: 'taizong', x: 745, y: 245, isEmperor: true, emperorId: 'zhenzong', desc: '太宗第三子，订立澶渊之盟。' },
      { id: 'st-yuanfen', name: '商王 赵元份', label: '太宗四子（旁支祖）', branch: 'taizong-bridge', x: 935, y: 245, isEmperor: false, desc: '太宗第四子，濮安懿王赵允让之父，宋英宗祖父。' },

      { id: 'renzong', name: '宋仁宗 赵祯', label: '第4帝 · 1022–1063', branch: 'taizong', x: 745, y: 340, isEmperor: true, emperorId: 'renzong', desc: '真宗第六子，在位41年仁宗盛治。因三子皆早夭，过继宗室赵曙为嗣。' },
      { id: 'st-yunrang', name: '濮王 赵允让', label: '英宗生父', branch: 'taizong-bridge', x: 935, y: 340, isEmperor: false, desc: '赵元份之子，其十三子赵曙过继于仁宗，引发英宗朝「濮议之争」。' },

      { id: 'yingzong', name: '宋英宗 赵曙', label: '第5帝 · 1063–1067', branch: 'taizong', x: 840, y: 435, isEmperor: true, emperorId: 'yingzong', desc: '太宗曾孙宗室入继，仁宗养子，敕修《资治通鉴》。' },
      { id: 'shenzong', name: '宋神宗 赵顼', label: '第6帝 · 1067–1085', branch: 'taizong', x: 840, y: 525, isEmperor: true, emperorId: 'shenzong', desc: '英宗长子，主持熙宁变法与元丰改制。' },
      { id: 'zhezong', name: '宋哲宗 赵煦', label: '第7帝 · 1085–1100', branch: 'taizong', x: 710, y: 615, isEmperor: true, emperorId: 'zhezong', desc: '神宗第六子，无子早逝。' },
      { id: 'huizong', name: '宋徽宗 赵佶', label: '第8帝 · 1100–1126', branch: 'taizong', x: 925, y: 615, isEmperor: true, emperorId: 'huizong', desc: '神宗第十一子，向太后拥立，靖康前内禅。' },
      { id: 'qinzong', name: '宋钦宗 赵桓', label: '第9帝 · 1126–1127', branch: 'taizong', x: 1030, y: 710, isEmperor: true, emperorId: 'qinzong', desc: '徽宗长子，靖康之变被俘北狩，北宋覆亡。' },
      { id: 'gaozong', name: '宋高宗 赵构', label: '第10帝 · 1127–1162', branch: 'taizong', x: 785, y: 710, isEmperor: true, emperorId: 'gaozong', desc: '徽宗第九子，建立南宋。因独子早夭且丧失生育能力，决意选太祖后裔继统。' },

      // 太祖系潜伏与回归（左支：赵德芳 -> 孝宗 -> 光宗 -> 宁宗；赵德昭 -> 理宗 -> 度宗 -> 恭端末）
      { id: 'st-defang', name: '秦王 赵德芳', label: '太祖四子', branch: 'taizu-bridge', x: 350, y: 245, isEmperor: false, desc: '太祖第四子，历经六代潜居秀州（嘉兴），孕育南宋孝宗一脉。' },
      { id: 'st-dezhao', name: '燕王 赵德昭', label: '太祖次子', branch: 'taizu-bridge', x: 155, y: 245, isEmperor: false, desc: '太祖次子，979年受太宗斥责自刎，其十世孙赵昀后承大统为理宗。' },

      { id: 'st-zicheng', name: '秀安僖王 赵子偁', label: '太祖六世孙（孝宗生父）', branch: 'taizu-bridge', x: 350, y: 495, isEmperor: false, desc: '赵德芳五世孙，其子赵伯琮入宫养于高宗膝下，赐名昚。' },
      { id: 'st-xilu', name: '荣文恭王 赵希瓐', label: '太祖九世孙（理宗生父）', branch: 'taizu-bridge', x: 155, y: 495, isEmperor: false, desc: '赵德昭八世孙，家道一度寒微，其子赵昀得史弥远拥立为理宗。' },

      { id: 'xiaozong', name: '宋孝宗 赵昚', label: '第11帝 · 1162–1189', branch: 'taizu', x: 385, y: 710, isEmperor: true, emperorId: 'xiaozong', desc: '太祖七世孙！1162年受高宗禅位，皇位睽违186年后重归太祖系，开创乾淳之治。' },
      { id: 'guangzong', name: '宋光宗 赵惇', label: '第12帝 · 1189–1194', branch: 'taizu', x: 385, y: 805, isEmperor: true, emperorId: 'guangzong', desc: '孝宗第三子，绍熙内禅被迫退位。' },
      { id: 'ningzong', name: '宋宁宗 赵扩', label: '第13帝 · 1194–1224', branch: 'taizu', x: 385, y: 895, isEmperor: true, emperorId: 'ningzong', desc: '光宗次子，诸子皆夭，去世后由史弥远拥立同出太祖系的赵昀。' },

      { id: 'lizong', name: '宋理宗 赵昀', label: '第14帝 · 1224–1264', branch: 'taizu', x: 155, y: 895, isEmperor: true, emperorId: 'lizong', desc: '太祖十世孙，越支入继宁宗，在位40年，尊崇程朱理学。' },
      { id: 'st-yurui', name: '荣王 赵与芮', label: '理宗胞弟（度宗生父）', branch: 'taizu-bridge', x: 310, y: 985, isEmperor: false, desc: '理宗之弟，长子赵禥过继于理宗为皇太子。' },
      { id: 'duzong', name: '宋度宗 赵禥', label: '第15帝 · 1264–1274', branch: 'taizu', x: 155, y: 985, isEmperor: true, emperorId: 'duzong', desc: '理宗侄子过继继位，襄樊陷落后忧惊崩逝。' },

      { id: 'duanzong', name: '宋端宗 赵昰', label: '第17帝 · 1276–1278', branch: 'taizu', x: 75, y: 1085, isEmperor: true, emperorId: 'duanzong', desc: '度宗长子，福州流亡登基。' },
      { id: 'gongdi', name: '宋恭帝 赵㬎', label: '第16帝 · 1274–1276', branch: 'taizu', x: 225, y: 1085, isEmperor: true, emperorId: 'gongdi', desc: '度宗次子，1276年临安出降元军。' },
      { id: 'modi', name: '宋末帝 赵昺', label: '第18帝 · 1278–1279', branch: 'taizu', x: 375, y: 1085, isEmperor: true, emperorId: 'modi', desc: '度宗少子，1279年崖山海战殉国，大宋终结。' }
    ],
    links: [
      { source: 'st-hongyin', target: 'taizu', type: 'father-son', label: '父子' },
      { source: 'st-hongyin', target: 'taizong', type: 'father-son', label: '父子' },
      { source: 'taizu', target: 'taizong', type: 'special', label: '金匮之盟 · 烛影斧声（兄终弟及）' },
      { source: 'taizu', target: 'st-dezhao', type: 'father-son', label: '父子' },
      { source: 'taizu', target: 'st-defang', type: 'father-son', label: '父子' },
      { source: 'st-dezhao', target: 'st-xilu', type: 'lineage', label: '八世绵延' },
      { source: 'st-defang', target: 'st-zicheng', type: 'lineage', label: '五世绵延' },
      { source: 'st-xilu', target: 'lizong', type: 'father-son', label: '生父' },
      { source: 'st-zicheng', target: 'xiaozong', type: 'father-son', label: '生父' },

      { source: 'taizong', target: 'zhenzong', type: 'father-son', label: '父子' },
      { source: 'taizong', target: 'st-yuanfen', type: 'father-son', label: '父子' },
      { source: 'st-yuanfen', target: 'st-yunrang', type: 'father-son', label: '父子' },
      { source: 'st-yunrang', target: 'yingzong', type: 'father-son', label: '生父' },
      { source: 'zhenzong', target: 'renzong', type: 'father-son', label: '父子' },
      { source: 'renzong', target: 'yingzong', type: 'adopt', label: '宗室过继' },
      { source: 'yingzong', target: 'shenzong', type: 'father-son', label: '父子' },
      { source: 'shenzong', target: 'zhezong', type: 'father-son', label: '父子' },
      { source: 'shenzong', target: 'huizong', type: 'father-son', label: '父子' },
      { source: 'zhezong', target: 'huizong', type: 'brother', label: '兄终弟及' },
      { source: 'huizong', target: 'qinzong', type: 'father-son', label: '父禅子受' },
      { source: 'huizong', target: 'gaozong', type: 'father-son', label: '父子（南渡续统）' },

      { source: 'gaozong', target: 'xiaozong', type: 'special-return', label: '1162 禅位 · 皇位重归太祖系' },
      { source: 'xiaozong', target: 'guangzong', type: 'father-son', label: '父禅子受' },
      { source: 'guangzong', target: 'ningzong', type: 'father-son', label: '绍熙内禅' },
      { source: 'ningzong', target: 'lizong', type: 'adopt', label: '史弥远废济王改立' },
      { source: 'lizong', target: 'duzong', type: 'adopt', label: '叔死侄继（过继）' },
      { source: 'st-yurui', target: 'duzong', type: 'father-son', label: '生父' },
      { source: 'duzong', target: 'gongdi', type: 'father-son', label: '父子' },
      { source: 'duzong', target: 'duanzong', type: 'father-son', label: '父子' },
      { source: 'duzong', target: 'modi', type: 'father-son', label: '父子' },
      { source: 'gongdi', target: 'duanzong', type: 'brother', label: '临安陷后兄立' },
      { source: 'duanzong', target: 'modi', type: 'brother', label: '兄终弟及（崖山殉国）' }
    ]
  };

  // 5. 北宋 vs 南宋 对比与雷达图数据
  SongData.DYNASTY_COMPARISON = {
    radarIndicators: [
      { name: '疆域广度', max: 100 },
      { name: '经济重心南移度', max: 100 },
      { name: '外部军事压力', max: 100 },
      { name: '文治与科技繁荣', max: 100 },
      { name: '权臣干政程度', max: 100 },
      { name: '中央集权稳固度', max: 100 }
    ],
    northernValues: [78, 65, 76, 95, 48, 86],
    southernValues: [45, 96, 95, 92, 85, 68],
    cards: [
      {
        title: '北宋 · 汴京时代',
        years: '960 – 1127（167 年）',
        badge: '太祖建统 · 文治极盛',
        metrics: [
          { label: '传世帝王', value: '9 帝' },
          { label: '平均在位', value: '18.6 年' },
          { label: '核心都城', value: '东京汴京' }
        ],
        points: [
          '疆域覆盖华北、中原与江南，惟失燕云十六州，国防缺乏长城险阻。',
          '主要对手为辽（澶渊之盟对峙）与西夏，末期误签海上之盟引金入室。',
          '「仁宗盛治」至「熙宁变法」期间，活字印刷、指南针、唐宋散文与宋词群体井喷。',
          '政治主线为「重文抑武」与「新旧党争」，皇权相对稳固，末期方出现蔡京六贼专权。'
        ]
      },
      {
        title: '南宋 · 临安时代',
        years: '1127 – 1279（152 年）',
        badge: '偏安江南 · 抗战悲歌',
        metrics: [
          { label: '传世帝王', value: '9 帝' },
          { label: '平均在位', value: '16.9 年' },
          { label: '核心都城', value: '行在临安' }
        ],
        points: [
          '以淮水—大散关一线守住半壁江山，经济重心彻底南移，市舶外贸与工商赋税极盛。',
          '先抗金（岳飞、韩世忠、采石矶），后抗蒙元四十五年（孟珙、钓鱼城、襄樊、崖山）。',
          '「乾淳之治」成就朱熹理学与辛弃疾、陆游爱国诗词高峰，但战和之争贯串始终。',
          '政治长期陷入秦桧、韩侂胄、史弥远、贾似道四大权相交替专政，最终亡于元军。'
        ]
      }
    ]
  };

  // 6. 跨政权重大外交与军事联动事件（补充与统一标签）
  SongData.CROSS_REGIME_EVENTS = [
    {
      id: 'cr-979-gaoliang',
      year: 979,
      title: '高梁河之战（宋太宗北伐遇挫）',
      type: '军事外交',
      isTurningPoint: true,
      regimePair: ['宋', '辽'],
      regimes: ['northern', 'liao'],
      emperorId: 'taizong',
      emperorLabel: '宋太宗 赵光义 / 辽景宗 耶律贤',
      summary: '宋灭北汉后乘胜围攻幽州，辽将耶律休哥驰援大破宋军，确立辽守幽云、宋转守势的长期格局。',
      detail: '此后986年宋朝再次发动雍熙北伐仍败于岐沟关与陈家谷，北宋放弃大规模武力收复燕云的企图。'
    },
    {
      id: 'cr-1004-chanyuan',
      year: 1004,
      title: '澶渊之盟（宋辽百年和平奠基）',
      type: '王朝转折',
      isTurningPoint: true,
      regimePair: ['宋', '辽'],
      regimes: ['northern', 'liao'],
      emperorId: 'zhenzong',
      emperorLabel: '宋真宗 赵恒 / 辽圣宗 耶律隆绪',
      summary: '萧太后与辽圣宗南下至澶州，寇准力劝宋真宗亲征，双方订约互为兄弟之邦，宋年输辽岁币三十万。',
      detail: '辽宋保持了长达118年（1004–1122）的大体和平与雄州、霸州等榷场边贸，深刻推动北宋南方经济崛起与辽朝汉化。'
    },
    {
      id: 'cr-1044-qingli-hequ',
      year: 1044,
      title: '庆历和议与河曲之战（三足鼎立确立）',
      type: '王朝转折',
      isTurningPoint: true,
      regimePair: ['宋', '西夏', '辽'],
      regimes: ['northern', 'xixia', 'liao'],
      emperorId: 'xixia-jingzong',
      emperorLabel: '宋仁宗 / 夏景宗 李元昊 / 辽兴宗',
      summary: '李元昊先迫北宋订立庆历和议换取银绢茶二十五万五千岁赐，旋即于十月河曲大败辽兴宗十万亲征大军。',
      detail: '宋、辽、夏三方边界与外交三角均势正式定型，西北维持数十年相对制衡。'
    },
    {
      id: 'cr-1115-hubudagang',
      year: 1115,
      title: '护步达冈之战（金兴辽衰大拐点）',
      type: '王朝转折',
      isTurningPoint: true,
      regimePair: ['辽', '金'],
      regimes: ['liao', 'jin'],
      emperorId: 'jin-taizu',
      emperorLabel: '金太祖 完颜阿骨打 / 辽天祚帝',
      summary: '完颜阿骨打以二万女真骑兵击溃辽天祚帝号称七十万主力军，辽朝军事威望瞬间瓦解。',
      detail: '直接诱发北宋君臣产生联金收复燕云十六州的「海上之盟」构想。'
    },
    {
      id: 'cr-1120-haishang',
      year: 1120,
      title: '海上之盟（宋金夹击辽国）',
      type: '王朝转折',
      isTurningPoint: true,
      regimePair: ['宋', '金', '辽'],
      regimes: ['northern', 'jin', 'liao'],
      emperorId: 'huizong',
      emperorLabel: '宋徽宗 / 金太祖 / 辽天祚帝',
      summary: '宋徽宗背弃澶渊百年盟约渡海与金结盟攻辽，结果宋军攻燕惨败暴露虚弱，金灭辽后旋即南侵灭北宋。',
      detail: '东亚国际秩序由「宋辽夏均势」剧变为「金朝南下压顶」。'
    },
    {
      id: 'cr-1124-xiajin',
      year: 1124,
      title: '夏崇宗背辽附金（西北格局洗牌）',
      type: '军事外交',
      isTurningPoint: false,
      regimePair: ['西夏', '金', '辽'],
      regimes: ['xixia', 'jin', 'liao'],
      emperorId: 'xixia-chongzong',
      emperorLabel: '夏崇宗 李乾顺 / 金太宗 完颜晟',
      summary: '西夏见辽势已去，果断向金国称臣受封并掠占北宋西北故地，开启金夏近九十年和平宗藩关系。',
      detail: '金朝自此无后顾之忧，全力南下制造靖康之变。'
    },
    {
      id: 'cr-1127-jingkang',
      year: 1127,
      title: '靖康之变（金灭北宋·宋室南渡）',
      type: '王朝转折',
      isTurningPoint: true,
      regimePair: ['宋', '金'],
      regimes: ['northern', 'southern', 'jin'],
      emperorId: 'qinzong',
      emperorLabel: '宋钦宗 / 金太宗 / 宋高宗',
      summary: '金军完颜宗翰、宗望破汴京掳徽钦二帝北狩，北宋亡；康王赵构即位于应天府开启南宋152年。',
      detail: '两宋与金朝由此进入长达百年南北分裂对峙，汉文化政治经济中心彻底南移。'
    },
    {
      id: 'cr-1141-shaoxing',
      year: 1141,
      title: '绍兴和议（宋金划淮分治）',
      type: '王朝转折',
      isTurningPoint: true,
      regimePair: ['宋', '金'],
      regimes: ['southern', 'jin'],
      emperorId: 'gaozong',
      emperorLabel: '宋高宗 赵构 / 金熙宗 完颜亶',
      summary: '岳飞北伐受阻遇害后，宋金划淮水—大散关为界，南宋向金称臣并年贡银绢各二十五万。',
      detail: '南宋与金朝各自巩固偏安与汉化政权，江南迎来恢复期。'
    },
    {
      id: 'cr-1161-caishi',
      year: 1161,
      title: '采石矶之战与唐岛湾海战',
      type: '军事外交',
      isTurningPoint: true,
      regimePair: ['宋', '金'],
      regimes: ['southern', 'jin'],
      emperorId: 'jin-hailing',
      emperorLabel: '海陵王 完颜亮 / 宋高宗 赵构',
      summary: '完颜亮率六十万大军南侵，被虞允文与李宝分别于长江采石矶、东海唐岛湾大破，金军瓜洲兵变弑完颜亮。',
      detail: '彻底粉碎金国灭亡南宋企图，金世宗继位后转向「大定之治」。'
    },
    {
      id: 'cr-1164-longxing',
      year: 1164,
      title: '隆兴和议（从君臣改为叔侄之邦）',
      type: '军事外交',
      isTurningPoint: false,
      regimePair: ['宋', '金'],
      regimes: ['southern', 'jin'],
      emperorId: 'xiaozong',
      emperorLabel: '宋孝宗 赵昚 / 金世宗 完颜雍',
      summary: '宋孝宗隆兴北伐受挫于符离后，两位明君达成改「君臣」为「叔侄」的和议，缔造乾淳之治与大定之治四十年和平。',
      detail: '南北文化商贸大通，是宋金共存史上最稳定繁荣的时期。'
    },
    {
      id: 'cr-1208-jiading',
      year: 1208,
      title: '嘉定和议（韩侂胄函首送金）',
      type: '军事外交',
      isTurningPoint: false,
      regimePair: ['宋', '金'],
      regimes: ['southern', 'jin'],
      emperorId: 'ningzong',
      emperorLabel: '宋宁宗 赵扩 / 金章宗 完颜璟',
      summary: '南宋开禧北伐溃败后，史弥远刺杀韩侂胄送首于金，双方改为「伯侄之国」，岁币增至银绢各三十万。',
      detail: '同时大漠蒙古铁骑即将南下，金国最后的外交胜利旋即转为存亡保卫战。'
    },
    {
      id: 'cr-1220-songxia-gongzhou',
      year: 1220,
      title: '宋夏合击金国巩州（三方耗竭）',
      type: '军事外交',
      isTurningPoint: false,
      regimePair: ['宋', '西夏', '金'],
      regimes: ['southern', 'xixia', 'jin'],
      emperorId: 'xixia-shenzong',
      emperorLabel: '夏神宗 / 宋宁宗 / 金宣宗',
      summary: '金宣宗南迁汴京后四面攻宋，南宋四川安丙与附蒙攻金的夏神宗李遵顼相约会攻金巩州，终不克退兵。',
      detail: '宋、夏、金三方内耗惨重，仅数年后西夏即在1227年被蒙古灭亡。'
    },
    {
      id: 'cr-1234-caizhou',
      year: 1234,
      title: '端平灭金 · 蔡州城破（宋蒙联军灭金）',
      type: '王朝转折',
      isTurningPoint: true,
      regimePair: ['宋', '金'],
      regimes: ['southern', 'jin'],
      emperorId: 'lizong',
      emperorLabel: '宋理宗 / 金哀宗 完颜守绪 / 金末帝',
      summary: '孟珙率宋军联合蒙古军攻破蔡州，金哀宗传位完颜承麟后自缢殉国，金亡。随即宋理宗发动端平入洛引发宋蒙全面血战。',
      detail: '「大元灭金，次必及宋」，宋朝虽雪靖康之耻却直面蒙古铁骑四十五年灭国攻势。'
    }
  ];

  // 7. 跨政权博弈图谱（模块三「跨政权博弈」Tab专用核心关系网）
  SongData.CROSS_REGIME_NETWORK = {
    nodes: [
      { id: 'cr-taizong', name: '赵光义', title: '宋太宗', role: 'emperor', roleLabel: '北宋皇帝', years: '939–997', bio: '亲征灭北汉后两度北伐幽云，于高梁河与岐沟关败于辽军。', emperorRef: 'taizong' },
      { id: 'cr-zhenzong', name: '赵恒', title: '宋真宗', role: 'emperor', roleLabel: '北宋皇帝', years: '968–1022', bio: '在寇准力劝下渡河亲征澶州，与辽签澶渊之盟。', emperorRef: 'zhenzong' },
      { id: 'cr-kouzhun', name: '寇准', title: '北宋名相', role: 'civil', roleLabel: '宋朝名臣', years: '961–1023', bio: '力排众议请真宗亲征，直接促成宋辽百年和平之澶渊之盟。' },
      { id: 'cr-xiaochuo', name: '萧绰', title: '辽承天太后', role: 'empress', roleLabel: '辽朝太后', years: '953–1009', bio: '摄政率军挫败宋雍熙北伐，亲临澶州达成澶渊之盟。' },
      { id: 'cr-yelvxiuge', name: '耶律休哥', title: '辽代第一名将', role: 'general', roleLabel: '辽朝名将', years: '？–998', bio: '高梁河、岐沟关大败宋太宗北伐军，镇守幽州。' },
      { id: 'cr-yelvlongxu', name: '耶律隆绪', title: '辽圣宗', role: 'emperor', roleLabel: '辽朝皇帝', years: '972–1031', bio: '与宋真宗签澶渊之盟，奠定辽朝极盛时代。', emperorRef: 'liao-shengzong' },
      { id: 'cr-renzong', name: '赵祯', title: '宋仁宗', role: 'emperor', roleLabel: '北宋皇帝', years: '1010–1063', bio: '面对西夏与辽双重压力，签庆历和议并推行庆历新政。', emperorRef: 'renzong' },
      { id: 'cr-fanzhongyan', name: '范仲淹', title: '宋朝名臣/经略使', role: 'civil', roleLabel: '宋朝名臣', years: '989–1052', bio: '镇守西北筑大顺城稳住宋夏战线，迫使李元昊议和。' },
      { id: 'cr-liyuanhao', name: '李元昊', title: '夏景宗', role: 'emperor', roleLabel: '西夏皇帝', years: '1003–1048', bio: '建西夏称帝，三败宋军订庆历和议，并于河曲大败辽兴宗。', emperorRef: 'xixia-jingzong' },
      { id: 'cr-huizong', name: '赵佶', title: '宋徽宗', role: 'emperor', roleLabel: '北宋皇帝', years: '1082–1135', bio: '背弃澶渊之盟与金签海上之盟攻辽，终酿靖康之祸被俘。', emperorRef: 'huizong' },
      { id: 'cr-tianzuo', name: '耶律延禧', title: '辽天祚帝', role: 'emperor', roleLabel: '辽朝末帝', years: '1075–1128', bio: '遭金宋海上之盟夹击，护步达冈惨败后被金军俘虏亡国。', emperorRef: 'liao-tianzuo' },
      { id: 'cr-aguda', name: '完颜阿骨打', title: '金太祖', role: 'emperor', roleLabel: '金朝皇帝', years: '1068–1123', bio: '起兵反辽护步达冈大捷，与宋徽宗订立海上之盟。', emperorRef: 'jin-taizu' },
      { id: 'cr-liqianshun', name: '李乾顺', title: '夏崇宗', role: 'emperor', roleLabel: '西夏皇帝', years: '1083–1139', bio: '1124年叛辽附金，趁靖康之变掠占宋朝河西关陕要地。', emperorRef: 'xixia-chongzong' },
      { id: 'cr-wuqimai', name: '完颜晟', title: '金太宗', role: 'emperor', roleLabel: '金朝皇帝', years: '1075–1135', bio: '灭辽灭北宋，1127年制造靖康之变掳走徽钦二帝。', emperorRef: 'jin-taizong' },
      { id: 'cr-zongbi', name: '完颜宗弼', title: '金兀术', role: 'general', roleLabel: '金朝名将', years: '？–1148', bio: '渡江追击宋高宗，黄天荡战韩世忠、郾城败于岳飞，促成绍兴和议。' },
      { id: 'cr-gaozong', name: '赵构', title: '宋高宗', role: 'emperor', roleLabel: '南宋皇帝', years: '1107–1187', bio: '建立南宋，冤杀岳飞后与金订立绍兴和议偏安江南。', emperorRef: 'gaozong' },
      { id: 'cr-yuefei', name: '岳飞', title: '南宋抗金名将', role: 'general', roleLabel: '宋朝名将', years: '1103–1142', bio: '郾城、朱仙镇大破金兀术，誓言直捣黄龙终被十二金牌召回遇害。' },
      { id: 'cr-qinhui', name: '秦桧', title: '南宋主和权相', role: 'villain', roleLabel: '宋朝权臣', years: '1090–1155', bio: '代表南宋与金熙宗、完颜宗弼达成绍兴和议，构陷岳飞。' },
      { id: 'cr-hailing', name: '完颜亮', title: '海陵王', role: 'emperor', roleLabel: '金朝皇帝', years: '1122–1161', bio: '迁都中都后亲率六十万大军南侵，采石矶惨败于虞允文。', emperorRef: 'jin-hailing' },
      { id: 'cr-yuyunwen', name: '虞允文', title: '采石大捷儒帅', role: 'civil', roleLabel: '宋朝名臣', years: '1110–1174', bio: '以文臣督师于采石矶击溃完颜亮大军，保住南宋江南半壁。' },
      { id: 'cr-xiaozong', name: '赵昚', title: '宋孝宗', role: 'emperor', roleLabel: '南宋皇帝', years: '1127–1194', bio: '隆兴北伐后与金世宗订立隆兴和议（改叔侄之国），开创乾淳之治。', emperorRef: 'xiaozong' },
      { id: 'cr-jinshizong', name: '完颜雍', title: '金世宗', role: 'emperor', roleLabel: '金朝皇帝', years: '1123–1189', bio: '与宋孝宗共创南北四十年和平，并拒绝任得敬分裂西夏。', emperorRef: 'jin-shizong' },
      { id: 'cr-lizong', name: '赵昀', title: '宋理宗', role: 'emperor', roleLabel: '南宋皇帝', years: '1205–1264', bio: '联蒙灭金雪靖康之耻，随即端平入洛开启宋蒙血战。', emperorRef: 'lizong' },
      { id: 'cr-menggong', name: '孟珙', title: '南宋名将', role: 'general', roleLabel: '宋朝名将', years: '1195–1246', bio: '率宋军联合蒙古军攻破蔡州灭亡金朝，后长期抗蒙稳守荆襄。' },
      { id: 'cr-aizong', name: '完颜守绪', title: '金哀宗', role: 'emperor', roleLabel: '金朝末主', years: '1198–1234', bio: '曾致书南宋警示唇亡齿寒，蔡州城破禅位完颜承麟后自缢殉国。', emperorRef: 'jin-aizong' }
    ],
    links: [
      { source: 'cr-taizong', target: 'cr-yelvxiuge', label: '高梁河/岐沟关决战', desc: '宋太宗两度北伐幽云，皆被辽名将耶律休哥大破。' },
      { source: 'cr-taizong', target: 'cr-xiaochuo', label: '南北交锋', desc: '萧太后摄政期间挫败宋雍熙北伐，扭转宋辽攻守态势。' },
      { source: 'cr-zhenzong', target: 'cr-yelvlongxu', label: '澶渊之盟（兄弟之邦）', desc: '1004年宋真宗与辽圣宗结盟，开启宋辽118年和平共存。' },
      { source: 'cr-kouzhun', target: 'cr-xiaochuo', label: '澶州外交博弈', desc: '寇准力劝亲征迫使失去主帅萧挞凛的萧太后接受议和。' },
      { source: 'cr-renzong', target: 'cr-liyuanhao', label: '庆历和议', desc: '三败于夏后，宋仁宗以岁赐二十五万五千换取李元昊去帝号称臣。' },
      { source: 'cr-fanzhongyan', target: 'cr-liyuanhao', label: '西北攻防', desc: '范仲淹稳固延州、环庆防线，成功遏制李元昊东进步伐。' },
      { source: 'cr-yelvlongxu', target: 'cr-liyuanhao', label: '辽夏对峙', desc: '李元昊建国后于1044年河曲之战挫败辽兴宗（圣宗之子）亲征。' },
      { source: 'cr-huizong', target: 'cr-aguda', label: '海上之盟', desc: '宋徽宗渡海联金攻辽，引狼入室反酿北宋亡国之祸。' },
      { source: 'cr-aguda', target: 'cr-tianzuo', label: '护步达冈灭辽', desc: '阿骨打以二万女真骑兵击溃天祚帝七十万辽军，奠定金国霸业。' },
      { source: 'cr-liqianshun', target: 'cr-wuqimai', label: '叛辽附金', desc: '1124年夏崇宗称臣金太宗，乘金灭北宋之机夺取宋西北重镇。' },
      { source: 'cr-huizong', target: 'cr-wuqimai', label: '靖康之变', desc: '金太宗灭辽后发兵破汴京，俘虏宋徽宗与宋钦宗北狩。' },
      { source: 'cr-yuefei', target: 'cr-zongbi', label: '郾城·朱仙镇对决', desc: '岳飞大破金兀术铁浮屠与拐子马，险些收复汴京。' },
      { source: 'cr-gaozong', target: 'cr-zongbi', label: '绍兴和议', desc: '宋高宗与秦桧召杀岳飞，向金划淮水为界称臣纳币。' },
      { source: 'cr-qinhui', target: 'cr-zongbi', label: '暗通议和', desc: '秦桧配合完颜宗弼清除主战派岳飞，达成二十年偏安协议。' },
      { source: 'cr-hailing', target: 'cr-yuyunwen', label: '采石矶决战', desc: '1161年虞允文临危督师大破完颜亮渡江大军，挽救南宋危局。' },
      { source: 'cr-xiaozong', target: 'cr-jinshizong', label: '隆兴和议（叔侄之国）', desc: '1164年宋金两位盛世明君重订和约，实现四十年和平。' },
      { source: 'cr-lizong', target: 'cr-aizong', label: '拒绝唇齿之请', desc: '金哀宗恳请联宋抗蒙，理宗雪耻心切决意联蒙灭金。' },
      { source: 'cr-menggong', target: 'cr-aizong', label: '蔡州灭金之役', desc: '1234年孟珙率宋军配合蒙军破蔡州，金哀宗自缢，金朝覆亡。' }
    ]
  };

  // 8. 宋辽夏金四政权宏观对比数据（模块五数据洞察看板新增）
  SongData.FOUR_REGIMES_COMPARISON = {
    regimes: [
      {
        name: '两宋（北宋+南宋）',
        shortName: '两宋',
        span: '960–1279',
        years: 319,
        emperors: 18,
        avgReign: 17.7,
        color: '#3D5A58',
        capital: '汴京 → 临安',
        system: '重文抑武 · 科举官僚制 · 二府三司 / 三省六部',
        economy: '农耕与商品经济巅峰，纸币交子、市舶外贸与四大发明',
        fallReason: '北宋亡于外战积弱与海上之盟失策（1127）；南宋亡于权相专权与元军全面南下（1279崖山）'
      },
      {
        name: '辽（契丹）',
        shortName: '辽朝',
        span: '916–1125',
        years: 209,
        emperors: 9,
        avgReign: 23.2,
        color: '#4A6572',
        capital: '上京临潢府（五京制）',
        system: '南北面官制（「以国制治契丹，以汉制待汉人」）、四时捺钵制',
        economy: '草原游牧与幽云农耕并重，榷场贸易与岁币收入丰厚',
        fallReason: '道宗朝宗室冤狱自毁储君，天祚帝昏庸压迫女真，1125年亡于金宋夹击（耶律大石西建西辽）'
      },
      {
        name: '西夏（党项）',
        shortName: '西夏',
        span: '1038–1227',
        years: 189,
        emperors: 10,
        avgReign: 18.9,
        color: '#A67C52',
        capital: '兴庆府（中兴府）',
        system: '番汉官制并行 · 西夏文与《天盛律令》 · 十二监军司兵制',
        economy: '河套绿洲灌溉农牧业 + 丝绸之路中西转运贸易枢纽',
        fallReason: '长期母党外戚干政、后期附蒙攻金十年血耗国本，1227年亡于成吉思汗毁灭性灭国之战'
      },
      {
        name: '金（女真）',
        shortName: '金朝',
        span: '1115–1234',
        years: 119,
        emperors: 10,
        avgReign: 11.9,
        color: '#8C5A3C',
        capital: '上京 → 中都 → 汴京 → 蔡州',
        system: '猛安谋克兵农合一制 → 汉化三省六部制与《泰和律》',
        economy: '从渔猎部落跃迁入主中原农耕与北方城市商业（交钞发行）',
        fallReason: '猛安谋克迁入中原后迅速腐化，野狐岭惨败于蒙古且宣宗三面树敌，1234年蔡州亡于宋蒙联军'
      }
    ]
  };
})(window);
