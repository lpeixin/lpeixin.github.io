/* ==========================================================================
   两晋帝王全谱数据库（奠基三公 + 西晋4帝 + 东晋11帝）
   史实依据：《晋书》《资治通鉴》
   ========================================================================== */

export const JIN_FOUNDERS = [
  {
    id: 'sima_yi',
    personId: 'sima_yi',
    eraGroup: 'founder',
    eraLabel: '晋室奠基 · 追尊高祖',
    templeName: '高祖（追尊）',
    posthumousName: '宣皇帝',
    name: '司马懿',
    courtesyName: '仲达',
    reignText: '239–251 辅魏专政（未称帝）',
    startYear: 249,
    endYear: 251,
    reignYears: 0,
    eraNames: ['魏正始、嘉平年间'],
    lifespan: '179–251（享年73岁）',
    succession: '魏明帝托孤辅政，经高平陵之变诛曹爽而独揽魏柄',
    politicalPatterns: ['高平陵之变', '河内世族崛起', '隐忍夺权'],
    summary:
      '河内温县士族领袖，历仕曹操、曹丕、曹叡三代。嘉平元年（249年）趁魏帝曹芳谒高平陵，发动政变诛灭宗室辅政大臣曹爽一党，自此魏室军政大权尽归司马氏，为西晋代魏奠定根基。',
    evaluation:
      '《晋书》称其“少有奇节，聪明多大略”；史家多肯定其抵御蜀吴之功，亦批评高平陵诛戮过甚、开晋代权臣篡夺与门阀政治之先声。',
    quote: '“太祖之所忌，宣帝之所防，高平陵之变，魏祚遂移。”——《资治通鉴》'
  },
  {
    id: 'sima_shi',
    personId: 'sima_shi',
    eraGroup: 'founder',
    eraLabel: '晋室奠基 · 追尊世宗',
    templeName: '世宗（追尊）',
    posthumousName: '景皇帝',
    name: '司马师',
    courtesyName: '子元',
    reignText: '251–255 抚军大将军执政',
    startYear: 251,
    endYear: 255,
    reignYears: 0,
    eraNames: ['魏嘉平、正元年间'],
    lifespan: '208–255（享年48岁）',
    succession: '继父司马懿辅政，平定淮南毌丘俭之叛并废魏帝曹芳',
    politicalPatterns: ['废立魏帝', '平定淮南二叛', '隐蓄死士'],
    summary:
      '司马懿长子，沉毅有谋，早年阴养死士三千以备高平陵之变。执政期间果断废黜不服控制的魏帝曹芳，改立高贵乡公曹髦；正元二年（255年）亲征平定毌丘俭、文钦淮南起兵，归途病卒于许昌。',
    evaluation:
      '以军功与决断巩固司马氏对曹魏朝廷及淮南重镇的控制，临终将大权平稳交予弟司马昭，未致政局中绝。',
    quote: '“景王沈毅有大略，废立之际，朝野震肃。”——《晋书·景帝纪》'
  },
  {
    id: 'sima_zhao',
    personId: 'sima_zhao',
    eraGroup: 'founder',
    eraLabel: '晋室奠基 · 追尊太祖',
    templeName: '太祖（追尊）',
    posthumousName: '文皇帝',
    name: '司马昭',
    courtesyName: '子上',
    reignText: '255–265 大将军·相国·晋王',
    startYear: 255,
    endYear: 265,
    reignYears: 0,
    eraNames: ['魏甘露、景元、咸熙年间'],
    lifespan: '211–265（享年55岁）',
    succession: '承兄司马师大权，260年弑曹髦立曹奂，263年灭蜀，264年进封晋王',
    politicalPatterns: ['甘露之变', '魏灭蜀之战', '九锡封晋王'],
    summary:
      '司马懿次子。甘露五年（260年）镇压魏帝曹髦讨伐，成济弑君，昭改立曹奂；景元四年（263年）遣钟会、邓艾分兵灭蜀汉；咸熙元年（264年）受封晋王，建立晋国百官与五等爵制，咸熙二年八月病逝，数月后长子司马炎即受禅称帝。',
    evaluation:
      '“司马昭之心，路人所知也。”他完成灭蜀大业并确立西晋立国制度框架，使曹魏禅代成为水到渠成之局。',
    quote: '“及蜀平，晋王受九锡，礼绝百僚，禅代之势成矣。”——《资治通鉴》'
  }
];

