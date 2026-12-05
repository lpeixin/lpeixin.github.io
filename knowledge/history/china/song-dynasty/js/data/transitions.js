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
})(window);
