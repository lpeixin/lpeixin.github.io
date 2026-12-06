/**
 * 大秦帝国全景图谱 · 核心历史数据库
 * 涵盖：王朝概览、六国灭亡序列、3位帝王全档、22位核心人物、42条人物关系、
 * 24件重大历史事件、大一统制度架构与帝国崩塌多米诺链条。
 */
window.QIN_DATA = {
  overview: {
    dynastyName: '大秦帝国',
    reignSpanUnified: '前221年 — 前207年',
    reignYearsUnified: 15,
    preludeSpan: '前247年嬴政即秦王位 — 前207年秦亡（历时41年）',
    conquestYears: 10,
    monarchCount: 3,
    capital: '咸阳（今陕西咸阳东北）',
    virtueElement: '水德尚黑 · 数以六为纪',
    conquestSequence: [
      { order: 1, state: '韩', year: '前230年', commander: '内史腾', note: '六国最弱，率先设颍川郡，打开东出中原门户。' },
      { order: 2, state: '赵', year: '前228年', commander: '王翦、羌瘣', note: '反间除李牧，破邯郸虏赵王迁，扫平北方强敌。' },
      { order: 3, state: '魏', year: '前225年', commander: '王贲', note: '引黄河、鸿沟之水灌大梁三月，魏王假投降。' },
      { order: 4, state: '楚', year: '前223年', commander: '王翦、蒙武', note: '秦倾六十万大军破寿春杀项燕，南方大国倾覆。' },
      { order: 5, state: '燕', year: '前222年', commander: '王贲', note: '攻拔辽东，虏燕王喜，并顺势灭代王嘉。' },
      { order: 6, state: '齐', year: '前221年', commander: '王贲', note: '自燕南下直入临淄，齐王建不战而降，六合一统。' }
    ],
    powerCurve: [
      { year: '前247', label: '嬴政即位', power: 58, stability: 52, note: '十三岁即秦王位，吕不韦专政，蓄势图强' },
      { year: '前238', label: '蕲年宫亲政', power: 72, stability: 76, note: '平定嫪毐之乱，翌年免吕不韦，王权一统' },
      { year: '前230', label: '灭韩启幕', power: 78, stability: 80, note: '十年灭六国战争正式打响' },
      { year: '前223', label: '王翦灭楚', power: 92, stability: 85, note: '扫平南方最大对手，统一大势不可逆转' },
      { year: '前221', label: '六合一统', power: 100, stability: 88, note: '建皇帝制、三公九卿、郡县制，书同文车同轨' },
      { year: '前215', label: '北击匈奴', power: 96, stability: 78, note: '蒙恬夺河套、筑万里长城，帝国疆域达极盛' },
      { year: '前213', label: '焚书坑儒', power: 90, stability: 60, note: '文化高压与大兴土木，民间怨望渐积' },
      { year: '前210', label: '沙丘之变', power: 74, stability: 34, note: '始皇病逝，矫诏立胡亥，扶苏蒙恬遇害' },
      { year: '前209', label: '大泽乡起义', power: 46, stability: 18, note: '陈胜吴广揭竿而起，六国旧贵族群起响应' },
      { year: '前207上', label: '巨鹿覆没', power: 18, stability: 8, note: '项羽破釜沉舟，章邯二十万主力降楚' },
      { year: '前207下', label: '轵道降汉', power: 0, stability: 0, note: '望夷宫变后子婴杀赵高，素车白马降刘邦' }
    ]
  },

  emperors: [
    {
      id: 'ying_zheng',
      order: '一',
      title: '秦始皇',
      name: '嬴政',
      courtesyNote: '赵氏 · 嬴姓',
      reignLabel: '前247年 — 前210年',
      reignDetail: '前247–前221年为秦王（26年）；前221–前210年为皇帝（12年），共掌国政37年',
      reignYears: 37,
      imperialYears: 12,
      lifespan: '前259年 — 前210年（享年50岁）',
      ageAtDeath: 50,
      statusTag: '千古一帝 · 华夏大一统奠基者',
      accentType: 'gold',
      quote: '“履至尊而制六合，执敲扑而鞭笞天下，威振四海。” —— 贾谊《过秦论》',
      summary: '十三岁即秦王位，二十二岁亲政平嫪毐、逐吕不韦，重用李斯、尉缭、王翦、蒙恬等文武群臣，历时十年先后灭韩、赵、魏、楚、燕、齐，结束春秋战国五百余年割据。创立皇帝制度、三公九卿制与郡县制，推行书同文、车同轨、统一度量衡与半两钱，北却匈奴、南定百越，奠定中国两千余年大一统政治与文化格局；然晚年严刑峻法、焚书坑儒、穷奢极欲大兴骊山与阿房工程，致民力枯竭，种下速亡祸根。',
      merits: [
        '横扫六合：前230至前221年灭六国，终结长期战乱，建立首个多民族大一统中央集权帝国。',
        '制度创制：首创“皇帝”尊号，确立中央三公九卿制与地方三十六郡郡县制，废除分封制。',
        '文明统一：颁行“书同文”（小篆、隶书）、“车同轨”（六尺驰道）、统一货币（半两钱）与度量衡。',
        '疆域开拓：派蒙恬北击匈奴收河套、修筑万里长城；开凿灵渠平定岭南百越，设桂林、象郡、南海三郡。'
      ],
      faults: [
        '文化高压：前213年“焚书”烧毁民间藏书与列国史记，前212年“坑儒”活埋方士儒生四百六十余人，钳制思想。',
        '役民过甚：大兴阿房宫、骊山陵（兵马俑）并修筑直道驰道，常年征发戍卒刑徒逾百万，天下苦秦久矣。',
        '严刑峻法：推行连坐与重刑，轻罪重罚导致刑徒遍地，为陈胜吴广“失期法皆斩”埋下炸药。',
        '储位未定：长子扶苏被外放监军，未提前正式册立太子，病逝沙丘时遗诏遭赵高李斯篡改。'
      ],
      keyMinisters: [
        { figureId: 'lv_buwei', role: '相邦 / 仲父（前期辅政）' },
        { figureId: 'li_si', role: '廷尉 / 左丞相（制度总设计师）' },
        { figureId: 'wei_liao', role: '国尉（统筹灭六国方略）' },
        { figureId: 'wang_jian', role: '大将（灭赵、燕、楚主力）' },
        { figureId: 'wang_ben', role: '大将（灭魏、燕、齐主力）' },
        { figureId: 'meng_tian', role: '大将（北击匈奴、筑长城）' },
        { figureId: 'meng_yi', role: '上卿（内朝重臣）' },
        { figureId: 'feng_quji', role: '右丞相' },
        { figureId: 'zhao_gao', role: '中车府令（掌符玺与律令）' }
      ],
      family: [
        { name: '嬴子楚（秦庄襄王）', figureId: 'zi_chu', relation: '生父' },
        { name: '赵姬（帝太后）', figureId: 'zhao_ji', relation: '生母' },
        { name: '长公子扶苏', figureId: 'fu_su', relation: '长子（拟定接班人，后被矫诏赐死）' },
        { name: '公子胡亥', figureId: 'hu_hai', relation: '少子（继位为秦二世）' },
        { name: '公子高 / 公子将闾', figureId: 'gongzi_gao', relation: '诸公子代表（二世朝遭诛戮）' },
        { name: '皇后与后宫群妃', figureId: null, relation: '史书未载秦始皇立后名号，死后无子者多殉葬骊山' }
      ],
      relatedEventIds: [
        'evt_247_ascension',
        'evt_238_laoa',
        'evt_237_lv_dismiss',
        'evt_230_han',
        'evt_227_jingke',
        'evt_223_chu',
        'evt_221_unify',
        'evt_221_system',
        'evt_215_xiongnu',
        'evt_214_lingqu',
        'evt_213_fenshu',
        'evt_212_epang',
        'evt_210_shaqiu'
      ],
      comparisonMetrics: {
        reignDays: 13505,
        unifiedDays: 4015,
        age: 50,
        militaryScore: 98,
        governanceScore: 95,
        stabilityScore: 76
      }
    },
    {
      id: 'hu_hai',
      order: '二',
      title: '秦二世',
      name: '胡亥',
      courtesyNote: '嬴姓 · 秦始皇第十八子（或少子）',
      reignLabel: '前210年 — 前207年',
      reignDetail: '前210年7月沙丘矫诏继位 — 前207年8月望夷宫自杀（在位约3年）',
      reignYears: 3,
      imperialYears: 3,
      lifespan: '前230年 — 前207年（享年24岁）',
      ageAtDeath: 24,
      statusTag: '矫诏篡立 · 秦帝国崩塌的催化剂',
      accentType: 'cinnabar',
      quote: '“尽除去先帝之故臣，更置陛下之所亲信者近之。” —— 《史记·李斯列传》',
      summary: '秦始皇少子，素随中车府令赵高学习狱法。前210年随始皇东巡途中，于沙丘平台与赵高、李斯合谋篡改遗诏，逼死长兄扶苏与名将蒙恬而夺得帝位。即位后施行“督责之术”，诛杀兄弟姐妹二十余人及蒙毅、冯去疾、李斯等朝廷重臣，独任赵高为中丞相；大兴阿房宫并加征赋役，引发陈胜吴广起义与六国复立。前207年“指鹿为马”后完全被赵高架空，最终在望夷宫政变中被女婿阎乐逼迫自杀。',
      merits: [
        '在位初期一度重用少府章邯，紧急征发骊山刑徒与奴产子迎战陈胜周文大军，暂时遏制关中覆灭危机（然终因朝政腐朽与后援断绝而败）。',
        '客观上其极端暴政成为反秦历史合力的催化剂，推动汉代吸取秦亡教训而行“与民休息”之政。'
      ],
      faults: [
        '沙丘矫诏：与赵高、李斯合谋伪造始皇遗诏篡位，逼死宽仁得民心的长公子扶苏及北疆柱石蒙恬。',
        '屠戮宗室忠良：采纳赵高“督责之术”，于咸阳及杜邮大肆诛杀十二公子、十公主及蒙毅、李斯、冯去疾等大臣，彻底掏空帝国统治根基。',
        '昏庸怠政：深居禁中不问政事，任由赵高“指鹿为马”清洗异己，致使前线军情蔽塞、章邯求援无门。',
        '暴敛无度：天下已乱仍复作阿房宫、尽征材士五万卫咸阳，彻底激化全国性反秦大起义。'
      ],
      keyMinisters: [
        { figureId: 'zhao_gao', role: '郎中令 → 中丞相（实际掌权者、弑君元凶）' },
        { figureId: 'li_si', role: '左丞相（前208年被腰斩夷三族）' },
        { figureId: 'feng_quji', role: '右丞相（前208年被迫自杀）' },
        { figureId: 'zhang_han', role: '少府 / 统帅（率刑徒军平叛，终降项羽）' }
      ],
      family: [
        { name: '秦始皇嬴政', figureId: 'ying_zheng', relation: '生父' },
        { name: '长兄扶苏', figureId: 'fu_su', relation: '长兄（矫诏逼死）' },
        { name: '公子高', figureId: 'gongzi_gao', relation: '兄长（被迫自请殉葬以保家族）' },
        { name: '公子将闾', figureId: 'gongzi_jianglv', relation: '兄长（被囚内宫，拔剑自刎）' },
        { name: '子婴', figureId: 'zi_ying', relation: '兄子/宗室（继立为秦王子婴）' },
        { name: '胡亥妃嫔（无嗣载）', figureId: null, relation: '年少深居后宫，史无后嗣记载' }
      ],
      relatedEventIds: [
        'evt_210_shaqiu',
        'evt_210_purge',
        'evt_209_dazexiang',
        'evt_208_lisi_death',
        'evt_207_zhilu',
        'evt_207_julu',
        'evt_207_wangyi'
      ],
      comparisonMetrics: {
        reignDays: 1095,
        unifiedDays: 1095,
        age: 24,
        militaryScore: 22,
        governanceScore: 8,
        stabilityScore: 10
      }
    },
    {
      id: 'zi_ying',
      order: '三',
      title: '秦三世 / 秦王',
      name: '子婴',
      courtesyNote: '嬴姓 · 世系史载或为扶苏子或始皇弟',
      reignLabel: '前207年9月 — 前207年10月',
      reignDetail: '前207年9月被赵高立为秦王，诛杀赵高，在位仅46日后降汉',
      reignYears: 0.13,
      imperialYears: 0,
      lifespan: '生年不详 — 前206年正月（在位46天，降汉月余后遇害）',
      ageAtDeath: 32,
      statusTag: '末代秦王 · 诛杀赵高 · 轵道降汉',
      accentType: 'gold',
      quote: '“素车白马，系颈以组，封皇帝玺符节，降轵道旁。” —— 《史记·秦始皇本纪》',
      summary: '望夷宫政变后，赵高迫于天下皆反，去秦帝号而改立子婴为秦王，并欲在宗庙受玺行礼时乘机杀之。子婴敏锐识破赵高杀机，携二子密谋，称病不赴宗庙，待赵高亲自前往斋宫催促时果断伏杀赵高并夷其三族，一度展现出决断与魄力。然此时刘邦已破武关、下峣关兵临灞上，关东二十万秦军亦已覆没，子婴审时度势，在位四十六日后素车白马、捧皇帝玺符节于轵道旁向刘邦投降。月余之后，项羽率诸侯军入关，杀子婴并火烧咸阳宫，大秦彻底落幕。',
      merits: [
        '果断除奸：临危不惧，于斋宫设伏亲斩权奸赵高并夷其三族，终结了乱秦国政的宦官专权。',
        '保全生灵：在秦军主力尽丧、大势已去之际，理性选择去帝号并向宽厚的刘邦开城投降，使咸阳免于先遭屠城（虽终难阻项羽后至屠戮）。',
        '敏锐政治直觉：在胡亥诛杀蒙恬之时曾苦谏“赵王迁杀李牧、齐王建杀忠臣而亡国”，深谙国本之道。'
      ],
      faults: [
        '生于末世，受命于危亡倾覆之际，兵权财赋尽失，虽除赵高却已无力整顿残局与抵御入关义军。',
        '嶢关防线最后守军被刘邦张良智取收买，未能组织起有效谈判筹码。'
      ],
      keyMinisters: [
        { figureId: 'zhao_gao', role: '中丞相（原欲弑子婴，反被子婴于斋宫伏杀）' },
        { figureId: 'liu_bang', role: '沛公（接受子婴轵道投降，约法三章）' },
        { figureId: 'xiang_yu', role: '西楚霸王（入关后杀子婴，焚咸阳）' }
      ],
      family: [
        { name: '扶苏（或秦始皇）', figureId: 'fu_su', relation: '《史记》载为“始皇弟”或“二世兄子”（扶苏之子，学界多倾向扶苏子说）' },
        { name: '秦二世胡亥', figureId: 'hu_hai', relation: '叔父 / 兄' },
        { name: '子婴二子', figureId: null, relation: '随子婴斋宫密谋诛杀赵高，后亦随父降汉并遇害于项羽' },
        { name: '韩谈', figureId: null, relation: '随从宦官，在斋宫奉子婴之命刺杀赵高' }
      ],
      relatedEventIds: [
        'evt_207_wangyi',
        'evt_207_kill_zhaogao',
        'evt_207_surrender',
        'evt_206_burn_xianyang'
      ],
      comparisonMetrics: {
        reignDays: 46,
        unifiedDays: 46,
        age: 32,
        militaryScore: 15,
        governanceScore: 48,
        stabilityScore: 15
      }
    }
  ],

  factions: [
    { id: 'all', name: '全部人物', color: '#EAE3D2', countLabel: '22位' },
    { id: 'royal', name: '皇室与宗室', color: '#C9A45C', countLabel: '8位' },
    { id: 'civil', name: '文臣与权臣', color: '#6BA3BE', countLabel: '5位' },
    { id: 'military', name: '帝国武将', color: '#D4843E', countLabel: '5位' },
    { id: 'rebel', name: '反秦阵营', color: '#B83B3B', countLabel: '4位' }
  ],

  figures: [
    // === 皇室与宗室 (8人) ===
    {
      id: 'ying_zheng',
      name: '嬴政',
      title: '秦始皇',
      faction: 'royal',
      factionLabel: '皇室与宗室',
      lifespan: '前259 — 前210年',
      weight: 100,
      fate: '前210年第五次东巡途中病逝于沙丘平台',
      bio: '中国首位完成华夏大一统的皇帝。前247年十三岁即秦王位，前238年亲政平定嫪毐并免吕不韦，前230至前221年十年灭六国，创立皇帝制、三公九卿制与郡县制，推行书同文、车同轨、统一度量衡与半两钱，北筑长城、南开灵渠。晚年焚书坑儒、大兴土木，崩于沙丘。',
      relatedEventIds: ['evt_247_ascension', 'evt_238_laoa', 'evt_221_unify', 'evt_221_system', 'evt_213_fenshu', 'evt_210_shaqiu']
    },
    {
      id: 'hu_hai',
      name: '胡亥',
      title: '秦二世',
      faction: 'royal',
      factionLabel: '皇室与宗室',
      lifespan: '前230 — 前207年',
      weight: 82,
      fate: '前207年8月望夷宫政变中被赵高女婿阎乐逼迫自杀',
      bio: '秦始皇少子，受教于赵高。前210年沙丘之变中与赵高、李斯合谋矫诏篡位，逼死扶苏与蒙恬，继而屠戮宗室兄弟姐妹及李斯、冯去疾等重臣。纵容赵高指鹿为马，致使天下大乱，最终丧命于望夷宫。',
      relatedEventIds: ['evt_210_shaqiu', 'evt_210_purge', 'evt_208_lisi_death', 'evt_207_zhilu', 'evt_207_wangyi']
    },
    {
      id: 'zi_ying',
      name: '子婴',
      title: '秦王（秦三世）',
      faction: 'royal',
      factionLabel: '皇室与宗室',
      lifespan: '？ — 前206年',
      weight: 72,
      fate: '降汉月余后被项羽斩杀于咸阳',
      bio: '秦朝最后一位君主。望夷宫政变后被赵高立为秦王，随即于斋宫果断伏杀赵高并夷其三族，展露最后宗室骨气。面对刘邦大军兵临灞上，审时度势素车白马于轵道旁投降，在位仅四十六天，后被项羽所杀。',
      relatedEventIds: ['evt_207_kill_zhaogao', 'evt_207_surrender', 'evt_206_burn_xianyang']
    },
    {
      id: 'fu_su',
      name: '扶苏',
      title: '帝国长公子',
      faction: 'royal',
      factionLabel: '皇室与宗室',
      lifespan: '？ — 前210年',
      weight: 78,
      fate: '沙丘之变中遭假诏赐死，于上郡军中自刎',
      bio: '秦始皇长子，性格刚毅仁厚、深明大义，在朝野与士人中颇具威望。因谏阻坑儒与严法被始皇派往北疆上郡监蒙恬军。始皇临终遗诏召其返咸阳主丧继位，却被赵高、李斯扣留篡改，扶苏奉假诏泣而自杀，成为帝国由盛转衰的最大悲剧转折。',
      relatedEventIds: ['evt_213_fenshu', 'evt_210_shaqiu']
    },
    {
      id: 'zhao_ji',
      name: '赵姬',
      title: '秦帝太后',
      faction: 'royal',
      factionLabel: '皇室与宗室',
      lifespan: '？ — 前228年',
      weight: 60,
      fate: '曾被幽禁雍城，经茅焦劝谏后迎归咸阳，病逝于前228年',
      bio: '原为吕不韦姬妾，嫁与入质赵国的嬴子楚后生嬴政。子楚即位后立为王后，嬴政即位后尊为太后。后与吕不韦私通并宠信假宦官嫪毐，酿成前238年蕲年宫政变。事败后被嬴政幽禁于雍城萯阳宫，后因齐客茅焦谏言母子复合。',
      relatedEventIds: ['evt_247_ascension', 'evt_238_laoa']
    },
    {
      id: 'zi_chu',
      name: '嬴子楚',
      title: '秦庄襄王',
      faction: 'royal',
      factionLabel: '皇室与宗室',
      lifespan: '前281 — 前247年',
      weight: 62,
      fate: '前247年病逝于咸阳，在位仅三年',
      bio: '原名异人，秦孝文王之子，早年质于赵国邯郸。得大商人吕不韦“奇货可居”倾力资助，过继于华阳夫人名下并改名子楚。前250年即秦王位，拜吕不韦为相邦，重创三晋并灭东周君。前247年病逝，传位十三岁的嬴政。',
      relatedEventIds: ['evt_247_ascension']
    },
    {
      id: 'gongzi_gao',
      name: '公子高',
      title: '秦宗室公子',
      faction: 'royal',
      factionLabel: '皇室与宗室',
      lifespan: '？ — 前209年',
      weight: 50,
      fate: '自请为始皇殉葬以保全族，获赐钱十万葬于骊山',
      bio: '秦始皇诸子之一。胡亥篡位后残酷清洗宗室兄弟姐妹，公子高欲逃亡又恐连累全族被戮，遂含泪上书秦二世“愿从死于骊山之足”，胡亥大喜赐钱十万厚葬之。其悲壮抉择深刻折射二世朝的恐怖政治。',
      relatedEventIds: ['evt_210_purge']
    },
    {
      id: 'gongzi_jianglv',
      name: '公子将闾',
      title: '秦宗室公子',
      faction: 'royal',
      factionLabel: '皇室与宗室',
      lifespan: '？ — 前209年',
      weight: 50,
      fate: '与二位弟弟同被囚于内宫，仰天大呼无罪后拔剑自刎',
      bio: '秦始皇之子，为人谨守礼法。胡亥大肆株连诸公子时，将闾兄弟三人被单独囚禁于内宫，终被使者宣诏赐死。将闾对使者痛陈自己“宾客之礼未尝敢不从，廊庙之位未尝敢失节”，大呼“天乎！吾无罪！”后三兄弟哭泣自刎。',
      relatedEventIds: ['evt_210_purge']
    },

    // === 文臣与权臣 (5人) ===
    {
      id: 'lv_buwei',
      name: '吕不韦',
      title: '相邦 · 文信侯',
      faction: 'civil',
      factionLabel: '文臣与权臣',
      lifespan: '前292 — 前235年',
      weight: 84,
      fate: '受嫪毐案牵连被罢相逐回封地，前235年饮鸩自杀',
      bio: '战国末期卫国大商人、著名政治家。在邯郸识嬴异人“奇货可居”，助其成为秦庄襄王，受封文信侯、任相邦，尊为“仲父”。执政期间主持编撰《吕氏春秋》集诸子大成，并不断削弱六国。因与太后旧情及嫪毐之乱遭嬴政罢黜，终惧诛自杀。',
      relatedEventIds: ['evt_247_ascension', 'evt_238_laoa', 'evt_237_lv_dismiss']
    },
    {
      id: 'li_si',
      name: '李斯',
      title: '廷尉 · 左丞相',
      faction: 'civil',
      factionLabel: '文臣与权臣',
      lifespan: '约前284 — 前208年',
      weight: 94,
      fate: '被赵高诬陷谋反，前208年腰斩于咸阳并夷三族',
      bio: '楚国上蔡人，荀子弟子，法家集大成实践者。上《谏逐客书》力挽秦国广纳贤才之政，辅助嬴政运筹灭六国，主导废分封行郡县、书同文（整理小篆）、统一度量衡等千古制度。然晚年贪恋权位，在沙丘与赵高妥协矫诏立胡亥，最终反被赵高构陷，感叹“黄犬东门”而遭腰斩。',
      relatedEventIds: ['evt_237_zhuke', 'evt_221_system', 'evt_213_fenshu', 'evt_210_shaqiu', 'evt_208_lisi_death']
    },
    {
      id: 'zhao_gao',
      name: '赵高',
      title: '中车府令 · 中丞相',
      faction: 'civil',
      factionLabel: '文臣与权臣',
      lifespan: '？ — 前207年',
      weight: 90,
      fate: '前207年9月被秦王子婴于斋宫设伏刺杀并夷三族',
      bio: '精通秦律，在秦始皇朝任中车府令掌符玺。前210年沙丘之变主谋，胁迫李斯、诱惑胡亥篡改遗诏立二世。随后教唆胡亥行督责之术，接连害死扶苏、蒙恬、蒙毅、宗室诸公子及李斯、冯去疾。前207年“指鹿为马”权倾朝野，终在望夷宫逼死胡亥，企图篡位前被子婴诛杀。',
      relatedEventIds: ['evt_210_shaqiu', 'evt_210_purge', 'evt_208_lisi_death', 'evt_207_zhilu', 'evt_207_wangyi', 'evt_207_kill_zhaogao']
    },
    {
      id: 'wei_liao',
      name: '尉缭',
      title: '秦国尉',
      faction: 'civil',
      factionLabel: '文臣与权臣',
      lifespan: '生卒年不详',
      weight: 66,
      fate: '功成后行踪隐退，传为兵法《尉缭子》作者（或托名）',
      bio: '魏国大梁布衣，极具战略远见。入秦后向嬴政献策“毋爱财物，赂其豪臣，以乱其谋”，以重金离间六国君臣、逐个击破。嬴政对其礼遇极隆，拜为国尉。秦国灭六国之总体政治与情报瓦解策略，尉缭居功甚伟。',
      relatedEventIds: ['evt_237_zhuke', 'evt_230_han']
    },
    {
      id: 'feng_quji',
      name: '冯去疾',
      title: '右丞相',
      faction: 'civil',
      factionLabel: '文臣与权臣',
      lifespan: '？ — 前208年',
      weight: 64,
      fate: '因劝谏二世停建阿房宫、减赋役反遭赵高诬陷，愤而自杀',
      bio: '秦帝国元老名臣，秦始皇时期即位居右丞相，与左丞相李斯并列百官之首，稳重守礼。二世时期起义四起，冯去疾与李斯、将军冯劫联名进谏请求暂停阿房宫工程并减省关中戍役，反被胡亥怒斥下狱。冯去疾秉持“将相不辱”气节，于狱中自杀殉道。',
      relatedEventIds: ['evt_221_system', 'evt_208_lisi_death']
    },

    // === 帝国武将 (5人) ===
    {
      id: 'wang_jian',
      name: '王翦',
      title: '频阳大将 · 武成侯',
      faction: 'military',
      factionLabel: '帝国武将',
      lifespan: '生卒年不详',
      weight: 88,
      fate: '灭楚后功成身退，老死于频阳故里',
      bio: '战国四大名将之一，秦统一战争第一功臣。前228年率军攻破赵国邯郸并平燕蓟；前224年力主必用六十万大军方能灭楚，出征前屡次向始皇请赏良田美宅以消帝王猜忌，终以坚壁蓄锐大破楚军、杀项燕、虏楚王负刍，功成急流勇退。',
      relatedEventIds: ['evt_228_zhao', 'evt_223_chu']
    },
    {
      id: 'wang_ben',
      name: '王贲',
      title: '通武侯 · 灭三国大将',
      faction: 'military',
      factionLabel: '帝国武将',
      lifespan: '生卒年不详',
      weight: 80,
      fate: '佐父王翦平定中原后封通武侯，史载善终',
      bio: '王翦之子，虎父无犬子，战功几与父齐。前225年领兵围大梁，引黄河水灌城三月而灭魏；前222年挥师辽东俘燕王喜，彻底灭燕并扫平代地；前221年率军自燕南下突袭齐都临淄，迫使齐王建不战而降，亲手为统一六国画上句号。',
      relatedEventIds: ['evt_225_wei', 'evt_221_unify']
    },
    {
      id: 'meng_tian',
      name: '蒙恬',
      title: '北疆统帅 · 帝国长城主将',
      faction: 'military',
      factionLabel: '帝国武将',
      lifespan: '？ — 前210年',
      weight: 85,
      fate: '沙丘之变中遭矫诏囚禁阳周，吞药自杀',
      bio: '出身三代名将世家（祖父蒙骜、父蒙武），秦帝国北方军政支柱。前215年率三十万大军北击匈奴，收复河南地（河套），修筑西起临洮、东至辽东的万里长城并筑秦直道，威震朔方“胡人不敢南下而牧马”。前210年与扶苏共守上郡，遭赵高矫诏赐死，含冤绝命。',
      relatedEventIds: ['evt_215_xiongnu', 'evt_210_shaqiu']
    },
    {
      id: 'meng_yi',
      name: '蒙毅',
      title: '上卿 · 亲信重臣',
      faction: 'military',
      factionLabel: '帝国武将',
      lifespan: '？ — 前210年',
      weight: 70,
      fate: '被赵高诬陷于代郡，遭二世赐死',
      bio: '蒙恬之弟，深受秦始皇信任，官至上卿，常随驾左右“出则参乘，入则御前”。早年曾依法惩治犯法的赵高，致赵高对其怀恨在心。始皇病逝前夕曾命蒙毅折返代郡祈祷山川，恰在沙丘之变后被赵高构陷罗织罪名诛杀。',
      relatedEventIds: ['evt_210_shaqiu', 'evt_210_purge']
    },
    {
      id: 'zhang_han',
      name: '章邯',
      title: '少府 · 秦末最后柱石',
      faction: 'military',
      factionLabel: '帝国武将',
      lifespan: '？ — 前205年',
      weight: 82,
      fate: '巨鹿败后率二十万秦军降项羽，后封雍王，前205年败于韩信自刎',
      bio: '秦朝少府，极具军事才干。前209年周文起义军逼近戏水（距咸阳仅数十里），危急关头章邯建议赦免骊山刑徒七十万充军迎战，连破周文、陈胜、魏咎、田儋，击杀项梁于定陶。然前207年北围巨鹿时内受赵高疑忌、外遭项羽破釜沉舟猛攻，兵败降楚。',
      relatedEventIds: ['evt_209_dazexiang', 'evt_207_julu']
    },

    // === 反秦阵营 (4人) ===
    {
      id: 'chen_sheng',
      name: '陈胜',
      title: '张楚王 · 首义领袖',
      faction: 'rebel',
      factionLabel: '反秦阵营',
      lifespan: '？ — 前208年',
      weight: 84,
      fate: '败退下城父时被御夫庄贾刺杀投降秦军',
      bio: '阳城雇农出身，早年曾言“苟富贵，无相忘”“燕雀安知鸿鹄之志”。前209年7月与吴广率九百戍卒屯大泽乡，因大雨失期按秦律当斩，遂喊出“王侯将相宁有种乎”，揭开中国历史上首次大规模农民起义序幕，建立“张楚”政权。虽六月而败，却彻底引爆反秦烈火。',
      relatedEventIds: ['evt_209_dazexiang']
    },
    {
      id: 'wu_guang',
      name: '吴广',
      title: '张楚假王 · 首义副帅',
      faction: 'rebel',
      factionLabel: '反秦阵营',
      lifespan: '？ — 前208年',
      weight: 72,
      fate: '围攻荥阳久克不下，被部将田臧矫陈胜命刺杀',
      bio: '阳夏人，素爱人得士卒心，前209年与陈胜共同发动大泽乡起义，诱杀秦尉官并建立张楚政权，被封为假王督军西攻荥阳。因久攻三川郡守李由镇守的荥阳不下，军中生变被田臧所杀。',
      relatedEventIds: ['evt_209_dazexiang']
    },
    {
      id: 'xiang_yu',
      name: '项羽',
      title: '西楚霸王 · 灭秦主力统帅',
      faction: 'rebel',
      factionLabel: '反秦阵营',
      lifespan: '前232 — 前202年',
      weight: 95,
      fate: '楚汉战争败于刘邦，前202年自刎于乌江',
      bio: '楚国名将项燕之孙，少年见秦始皇东巡车驾言“彼可取而代也”。前209年随叔父项梁起兵会稽。前207年巨鹿之战“破釜沉舟”，九战九捷歼灭王离长城军团并迫使章邯二十万秦军投降，彻底摧毁大秦野战主力；随后坑杀秦降卒于新安，入咸阳杀子婴、火烧秦宫。',
      relatedEventIds: ['evt_207_julu', 'evt_206_burn_xianyang']
    },
    {
      id: 'liu_bang',
      name: '刘邦',
      title: '沛公 · 汉太祖',
      faction: 'rebel',
      factionLabel: '反秦阵营',
      lifespan: '前256 — 前195年',
      weight: 95,
      fate: '前202年建立汉朝，在位十二年病逝',
      bio: '沛县泗水亭长出身，原押送刑徒赴骊山途中释放囚徒入芒砀山起义。与项羽分路西进灭秦，避实击虚由南阳绕道武关、嶢关率先入关中。前207年10月于轵道旁接受秦王子婴投降，与关中父老“约法三章”、封存府库财宝，以仁政赢得民心，终成灭秦定鼎汉室第一人。',
      relatedEventIds: ['evt_207_surrender', 'evt_206_burn_xianyang']
    }
  ],

  relations: [
    // 皇室血缘与宫廷核心
    { source: 'zi_chu', target: 'ying_zheng', label: '父子', type: 'kinship', description: '秦庄襄王与长子嬴政；前247年子楚崩，十三岁嬴政嗣为秦王' },
    { source: 'zhao_ji', target: 'ying_zheng', label: '母子', type: 'kinship', description: '太后与秦王政，曾因嫪毐之乱母子反目，后经茅焦劝谏迎归咸阳' },
    { source: 'zi_chu', target: 'zhao_ji', label: '夫妻', type: 'kinship', description: '质赵期间经吕不韦牵线结为夫妇，生嬴政' },
    { source: 'ying_zheng', target: 'fu_su', label: '父子', type: 'kinship', description: '长子扶苏因谏坑儒被外放上郡监军，始皇临终遗诏召其返咸阳继位' },
    { source: 'ying_zheng', target: 'hu_hai', label: '父子', type: 'kinship', description: '少子胡亥素随始皇东巡，始皇原无传位之意，却因沙丘矫诏继立' },
    { source: 'ying_zheng', target: 'gongzi_gao', label: '父子', type: 'kinship', description: '诸公子之一，始皇崩后未获善终' },
    { source: 'ying_zheng', target: 'gongzi_jianglv', label: '父子', type: 'kinship', description: '诸公子之一，谨守礼法仍难逃二世清洗' },
    { source: 'fu_su', target: 'zi_ying', label: '父子/宗室', type: 'kinship', description: '史学界多从子婴为扶苏之子说（《史记》亦存始皇弟说）' },
    { source: 'hu_hai', target: 'fu_su', label: '矫诏逼死', type: 'kill', description: '沙丘之变伪造始皇遗诏，逼令长兄扶苏于上郡自刎' },
    { source: 'hu_hai', target: 'gongzi_gao', label: '迫害殉葬', type: 'kill', description: '二世清洗宗室，公子高被迫自请从死骊山以保族人' },
    { source: 'hu_hai', target: 'gongzi_jianglv', label: '赐死逼刎', type: 'kill', description: '二世囚禁将闾兄弟三人于内宫并宣诏赐死，将闾拔剑自刎' },
    { source: 'hu_hai', target: 'zi_ying', label: '叔侄/继位', type: 'kinship', description: '胡亥死后，子婴被赵高立为秦王' },

    // 吕不韦、文臣与秦始皇
    { source: 'lv_buwei', target: 'zi_chu', label: '奇货辅立', type: 'ally', description: '倾家资助异人入嗣秦国并登王位，拜相邦封文信侯' },
    { source: 'lv_buwei', target: 'zhao_ji', label: '旧主私通', type: 'court', description: '原为吕不韦姬妾，后因惧祸进献嫪毐入宫，终酿大祸' },
    { source: 'lv_buwei', target: 'ying_zheng', label: '仲父→罢黜', type: 'conflict', description: '前期尊为仲父总揽国政，前237年受嫪毐案牵连免相，终饮鸩自尽' },
    { source: 'lv_buwei', target: 'li_si', label: '赏识举荐', type: 'ally', description: '李斯初入秦为吕不韦舍人，由其举荐为郎并获接近秦王之机' },
    { source: 'ying_zheng', target: 'li_si', label: '君臣定鼎', type: 'monarch', description: '采《谏逐客书》与统一制度建言，共创大一统帝国基业' },
    { source: 'ying_zheng', target: 'wei_liao', label: '礼遇定策', type: 'monarch', description: '拜为国尉，采纳重金离间六国君臣、各个击破之战略' },
    { source: 'ying_zheng', target: 'feng_quji', label: '君臣同治', type: 'monarch', description: '任帝国右丞相，协理朝政与三公九卿体系运行' },
    { source: 'ying_zheng', target: 'zhao_gao', label: '亲近近侍', type: 'monarch', description: '因通狱法、善篆书任中车府令，掌皇帝符玺与胡亥法学教育' },

    // 帝国武将体系
    { source: 'ying_zheng', target: 'wang_jian', label: '托付重兵', type: 'monarch', description: '亲诣频阳请出山并拨六十万大军，灭赵、燕、楚主力' },
    { source: 'wang_jian', target: 'wang_ben', label: '父子大将', type: 'kinship', description: '父子双雄共灭六国（王翦破赵楚，王贲灭魏燕齐）' },
    { source: 'ying_zheng', target: 'wang_ben', label: '封侯灭三国', type: 'monarch', description: '灭魏、灭燕、受齐王降，完成统一最后一击' },
    { source: 'ying_zheng', target: 'meng_tian', label: '北疆柱石', type: 'monarch', description: '率三十万大军北逐匈奴、修万里长城与直道' },
    { source: 'ying_zheng', target: 'meng_yi', label: '股肱上卿', type: 'monarch', description: '侍从御前参赞密政，深受始皇信任' },
    { source: 'meng_tian', target: 'meng_yi', label: '亲兄弟', type: 'kinship', description: '蒙氏兄弟一外镇北疆、一内侍朝廷，共同维系秦帝国秩序' },
    { source: 'fu_su', target: 'meng_tian', label: '监军共守', type: 'ally', description: '长公子扶苏监蒙恬三十万北疆大军于上郡，二人同遭矫诏迫害' },
    { source: 'hu_hai', target: 'zhang_han', label: '临危授兵', type: 'monarch', description: '二世采章邯策赦骊山刑徒拒战起义军，然朝中终生猜忌' },

    // 权臣争斗与沙丘杀局
    { source: 'zhao_gao', target: 'hu_hai', label: '师徒→弑君', type: 'conspiracy', description: '初为胡亥法学之师并助其矫诏篡位，终在望夷宫逼杀胡亥' },
    { source: 'zhao_gao', target: 'li_si', label: '沙丘合谋→构陷腰斩', type: 'kill', description: '沙丘同谋矫诏立二世，前208年赵高诬李斯谋反将其腰斩夷三族' },
    { source: 'zhao_gao', target: 'fu_su', label: '矫诏害死', type: 'kill', description: '扣留并篡改始皇遗诏，致扶苏含冤自刎' },
    { source: 'zhao_gao', target: 'meng_tian', label: '矫诏迫害', type: 'kill', description: '因宿怨假传诏书迫害蒙恬，囚杀于阳周' },
    { source: 'zhao_gao', target: 'meng_yi', label: '诬陷诛杀', type: 'kill', description: '报早年依律治罪之私仇，罗织罪名赐死蒙毅' },
    { source: 'zhao_gao', target: 'feng_quji', label: '构陷逼死', type: 'kill', description: '趁冯去疾谏止阿房宫工程之机下狱迫害，致其自杀' },
    { source: 'zhao_gao', target: 'zhang_han', label: '疑忌逼降', type: 'conflict', description: '掌权后拒绝增援前线并派人责难，动摇章邯军心' },
    { source: 'zi_ying', target: 'zhao_gao', label: '斋宫伏杀', type: 'kill', description: '子婴识破弑君阴谋，果断刺杀赵高并夷其三族' },

    // 秦末起义与反秦合围
    { source: 'chen_sheng', target: 'wu_guang', label: '大泽乡首义', type: 'ally', description: '前209年共同发动反秦大起义，共立张楚政权' },
    { source: 'chen_sheng', target: 'hu_hai', label: '揭竿反秦', type: 'rebel', description: '喊出“王侯将相宁有种乎”，引爆席卷关东的灭秦风暴' },
    { source: 'zhang_han', target: 'chen_sheng', label: '镇压溃敌', type: 'conflict', description: '率骊山刑徒军击溃周文并重创张楚主力，迫使陈胜败退' },
    { source: 'xiang_yu', target: 'zhang_han', label: '巨鹿破降', type: 'conflict', description: '前207年破釜沉舟大败秦军主力，迫章邯率二十万秦军降楚' },
    { source: 'liu_bang', target: 'zi_ying', label: '轵道受降', type: 'surrender', description: '前207年10月刘邦率先入关，子婴素车白马于轵道旁向其投降' },
    { source: 'xiang_yu', target: 'zi_ying', label: '入关斩杀', type: 'kill', description: '前206年初项羽入咸阳，杀已降之子婴并火烧秦宫' },
    { source: 'xiang_yu', target: 'liu_bang', label: '并肩灭秦→楚汉争雄', type: 'conflict', description: '分路灭秦（项羽歼灭主力、刘邦先入关受降），随后展开鸿门宴与四年楚汉之争' }
  ],

  events: [
    {
      id: 'evt_247_ascension',
      yearNum: -247,
      yearLabel: '前247年',
      era: '奠基蓄势',
      category: 'politics',
      categoryLabel: '政治与制度',
      title: '十三岁嬴政即秦王位',
      subtitle: '秦庄襄王薨逝，仲父吕不韦辅政',
      impactLevel: '重大开端',
      background: '前247年，即位仅三年的秦庄襄王嬴子楚病逝，年仅十三岁的长子嬴政继承秦王位。',
      process: '嬴政年幼，国政皆由相邦文信侯吕不韦掌控，尊为“仲父”。吕不韦延揽天下士子门客，编修《吕氏春秋》，同时派蒙骜等将持续蚕食韩、魏土地，为秦国进一步东扩积蓄实力。',
      impact: '拉开了未来统一六国的序幕，但此时王权受相权与外戚太后势力严重制约，埋下日后宫廷夺权冲突的伏笔。',
      sourceRef: '《史记·秦始皇本纪》',
      keyFigureIds: ['ying_zheng', 'zi_chu', 'zhao_ji', 'lv_buwei']
    },
    {
      id: 'evt_238_laoa',
      yearNum: -238,
      yearLabel: '前238年',
      era: '奠基蓄势',
      category: 'court',
      categoryLabel: '宫廷权谋',
      title: '蕲年宫冠礼平定嫪毐之乱',
      subtitle: '嬴政亲政，彻底收回最高王权',
      impactLevel: '权力转折',
      background: '太后赵姬与假宦官嫪毐私通生子，嫪毐封长信侯并窃用秦王御玺与太后玺发动兵变，企图趁嬴政赴雍城行冠礼时夺权。',
      process: '二十二岁的嬴政早有戒备，迅速调动相国昌平君、昌文君率咸阳士卒反击，于咸阳大败叛军，诛杀嫪毐并车裂示众、夷其三族，扑杀太后所生二私生子，将太后迁居雍城萯阳宫。',
      impact: '嬴政通过雷霆平叛完成真正的成人礼与亲政，秦国君权从此高度集中，进入灭六国快车道。',
      sourceRef: '《史记·秦始皇本纪》《史记·吕不韦列传》',
      keyFigureIds: ['ying_zheng', 'zhao_ji', 'lv_buwei']
    },
    {
      id: 'evt_237_lv_dismiss',
      yearNum: -237,
      yearLabel: '前237年',
      era: '奠基蓄势',
      category: 'court',
      categoryLabel: '宫廷权谋',
      title: '罢免吕不韦相邦之职',
      subtitle: '“仲父”失势，两年后饮鸩自杀',
      impactLevel: '中枢洗牌',
      background: '平定嫪毐之乱的深层审讯牵连出吕不韦当初引荐嫪毐入宫的内幕，嬴政本欲直接诛杀吕不韦，因念其先王功劳与诸侯宾客求情而暂缓。',
      process: '前237年十月，嬴政正式罢免吕不韦相邦职务并令其就国河南封地；因其门客诸侯使者络绎不绝，嬴政再下严厉责问书，吕不韦恐遭诛连，于前235年饮鸩自尽。',
      impact: '彻底扫除相权专政的旧格局，使李斯、尉缭等新一代法家与军事谋臣登上历史舞台。',
      sourceRef: '《史记·吕不韦列传》',
      keyFigureIds: ['ying_zheng', 'lv_buwei', 'li_si']
    },
    {
      id: 'evt_237_zhuke',
      yearNum: -237,
      yearLabel: '前237年',
      era: '奠基蓄势',
      category: 'politics',
      categoryLabel: '政治与制度',
      title: '郑国渠事件与李斯《谏逐客书》',
      subtitle: '广纳天下英才，奠定强秦人才与水利基石',
      impactLevel: '国策确立',
      background: '韩国水工郑国入秦修渠实为“疲秦”间谍之事败露，秦宗室大臣乘机排外，进言驱逐一切六国客卿。',
      process: '曾为吕不韦舍人的楚人李斯也在被逐之列，乃上《谏逐客书》，痛陈秦穆公、孝公、惠王、昭王皆因重用客卿而成霸业，“泰山不让土壤，故能成其大；河海不择细流，故能就其深”。',
      impact: '嬴政立即撤销逐客令并复李斯官职，继续修建郑国渠使关中成为沃野，确保六国顶尖人才（李斯、尉缭等）继续为秦效力。',
      sourceRef: '《史记·李斯列传》',
      keyFigureIds: ['ying_zheng', 'li_si', 'wei_liao']
    },
    {
      id: 'evt_230_han',
      yearNum: -230,
      yearLabel: '前230年',
      era: '横扫六合',
      category: 'military',
      categoryLabel: '统一与军事',
      title: '内史腾灭韩，十年一统启幕',
      subtitle: '先弱后强、远交近攻，六国骨牌倒下第一张',
      impactLevel: '统一首战',
      background: '经尉缭定下“以重金离间六国、各个击破”大计后，秦国决定率先向紧邻关中、实力最弱的韩国开刀。',
      process: '前230年，秦派内史腾率大军攻韩，一举攻破韩都新郑，俘虏韩王安，将韩国故地改设为颍川郡。',
      impact: '十年灭六国战争正式开始，秦军打开直趋中原腹地与威慑魏、楚的东出通道。',
      sourceRef: '《史记·秦始皇本纪》',
      keyFigureIds: ['ying_zheng', 'wei_liao', 'li_si']
    },
    {
      id: 'evt_228_zhao',
      yearNum: -228,
      yearLabel: '前228年',
      era: '横扫六合',
      category: 'military',
      categoryLabel: '统一与军事',
      title: '王翦反间除李牧，攻破邯郸灭赵',
      subtitle: '扫平东方最强军事对手',
      impactLevel: '关键战役',
      background: '赵国名将李牧屡次挫败秦军锐气，成为秦东进的最大障碍。加之赵国连年地震、饥荒，国力疲敝。',
      process: '秦将王翦采纳郭开反间计，诱使昏庸的赵王迁杀害良将李牧、废黜司马尚。失去统帅的赵军迅即崩溃，前228年王翦攻入邯郸，俘赵王迁，设邯郸郡（公子嘉北逃建代国）。',
      impact: '战国后期最具战斗力的赵国覆灭，六国再无力在北方正面阻挡秦军铁骑。',
      sourceRef: '《史记·廉颇蔺相如列传》《史记·白起王翦列传》',
      keyFigureIds: ['ying_zheng', 'wang_jian']
    },
    {
      id: 'evt_227_jingke',
      yearNum: -227,
      yearLabel: '前227年',
      era: '横扫六合',
      category: 'court',
      categoryLabel: '宫廷权谋',
      title: '易水寒风：荆轲刺秦王',
      subtitle: '图穷匕见未能阻挡统一，反招秦军破燕',
      impactLevel: '刺杀风波',
      background: '秦灭赵后兵临燕国易水，燕太子丹孤注一掷，派刺客荆轲携督亢地图与樊於期首级入咸阳行刺秦王。',
      process: '荆轲与秦舞阳献图于咸阳宫，“图穷而匕首见”，刺杀瞬间嬴政绕柱奔逃，侍医夏无且以药囊击轲，嬴政终拔长剑断荆轲左股将其斩杀。',
      impact: '嬴政震怒之下立即增兵由王翦、辛胜渡易水大破燕代联军，燕王喜被迫斩太子丹首级献秦以求延喘。',
      sourceRef: '《史记·刺客列传》',
      keyFigureIds: ['ying_zheng', 'wang_jian']
    },
    {
      id: 'evt_225_wei',
      yearNum: -225,
      yearLabel: '前225年',
      era: '横扫六合',
      category: 'military',
      categoryLabel: '统一与军事',
      title: '王贲决水灌大梁灭魏',
      subtitle: '水淹三个月，魏都城崩王降',
      impactLevel: '中原底定',
      background: '魏国国都大梁（今开封）城池坚固、河渠环绕，秦军强攻损兵折将。',
      process: '秦大将王贲敏锐利用大梁地势低洼特点，引黄河与鸿沟之水决堤倒灌大梁城。洪水围困三月，城墙坍塌毁坏，魏王假被迫开城投降，后被杀，魏亡。',
      impact: '中原三晋故地尽入秦国版图，秦军得以集中全部力量决战南方楚国。',
      sourceRef: '《史记·秦始皇本纪》',
      keyFigureIds: ['ying_zheng', 'wang_ben']
    },
    {
      id: 'evt_223_chu',
      yearNum: -223,
      yearLabel: '前223年',
      era: '横扫六合',
      category: 'military',
      categoryLabel: '统一与军事',
      title: '王翦六十万大军破楚灭荆',
      subtitle: '李信二十万败绩后，老将王翦定鼎江南',
      impactLevel: '决定性大战',
      background: '此前年轻将领李信轻敌率二十万攻楚，遭楚将项燕奇袭惨败而归，嬴政亲赴频阳请出告老的王翦。',
      process: '王翦坚称“非六十万人不可”，出征前五次上表请赐美田宅园以示无异心。入楚后坚壁不出一年余，养精蓄锐待楚军东撤懈怠之际突然全军追击，大破楚军、杀项燕于蕲南，前223年俘楚王负刍，灭楚设楚郡、九江郡。',
      impact: '南方疆域辽阔的楚国覆亡，此后天下再无国家能与秦国相抗衡，然“楚虽三户，亡秦必楚”的仇怨亦深植江淮。',
      sourceRef: '《史记·白起王翦列传》',
      keyFigureIds: ['ying_zheng', 'wang_jian', 'xiang_yu']
    },
    {
      id: 'evt_221_unify',
      yearNum: -221,
      yearLabel: '前221年',
      era: '横扫六合',
      category: 'military',
      categoryLabel: '统一与军事',
      title: '灭燕平齐，六合一统',
      subtitle: '王贲长驱入临淄，齐王建不战而降',
      impactLevel: '千古一统',
      background: '前222年王贲攻破辽东俘燕王喜并俘代王嘉，六国仅余久不合纵、沉迷安逸的东方齐国。',
      process: '前221年，王贲率秦军自燕南下直扑齐国国都临淄，齐国多年未备战事且相国后胜受秦贿赂劝降，齐王建毫无抵抗开城投降，终被迁置共地饿死。',
      impact: '“六王毕，四海一”，中国历史首次实现大一统，大秦帝国正式诞生！',
      sourceRef: '《史记·秦始皇本纪》',
      keyFigureIds: ['ying_zheng', 'wang_ben', 'wang_jian']
    },
    {
      id: 'evt_221_system',
      yearNum: -221,
      yearLabel: '前221年',
      era: '大一统盛世',
      category: 'politics',
      categoryLabel: '政治与制度',
      title: '创立皇帝制、三公九卿与郡县制',
      subtitle: '奠定中国两千余年中央集权制度基石',
      impactLevel: '制度划时代',
      background: '面对前所未有的广袤帝国，丞相王绾等主张效法周代分封诸子镇守燕、齐、楚故地，引发激烈廷议。',
      process: '廷尉李斯力排众议，指出周代分封导致诸侯相攻、天子不能制，主张全面废分封、行郡县。嬴政采纳李斯建议，定尊号为“始皇帝”（自称“朕”，命为“制”、令为“诏”），中央设三公九卿，地方分三十六郡，并推行水德尚黑、书同文、车同轨、统一度量衡与半两钱。',
      impact: '彻底打破宗法贵族血缘政治，建立官僚制大一统国家形态，深刻塑造此后中国两千多年历史走向。',
      sourceRef: '《史记·秦始皇本纪》',
      keyFigureIds: ['ying_zheng', 'li_si', 'feng_quji']
    },
    {
      id: 'evt_215_xiongnu',
      yearNum: -215,
      yearLabel: '前215年',
      era: '大一统盛世',
      category: 'military',
      categoryLabel: '统一与军事',
      title: '蒙恬北击匈奴，修筑万里长城',
      subtitle: '收复河南地，连接秦赵燕旧长城',
      impactLevel: '边疆巨功',
      background: '北方游牧势力匈奴趁战国纷争南下占据河套水草丰美之地，威胁关中腹地安全。',
      process: '前215年，秦始皇命大将蒙恬率三十万大军北渡黄河，一举击溃匈奴，收复河南地设九原等四十余县；继而征发军民修筑西起临洮、东至辽东的万里长城，并修筑九原至甘泉的“秦直道”。',
      impact: '“却匈奴七百余里，胡人不敢南下而牧马”，保护了中原农耕文明，但长年北戍也耗费巨大国力与民夫。',
      sourceRef: '《史记·蒙恬列传》',
      keyFigureIds: ['ying_zheng', 'meng_tian']
    },
    {
      id: 'evt_214_lingqu',
      yearNum: -214,
      yearLabel: '前214年',
      era: '大一统盛世',
      category: 'military',
      categoryLabel: '统一与军事',
      title: '开凿灵渠，南定百越设三郡',
      subtitle: '沟通湘漓水系，岭南正式纳入中央版图',
      impactLevel: '开疆拓土',
      background: '秦军首次南征百越时，因五岭险阻、粮饷转运极难，主帅屠睢阵亡，战事陷入胶着。',
      process: '始皇命史禄主持开凿“灵渠”，以精妙的铧嘴分水工程连通长江支流湘江与珠江支流漓江，打通水路漕运。任嚣、赵佗乘胜平定岭南，设立桂林、象郡、南海三郡，并徙中原民五十万戍守五岭。',
      impact: '首次将两广及岭南地区正式纳入中国统一行政版图，灵渠成为世界水利史奇迹。',
      sourceRef: '《史记·秦始皇本纪》《淮南子》',
      keyFigureIds: ['ying_zheng']
    },
    {
      id: 'evt_213_fenshu',
      yearNum: -213,
      yearLabel: '前213年',
      era: '大一统盛世',
      category: 'politics',
      categoryLabel: '政治与制度',
      title: '焚书坑儒（前213—前212年）',
      subtitle: '“以古非今”引发思想大钳制，扶苏直谏被贬',
      impactLevel: '文化剧震',
      background: '咸阳宫寿宴上，博士淳于越批评郡县制“事不师古”，主张恢复分封；翌年方士侯生、卢生私下非议始皇“刚戾自用”后潜逃。',
      process: '前213年丞相李斯上书建议：除《秦记》、医药卜筮种树之书外，民间所藏《诗》《书》百家语限期三十日送交官府焚毁，“偶语《诗》《书》者弃市，以古非今者族”。前212年因方士议政逃亡，始皇下令查办咸阳诸生，活埋四百六十余名方士儒生于骊山。',
      impact: '长公子扶苏冒死直谏“天下初定，恐不安”，触怒始皇被派赴上郡监蒙恬军；此举沉重打击先秦学术文化，极大激化了知识阶层对秦朝的不满。',
      sourceRef: '《史记·秦始皇本纪》《史记·儒林列传》',
      keyFigureIds: ['ying_zheng', 'li_si', 'fu_su']
    },
    {
      id: 'evt_212_epang',
      yearNum: -212,
      yearLabel: '前212年',
      era: '大一统盛世',
      category: 'politics',
      categoryLabel: '政治与制度',
      title: '大兴阿房宫与骊山陵（兵马俑）',
      subtitle: '征发隐宫徒刑者七十余万人，民力渐竭',
      impactLevel: '民怨累积',
      background: '秦始皇认为咸阳宫廷狭小不足以匹配一统帝国威仪，同时自即位起便不断扩建位于骊山的宏大地下陵寝。',
      process: '前212年下令于渭水之南上林苑中营建阿房宫前殿（东西五百步，南北五十丈），并与骊山陵（内藏庞大的陶制兵马俑地下军阵）并行施工，征调全国刑徒、隐宫奴隶七十余万人昼夜劳作。',
      impact: '虽然留下了兵马俑等人类文明奇观，却耗尽帝国财政与青壮劳力，“力役三十倍于古”，成为秦末农民大起义的直接社会导火索。',
      sourceRef: '《史记·秦始皇本纪》',
      keyFigureIds: ['ying_zheng']
    },
    {
      id: 'evt_210_shaqiu',
      yearNum: -210,
      yearLabel: '前210年7月',
      era: '帝国崩塌',
      category: 'court',
      categoryLabel: '宫廷权谋',
      title: '始皇崩于沙丘，矫诏之变爆发',
      subtitle: '赵高、李斯、胡亥密谋篡改遗诏，逼死扶苏蒙恬',
      impactLevel: '生死拐点',
      background: '前210年秦始皇第五次东巡途中积劳成疾，行至平原津病危，临终命赵高拟写遗诏给上郡的扶苏：“以兵属蒙恬，与丧会咸阳而葬。”',
      process: '诏书未及发出，始皇已在沙丘平台（今河北广宗）病逝。赵高私扣遗诏秘不发丧（以鲍鱼乱尸臭），一面说服贪慕荣华的少子胡亥，一面威逼利诱左丞相李斯合谋，假传始皇诏书立胡亥为太子，并另发假诏指责扶苏不孝、蒙恬不忠，赐死二人。扶苏闻诏自刎，蒙恬疑而请复奏，仍被囚死阳周。',
      impact: '帝国最稳健的皇位继承人与北方核心军政统帅瞬间毁灭，大秦王朝的中枢合法性与政治稳定就此土崩瓦解。',
      sourceRef: '《史记·秦始皇本纪》《史记·李斯列传》',
      keyFigureIds: ['ying_zheng', 'zhao_gao', 'li_si', 'hu_hai', 'fu_su', 'meng_tian', 'meng_yi']
    },
    {
      id: 'evt_210_purge',
      yearNum: -210,
      yearLabel: '前210冬—前209年',
      era: '帝国崩塌',
      category: 'court',
      categoryLabel: '宫廷权谋',
      title: '二世屠戮宗室与蒙毅等重臣',
      subtitle: '十二公子戮死咸阳市，十公主矺死于杜',
      impactLevel: '自毁长城',
      background: '胡亥既非正统嗣君，心中常惧诸兄与先帝老臣不服，赵高乘机劝其“严法刻诛、尽除先帝故臣”。',
      process: '胡亥采用赵高“督责之术”，先于代郡赐死蒙毅，随后大肆株连宗室：将十二名公子戮死于咸阳市，十名公主车裂或矺死于杜邮；公子将闾兄弟三人在内宫被迫拔剑自刎，公子高恐连累全族只能自请为始皇殉葬。',
      impact: '宗室与开国文武功臣几乎屠戮殆尽，皇室彻底孤立，为赵高个人独揽朝政扫清了一切制衡力量。',
      sourceRef: '《史记·李斯列传》《史记·蒙恬列传》',
      keyFigureIds: ['hu_hai', 'zhao_gao', 'meng_yi', 'gongzi_gao', 'gongzi_jianglv']
    },
    {
      id: 'evt_209_dazexiang',
      yearNum: -209,
      yearLabel: '前209年7月',
      era: '帝国崩塌',
      category: 'rebellion',
      categoryLabel: '秦末起义',
      title: '大泽乡起义：“王侯将相宁有种乎”',
      subtitle: '陈胜吴广揭竿而起，天下群雄云集响应',
      impactLevel: '帝国动摇',
      background: '二世元年，九百名贫苦闾左戍卒奉命征发赴渔阳戍边，行至蕲县大泽乡（今安徽宿州）遇连日大雨，道路不通，注定失期；按秦律“失期，法皆斩”。',
      process: '屯长陈胜、吴广决定鱼腹藏书、篝火狐鸣聚众起义，斩杀秦押解将尉，喊出“且壮士不死即已，死即举大名耳，王侯将相宁有种乎！”。起义军迅速攻占陈县建立“张楚”政权，周文率西征军一度逼近距咸阳仅数十里的戏水，直至章邯紧急赦免骊山刑徒迎击方暂缓危机。',
      impact: '中国历史上第一次大规模农民大起义爆发，六国旧贵族（项梁项羽、田儋、魏咎、刘邦等）纷纷趁势举兵，秦帝国陷入全面内战。',
      sourceRef: '《史记·陈涉世家》',
      keyFigureIds: ['chen_sheng', 'wu_guang', 'zhang_han', 'hu_hai']
    },
    {
      id: 'evt_208_lisi_death',
      yearNum: -208,
      yearLabel: '前208年7月',
      era: '帝国崩塌',
      category: 'court',
      categoryLabel: '宫廷权谋',
      title: '李斯腰斩夷三族，冯去疾自杀',
      subtitle: '“吾欲与若复牵黄犬俱出上蔡东门逐狡兔，岂可得乎”',
      impactLevel: '中枢崩溃',
      background: '关东起义如火如荼，胡亥仍复作阿房宫、深居不见群臣。右丞相冯去疾、左丞相李斯、将军冯劫联名进谏请求暂停宫殿役作。',
      process: '胡亥勃然大怒将三人下狱，冯去疾、冯劫以“将相不辱”愤然自杀；赵高乘机罗织罪名诬陷李斯及其子三川守李由与陈胜叛军勾结，对李斯施以严刑逼供。前208年七月，李斯被具五刑后腰斩于咸阳，并夷灭三族。',
      impact: '大秦帝国最后一位拥有全局治理经验的元老丞相惨死，赵高顺势出任“中丞相”，帝国行政中枢彻底沦为奸佞私产。',
      sourceRef: '《史记·李斯列传》',
      keyFigureIds: ['li_si', 'zhao_gao', 'feng_quji', 'hu_hai']
    },
    {
      id: 'evt_207_zhilu',
      yearNum: -207,
      yearLabel: '前207年夏',
      era: '帝国崩塌',
      category: 'court',
      categoryLabel: '宫廷权谋',
      title: '赵高“指鹿为马”权倾朝野',
      subtitle: '忠良尽失，百官畏惧不敢言',
      impactLevel: '权威破产',
      background: '赵高既杀李斯、独掌中枢后，谋划进一步架空甚至取代秦二世胡亥，但恐群臣不从，遂决定测试朝堂忠奸。',
      process: '前207年，赵高献给胡亥一头鹿却故意称之曰“马”。胡亥笑道：“丞相误邪？谓鹿为马。”赵高乃问左右群臣，群臣有的默不作声，有的阿谀言马以顺赵高，个别直言言鹿者事后悉数被赵高以其他罪名暗中诛杀。',
      impact: '朝廷从此只知赵高而不知皇帝，前线将领章邯派司马欣归朝求援竟三日不得见，直接逼反秦军最后的主力。',
      sourceRef: '《史记·秦始皇本纪》',
      keyFigureIds: ['zhao_gao', 'hu_hai', 'zhang_han']
    },
    {
      id: 'evt_207_julu',
      yearNum: -207,
      yearLabel: '前207年6—7月',
      era: '帝国崩塌',
      category: 'rebellion',
      categoryLabel: '秦末起义',
      title: '巨鹿之战：项羽破釜沉舟，章邯降楚',
      subtitle: '秦帝国主力野战军二十余万人彻底覆灭',
      impactLevel: '致命重创',
      background: '章邯破项梁后北上，会合王离二十万北方边防军团重重围困赵王歇于巨鹿，诸侯援军作壁上观不敢进战。',
      process: '前207年，项羽斩杀畏敌的宋义，率楚军全部渡过漳河，“皆沉船，破釜甑，烧庐舍，持三日粮，以示士卒必死，无一还心”。九战九捷俘虏王离、击杀苏角。章邯退保棘原，求援朝廷反遭赵高派使责难，进退维谷之下于殷墟洹水南与项羽盟誓，率二十万秦军集体降楚。',
      impact: '帝国历经百年积攒的北方精锐与关中主力军团一朝丧尽，咸阳从此再无大军可守。',
      sourceRef: '《史记·项羽本纪》',
      keyFigureIds: ['xiang_yu', 'zhang_han', 'zhao_gao']
    },
    {
      id: 'evt_207_wangyi',
      yearNum: -207,
      yearLabel: '前207年8月',
      era: '帝国崩塌',
      category: 'court',
      categoryLabel: '宫廷权谋',
      title: '望夷宫政变：胡亥被逼自杀',
      subtitle: '赵高遣女婿阎乐发兵逼宫，二世欲为黔首而不可得',
      impactLevel: '帝王陨落',
      background: '章邯降楚后，刘邦已破南阳直逼武关，关中大震。赵高自知此前欺瞒胡亥“关东盗不足忧”，恐被问罪遂先下手为强。',
      process: '趁胡亥斋居于望夷宫（今陕西泾阳），赵高与咸阳令女婿阎乐合谋发兵千余人突入宫门，射杀卫士。胡亥仓皇逃入楼中，哀求“愿得一郡为王”“愿为万户侯”“愿与妻子为黔首（平民）”，皆被阎乐冷酷拒绝，最终胡亥被迫自杀，年仅二十四岁。',
      impact: '赵高本欲自立为帝，但大殿玉玺坠地无人响应且风声危急，只好去秦帝号，改立子婴为秦王。',
      sourceRef: '《史记·秦始皇本纪》',
      keyFigureIds: ['zhao_gao', 'hu_hai', 'zi_ying']
    },
    {
      id: 'evt_207_kill_zhaogao',
      yearNum: -207,
      yearLabel: '前207年9月',
      era: '帝国崩塌',
      category: 'court',
      categoryLabel: '宫廷权谋',
      title: '子婴斋宫刺杀赵高，夷其三族',
      subtitle: '大秦帝国最后一位宗室的反击与清算',
      impactLevel: '除奸回响',
      background: '赵高立子婴为秦王，命其斋戒五日后往宗庙受传国玉玺，实则欲在宗庙混乱中袭杀子婴以取而代之。',
      process: '子婴早从前朝惨剧看透赵高豺狼之心，携二子与亲信宦官韩谈密谋，斋戒五日后称病拒赴宗庙。赵高数次派使请驾未果，只好亲自入斋宫催促，子婴立即命韩谈伏剑将其刺死，并下令诛灭赵高三族于咸阳市。',
      impact: '虽清除了祸乱朝纲的权奸赵高，但此时关中门户嶢关已被刘邦攻破，大秦已回天乏术。',
      sourceRef: '《史记·秦始皇本纪》',
      keyFigureIds: ['zi_ying', 'zhao_gao']
    },
    {
      id: 'evt_207_surrender',
      yearNum: -207,
      yearLabel: '前207年10月',
      era: '帝国崩塌',
      category: 'rebellion',
      categoryLabel: '秦末起义',
      title: '轵道旁素车白马，子婴降刘邦',
      subtitle: '建国十五年，大秦帝国正式灭亡',
      impactLevel: '王朝终结',
      background: '前207年八月刘邦攻破武关，九月绕嶢关重创秦最后守军并抵灞上，派使者劝降秦王子婴。',
      process: '在位仅四十六日的子婴深知大势已去，遂素车白马，颈系丝绳（以示待罪受缚），亲捧天子御玺、兵符与节杖，于咸阳东门外轵道亭旁向沛公刘邦投降。刘邦依约受降并封存秦宫财宝，召关中父老宣布“约法三章”，全城欢呼。',
      impact: '自前221年称始皇帝至前207年10月（秦历岁首十月）降汉，大秦大一统帝国历三主、享国十五年而终。',
      sourceRef: '《史记·秦始皇本纪》《史记·高祖本纪》',
      keyFigureIds: ['zi_ying', 'liu_bang']
    },
    {
      id: 'evt_206_burn_xianyang',
      yearNum: -206,
      yearLabel: '前206年正月',
      era: '帝国崩塌',
      category: 'rebellion',
      categoryLabel: '秦末起义',
      title: '项羽入关杀子婴，火烧咸阳宫',
      subtitle: '“三月火不灭”，帝国残影彻底化为灰烬',
      impactLevel: '历史余波',
      background: '刘邦虽先入关中受降，但实力远逊手握四十万大军的项羽。鸿门宴后，项羽率诸侯军浩荡开入咸阳。',
      process: '前206年初，项羽入关后不顾约降原则，下令斩杀已投降的秦王子婴及诸秦宗室，纵兵屠掠咸阳城，发掘秦陵并纵火焚烧咸阳宫室，“火三月不灭”。随后分封十八路诸侯，自封西楚霸王，封刘邦为汉王。',
      impact: '秦帝国物质都城彻底化作焦土，天下随即进入四年楚汉相争，直至前202年刘邦建立大汉王朝继承并改良了秦朝的大一统制度。',
      sourceRef: '《史记·项羽本纪》',
      keyFigureIds: ['xiang_yu', 'zi_ying', 'liu_bang']
    }
  ],

  institutions: {
    emperorSystem: {
      title: '至高皇权 · 皇帝制度',
      subtitle: '“德兼三皇，功过五帝” —— 皇权独尊、皇位世袭、水德尚黑',
      points: [
        { label: '称号尊号', detail: '采“三皇”“五帝”合称“皇帝”，嬴政自号“始皇帝”，望二世、三世至于万世。' },
        { label: '名讳制度', detail: '皇帝自称“朕”，命为“制”，令为“诏”，印称“玺”，天下之事无大小皆决于上。' },
        { label: '五德终始', detail: '秦推“水德”，色尚黑，数以六为纪（符、法冠皆六寸，舆六尺，六尺为步），改十月为岁首。' }
      ]
    },
    threeDukes: [
      {
        title: '丞相',
        badge: '百官之长 · 行政中枢',
        holders: '王绾、李斯（左）、冯去疾（右）',
        duty: '“掌丞天子，助理万机”，总领全国行政政务、百官考核与奏章呈报，常分左右二相以相互制衡。'
      },
      {
        title: '太尉',
        badge: '全国最高军事长官',
        holders: '常虚设（国尉尉缭曾掌军谋）',
        duty: '掌全国军政武事与将帅调遣，然秦始皇常虚设太尉一职不授实人，由皇帝直接以虎符掌控全国兵权。'
      },
      {
        title: '御史大夫',
        badge: '副丞相 · 监察百官',
        holders: '冯劫（曾任）',
        duty: '位上卿，掌图籍秘书、受公卿奏事，并纠察弹劾百官违法失职，直接向皇帝负责，构成行政与监察双轨制衡。'
      }
    ],
    nineMinisters: [
      { name: '奉常', duty: '掌宗庙礼仪、祭祀占卜与太学博士，维系帝国礼制正统。' },
      { name: '郎中令', duty: '掌宫殿掖门户及皇帝侍卫郎官，直接护卫君主安全（赵高曾任）。' },
      { name: '卫尉', duty: '掌宫门屯卫兵，统率卫士守卫宫城外围防线。' },
      { name: '太仆', duty: '掌皇帝舆马、车辇及帝国马政牧苑，兼管边军战马调配。' },
      { name: '廷尉', duty: '掌全国刑狱司法与法律解释，为最高审判机关长官（李斯曾任）。' },
      { name: '典客', duty: '掌诸侯归义及周边少数民族、邦交宾客接待事务。' },
      { name: '宗正', duty: '掌皇室宗族名籍、爵禄与内部奖惩事宜。' },
      { name: '治粟内史', duty: '掌国家谷货租税、粮食调拨与帝国公共财政（又称大农）。' },
      { name: '少府', duty: '掌山海池泽之税与皇室私府手工业、器物供养（章邯曾任）。' }
    ],
    localSystem: [
      {
        level: '郡级（全国三十六郡 → 增至四十余郡）',
        officials: '郡守（行政） · 郡尉（军事） · 监御史（中央派驻监察）',
        desc: '郡官均由皇帝直接任免调动，废除世袭封国，切断地方割据土壤。'
      },
      {
        level: '县级（万户以上设令，万户以下设长）',
        officials: '县令/长（行政） · 县丞（文书刑狱） · 县尉（治安捕盗）',
        desc: '上承郡守政令，下统基层赋役、户籍与司法执行，是帝国运转的核心齿轮。'
      },
      {
        level: '基层乡亭里（编户齐民）',
        officials: '三老（教化） · 啬夫（听讼赋税） · 游徼（巡禁贼盗） · 亭长',
        desc: '十里一亭，十亭一乡，辅以什伍连坐制度，将国家控制力深入到每一个农户。'
      }
    ],
    standardizations: [
      {
        id: 'std_text',
        title: '书同文',
        subtitle: '小篆定标准 · 隶书便日常',
        tag: '文化凝聚',
        detail: '废除战国六国异形文字，由丞相李斯、赵高、胡毋敬整理秦篆作《仓颉篇》等字书推行“小篆”作为官方标准体，同时程邈整理简化“隶书”用于官府日常文书。',
        legacy: '使语言方言迥异的华夏大地拥有统一的书面语系，成为中华文明历经分裂仍能再合一的精神纽带。'
      },
      {
        id: 'std_axle',
        title: '车同轨',
        subtitle: '轮距统一六尺 · 驰道直道通全国',
        tag: '交通命脉',
        detail: '统一天下车轨宽度为六尺，避免道路辙印混乱；并以咸阳为中心修筑宽五十步的“驰道”网通达燕齐吴楚，同时命蒙恬修九原至甘泉“秦直道”、开灵渠连湘漓。',
        legacy: '极大提升军事快速反应能力与跨区域商业物流效率，确立了古代中国的国家干线交通网络。'
      },
      {
        id: 'std_measure',
        title: '统一度量衡与货币',
        subtitle: '商鞅方升为尺 · 圆形方孔半两钱',
        tag: '经济一统',
        detail: '以商鞅所制量器与秦诏版铁权为法定标准，全国统一长度（寸尺丈引）、容积（合升斗桶）和重量（铢两斤钧石）；废除刀币、布币、蚁鼻钱，通行上币黄金（镒）与下币铜质“半两”方孔圆钱。',
        legacy: '消除地域贸易壁垒与赋税计量混乱，方孔圆钱形制影响中国古代货币两千一百余年。'
      },
      {
        id: 'std_law',
        title: '行同伦 · 统一律令与历法',
        subtitle: '云梦睡虎地秦简所见精细法制',
        tag: '法度秩序',
        detail: '整合完善《秦律》十八种（涵盖田律、仓律、军爵律、效律等），明确“以法为教、以吏为师”；统一以十月为岁首（颛顼历），规范社会伦理与迁徙户籍制度（如实自占土地与人口）。',
        legacy: '展现极高的国家行政精细度与法治意识，但其苛酷严刑（如轻罪重罚、连坐失期斩）亦埋下民众反抗火种。'
      }
    ]
  },

  collapseChain: [
    {
      step: 1,
      year: '前210年7月',
      title: '沙丘之变 · 断绝合法皇嗣',
      trigger: '秦始皇东巡病逝于沙丘平台，遗诏命扶苏返咸阳主持丧礼并继位。',
      actors: '赵高、李斯、胡亥',
      consequence: '赵高扣留遗诏并威逼李斯、诱惑胡亥合谋篡改遗诏，以假诏逼杀长公子扶苏与北疆名将蒙恬。',
      damage: '帝国原本最稳妥的政治接班人与三十万北防军支柱一夜摧毁，皇位正统性彻底丧失。',
      severity: 35,
      eventId: 'evt_210_shaqiu'
    },
    {
      step: 2,
      year: '前210冬—前209年',
      title: '屠戮宗室名将 · 自毁帝国干城',
      trigger: '胡亥忌惮诸兄及先帝功臣不服，赵高乘机献“督责之术”。',
      actors: '胡亥、赵高、蒙毅、十二公子、十公主',
      consequence: '赐死蒙毅，于咸阳市与杜邮屠杀十二公子、十公主（公子将闾自刎、公子高殉葬），后复腰斩李斯、逼死冯去疾。',
      damage: '皇室拱卫力量与开国治国骨干被血洗殆尽，皇帝完全陷入赵高一人的信息茧房。',
      severity: 55,
      eventId: 'evt_210_purge'
    },
    {
      step: 3,
      year: '前209年7月',
      title: '暴政激变 · 大泽乡揭竿起义',
      trigger: '苛政重役叠加“失期法皆斩”，九百戍卒被大雨阻于大泽乡。',
      actors: '陈胜、吴广、六国旧贵族',
      consequence: '“王侯将相宁有种乎”一声呐喊，张楚政权建立，六国旧贵族项梁、田儋、魏咎等全面复国起兵，关东彻底沸腾。',
      damage: '秦朝基层控制网在关东地区迅速瘫痪，财政征收与兵源补给遭遇腰斩。',
      severity: 72,
      eventId: 'evt_209_dazexiang'
    },
    {
      step: 4,
      year: '前207年6—7月',
      title: '巨鹿覆没 · 帝国主力军团尽丧',
      trigger: '朝廷“指鹿为马”后赵高专权猜忌，拒发援兵反派使者责难前线。',
      actors: '项羽、章邯、王离、赵高',
      consequence: '项羽破釜沉舟全歼王离二十万长城边军，章邯退无援兵、进惧赵高诛杀，于洹水率二十万刑徒主力降楚。',
      damage: '大秦帝国历经百年打造的野战机动主力军彻底清零，关中门户大开。',
      severity: 88,
      eventId: 'evt_207_julu'
    },
    {
      step: 5,
      year: '前207年8月',
      title: '望夷宫政变 · 中枢彻底瓦解',
      trigger: '赵高长期欺瞒前线惨败，惧胡亥追责遂抢先发动弑君政变。',
      actors: '赵高、阎乐、胡亥',
      consequence: '阎乐发兵攻入望夷宫，胡亥求为“黔首”而不可得，被迫自杀；赵高图谋篡位未果，只得去帝号改立子婴为秦王。',
      damage: '最高皇权威信全面破产，中枢在最后关头陷入极度内耗与真空。',
      severity: 95,
      eventId: 'evt_207_wangyi'
    },
    {
      step: 6,
      year: '前207年10月—前206年',
      title: '轵道降汉 · 咸阳宫炬火落幕',
      trigger: '子婴虽于斋宫伏杀赵高，然刘邦已破嶢关兵临灞上。',
      actors: '子婴、刘邦、项羽',
      consequence: '在位四十六日的子婴素车白马、系颈以组于轵道旁降刘邦；月余后项羽入关斩子婴，焚毁咸阳宫“火三月不灭”。',
      damage: '享国十五年（前221—前207）的首个大一统帝国轰然崩塌，留待汉家承其制度而易其酷政。',
      severity: 100,
      eventId: 'evt_207_surrender'
    }
  ]
};