export const JIN_EMPERORS = [
  // ==================== 西晋四帝（266–316） ====================
  {
    id: 'sima_yan',
    personId: 'sima_yan',
    dynasty: 'western_jin',
    dynastyLabel: '西晋',
    order: 1,
    templeName: '世祖',
    posthumousName: '武皇帝',
    name: '司马炎',
    courtesyName: '安世',
    startYear: 266,
    endYear: 290,
    reignYears: 25,
    reignText: '266–290（25年，泰始元年十二月至太熙元年四月）',
    eraNames: ['泰始（265/266–274）', '咸宁（275–280）', '太康（280–289）', '太熙（290）'],
    lifespan: '236–290（享年55岁）',
    succession: '禅让：265年袭晋王，266年2月（泰始元年十二月丙寅）受魏元帝曹奂禅让登基',
    politicalPatterns: ['代魏建晋', '分封宗室诸王', '太康之治与灭吴一统', '占田课田制', '罢州郡兵'],
    summary:
      '司马昭长子，西晋开国皇帝。泰始初年大封同姓宗室二十七王为诸侯并许自选官属、领兵镇守要冲；泰始四年颁《泰始律》。咸宁五年至太康元年（279–280年）大举伐吴，降孙皓，结束东汉末年以来近百年分裂。统一后推行占田课田制、罢州郡武备，出现“太康之治”的短暂繁荣，但晚年耽于宴游、放任士族奢靡，又坚持立暗弱太子司马衷，种下八王之乱与永嘉丧乱祸根。',
    evaluation:
      '功在平吴混一、休养生息；失在矫枉过正大封宗王、去州郡兵而致内轻外重，且储君人选失当，致身死而乱起。',
    quote: '“帝宇量弘厚，造次必于仁恕；然怠于政术，耽于游宴，宠树外戚，卒启乱阶。”——《晋书·武帝纪》'
  },
  {
    id: 'sima_zhong',
    personId: 'sima_zhong',
    dynasty: 'western_jin',
    dynastyLabel: '西晋',
    order: 2,
    templeName: '无',
    posthumousName: '孝惠皇帝',
    name: '司马衷',
    courtesyName: '正度',
    startYear: 290,
    endYear: 307,
    reignYears: 17,
    reignText: '290–307（17年，301年曾被司马伦短暂废为太上皇）',
    eraNames: ['永熙', '永平', '元康', '永康', '永宁', '太安', '永安', '建武', '永兴', '光熙'],
    lifespan: '259–307（享年48岁）',
    succession: '嫡长子继位，但实权长期落入外戚杨骏、皇后贾南风及八王手中',
    politicalPatterns: ['贾南风专权', '八王之乱（291–306）', '皇权彻底傀儡化', '五胡初起'],
    summary:
      '晋武帝次子（长兄早夭）。性情憨直愚钝，面对灾荒说出“何不食肉糜”。即位初杨骏专权；元康元年（291年）皇后贾南风借楚王司马玮杀杨骏及汝南王司马亮，独掌朝政九年；永康元年（300年）贾后废杀太子司马遹，触发赵王司马伦政变并短暂篡位。此后诸王混战连年，惠帝本人屡被挟持迁徙长安、洛阳，光熙元年十一月在洛阳疑似被东海王司马越毒杀。',
    evaluation:
      '个人仁弱无治国之才，成为宗室诸王争夺权柄的符号与筹码；十六年动荡消耗尽西晋国力，刘渊、李雄遂趁势建国。',
    quote: '“及居大位，政出群下，纲纪大坏，货贿公行……遂使天下骚然，生灵涂炭。”——《晋书·惠帝纪》'
  },
  {
    id: 'sima_chi',
    personId: 'sima_chi',
    dynasty: 'western_jin',
    dynastyLabel: '西晋',
    order: 3,
    templeName: '无',
    posthumousName: '孝怀皇帝',
    name: '司马炽',
    courtesyName: '丰度',
    startYear: 307,
    endYear: 313,
    reignYears: 6,
    reignText: '307–313（在位6年，311年被俘，313年遇害）',
    eraNames: ['永嘉（307–313）'],
    lifespan: '284–313（享年30岁）',
    succession: '皇太弟继统（司马越立之）',
    politicalPatterns: ['东海王司马越专政', '王衍清谈误国', '永嘉之乱（311）', '衣冠南渡滥觞'],
    summary:
      '晋武帝第二十五子，幼好学明敏，尝有中兴之志，然实权握于太傅东海王司马越之手。永嘉五年（311年）司马越病卒，主力晋军十余万于苦县宁平城被石勒全歼；六月，汉赵将领刘曜、王弥、石勒攻陷洛阳，焚毁宫庙，杀王公百官三万余人，俘怀帝北迁平阳，史称“永嘉之乱”。永嘉七年（313年）正月初一朝会受辱后被刘聪毒杀。',
    evaluation:
      '怀帝才质远胜惠帝，奈何“天不悔祸，大势已去”，空怀救世之心而无统兵之权，终成亡国之君。',
    quote: '“怀帝承乱之后，虽有清心，而威权不立，卒罹平阳之辱。”——《资治通鉴》'
  },
  {
    id: 'sima_ye',
    personId: 'sima_ye',
    dynasty: 'western_jin',
    dynastyLabel: '西晋',
    order: 4,
    templeName: '无',
    posthumousName: '孝愍皇帝',
    name: '司马邺',
    courtesyName: '彦旗',
    startYear: 313,
    endYear: 316,
    reignYears: 4,
    reignText: '313–316（在位4年，建兴四年十一月降汉）',
    eraNames: ['建兴（313–317，东晋初亦沿用至317春）'],
    lifespan: '300–318（享年18岁）',
    succession: '宗室拥立（武帝孙、吴王司马晏之子，怀帝遇害后于长安登基）',
    politicalPatterns: ['长安孤城抗汉', '西晋覆亡（316）', '青衣行酒之辱'],
    summary:
      '晋武帝之孙。洛阳陷落后辗转入关中，被贾疋、索綝、麴允等奉为皇太子；怀帝死讯传来后于建兴元年（313年）四月在长安即位。时关中饥馑连年，百官采野谷充饥，外援断绝。建兴四年（316年）十一月刘曜围攻长安，外城陷落，司马邺肉袒出降，西晋灭亡。次年（317/318年冬）在平阳遭刘聪令着青衣行酒辱后遇害。',
    evaluation:
      '年少临危受命，苦撑长安残局四年，最终在粮尽援绝中社稷倾覆，西晋五十一载统一王朝至此终结。',
    quote: '“愍帝即位于丧乱之余，寄命孤城，虽有忠臣义士，莫救其亡。”——《晋书·愍帝纪》'
  },

  // ==================== 东晋十一帝（317–420） ====================
  {
    id: 'sima_rui',
    personId: 'sima_rui',
    dynasty: 'eastern_jin',
    dynastyLabel: '东晋',
    order: 5,
    templeName: '中宗',
    posthumousName: '元皇帝',
    name: '司马睿',
    courtesyName: '景文',
    startYear: 317,
    endYear: 323,
    reignYears: 6,
    reignText: '317–323（317年即晋王，318年称帝，在位6年）',
    eraNames: ['建武（317–318）', '太兴（318–321）', '永昌（322–323）'],
    lifespan: '276–323（享年47岁）',
    succession: '疏宗入继（宣帝曾孙、琅琊恭王司马觐之子，受北方南渡士族与江东大族共推）',
    politicalPatterns: ['衣冠南渡', '王与马，共天下', '侨置郡县', '王敦之乱', '祖逖北伐'],
    summary:
      '司马懿曾孙，永嘉元年（307年）在王导辅佐下出镇建邺。西晋灭亡后，建武元年（317年）三月受南渡与吴中士族拥戴即晋王位，太兴元年（318年）闻愍帝遇害而正式称帝，建立东晋。初期倚重琅琊王导安抚南北士族，形成“王与马，共天下”的门阀共治格局；后因起用刘隗、刁协试图抑制王氏，激起王敦举兵内向（322年），元帝忧愤而逝。',
    evaluation:
      '虽无定鼎中原之雄略，但凭宽柔结纳南北大族、重建晋室正统于江左，保中华衣冠文脉于江南。',
    quote: '“中宗以琅琊王南渡，赖王导之谋，克成中兴，然政出强臣，遂为东晋常局。”——《资治通鉴》'
  },
  {
    id: 'sima_shao',
    personId: 'sima_shao',
    dynasty: 'eastern_jin',
    dynastyLabel: '东晋',
    order: 6,
    templeName: '肃祖',
    posthumousName: '明皇帝',
    name: '司马绍',
    courtesyName: '道畿',
    startYear: 323,
    endYear: 325,
    reignYears: 3,
    reignText: '323–325（在位3年）',
    eraNames: ['太宁（323–326）'],
    lifespan: '299–325（享年27岁）',
    succession: '长子继位',
    politicalPatterns: ['平定王敦之乱', '温峤、陶侃、庾亮辅政', '士族平衡'],
    summary:
      '晋元帝长子，幼聪颖果敢（幼时对“日近长安远”对答如流）。即位时王敦拥重兵驻姑孰，虎视建康。太宁二年（324年）明帝先发制人，召温峤、郗鉴、陶侃等勤王，又亲率六军击败王敦党羽钱凤，彻底平定王敦之乱，且特赦王导等王氏忠良以稳朝局。惜天不假年，太宁三年闰八月病逝，年仅二十七岁。',
    evaluation:
      '东晋少有的英明有为之君，外平强藩而内安士族，若假以寿数，东晋中兴气象可期；其早逝导致幼主临朝，外戚庾氏专权。',
    quote: '“明帝英断，平王敦之乱，能全王氏而存社稷，惜其早崩。”——《晋书·明帝纪》'
  },
  {
    id: 'sima_yan_ejin',
    personId: 'sima_yan_ejin',
    dynasty: 'eastern_jin',
    dynastyLabel: '东晋',
    order: 7,
    templeName: '显宗',
    posthumousName: '成皇帝',
    name: '司马衍',
    courtesyName: '世根',
    startYear: 325,
    endYear: 342,
    reignYears: 17,
    reignText: '325–342（在位17年，五岁冲龄即位）',
    eraNames: ['咸和（326–334）', '咸康（335–342）'],
    lifespan: '321–342（享年22岁）',
    succession: '嫡长子幼年继位（母庾太后与舅父庾亮辅政）',
    politicalPatterns: ['庾氏专权', '苏峻祖约之乱', '王导与庾亮制衡', '陶侃镇荆州'],
    summary:
      '晋明帝长子，年五岁即位，外戚庾亮执政急于削弱方镇，激成咸和二年（327年）苏峻、祖约联合叛乱，京师建康一度沦陷、成帝被劫持至石头城。后赖陶侃、温峤、郗鉴会师平叛。成帝亲政后仍尊王导、庾亮分掌内外，推行政令宽简、推行咸康土断，但病笃时被庾冰说服传弟不传子。',
    evaluation:
      '经历幼年劫难后行事颇有度，能包容门阀平衡；然而方镇（荆州）与中枢（扬州）并立的东晋政治结构由此定型。',
    quote: '“成帝幼冲，历经苏峻之难，及长恭俭，惜受制强舅，位不传子。”——《晋书·成帝纪》'
  },
  {
    id: 'sima_yue_kang',
    personId: 'sima_yue_kang',
    dynasty: 'eastern_jin',
    dynastyLabel: '东晋',
    order: 8,
    templeName: '无',
    posthumousName: '康皇帝',
    name: '司马岳',
    courtesyName: '世同',
    startYear: 342,
    endYear: 344,
    reignYears: 2,
    reignText: '342–344（在位2年）',
    eraNames: ['建元（343–344）'],
    lifespan: '322–344（享年23岁）',
    succession: '兄终弟及（成帝同母弟，受庾冰拥立）',
    politicalPatterns: ['庾翼北伐图谋', '兄终弟及皇位动荡', '门阀外戚交织'],
    summary:
      '晋明帝次子、成帝同母弟。成帝临终前，中书监庾冰担忧外戚失势，力劝以“国赖长君”传位康帝（实则康帝亦仅二十一岁）。在位期间庾冰居中、庾翼镇荆州筹划北伐，然建元二年九月康帝即病逝，遗命立仅二岁的皇子司马聃。',
    evaluation:
      '在位短暂，几乎完全处于外戚颍川庾氏的政治阴影下，开启了东晋中期幼主与权臣更替的循环。',
    quote: '“康帝以弟入继，享国日浅，政柄仍在庾氏。”——《资治通鉴》'
  },
  {
    id: 'sima_dan',
    personId: 'sima_dan',
    dynasty: 'eastern_jin',
    dynastyLabel: '东晋',
    order: 9,
    templeName: '孝宗',
    posthumousName: '穆皇帝',
    name: '司马聃',
    courtesyName: '彭子',
    startYear: 344,
    endYear: 361,
    reignYears: 17,
    reignText: '344–361（在位17年，二岁即位，褚太后长期临朝）',
    eraNames: ['永和（345–356）', '升平（357–361）'],
    lifespan: '343–361（享年19岁）',
    succession: '独子幼龄继位（崇德太后褚蒜子临朝称制，会稽王司马昱、何充、蔡谟等辅政）',
    politicalPatterns: ['褚太后临朝', '桓温灭成汉（347）', '桓温初二次北伐', '殷浩北伐失利', '兰亭雅集（353）'],
    summary:
      '晋康帝独子，二岁即位。此时颍川庾氏凋零，谯国桓温崛起并镇荆州。永和三年（347年）桓温灭成汉，威震内外；永和十年至十二年桓温先后北伐前秦至灞上、败姚襄并一度收复洛阳，朝廷则以会稽王司马昱与殷浩制衡之。永和九年（353年）王羲之、谢安等名士会稽兰亭修禊，成就文化高峰。升平五年穆帝崩，年十九无嗣。',
    evaluation:
      '皇权几全由褚太后与辅政宗王代行，外则桓温方镇独大，内则清谈雅集盛极一时，体现东晋“内文弱而外武强”的格局。',
    quote: '“孝宗冲幼，委政太后，桓温秉钺西夏，王业偏安而名士风流独盛。”——《晋书·穆帝纪》'
  },
  {
    id: 'sima_pi',
    personId: 'sima_pi',
    dynasty: 'eastern_jin',
    dynastyLabel: '东晋',
    order: 10,
    templeName: '无',
    posthumousName: '哀皇帝',
    name: '司马丕',
    courtesyName: '千龄',
    startYear: 361,
    endYear: 365,
    reignYears: 4,
    reignText: '361–365（在位4年）',
    eraNames: ['隆和（362–363）', '兴宁（363–365）'],
    lifespan: '341–365（享年25岁）',
    succession: '宗室入继（成帝长子，穆帝无嗣由褚太后与桓温等迎立）',
    politicalPatterns: ['桓温独专军政', '庚戌土断（364）', '饵丹药中毒'],
    summary:
      '晋成帝长子。康帝、穆帝两代逝后复归成帝一脉。在位期间，大司马桓温都督中外诸军事、录尚书事，于兴宁二年（364年）推行“庚戌土断”，严厉清查南渡侨户隐匿人口以充实东晋赋役与兵源。哀帝笃信道教服食长生丹药，兴宁二年中毒昏迷不能视事，崇德太后复临朝，次年二月崩。',
    evaluation:
      '朝政实由桓温及司马昱主持，“庚戌土断”对东晋财政兵制贡献颇深；帝本人沉迷服石早逝，未能振作皇纲。',
    quote: '“哀帝雅好黄老，断谷饵药，以致暴疾，政归桓氏。”——《晋书·哀帝纪》'
  },
  {
    id: 'sima_yi_feidi',
    personId: 'sima_yi_feidi',
    dynasty: 'eastern_jin',
    dynastyLabel: '东晋',
    order: 11,
    templeName: '无',
    posthumousName: '废帝（海西公）',
    name: '司马奕',
    courtesyName: '延龄',
    startYear: 365,
    endYear: 371,
    reignYears: 6,
    reignText: '365–371（在位6年，371年被桓温废为海西公）',
    eraNames: ['太和（366–371）'],
    lifespan: '342–386（享年45岁）',
    succession: '兄终弟及（成帝次子、哀帝同母弟）',
    politicalPatterns: ['桓温第三次北伐（枋头之败）', '权臣废立皇帝', '海西公退隐'],
    summary:
      '晋成帝次子。太和四年（369年）桓温第三次北伐前燕，兵至枋头却因粮道断绝大败于慕容垂。桓温为重振威望、谋求九锡禅代，乃于太和六年（371年）十一月诬称司马奕“暗弱、宫闱有秽行（皇子非帝所生）”，迫使褚太后下诏废帝为东海王，旋降为海西县公，迁居吴县。司马奕深知保全之道，退居后谨守臣礼、杜绝酒色，得以寿终。',
    evaluation:
      '东晋唯一被权臣强行废黜的皇帝。其遭废并非因昏暴，而是权臣桓温掩盖枋头败绩、行伊霍之事以图篡代的牺牲品。',
    quote: '“海西谨慎寡过，桓温欲立威图篡，乃行废立，天下冤之。”——《资治通鉴》'
  },
  {
    id: 'sima_yu',
    personId: 'sima_yu',
    dynasty: 'eastern_jin',
    dynastyLabel: '东晋',
    order: 12,
    templeName: '太宗',
    posthumousName: '简文皇帝',
    name: '司马昱',
    courtesyName: '道万',
    startYear: 371,
    endYear: 372,
    reignYears: 1,
    reignText: '371–372（在位约8个月）',
    eraNames: ['咸安（371–372）'],
    lifespan: '320–372（享年53岁）',
    succession: '权臣拥立（元帝少子、会稽王，长期作为宗室辅政领袖，371年被桓温拥立）',
    politicalPatterns: ['桓温逼宫与九锡试探', '王坦之、谢安周旋护晋', '玄学清谈宗师'],
    summary:
      '晋元帝幼子，久居会稽王位二十余年，以儒雅风流、擅清谈名重江左。太和六年桓温废海西公后，迎立年五十二的司马昱为帝。简文帝名义为君，实处桓温严密监视之下，朝夕忧惧，“虽处尊位，拱默守道而已”。咸安二年七月病危，桓温希图受禅或独揽辅政，幸赖王坦之、谢安改写遗诏，保住皇子司马曜继位。',
    evaluation:
      '善清言而乏雄断，然在桓温权势顶峰之际以柔韧周旋、延请谢安王坦之入辅，终使晋室渡过最危急的禅代关口。',
    quote: '“太宗以玄虚守道，受制强臣，然临终托付得人，晋祚由是未移。”——《晋书·简文帝纪》'
  },
  {
    id: 'sima_yao',
    personId: 'sima_yao',
    dynasty: 'eastern_jin',
    dynastyLabel: '东晋',
    order: 13,
    templeName: '烈宗',
    posthumousName: '孝武皇帝',
    name: '司马曜',
    courtesyName: '昌明',
    startYear: 372,
    endYear: 396,
    reignYears: 24,
    reignText: '372–396（在位24年，东晋在位最久之君）',
    eraNames: ['宁康（373–375）', '太元（376–396）'],
    lifespan: '362–396（享年35岁）',
    succession: '嫡子继位（十一岁登基，褚太后复临朝，谢安、王彪之等拒桓温九锡）',
    politicalPatterns: ['谢安辅政与将相协和', '北府兵创立', '淝水之战（383）', '太元收复失地', '司马道子专权'],
    summary:
      '简文帝第三子。登基次年桓温病逝，晋室危局遂解。太元初年亲政，委任谢安为相，招募刘牢之等组练“北府兵”。太元八年（383年）前秦苻坚率大军南侵，谢安、谢玄、谢石等在淝水之战大破秦军，不仅保住江左半壁，更趁北方二次分裂收复河南、淮北诸地。然孝武帝后期猜忌功臣、嗜酒倦政，宠任弟会稽王司马道子，终因酒后戏言“汝以年亦当废矣”被张贵人闷杀于清暑殿。',
    evaluation:
      '乘谢氏文武之功享东晋极盛之势，一度重兴晋室；晚年溺酒宠佞、内廷失德，死后朝局迅速溃败。',
    quote: '“孝武威权自揽，克建淝水之勋；惜乎溺于酒色，卒以戏言致祸。”——《晋书·孝武帝纪》'
  },
  {
    id: 'sima_dezong',
    personId: 'sima_dezong',
    dynasty: 'eastern_jin',
    dynastyLabel: '东晋',
    order: 14,
    templeName: '无',
    posthumousName: '安皇帝',
    name: '司马德宗',
    courtesyName: '德宗',
    startYear: 396,
    endYear: 418,
    reignYears: 22,
    reignText: '396–418（含403–404桓玄篡晋建楚插曲）',
    eraNames: ['隆安（397–401）', '元兴（402–404）', '义熙（405–418）'],
    lifespan: '382–419（享年37岁；义熙十四年十二月崩，合公历419年1月）',
    succession: '长子继位（自幼患严重智力障碍，不能言、不知寒暑）',
    politicalPatterns: ['司马道子父子乱政', '王恭殷仲堪内乱', '孙恩卢循起义', '桓玄篡晋建桓楚（403–404）', '刘裕起兵与两次北伐'],
    summary:
      '孝武帝长子，生而暗哑痴呆，饮食寒暑皆赖弟司马德文照料。在位二十二年全无自主：隆安年间司马道子、司马元显专权，引发王恭、殷仲堪、桓玄兵变及孙恩卢循海上大起义。元兴二年（403年）十二月，桓温之子桓玄废安帝篡位，改国号“楚”，年号永始；次年刘裕联合刘毅等在京口举义兵，诛桓玄，迎安帝复位。义熙年间大权尽归北府军领袖刘裕，刘裕北伐灭南燕、后秦，至义熙十四年末密令弑安帝以代晋。',
    evaluation:
      '东晋最彻底的傀儡皇帝，亲历门阀政治解体、桓楚短暂篡夺与寒门武将刘裕崛起的全过程。',
    huanChuNote: '【附注 · 桓楚篡晋（403–404）】元兴二年（403年）十二月，桓温之子桓玄迫安帝禅位，国号“楚”，改元永始，史称“桓楚”。次年（404年）三月刘裕起兵克建康，五月桓玄西奔败亡，安帝复位，东晋延续。',
    quote: '“安帝不慧，政由权臣，桓玄篡逆于前，刘裕受禅之势成于后。”——《资治通鉴》'
  },
  {
    id: 'sima_dewen',
    personId: 'sima_dewen',
    dynasty: 'eastern_jin',
    dynastyLabel: '东晋',
    order: 15,
    templeName: '无',
    posthumousName: '恭皇帝',
    name: '司马德文',
    courtesyName: '德文',
    startYear: 419,
    endYear: 420,
    reignYears: 2,
    reignText: '419–420（元熙元年十二月至二年六月，在位一年半）',
    eraNames: ['元熙（419–420）'],
    lifespan: '386–421（享年36岁）',
    succession: '刘裕弑安帝后立其弟琅琊王为过渡皇帝',
    politicalPatterns: ['刘裕代晋建宋（420）', '东晋终结、南朝开启', '前代废帝被弑开端'],
    summary:
      '孝武帝次子、安帝同母弟，性恭谨笃信佛教，早年悉心侍奉痴愚的兄长。义熙十四年十二月（419年1月）刘裕矫诏立之为帝，作为禅代前的傀儡。元熙二年（420年）六月，司马德文在建康禅位于宋王刘裕，刘裕建刘宋（南朝宋），封德文为零陵王。永初二年（421年）九月，刘裕仍派人潜入零陵王府用棉被闷杀之，开南朝禅代杀前朝故君恶例。',
    evaluation:
      '温厚虔敬而无力回天，见证一百零四年东晋王朝的落幕与中国历史正式步入南北朝时代。',
    quote: '“恭帝禅让之际，欣然书写诏文曰：桓玄之时，晋氏已无天下，重为刘公所延，将二十载，今日之事，本所甘心。”——《晋书·恭帝纪》'
  }
];

export const ALL_JIN_RULERS = [...JIN_FOUNDERS, ...JIN_EMPERORS];
