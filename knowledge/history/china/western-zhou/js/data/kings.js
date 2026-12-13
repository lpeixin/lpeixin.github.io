/**
 * 西周王室世系与共和行政完整档案数据
 * 涵盖：周文王（奠基者）+ 西周十二王（武王至幽王）+ 共和行政
 * 纪年考据说明：
 * - 公元前841年（共和元年）及以后为《史记·十二诸侯年表》确切纪年；
 * - 前841年以前（文王至厉王）采用夏商周断代工程及学界通行推算纪年（标注“约”）。
 */
(function (global) {
  'use strict';

  const WZ = (global.WESTERN_ZHOU_DATA = global.WESTERN_ZHOU_DATA || {});

  WZ.chronologyMeta = {
    exactStartYear: -841,
    dynastyStart: -1046,
    dynastyEnd: -771,
    durationYears: 275,
    note:
      '公元前841年（共和元年）是中国历史有连续确切纪年之始；此前文、武、成、康至厉王在位起讫参考“夏商周断代工程”推算并兼顾《竹书纪年》《史记》异说。'
  };

  WZ.stages = [
    {
      id: 'founding',
      name: '克商奠基与分封定鼎',
      span: '约前1056—前1021',
      badge: '第一阶段',
      desc: '文王受命、武王克商、周公摄政平定三监之乱并营建东都洛邑，构建起“封建亲戚，以蕃屏周”的西周初期政治骨架。'
    },
    {
      id: 'prosperity',
      name: '成康之治与礼乐极盛',
      span: '约前1020—前977',
      badge: '第二阶段',
      desc: '成康之际刑措四十余年不用，青铜礼乐与井田宗法臻于成熟；至昭王三征荆楚、丧师汉水，盛世遂成由盛转衰的转折点。'
    },
    {
      id: 'transition',
      name: '穆共中兴与王室渐微',
      span: '约前976—前878',
      badge: '第三阶段',
      desc: '穆王制《吕刑》并西巡犬戎、共王时期册命金文繁盛；然懿、孝、夷三代王室渐衰，出现“下堂见诸侯”之礼崩先声。'
    },
    {
      id: 'crisis_end',
      name: '国人暴动、共和宣幽',
      span: '约前877—前771',
      badge: '第四阶段',
      desc: '厉王专利监谤致前841年国人暴动、共和行政十四载；宣王一度中兴复归疲敝，幽王废嫡失信，终致犬戎破镐京、平王东迁。'
    }
  ];

  WZ.kings = [
    {
      id: 'king-wen',
      order: 0,
      eraLabel: '奠基者',
      name: '周文王',
      personalName: '姬昌',
      title: '西伯 · 追尊文王',
      stage: 'founding',
      stageLabel: '奠基期',
      reignStart: -1099,
      reignEnd: -1050,
      reignYears: 50,
      reignDisplay: '约前1099—前1050（约50年）',
      isExactChronology: false,
      capital: '岐周 → 丰邑（今陕西西安长安区西）',
      succession: '季历之子，承周族首领位，殷帝辛封为西伯',
      powerScore: 76,
      metrics: { authority: 78, territory: 68, ritual: 86, economy: 80 },
      bronzeEvidence: '《诗经·大雅·文王》、周原甲骨及后世《墙盘》《豳公盨》追颂铭文',
      majorPolicies: [
        '“裕民”与德政：笃仁敬老、礼下贤士，延揽姜尚、太颠、散宜生等辅政。',
        '羑里演《周易》：被纣囚于羑里，推演六十四卦，奠定周人忧患哲学。',
        '伐密须、灭崇侯虎、迁都丰邑，形成“三分天下有其二”之大势。'
      ],
      turningPoint: '“受命称王”改元并东进迁丰，完成周人从渭水西陲向关中腹心及东进灭商的战略蓄势。',
      summary:
        '周文王姬昌是西周王朝的真正奠基人。他在商末内乱之际内修礼政、礼贤下士，推行“平田制禄、省刑薄赋”之策吸引四方归附；外交上联姻虞芮、征伐犬戎与崇国，迁都丰水西岸，为子周武王东出牧野灭商打下决定性基础。',
      quote: '“周虽旧邦，其命维新。” ——《诗经·大雅·文王》',
      relatedEventIds: ['evt-wen-feng'],
      relatedCharacterIds: ['char-wen', 'char-wu', 'char-jiang', 'char-zhougong', 'char-shaogong']
    },
    {
      id: 'king-wu',
      order: 1,
      eraLabel: '第一王',
      name: '周武王',
      personalName: '姬发',
      title: '天子 · 开国之君',
      stage: 'founding',
      stageLabel: '开国定鼎',
      reignStart: -1046,
      reignEnd: -1043,
      reignYears: 4,
      reignDisplay: '约前1046—前1043（约4年）',
      isExactChronology: false,
      capital: '镐京（宗周，今陕西西安长安区沣水东岸）',
      succession: '文王次子（伯邑考早卒，发立为太子继王位）',
      powerScore: 86,
      metrics: { authority: 85, territory: 82, ritual: 80, economy: 84 },
      bronzeEvidence: '《利簋》（1976年陕西临潼出土）铭：“武王征商，唯甲子朝，岁鼎，克昏夙有商。”',
      majorPolicies: [
        '前1048年孟津观兵会诸侯八百，前1046年率联军于牧野决战灭商。',
        '迁都镐京，确立宗周为政治中心，同时开始规划洛邑营建。',
        '初行分封：封商纣子武庚于殷，设“三监”监之；封太公于齐、周公于鲁、召公于燕。'
      ],
      turningPoint: '甲子日牧野克商结束了约五百五十年的商王朝，建立西周，但克商仅二三年即病逝，留下幼主与殷遗民未靖的严峻危机。',
      summary:
        '周武王姬发继承文王遗志，联合庸、蜀、羌、髳等西方部族在牧野大败商军。灭商后他采取怀柔与监控并举策略，既“反商政，政由旧”，又分封宗室功臣与先代遗裔；惜英年早逝，政局震荡遂交由周公旦应对。',
      quote: '“天乃大命文王，殪戎殷，诞受厥命。” ——《尚书·康诰》',
      relatedEventIds: ['evt-muye', 'evt-early-feudal'],
      relatedCharacterIds: ['char-wu', 'char-jiang', 'char-zhougong', 'char-shaogong', 'char-wugeng']
    },
    {
      id: 'king-cheng',
      order: 2,
      eraLabel: '第二王',
      name: '周成王',
      personalName: '姬诵',
      title: '天子 · 守成拓疆',
      stage: 'founding',
      stageLabel: '盛世奠基',
      reignStart: -1042,
      reignEnd: -1021,
      reignYears: 22,
      reignDisplay: '约前1042—前1021（约22年）',
      isExactChronology: false,
      capital: '镐京（宗周）与洛邑（成周，双都制确立）',
      succession: '武王嫡长子，年少即位，叔父周公旦摄政七年而后归政',
      powerScore: 93,
      metrics: { authority: 92, territory: 92, ritual: 98, economy: 90 },
      bronzeEvidence: '《何尊》（1963年陕西宝鸡出土）铭：“余其宅兹中国，自之乂民。”（最早“中国”一词实物见证）',
      majorPolicies: [
        '平定“三监之乱”：周公东征三年，诛管叔、武庚，放蔡叔，彻底征服淮夷、奄、薄姑等东方反周势力。',
        '营建东都成周（洛邑），迁殷顽民于此，驻“成周八师”镇抚关东。',
        '制礼作乐与大规模分封：封微子启于宋、康叔于卫、唐叔虞于晋、伯禽于鲁，确立宗法与礼乐秩序。'
      ],
      turningPoint: '东征胜利与成周营建使周王室权威真正覆盖黄河下游与江淮，西周从“关中政权”跃升为广土众民的天下共主。',
      summary:
        '周成王姬诵在周公旦、召公奭辅佐下度过政权危机。成王亲政后循礼守成，桐叶封弟立晋国，垂拱而天下治，与嗣君康王共创西周全盛之局。',
      quote: '“唯武王既克大邑商，则廷告于天，曰：余其宅兹中国，自之乂民。” ——《何尊》铭文',
      relatedEventIds: ['evt-sanjian', 'evt-luoyi', 'evt-zhoulizhi'],
      relatedCharacterIds: ['char-cheng', 'char-zhougong', 'char-shaogong', 'char-boqin', 'char-shuyu', 'char-kangshu', 'char-weizi']
    },
    {
      id: 'king-kang',
      order: 3,
      eraLabel: '第三王',
      name: '周康王',
      personalName: '姬钊',
      title: '天子 · 成康极盛',
      stage: 'prosperity',
      stageLabel: '盛世巅峰',
      reignStart: -1020,
      reignEnd: -996,
      reignYears: 25,
      reignDisplay: '约前1020—前996（约25年）',
      isExactChronology: false,
      capital: '镐京（宗周）· 洛邑（成周）',
      succession: '成王嫡长子，依《顾命》大礼在太保召公奭、毕公高辅佐下平稳即位',
      powerScore: 98,
      metrics: { authority: 97, territory: 98, ritual: 99, economy: 96 },
      bronzeEvidence: '《大盂鼎》《小盂鼎》记录康王廿三年册命南公后裔盂及廿五年两征鬼方俘获万人之史实',
      majorPolicies: [
        '行《康王之诰》，令诸侯各守封疆，安抚四方。',
        '遣孟伐鬼方，大胜而归，稳定西北边陲（《小盂鼎》详载献俘仪式）。',
        '分封与怀柔并重，社会秩序稳定，“成康之际，天下安宁，刑措四十余年不用”。'
      ],
      turningPoint: '西周国势达到最高峰：王畿巩固、诸侯驯服、北遏鬼方、南慑荆蛮，礼乐制度深入贵族社会肌理。',
      summary:
        '周康王在位期间无内乱、少苛政，农业生产与青铜铸造业达到巅峰。然而长期承平下，宗室与诸侯人口繁衍带来的封土饱和与边疆压力，也悄然为下一代埋下伏笔。',
      quote: '“故成康之际，天下安宁，刑错四十余年不用。” ——《史记·周本纪》',
      relatedEventIds: ['evt-chengkang', 'evt-guifang'],
      relatedCharacterIds: ['char-kang', 'char-shaogong', 'char-bigong', 'char-zhao']
    },
    {
      id: 'king-zhao',
      order: 4,
      eraLabel: '第四王',
      name: '周昭王',
      personalName: '姬瑕',
      title: '天子 · 南征折戟',
      stage: 'prosperity',
      stageLabel: '盛极转衰',
      reignStart: -995,
      reignEnd: -977,
      reignYears: 19,
      reignDisplay: '约前995—前977（约19年）',
      isExactChronology: false,
      capital: '镐京（宗周）',
      succession: '康王嫡长子继位',
      powerScore: 74,
      metrics: { authority: 72, territory: 78, ritual: 80, economy: 70 },
      bronzeEvidence: '《墙盘》铭：“弘鲁昭王，广能楚荆，惟南行。”《静方鼎》《过伯簋》皆记昭王南征伐楚之事',
      majorPolicies: [
        '十六年、十九年多次亲率宗周六师南征荆楚及淮汉群蛮，试图夺取江汉铜矿资源与拓土。',
        '早期南征获胜掠得铜锡战利品，但十九年大举南伐遇汉水覆师，六师尽丧。'
      ],
      turningPoint: '“昭王南征而不复”使周王室精锐六师损失惨重，诸侯对宗周武力的敬畏开始动摇，成为西周由盛转衰的显性分水岭。',
      summary:
        '周昭王并非昏庸之主，其南征旨在打通南方铜锡命脉并慑服日益坐大的楚蛮；但“六师丧于汉”及王驾溺卒（后世传为胶舟沉水，实多为军事溃败）重创王室军威，从此王道微缺。',
      quote: '“昭王之时，王道微缺。昭王南巡狩不返，卒于江上。” ——《史记·周本纪》',
      relatedEventIds: ['evt-zhao-south'],
      relatedCharacterIds: ['char-zhao', 'char-mu', 'char-xiongyi']
    },
    {
      id: 'king-mu',
      order: 5,
      eraLabel: '第五王',
      name: '周穆王',
      personalName: '姬满',
      title: '天子 · 西征制刑',
      stage: 'transition',
      stageLabel: '中兴余晖',
      reignStart: -976,
      reignEnd: -922,
      reignYears: 55,
      reignDisplay: '约前976—前922（约55年，西周最长）',
      isExactChronology: false,
      capital: '镐京 · 南郑 · 郑（东迁活动频繁）',
      succession: '昭王之子，年逾五十继位，享寿百岁以上（古史载在位五十五年）',
      powerScore: 79,
      metrics: { authority: 78, territory: 84, ritual: 82, economy: 72 },
      bronzeEvidence: '《班簋》《录伯𢦏簋》《长由盉》记穆王征伐东夷、淮夷及西域巡游、礼制册命',
      majorPolicies: [
        '整顿军制、重振武功：西征犬戎（得四白狼四白鹿归），东破徐偃王叛乱。',
        '命吕侯作《吕刑》（《尚书》），规范五刑赎刑条例，以法制弥补礼治松动。',
        '完善官僚册命制度与周王室“西六师”“成周八师”体制，但好大喜功、频繁西巡耗费国力。'
      ],
      turningPoint: '穆王西征犬戎后“荒服者不至”，反映边疆部落与周朝的宗藩关系出现裂痕；同时《吕刑》开启了以赎刑弥补礼制的财政与法制转向。',
      summary:
        '周穆王是在位最久的西周天子，文治武功颇盛，既重创徐夷、震慑西北，又在法律与册命制度上颇有建树。然其长年巡游征伐使财政疲敝，犬戎渐成西陲隐患。',
      quote: '“穆王即位，春秋已五十矣。王道衰微，穆王闵文武之道缺，乃命伯𡕪申诫太仆国之政。” ——《史记·周本纪》',
      relatedEventIds: ['evt-mu-xun', 'evt-lvxing'],
      relatedCharacterIds: ['char-mu', 'char-gong']
    },
    {
      id: 'king-gong',
      order: 6,
      eraLabel: '第六王',
      name: '周共王',
      personalName: '姬繄扈',
      title: '天子 · 守成礼制',
      stage: 'transition',
      stageLabel: '平稳守成',
      reignStart: -922,
      reignEnd: -900,
      reignYears: 23,
      reignDisplay: '约前922—前900（约23年）',
      isExactChronology: false,
      capital: '镐京（宗周）',
      succession: '穆王之子继位',
      powerScore: 72,
      metrics: { authority: 72, territory: 74, ritual: 78, economy: 68 },
      bronzeEvidence: '《史墙盘》（微氏家族史诗）、《卫盉》《五祀卫鼎》（记录土地以玉器、皮帛计价转让）',
      majorPolicies: [
        '游泾上而灭密须（康公献三女不从终灭国），维持一定王室威慑。',
        '共王时期土地转让与诉讼文书大量入铭，标志着井田制“田里不鬻”原则开始松动。'
      ],
      turningPoint: '从传世及出土金文可见，共王时代青铜礼器范式发生“西周中期变革”，土地私有化交易与贵族世袭化加速，王室可赏赐土地日趋匮乏。',
      summary:
        '周共王时代尚能维持表面的礼乐秩序与政局安定，史墙盘正铸于此时，颂扬文武至共王“七王”功德；然而王畿内部土地兼并已悄然启动。',
      quote: '“共王游于泾上，密康公从，有三女奔之。” ——《国语·周语上》',
      relatedEventIds: ['evt-gong-land'],
      relatedCharacterIds: ['char-gong', 'char-qiang', 'char-yi1']
    },
    {
      id: 'king-yi1',
      order: 7,
      eraLabel: '第七王',
      name: '周懿王',
      personalName: '姬囏',
      title: '天子 · 迁避犬丘',
      stage: 'transition',
      stageLabel: '王纲弛坠',
      reignStart: -899,
      reignEnd: -892,
      reignYears: 8,
      reignDisplay: '约前899—前892（约8年）',
      isExactChronology: false,
      capital: '犬丘（槐里，今陕西兴平东南）',
      succession: '共王之子继位',
      powerScore: 56,
      metrics: { authority: 54, territory: 60, ritual: 62, economy: 54 },
      bronzeEvidence: '《师询簋》《大克鼎》相关年代考订与《竹书纪年》“元年天再旦于郑”记录',
      majorPolicies: [
        '因戎狄内侵、关中政局不安，一度自镐京迁居犬丘。',
        '王室威信滑落，赋役不均，“王室遂衰，诗人作刺”。'
      ],
      turningPoint: '天子徙居犬丘躲避戎狄锋芒，象征宗周已无法稳固掌控西陲门户，周室第一次显露出“防守内缩”的颓势。',
      summary:
        '周懿王在位短促，史载简略却意义关键：《汉书·匈奴传》直言“懿王时，王室遂衰，戎狄交侵，暴虐中国”。此后旁支夺嫡，宗法秩序出现裂痕。',
      quote: '“懿王之时，王室遂衰，诗人作刺。” ——《史记·周本纪》',
      relatedEventIds: ['evt-yi-quanqiu'],
      relatedCharacterIds: ['char-yi1', 'char-xiao']
    },
    {
      id: 'king-xiao',
      order: 8,
      eraLabel: '第八王',
      name: '周孝王',
      personalName: '姬辟方',
      title: '天子 · 叔父继统',
      stage: 'transition',
      stageLabel: '旁支继立',
      reignStart: -891,
      reignEnd: -886,
      reignYears: 6,
      reignDisplay: '约前891—前886（约6年）',
      isExactChronology: false,
      capital: '镐京 / 犬丘',
      succession: '共王之弟、懿王叔父，破例兄终弟及夺/继王位',
      powerScore: 58,
      metrics: { authority: 56, territory: 62, ritual: 52, economy: 60 },
      bronzeEvidence: '《𤼈钟》《乖伯簋》等西周晚期前段金文',
      majorPolicies: [
        '重用养马能手非子，封其于秦邑（今甘肃清水一带）为附庸，命“续嬴氏祀，号曰秦嬴”，此即秦国建基之始。',
        '整顿西陲马政以御犬戎骑兵。'
      ],
      turningPoint: '孝王破嫡长子继统旧例以叔继侄，令宗法嫡庶原则受挫；其附庸封非子，则在西北无意间培育出日后终结周祚的秦族。',
      summary:
        '周孝王试图借扶植西陲非子养马强军以扼犬戎，显示出一定的务实眼光；但其以旁支入主大宗，死后诸侯又共立懿王太子燮，加剧了王室内部派系撕裂。',
      quote: '“孝王召使主马于汧渭之间，马大蕃息……于是孝王曰：昔伯翳为舜主畜，畜多息，故有土，赐姓嬴。今其后世亦为朕息马，朕其分土为附庸。” ——《史记·秦本纪》',
      relatedEventIds: ['evt-feizi-qin'],
      relatedCharacterIds: ['char-xiao', 'char-yi1', 'char-yi2', 'char-feizi']
    },
    {
      id: 'king-yi2',
      order: 9,
      eraLabel: '第九王',
      name: '周夷王',
      personalName: '姬燮',
      title: '天子 · 下堂见侯',
      stage: 'transition',
      stageLabel: '礼坏王微',
      reignStart: -885,
      reignEnd: -878,
      reignYears: 8,
      reignDisplay: '约前885—前878（约8年）',
      isExactChronology: false,
      capital: '镐京（宗周）',
      succession: '懿王之子，孝王崩后得诸侯拥立复位',
      powerScore: 48,
      metrics: { authority: 42, territory: 52, ritual: 44, economy: 52 },
      bronzeEvidence: '《克盨》《禹鼎》反映厉夷之际鄂侯驭方联合东夷淮夷叛周的激烈冲突',
      majorPolicies: [
        '因靠诸侯拥立登位，“始下堂而见诸侯”，废除天子南面独尊的朝觐礼仪。',
        '听信纪侯谗言，烹杀齐哀公以立威，反使齐人与东方诸侯离心。',
        '楚君熊渠兴兵伐庸、扬粤，并封三子为王，公开蔑视周王室独尊“王号”之礼。'
      ],
      turningPoint: '“下堂而见诸侯”标志天子威严的礼仪防线崩塌，诸侯敢于僭号称王、征伐兼并而不顾王命。',
      summary:
        '周夷王处宗法复位之尴尬境地，外受诸侯胁迫而降格相见，内则试图通过严惩齐哀公重建权威，结果适得其反，加速了礼崩乐坏的到来。',
      quote: '“夷王变礼，下堂而见诸侯。” ——《礼记·郊特牲》',
      relatedEventIds: ['evt-yi-ritual', 'evt-chu-king'],
      relatedCharacterIds: ['char-yi2', 'char-xiao', 'char-li']
    },
    {
      id: 'king-li',
      order: 10,
      eraLabel: '第十王',
      name: '周厉王',
      personalName: '姬胡',
      title: '天子 · 专利召乱',
      stage: 'crisis_end',
      stageLabel: '危机爆发',
      reignStart: -877,
      reignEnd: -841,
      reignYears: 37,
      reignDisplay: '约前877—前841（约37年）',
      isExactChronology: false,
      capital: '镐京 → 前841年出奔彘地（今山西霍州）',
      succession: '夷王之子继位',
      powerScore: 34,
      metrics: { authority: 36, territory: 48, ritual: 30, economy: 28 },
      bronzeEvidence: '《𤼈钟》（又称胡簋/宗周钟，厉王亲作自述南征濮子获胜）、《散氏盘》《多友鼎》',
      majorPolicies: [
        '早期尚能南征濮子、抵御猃狁与鄂侯驭方叛乱，保持一定军事行动力。',
        '晚年任用荣夷公推行“专利”政策，将山林川泽收归王室专营，剥夺国人与贵族生计。',
        '暴虐止谤：聘卫巫监谤，闻怨言即杀，“道路以目”，拒纳召穆公“防民之口，甚于防川”之谏。'
      ],
      turningPoint: '公元前841年，镐京“国人”（平民与低级士族）联合暴动攻入王宫，厉王仓皇出奔彘地，终老于外，宗周首次出现无王之局。',
      summary:
        '周厉王面临王室财政枯竭的困局，试图以“专利”强行聚敛并高压禁言，结果激怒了拥有兵权与政治话语权的“国人”阶层，引发先秦史上一场震撼朝野的市民暴动。',
      quote: '“防民之口，甚于防川。川壅而溃，伤人必多，民亦如之。” ——《国语·周语上》',
      relatedEventIds: ['evt-li-zhuanli', 'evt-guoren'],
      relatedCharacterIds: ['char-li', 'char-rongyigong', 'char-shaobo', 'char-zhouding']
    },
    {
      id: 'gonghe-regency',
      order: 11,
      eraLabel: '共和执政',
      name: '共和行政',
      personalName: '周定公 · 召穆公 / 共伯和',
      title: '摄政时期（确切纪年之始）',
      stage: 'crisis_end',
      stageLabel: '确切纪年元年',
      reignStart: -841,
      reignEnd: -828,
      reignYears: 14,
      reignDisplay: '前841—前828（确切14年）',
      isExactChronology: true,
      capital: '镐京（宗周）',
      succession: '厉王奔彘，太子静藏于召公家；周定公与召穆公共同理政（另说《竹书纪年》谓卫武公/共伯和干王位）',
      powerScore: 52,
      metrics: { authority: 50, territory: 52, ritual: 58, economy: 54 },
      bronzeEvidence: '《师𩛥簋》铭“伯和父”等金文常被学界与“共伯和”史事对照考释',
      majorPolicies: [
        '“召公以己子代太子静”保全王室血脉，平息国人怒火，稳住宗周核心政局。',
        '周召二公（或共伯和）停止专利苛政，休养生息，缓和朝野矛盾。',
        '《史记·十二诸侯年表》自公元前841年（共和元年）始逐年编年，成为中华信史连续纪年的里程碑。'
      ],
      turningPoint: '十余年过渡期避免了西周因国人暴动立即崩解，也为后续宣王中兴保留了宗室与卿大夫协同治理的基础；前828年厉王死于彘，太子静遂即位。',
      summary:
        '共和行政是中国古代史最特殊的执政体制之一。无论采用《史记》“周召二相共和”还是《竹书纪年》“共伯和干王位”之说，这段无王却平稳运转的十四年，标志着宗周政治权力从天子独断向卿大夫共治的深刻偏移。',
      quote: '“召公、周公二相行政，号曰‘共和’。共和十四年，厉王死于彘。” ——《史记·周本纪》',
      relatedEventIds: ['evt-guoren', 'evt-gonghe'],
      relatedCharacterIds: ['char-shaobo', 'char-zhouding', 'char-xuan', 'char-li']
    },
    {
      id: 'king-xuan',
      order: 12,
      eraLabel: '第十一王',
      name: '周宣王',
      personalName: '姬静',
      title: '天子 · 宣王中兴',
      stage: 'crisis_end',
      stageLabel: '回光中兴',
      reignStart: -827,
      reignEnd: -782,
      reignYears: 46,
      reignDisplay: '前827—前782（确切46年）',
      isExactChronology: true,
      capital: '镐京（宗周）',
      succession: '厉王之子，共和十四年厉王卒于彘，周召二公奉太子静即位',
      powerScore: 76,
      metrics: { authority: 76, territory: 78, ritual: 74, economy: 72 },
      bronzeEvidence: '《毛公鼎》（现存铭文最长青铜器497字）、《虢季子白盘》、《兮甲盘》、《不其簋》',
      majorPolicies: [
        '任用尹吉甫、仲山甫、方叔、召穆公、毛公歆等贤臣，修政振纲，“宣王中兴”。',
        '四方征伐奏捷：命尹吉甫北伐猃狁至太原、命方叔南征荆蛮、命召穆公征淮夷、亲征徐夷。',
        '晚年失政：三十九年战于千亩大败于姜氏之戎；“不藉千亩”废农耕古礼；“料民于太原”强行清查户口征兵；废长立幼干涉鲁国继承，致诸侯叛离。'
      ],
      turningPoint: '宣王前期令宗周气象一振，但千亩之败与“料民太原”透支了关中兵源与民力，中兴只是回光返照。',
      summary:
        '周宣王在位四十六年，前半生励精图治、四方宾服，铸就青铜铭文最后的高峰（《毛公鼎》即作于宣王初年）；然晚年穷兵黩武又干涉大国宗法，令姜戎崛起、鲁宋疏离，使儿子幽王接手了一个外强中干的残局。',
      quote: '“夙夜匪解，以事一人。” ——《诗经·大雅·烝民》（颂仲山甫辅宣王）',
      relatedEventIds: ['evt-xuan-revival', 'evt-xuan-decline'],
      relatedCharacterIds: ['char-xuan', 'char-shaobo', 'char-yinjifu', 'char-zhongshanfu', 'char-maogong', 'char-you']
    },
    {
      id: 'king-you',
      order: 13,
      eraLabel: '第十二王',
      name: '周幽王',
      personalName: '姬宫湦',
      title: '天子 · 西周终结',
      stage: 'crisis_end',
      stageLabel: '宗周倾覆',
      reignStart: -781,
      reignEnd: -771,
      reignYears: 11,
      reignDisplay: '前781—前771（确切11年）',
      isExactChronology: true,
      capital: '镐京（前771年陷落）',
      succession: '宣王之子继位',
      powerScore: 18,
      metrics: { authority: 15, territory: 22, ritual: 12, economy: 18 },
      bronzeEvidence: '《诗经·小雅·十月之交》记幽王六年日食地震灾异，“高岸为谷，深谷为陵”',
      majorPolicies: [
        '重用奸佞虢石父，“善佞好利”，加重赋敛，引发宗室与百官离心。',
        '二年三川（泾、渭、洛）皆震，岐山崩，关中天灾频仍而朝廷不恤民情。',
        '宠褒姒，废申后及太子宜臼，改立褒姒子伯服为太子，并出兵攻申国（《史记》又载“烽火戏诸侯”典故，现代史学多认为申侯联合犬戎攻周系废嫡直接激化）。'
      ],
      turningPoint: '公元前771年，申侯联合缯国与西夷犬戎攻破镐京，杀幽王与伯服于骊山之下，掠周宗室宝器，立国约二百七十五年的西周正式灭亡。',
      summary:
        '周幽王统治末期集聚了天灾、财政危机、朝政腐败与外戚宗法冲突四重矛盾。随着“废申后太子”彻底触怒母族外戚申侯，周天子失去了最后的关中屏障，宗周毁于兵火，次年周平王东迁洛邑，历史进入春秋时期。',
      quote: '“赫赫宗周，褒姒灭之。” ——《诗经·小雅·正月》',
      relatedEventIds: ['evt-you-crisis', 'evt-fall-haojing', 'evt-east-move'],
      relatedCharacterIds: ['char-you', 'char-baosi', 'char-shenhou', 'char-yijiu', 'char-guoshifu', 'char-boyangfu']
    }
  ];
})(window);
