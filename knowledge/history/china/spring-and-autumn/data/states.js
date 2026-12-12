/**
 * 春秋时期历史全景图谱 · 政权与君主核心数据库
 * 史料依据：《春秋》《左传》《史记》《国语》《竹书纪年》《资治通鉴》
 * 说明：采用全局变量挂载，兼容 GitHub Pages 纯静态部署与本地 file:// 协议直接打开。
 */
window.SPRING_AUTUMN_DATA = window.SPRING_AUTUMN_DATA || {};

window.SPRING_AUTUMN_DATA.PERIOD_META = {
  title: '春秋时期历史全景图鉴',
  startYear: -770,
  endYear: -403,
  huolinYear: -481,
  classicEndYear: -476,
  boundsDebate: {
    startNote: '上限均为公元前770年（周平王东迁洛邑，东周开启）。',
    endOptions: [
      {
        year: -481,
        label: '前481年 · 西狩获麟',
        source: '《春秋》经文 / 《公羊传》',
        detail: '鲁哀公十四年春“西狩获麟”，孔子作《春秋》至此绝笔，部分经学家以此作为春秋终点。'
      },
      {
        year: -476,
        label: '前476年 · 周敬王卒',
        source: '《史记·十二诸侯年表》《六国年表》',
        detail: '周敬王四十四年卒（前476年，一说前477年），次年周元王立。《史记》以此年为春秋战国分界，通行教材多采前476年。'
      },
      {
        year: -403,
        label: '前403年 · 三家分晋',
        source: '《资治通鉴》',
        detail: '周威烈王二十三年，周天子正式册封韩、赵、魏三家大夫为诸侯，标志着礼制与世卿格局彻底瓦解，司马光以是年为战国开端（前386年田氏代齐亦为重要呼应）。'
      }
    ]
  },
  phases: [
    {
      id: 'phase1',
      name: '东迁与小霸初兴',
      spanLabel: '前770 — 前686年',
      startYear: -770,
      endYear: -686,
      summary: '平王东迁后王室直辖锐减，郑庄公周郑交质、繻葛败王师“小霸”中原；曲沃小宗历经六十七年兼并晋大宗。'
    },
    {
      id: 'phase2',
      name: '尊王攘夷与五霸迭兴',
      spanLabel: '前685 — 前591年',
      startYear: -685,
      endYear: -591,
      summary: '齐桓公相管仲九合诸侯、首创霸业；宋襄图霸败于泓水；晋文公城濮破楚定霸；秦穆公霸西戎；楚庄王问鼎中原、邲之战称雄。'
    },
    {
      id: 'phase3',
      name: '晋楚弭兵与制度松动',
      spanLabel: '前590 — 前497年',
      startYear: -590,
      endYear: -497,
      summary: '晋楚长期拉锯后于前579、前546年两次“弭兵”；鲁初税亩、郑子产铸刑书、晋铸刑鼎，井田与礼法松动，老子、孔子开启私学。'
    },
    {
      id: 'phase4',
      name: '吴越争雄与卿室专政',
      spanLabel: '前496 — 前403年',
      startYear: -496,
      endYear: -403,
      summary: '吴王阖闾破郢、夫差黄池争霸；越王勾践卧薪尝胆终灭吴国；晋六卿火并演为韩赵魏三家分晋，齐国田氏渐代姜齐。'
    }
  ],
  hegemonTheories: [
    {
      id: 'schoolA',
      name: '主流说一（《史记》《白虎通》系）',
      members: ['齐桓公', '宋襄公', '晋文公', '秦穆公', '楚庄王'],
      stateIds: ['qi', 'song', 'jin', 'qin', 'chu'],
      note: '偏重春秋前中期与中原会盟秩序，宋襄公虽未真正称霸，因“执仁义图霸”与诸侯叙位被列入；秦穆公则因辟地西戎、屡参中原战局入列。'
    },
    {
      id: 'schoolB',
      name: '主流说二（《荀子·王霸》系）',
      members: ['齐桓公', '晋文公', '楚庄王', '吴王阖闾', '越王勾践'],
      stateIds: ['qi', 'jin', 'chu', 'wu', 'yue'],
      note: '《荀子·王霸》以实绩与武功疆域为尺，剔除未成霸业的宋襄与偏处西垂的秦穆，纳入春秋晚期南方的吴王阖闾与越王勾践。'
    }
  ]
};

window.SPRING_AUTUMN_DATA.STATES = [
  {
    id: 'zhou',
    name: '东周王室',
    shortName: '周',
    sealText: '東周',
    fullTitle: '东周王朝（周王室）',
    surname: '姬姓',
    rank: '周天子（共主）',
    capitals: [
      { name: '洛邑·王城', period: '前770—前516', note: '今河南洛阳王城公园一带，平王东迁所都' },
      { name: '成周', period: '前516—前367', note: '王子朝之乱后周敬王迁驻成周（今洛阳白马寺东），后分西周、东周公国' }
    ],
    region: '伊洛河谷与畿内弹丸之地（今豫西洛阳周边）',
    span: {
      start: -770,
      end: -403,
      peakStart: -770,
      peakEnd: -720,
      statusNote: '名义共主贯通全期，实权在平王至桓王间急速坠落，前256年为秦所灭'
    },
    hegemonSchoolA: '',
    hegemonSchoolB: '',
    colorVar: 'zhou',
    summary: '东迁后王畿缩小、财政军力俱衰，“礼乐征伐自天子出”渐变为“自诸侯出”，维系宗法名义共主之威。',
    riseAndFall: {
      origin: '公元前771年犬戎破镐京、杀周幽王。次年，申侯、鲁侯、许文公、郑武公等拥立太子宜臼为周平王，东迁洛邑以避戎患。',
      hegemony: '东迁初期周室尚存“王命”法统：郑庄公、齐桓公、晋文公皆借“尊王”“王命”行霸政。周襄王在晋文公勤王复辟后赐南阳之地及伯命，完成霸权合法性让渡。',
      decline: '周桓王繻葛兵败，天子威信扫地；王子颓、王子带、王子朝屡兴王室庶孽内乱，仰赖齐晋平叛。至战国初威烈王命三家为侯（前403），王室已彻底沦为小国附庸。'
    },
    monarchs: [
      {
        id: 'zhou-pingwang',
        characterId: 'char-zhou-pingwang',
        name: '周平王',
        personalName: '姬宜臼',
        title: '周天子',
        reignStart: -770,
        reignEnd: -720,
        orderLabel: '东周第1代王',
        eraTag: '平王东迁',
        reforms: '定都洛邑，赏赐护驾诸侯（封秦襄公为诸侯、赐岐丰之地），勉力维系周室东迁后秩序。',
        majorEvents: ['周平王东迁洛邑（前770）', '周郑交质（前720）'],
        evaluation: '东迁虽避开犬戎直接兵锋，却令周室失去关中形胜与畿内根本；晚年忌惮郑庄公，致“周郑交质”，天子体面大损。',
        quote: '“平王之时，周室衰微，诸侯强并弱，齐、楚、秦、晋始大，政由方伯。”——《史记·周本纪》'
      },
      {
        id: 'zhou-huanwang',
        characterId: 'char-zhou-huanwang',
        name: '周桓王',
        personalName: '姬林',
        title: '周天子',
        reignStart: -719,
        reignEnd: -697,
        orderLabel: '东周第2代王',
        eraTag: '繻葛败绩',
        reforms: '试图收回被郑国侵蚀的王权，免除郑庄公左卿士之职，征调陈、蔡、虢、卫联军讨郑。',
        majorEvents: ['繻葛之战（前707）'],
        evaluation: '欲振天子纲纪却昧于实力悬殊，繻葛之战被郑将祝聃射中肩膀，标志着周王室武力讨伐诸侯的时代一去不返。',
        quote: '“王卒大败。祝聃射王中肩，王亦能军。”——《左传·桓公五年》'
      },
      {
        id: 'zhou-xiangwang',
        characterId: 'char-zhou-xiangwang',
        name: '周襄王',
        personalName: '姬郑',
        title: '周天子',
        reignStart: -651,
        reignEnd: -619,
        orderLabel: '东周第6代王',
        eraTag: '王子带乱',
        reforms: '借齐桓公葵丘定储、晋文公勤王平乱巩固王位，册命晋文公为“侯伯”并赐温、原等南阳邑。',
        majorEvents: ['葵丘之盟（前651）', '晋文公勤王（前635）', '践土之盟（前632）'],
        evaluation: '在位期间两度依赖霸主扶危：前赖齐桓、后赖晋文。践土之盟“以臣召君”，王权尊严进一步让渡给晋国霸府。',
        quote: '“天子狩于河阳，壬申，公朝于王所。”——《春秋·僖公二十八年》'
      },
      {
        id: 'zhou-dingwang',
        characterId: 'char-zhou-dingwang',
        name: '周定王',
        personalName: '姬瑜',
        title: '周天子',
        reignStart: -606,
        reignEnd: -586,
        orderLabel: '东周第9代王',
        eraTag: '楚庄问鼎',
        reforms: '遣大夫王孙满劳楚庄王于郊外，以“在德不在鼎”应对楚军观兵周疆之威慑。',
        majorEvents: ['楚庄王问鼎中原（前606）'],
        evaluation: '国势微弱难御南方强楚，幸赖王孙满辞令折冲，暂时保住周室九鼎象征意义。',
        quote: '“周德虽衰，天命未改。鼎之轻重，未可问也。”——《左传·宣公三年》'
      },
      {
        id: 'zhou-jingwang',
        characterId: 'char-zhou-jingwang',
        name: '周敬王',
        personalName: '姬匄',
        title: '周天子',
        reignStart: -519,
        reignEnd: -476,
        orderLabel: '东周第14代王',
        eraTag: '敬王迁成周',
        reforms: '借晋国诸卿（荀跞、赵鞅等）兵力平定王子朝之乱，为避王城旧党，迁居并修筑成周城垣。',
        majorEvents: ['王子朝携典籍奔楚（前516）', '孔子西狩获麟（前481）'],
        evaluation: '在位四十四年，王畿历经内乱更为残破；其卒年（前476）为《史记》所记春秋时代下限。',
        quote: '“四十四年，敬王崩，子元王仁立。”——《史记·周本纪》'
      },
      {
        id: 'zhou-weiliewang',
        characterId: 'char-zhou-weiliewang',
        name: '周威烈王',
        personalName: '姬午',
        title: '周天子',
        reignStart: -425,
        reignEnd: -402,
        orderLabel: '东周第20代王',
        eraTag: '三家分晋',
        reforms: '于公元前403年正式命晋大夫韩虔、赵籍、魏斯为诸侯；传前424年九鼎震动。',
        majorEvents: ['三家分晋·初命为侯（前403）'],
        evaluation: '司马光《资治通鉴》开篇痛惜其自毁名分礼制，然实乃周室面对既成事实的无奈追认，战国序幕由此正式拉开。',
        quote: '“二十三年，九鼎震。命韩、魏、赵为诸侯。”——《史记·周本纪》'
      }
    ]
  },
  {
    id: 'qi',
    name: '齐国',
    shortName: '齐',
    sealText: '齊',
    fullTitle: '姜齐政权（春秋后期渐入田齐）',
    surname: '姜姓吕氏（后田氏妫姓）',
    rank: '侯爵（春秋自称公）',
    capitals: [
      { name: '临淄（营丘）', period: '前1046—前221', note: '今山东淄博临淄区，东方工商富庶大都' }
    ],
    region: '泰山以北至渤海之滨（今鲁北、鲁中及冀东南一带）',
    span: {
      start: -770,
      end: -403,
      peakStart: -685,
      peakEnd: -643,
      statusNote: '姜齐首霸东方，前5世纪中叶起田氏专政，前386年田和正式受命为齐侯'
    },
    hegemonSchoolA: '五霸之首（齐桓公）',
    hegemonSchoolB: '五霸之首（齐桓公）',
    colorVar: 'qi',
    summary: '太公望封国，依“通商工、便鱼盐”之利富甲东方；齐桓公首创“尊王攘夷”霸业，后世世卿与公室倾轧，终演“田氏代齐”。',
    riseAndFall: {
      origin: '周初姜尚封于营丘，因俗简礼，大兴鱼盐之利。春秋初齐僖公与郑庄公并称“小霸”；齐襄公灭纪强齐，然政令无常为公孙无知所弑。',
      hegemony: '前685年公子小白夺位为齐桓公，不计一箭之仇拜管仲为相，行“作内政而寄军令”“相地而衰征”“官山海”，九合诸侯、存卫救燕、召陵屈楚、葵丘盟会，确立春秋首霸格局。',
      decline: '桓公晚年五公子争立，齐国霸权旁落于晋；前589年鞌之战败于晋军，霸气折损。齐景公时期国政渐归高、国及后起之陈（田）氏，田氏以“大斗出、小斗进”笼络民心，终在前386年取代姜齐。'
    },
    monarchs: [
      {
        id: 'qi-xigong',
        characterId: 'char-qi-xigong',
        name: '齐僖公',
        personalName: '姜禄父',
        title: '齐侯',
        reignStart: -730,
        reignEnd: -698,
        orderLabel: '姜齐第13代君',
        eraTag: '东方小霸',
        reforms: '与郑庄公石门之盟、与鲁交好并数度主持东方会盟，助郑抗宋卫。',
        majorEvents: ['石门之盟（前720）', '郎之战援郑（前702）'],
        evaluation: '在位三十三年，趁周室与宋国衰弱之际树立齐在东方的号召力，为后来齐桓公霸业铺垫基础。',
        quote: '“齐僖公，小霸。”——《史记·齐太公世家》'
      },
      {
        id: 'qi-huangong',
        characterId: 'char-qi-huangong',
        name: '齐桓公',
        personalName: '姜小白',
        title: '齐侯',
        reignStart: -685,
        reignEnd: -643,
        orderLabel: '姜齐第16代君',
        eraTag: '九合诸侯',
        reforms: '任管仲行“四民分业定居”、“相地而衰征”、“官山海”（盐铁专卖）与“作内政而寄军令”，首举“尊王攘夷”旗帜。',
        majorEvents: ['长勺之战（前684）', '救燕破山戎（前663）', '城楚丘存卫（前658）', '召陵之盟（前656）', '葵丘之盟（前651）'],
        evaluation: '公认的春秋五霸之首，以会盟替代灭国吞并、以经济农战支撑外交霸权；唯晚年管仲、隰朋死后宠信易牙、竖刁，死后五子争位、尸虫出户，为霸业悲剧收梢。',
        quote: '“管仲相桓公，霸诸侯，一匡天下，民到于今受其赐。”——《论语·宪问》'
      },
      {
        id: 'qi-qinggong',
        characterId: 'char-qi-qinggong',
        name: '齐顷公',
        personalName: '姜无野',
        title: '齐侯',
        reignStart: -598,
        reignEnd: -582,
        orderLabel: '姜齐第21代君',
        eraTag: '鞌战败盟',
        reforms: '鞌之战惨败后痛改骄奢，薄赋敛、振孤寡、礼贤下士，十余年间齐境安宁。',
        majorEvents: ['鞌之战（前589）'],
        evaluation: '初年骄纵轻佻，“帷妇人而笑晋使”招致联军大败；战后“靡衣媮食”自省振作，颇有知耻复振之风。',
        quote: '“齐侯使宾媚人赂以纪甗、玉磬与地……晋师乃还。”——《左传·成公二年》'
      },
      {
        id: 'qi-zhuanggong',
        characterId: 'char-qi-zhuanggong',
        name: '齐庄公',
        personalName: '姜光',
        title: '齐侯',
        reignStart: -553,
        reignEnd: -548,
        orderLabel: '姜齐第23代君',
        eraTag: '太史直笔',
        reforms: '蓄养死士、北伐晋朝歌以挫晋霸，然私通权臣崔杼之妻棠姜。',
        majorEvents: ['崔杼弑齐庄公（前548）'],
        evaluation: '有强公室之心而无治国之谋，因荒淫被崔杼伏甲弑杀；却造就“太史简书、南史氏执简以往”的千古史德典范。',
        quote: '“太史书曰：‘崔杼弑其君。’崔子杀之。其弟嗣书，而死者二人。其弟又书，乃舍之。”——《左传·襄公二十五年》'
      },
      {
        id: 'qi-jinggong',
        characterId: 'char-qi-jinggong',
        name: '齐景公',
        personalName: '姜杵臼',
        title: '齐侯',
        reignStart: -547,
        reignEnd: -490,
        orderLabel: '姜齐第25代君',
        eraTag: '晏婴相齐',
        reforms: '任晏婴为相，重振齐国礼乐与外交声望（挟谷、泜水、问礼于孔子）；然公室重赋厚刑，未能遏止田氏以惠民揽权。',
        majorEvents: ['孔子问政景公（约前517）', '夹谷之会（前500）'],
        evaluation: '在位五十八年，为齐在位最久之君，能听晏婴直谏却不能割舍逸乐、未能整肃陈氏势力，卒后齐国政柄加速归田。',
        quote: '“景公问政于孔子。孔子对曰：‘君君，臣臣，父父，子子。’”——《论语·颜渊》'
      }
    ]
  },
  {
    id: 'jin',
    name: '晋国',
    shortName: '晋',
    sealText: '晉',
    fullTitle: '晋国（先曲沃后大宗·终三家分晋）',
    surname: '姬姓唐氏',
    rank: '侯爵（春秋称公）',
    capitals: [
      { name: '翼 / 绛', period: '前770—前585', note: '今山西翼城、曲沃一带，早期晋都' },
      { name: '新田（新绛）', period: '前585—前376', note: '今山西侯马，晋景公迁此，称霸中后期核心枢纽' }
    ],
    region: '汾河流域及太行山东西（今山西中南部及豫北、冀西南）',
    span: {
      start: -770,
      end: -403,
      peakStart: -636,
      peakEnd: -546,
      statusNote: '“大宗霸业百余年”，前453年三家灭智氏，前403年韩赵魏正式分晋立侯'
    },
    hegemonSchoolA: '核心霸主（晋文公）',
    hegemonSchoolB: '核心霸主（晋文公）',
    colorVar: 'jin',
    summary: '百年强霸之核心，“表里山河”据中原形胜，自文公城濮破楚至景、悼复霸，唯因“无公族”传统导致六卿坐大，终至三家分晋。',
    riseAndFall: {
      origin: '晋昭侯封叔父成师于曲沃，引发长达六十七年的“曲沃代翼”宗室兼并；前678年晋武公受周天子命统一晋国。晋献公并吞耿、霍、魏、虢、虞，“作二军”，然宠信骊姬酿成“骊姬之乱”。',
      hegemony: '前636年重耳结束十九年流亡归国即位（晋文公），行“作三军”“被庐之法”，勤王定周、城濮大败楚军、践土会盟，奠定晋国逾百年霸主基业；后经晋襄、晋景、晋悼公屡挫楚齐秦，维持中原盟主地位。',
      decline: '自献公杀尽桓庄之族，晋形成“异姓卿大夫执政”格局（狐、赵、先、郤、栾、范、中行、智、韩、魏）。前546年弭兵之后晋国公室彻底虚位，六卿火并演为“三家灭智”（前453），至前403年周威烈王命韩赵魏为诸侯，晋国名存实亡（前376废晋静公）。'
    },
    monarchs: [
      {
        id: 'jin-wugong',
        characterId: 'char-jin-wugong',
        name: '晋武公',
        personalName: '姬称',
        title: '晋侯',
        reignStart: -716,
        reignEnd: -677,
        orderLabel: '曲沃武公 · 统一晋室',
        eraTag: '曲沃代翼',
        reforms: '以小宗曲沃历三世六十七年兼并翼城大宗，重赂周釐王获封为晋侯，并翼为晋。',
        majorEvents: ['曲沃代翼终局（前679—前678）'],
        evaluation: '打破周初嫡长子宗法秩序的典型案例，以强宗取代大宗并获得天子追认，开启晋国强盛之路。',
        quote: '“武公伐晋侯缗，灭之，尽以其宝器赂献于周釐王。釐王命曲沃武公为晋君，列为诸侯。”——《史记·晋世家》'
      },
      {
        id: 'jin-xiangong',
        characterId: 'char-jin-xiangong',
        name: '晋献公',
        personalName: '姬诡诸',
        title: '晋侯',
        reignStart: -676,
        reignEnd: -651,
        orderLabel: '晋第19代君',
        eraTag: '假途灭虢',
        reforms: '驱杀桓庄之族以防旁支争位，废一军作二军，兼并周围十余小国（假途灭虢取虞）；然废嫡立庶酿成内乱。',
        majorEvents: ['假途灭虢（前655）', '骊姬之乱（前656—前651）'],
        evaluation: '开疆拓土之功极盛，奠定晋国地缘霸基；却因“去群公子”致宗室孤立、因宠溺骊姬杀太子申生并逐重耳夷吾，留隐患于后世。',
        quote: '“晋献公既杀世子申生，乃筑屈、蒲二城，逐群公子，晋于是无公族。”——《左传》综合纪事'
      },
      {
        id: 'jin-wengong',
        characterId: 'char-jin-wengong',
        name: '晋文公',
        personalName: '姬重耳',
        title: '晋侯',
        reignStart: -636,
        reignEnd: -628,
        orderLabel: '晋第24代君',
        eraTag: '城濮称霸',
        reforms: '通商宽农、明贤良、赏功劳；设“作三军”（后扩三行），礼贤赵衰、狐偃、先轸，退避三舍败楚于城濮，践土会盟承王命为侯伯。',
        majorEvents: ['重耳流亡十九年（前655—前636）', '晋文公勤王（前635）', '城濮之战（前632）', '践土之盟（前632）'],
        evaluation: '与齐桓公并称“齐桓晋文”。其霸业比齐国更具军政制度延续性，虽在位仅九年，却奠定晋国长达百年的北方霸主架构。',
        quote: '“晋侯齐桓，其德一也……文公躬擐甲胄，跋履山川，逾越险阻。”——《左传》《国语》'
      },
      {
        id: 'jin-xianggong',
        characterId: 'char-jin-xianggong',
        name: '晋襄公',
        personalName: '姬欢',
        title: '晋侯',
        reignStart: -627,
        reignEnd: -621,
        orderLabel: '晋第25代君',
        eraTag: '殽之战捷',
        reforms: '墨衰经从政，以先轸为谋主设伏殽山全歼秦军；采行“温之政”抚辑诸侯，稳固文公遗业。',
        majorEvents: ['殽之战（前627）', '彭衙之战（前625）'],
        evaluation: '沉着果决，在丧期迅速击溃秦国东进野心，令晋霸不坠；唯英年早逝，继嗣风波导致赵盾权势炽盛。',
        quote: '“襄公既祥，犹用兵，败秦于殽，遂霸西戎……晋于是乎世为盟主。”——《史记·晋世家》参考'
      },
      {
        id: 'jin-jinggong',
        characterId: 'char-jin-jinggong',
        name: '晋景公',
        personalName: '姬据',
        title: '晋侯',
        reignStart: -599,
        reignEnd: -581,
        orderLabel: '晋第28代君',
        eraTag: '迁都新田',
        reforms: '邲之战败后整顿军备，“作六军”以尊奖功臣，前585年采韩厥议迁都新田（今侯马），前589年鞌之战大破齐师。',
        majorEvents: ['邲之战（前597）', '鞌之战（前589）', '下宫之难（前583）', '晋迁新田（前585）'],
        evaluation: '执政期历经败楚、胜齐、迁都三大转折，虽能扩军抑强齐，然“下宫之难”与“作六军”使卿族势成尾大不掉。',
        quote: '“晋人谋去故绛……必居郇瑕氏之地……韩献子曰：不如新田，土厚水深，居之不疾。”——《左传·成公六年》'
      },
      {
        id: 'jin-daogong',
        characterId: 'char-jin-daogong',
        name: '晋悼公',
        personalName: '姬周',
        title: '晋侯',
        reignStart: -573,
        reignEnd: -558,
        orderLabel: '晋第30代君',
        eraTag: '悼公复霸',
        reforms: '十四岁归国即位，逐不臣者而立贤能（韩厥、荀罃、魏绛），采魏绛“和戎”五利策、“三分四军”轮番御楚，行“萧鱼之会”使郑服、楚疲，九合诸侯。',
        majorEvents: ['晋悼公即位革政（前573）', '魏绛和戎（前569）', '萧鱼之会（前562）'],
        evaluation: '春秋中晚期罕见的中兴明君，政治手腕老练而不嗜杀，使晋霸迎来最后一次鼎盛；然其早逝后，六卿专政遂不可逆转。',
        quote: '“凡八年之中，九合诸侯，如乐之和，无所不谐。”——《左传·襄公十一年》'
      }
    ]
  },
  {
    id: 'chu',
    name: '楚国',
    shortName: '楚',
    sealText: '楚',
    fullTitle: '荆楚王朝（率先设县制、自号称王）',
    surname: '芈姓熊氏',
    rank: '子爵（前704年自号称王）',
    capitals: [
      { name: '丹阳', period: '周初—约前689', note: '丹淅流域（今河南淅川或湖北秭归一带，学界仍有探讨）' },
      { name: '郢（纪南城）', period: '约前689—前278', note: '今湖北荆州纪南城，楚文王始迁，昭王避吴曾暂迁鄀' }
    ],
    region: '江汉平原、淮汉流域并向东南吴越延伸（今鄂、湘、豫南、皖西）',
    span: {
      start: -770,
      end: -403,
      peakStart: -613,
      peakEnd: -529,
      statusNote: '南方巨擘，率先设县并称王，春秋时期唯一能与晋国百年对峙之强国'
    },
    hegemonSchoolA: '五霸之一（楚庄王）',
    hegemonSchoolB: '五霸之一（楚庄王）',
    colorVar: 'chu',
    summary: '“筚路蓝缕，以启山林”。破除周室封爵僭号称王，在兼并之地推行“县制”而非分封，庄王一鸣惊人、问鼎中原，与晋国争雄百年。',
    riseAndFall: {
      origin: '周初熊绎受封子爵于楚蛮，地僻爵卑。楚武王熊通因周室不加爵位，于前704年大会诸侯自称“武王”，北进汉阳诸姬并率先在灭国之地改置“县”（不世袭地方政权）。',
      hegemony: '楚文王迁都郢、吞并邓申息；楚成王北上中原，虽在城濮之战受挫于晋，实力犹雄。前613年楚庄王即位，忍辱三年而后拔除若敖氏内患，平陈讨郑，前606年问鼎周疆，前597年邲之战大败晋军，“饮马黄河”，确立中原霸权。',
      decline: '弭兵后楚灵王穷奢极欲导致乾溪溃败；楚平王失政诛杀伍奢招致伍子胥复仇。前506年吴王阖闾柏举之战五战入郢，楚几近覆亡，赖申包胥哭秦庭复国；进入春秋战国之交渐有“白公胜之乱”，待吴起入楚方图变法再兴。'
    },
    monarchs: [
      {
        id: 'chu-wuwang',
        characterId: 'char-chu-wuwang',
        name: '楚武王',
        personalName: '熊通',
        title: '楚王（自号）',
        reignStart: -740,
        reignEnd: -690,
        orderLabel: '楚第19代君 · 始称王',
        eraTag: '僭号称王',
        reforms: '首弃周赐子爵而自尊为王；兼并权国、置县设尹，确立楚国以中央委派县公替代分封的新体制。',
        majorEvents: ['沈鹿之会自称武王（前704）', '灭权设县（前700年代）'],
        evaluation: '南方崛起的关键缔造者，其设县制度与称王宣言彻底打破西周以来的等级秩序与政体框架。',
        quote: '“我蛮夷也。今诸侯皆为叛相侵，或相杀。我有敝甲，欲以观中国之政，请王室尊吾号。”——《史记·楚世家》'
      },
      {
        id: 'chu-chengwang',
        characterId: 'char-chu-chengwang',
        name: '楚成王',
        personalName: '熊恽',
        title: '楚王',
        reignStart: -671,
        reignEnd: -626,
        orderLabel: '楚第22代君',
        eraTag: '布德施惠',
        reforms: '任令尹子文（斗谷于菟）毁家纾难，整饬楚政；北结齐、交好陈郑，泓水败宋襄，又曾厚待流亡公子重耳。',
        majorEvents: ['泓水之战（前638）', '城濮之战（前632）', '太子商臣弑父（前626）'],
        evaluation: '在位四十六年使楚势达江淮，胸襟亦广（礼待重耳）；惜未能决断储君人选，终遭太子商臣（楚穆王）围宫自缢。',
        quote: '“晋楚治兵，遇于中原，其辟君三舍。”——《左传·僖公二十三年》'
      },
      {
        id: 'chu-zhuangwang',
        characterId: 'char-chu-zhuangwang',
        name: '楚庄王',
        personalName: '熊旅',
        title: '楚王',
        reignStart: -613,
        reignEnd: -591,
        orderLabel: '楚第24代君',
        eraTag: '问鼎中原',
        reforms: '初政三年韬光养晦，后用伍举、苏从、孙叔敖兴水利（芍陂）修法治，诛灭作乱之若敖氏，整军北上。',
        majorEvents: ['观兵周疆问鼎（前606）', '平若敖氏之乱（前605）', '邲之战（前597）', '宋楚围城易子（前594）'],
        evaluation: '春秋五霸核心人物之一，文韬武略兼备，能自克私欲（止绝缨、纳申叔时谏复陈封），使楚国力达于极盛。',
        quote: '“三年不蜚，蜚将冲天；三年不鸣，鸣将惊人。”——《史记·楚世家》'
      },
      {
        id: 'chu-pingwang',
        characterId: 'char-chu-pingwang',
        name: '楚平王',
        personalName: '熊居',
        title: '楚王',
        reignStart: -528,
        reignEnd: -516,
        orderLabel: '楚第28代君',
        eraTag: '失政构怨',
        reforms: '弑兄灵王继位后初行缓政抚民；然宠信费无忌，横夺太子建妻秦女并夷杀伍奢父子。',
        majorEvents: ['伍奢冤案与伍子胥奔吴（前522）'],
        evaluation: '初政略安内乱，然因昏庸暴虐杀戮忠良，把伍子胥、伯嚭等杰出人才推向敌国吴国，亲手埋下十余年后郢都破城之祸。',
        quote: '“子胥父诛于楚，挟弓而去楚，以干阖闾。”——《史记·伍子胥列传》'
      },
      {
        id: 'chu-zhaowang',
        characterId: 'char-chu-zhaowang',
        name: '楚昭王',
        personalName: '熊珍',
        title: '楚王',
        reignStart: -515,
        reignEnd: -489,
        orderLabel: '楚第29代君',
        eraTag: '复国郢都',
        reforms: '柏举之战破国后不弃旧臣、安抚百姓，靠申包胥秦庭七日哭请救复国；暂迁都鄀，休养生息，晚年欲聘孔子。',
        majorEvents: ['柏举之战·吴师入郢（前506）', '申包胥哭秦庭（前505）'],
        evaluation: '幼年承父孽破国，仍以“知天道”“爱民不移祸”著称，死后孔子称其“知大道矣”，可谓危机中挽狂澜之贤君。',
        quote: '“楚昭王知大道矣，其不失国也，宜哉！”——《左传·哀公六年》'
      }
    ]
  },
  {
    id: 'qin',
    name: '秦国',
    shortName: '秦',
    sealText: '秦',
    fullTitle: '秦国（周平王封赏护驾起家·西戎霸主）',
    surname: '嬴姓赵氏',
    rank: '伯爵（春秋称公）',
    capitals: [
      { name: '汧邑 / 平阳', period: '前762—前677', note: '关中西部宝鸡一带，逐步东进' },
      { name: '雍城', period: '前677—前383', note: '今陕西凤翔，春秋至战国前期秦国核心都城' }
    ],
    region: '关中渭水流域及陇东（今陕西关中及甘肃东部）',
    span: {
      start: -770,
      end: -403,
      peakStart: -659,
      peakEnd: -621,
      statusNote: '平王东迁始列诸侯，穆公霸西戎，东进受阻于晋后深耕西陲'
    },
    hegemonSchoolA: '五霸之一（秦穆公）',
    hegemonSchoolB: '',
    colorVar: 'qin',
    summary: '由西垂养马附庸护送平王东迁而封爵立国，秦穆公广揽五羖大夫、由余等异国贤才，“益国十二、开地千里”，遂霸西戎。',
    riseAndFall: {
      origin: '原为周西陲大夫，前771年犬戎乱起，秦襄公以兵护送周平王东迁洛邑，正式受封为诸侯并获赐“岐以西之地”，开启秦人与戎狄搏杀立国的历史。',
      hegemony: '秦穆公（前659—前621）联姻晋国缔结“秦晋之好”，重用百里奚、蹇叔、丕豹、由余等客卿。虽在殽之战（前627）惨败于晋导致东出通道封锁，穆公作《秦誓》悔过并转略西方，“遂霸西戎”。',
      decline: '穆公死后以百七十七人从葬，良臣凋零；康公、桓公、景公屡与晋争河西未胜，遂长期采取“守关中、睦诸侯”策略，至战国孝公商鞅变法方蓄势东出。'
    },
    monarchs: [
      {
        id: 'qin-xianggong',
        characterId: 'char-qin-xianggong',
        name: '秦襄公',
        personalName: '嬴开',
        title: '秦侯（受封始祖）',
        reignStart: -777,
        reignEnd: -766,
        orderLabel: '秦立国始封君',
        eraTag: '东迁受封',
        reforms: '率兵护卫平王东迁，获赐诸侯爵位及岐西故周地，于西畤僭祠白帝。',
        majorEvents: ['周平王东迁·封秦为诸侯（前770）'],
        evaluation: '将嬴秦由周王室边防牧马小邦提升为正式诸侯国，以刀锋向犬戎夺回关中故地，奠定秦国生存根基。',
        quote: '“平王封襄公为诸侯，赐之岐以西之地……襄公于是始国，与诸侯通使聘享之礼。”——《史记·秦本纪》'
      },
      {
        id: 'qin-mugong',
        characterId: 'char-qin-mugong',
        name: '秦穆公',
        personalName: '嬴任好',
        title: '秦伯（称公）',
        reignStart: -659,
        reignEnd: -621,
        orderLabel: '秦第14代君',
        eraTag: '霸业西戎',
        reforms: '不拘一格起用虞人百里奚、宋人蹇叔、戎臣由余等客卿；纳晋惠公、助晋文公返国定鼎；东败后作《秦誓》反求诸己，辟西戎二十余国。',
        majorEvents: ['五羖大夫辅秦（前655）', '韩原之战获晋惠公（前645）', '殽之战（前627）', '称霸西戎（前623）'],
        evaluation: '极具气度与人才眼光的雄主，其招揽客卿之传统影响秦国数百年；唯东向殽山贪利违谏、死后令子车氏三良殉葬，为史家所讥。',
        quote: '“益国十二，开地千里，遂霸西戎。天子使召公过贺缪公以金鼓。”——《史记·秦本纪》'
      },
      {
        id: 'qin-kanggong',
        characterId: 'char-qin-kanggong',
        name: '秦康公',
        personalName: '嬴罃',
        title: '秦伯（称公）',
        reignStart: -620,
        reignEnd: -609,
        orderLabel: '秦第15代君',
        eraTag: '世仇交兵',
        reforms: '送晋公子雍归国遭晋背约，连年与晋在令狐、河曲展开大规模拉锯战，竭尽民力。',
        majorEvents: ['令狐之战（前620）', '河曲之战（前615）'],
        evaluation: '继承穆公遗志力图破晋东进，然兵连祸结未能突破晋军防线，反使秦东出战略暂告沉寂。',
        quote: '“康公送公子雍，晋赵盾背之……秦晋交兵自此连岁不解。”——《左传·文公七年》改述'
      }
    ]
  },
  {
    id: 'song',
    name: '宋国',
    shortName: '宋',
    sealText: '宋',
    fullTitle: '宋国（殷商之后·守礼图霸与弭兵中枢）',
    surname: '子姓',
    rank: '公爵（上公）',
    capitals: [
      { name: '商丘（睢阳）', period: '前1040—前286', note: '今河南商丘，东西交通枢要之地' }
    ],
    region: '黄淮平原腹心（今豫东、鲁西南及皖北）',
    span: {
      start: -770,
      end: -403,
      peakStart: -650,
      peakEnd: -637,
      statusNote: '“三恪”上公之国，宋襄公图霸败北，宋平公时期向戌主导弭兵之会'
    },
    hegemonSchoolA: '五霸之一（宋襄公）',
    hegemonSchoolB: '',
    colorVar: 'song',
    summary: '周代封微子启于宋以存殷祀，居四战之地。春秋中期宋襄公执“不鼓不成列”古礼图霸惨败；宋平公时向戌斡旋弭兵，促成晋楚休战。',
    riseAndFall: {
      origin: '周公东征后封商纣庶兄微子启于商丘，爵为公，奉商汤祭祀。东周初宋国频繁卷入郑、鲁、齐、卫之间盟战，实乃中原枢纽大邦。',
      hegemony: '齐桓公死后齐国内乱，宋襄公平齐立孝公，遂欲代齐为盟主。前639年鹿上、盂之会反被楚成王扣押；前638年泓水之战固守“君子不重伤、不鼓不成列”古阵法，遭楚军大败伤股，霸梦破灭。',
      decline: '宋虽位居中原四战之地，国力不及晋楚，长期在晋楚夹缝中受围困（如前594年楚庄王围宋“易子而食，析骸以爨”）。至前546年宋卿向戌奔走晋楚，在宋都促成“第二次弭兵之会”，赢得数十年喘息，终在战国前286年为齐灭。'
    },
    monarchs: [
      {
        id: 'song-xianggong',
        characterId: 'char-song-xianggong',
        name: '宋襄公',
        personalName: '子兹甫',
        title: '宋公',
        reignStart: -650,
        reignEnd: -637,
        orderLabel: '宋第20代君',
        eraTag: '泓水守礼',
        reforms: '初即位欲让位兄目夷被辞，转而任目夷执政内修；齐桓卒后出兵平齐乱，意欲效法齐桓公以礼义号令诸侯。',
        majorEvents: ['盂之会执于楚（前639）', '泓水之战（前638）'],
        evaluation: '史学界评价高度两极：司马迁赞其“礼让”，韩非与毛泽东等批其“蠢猪式的仁义道德”。其守礼而不知“兵以诈立”的悲剧，恰是西周古战礼彻底失效的缩影。',
        quote: '“君子不重伤，不禽二毛……寡人虽亡国之余，不鼓不成列。”——《左传·僖公二十二年》'
      },
      {
        id: 'song-pinggong',
        characterId: 'char-song-pinggong',
        name: '宋平公',
        personalName: '子成',
        title: '宋公',
        reignStart: -575,
        reignEnd: -532,
        orderLabel: '宋第26代君',
        eraTag: '向戌弭兵',
        reforms: '委重政于贤大夫乐喜（子罕）与左师向戌，支持向戌以小国外交斡旋晋楚两个超级大国止戈弭兵。',
        majorEvents: ['宋都第二次弭兵之会（前546）'],
        evaluation: '深知夹缝小国困于大战，支持向戌、子罕务实理政，使饱受兵灾的中原诸侯获享约四十年的相对和平期。',
        quote: '“宋向戌善于赵文子，又善于令尹子木，欲弭诸侯之兵以为名。”——《左传·襄公二十七年》'
      }
    ]
  },
  {
    id: 'wu',
    name: '吴国',
    shortName: '吴',
    sealText: '吳',
    fullTitle: '句吴政权（春秋晚期东南暴兴强国）',
    surname: '姬姓',
    rank: '子爵（寿梦始称王）',
    capitals: [
      { name: '梅里', period: '周初—前514', note: '今江苏无锡梅村一带' },
      { name: '姑苏（吴城）', period: '前514—前473', note: '今江苏苏州，伍子胥相土尝水筑阖闾大城' }
    ],
    region: '太湖流域、江淮以南（今苏南、皖南及浙北）',
    span: {
      start: -770,
      end: -473,
      peakStart: -514,
      peakEnd: -482,
      statusNote: '前584年联晋通中原，前506年破楚入郢，前482年黄池争霸，前473年为越所灭'
    },
    hegemonSchoolA: '',
    hegemonSchoolB: '五霸之一（吴王阖闾）',
    colorVar: 'wu',
    summary: '太伯仲雍奔吴所立，长期居于中原视野之外；自寿梦通晋学战阵、阖闾任伍子胥与孙武五战入郢，暴起为东南霸主，终因夫差穷兵而亡。',
    riseAndFall: {
      origin: '原为江南断发文身之邦，与中原隔绝。前584年楚亡臣申公巫臣奉晋命使吴，“教吴乘车，教之战陈”，使吴国迅速掌握车战与步战技术，成为晋国掣肘楚国背部的利刃。',
      hegemony: '前514年公子光借专诸“鱼肠剑”刺杀吴王僚即位，是为阖闾。阖闾筑姑苏城，拜伍子胥为行人、孙武为将，前506年与蔡唐联合发动柏举之战，五战攻入楚都郢。子夫差即位后大败越于夫椒，开邗沟北上，前482年黄池之会与晋定公争为盟主。',
      decline: '夫差骄矜自大，赦越王勾践而不听伍子胥忠谏，反赐死子胥；北上争霸期间国内空虚，精锐尽耗于齐晋之间。前478年笠泽之战大败于越，前473年姑苏台被围，夫差自刎，吴国灭亡。'
    },
    monarchs: [
      {
        id: 'wu-shoumeng',
        characterId: 'char-wu-shoumeng',
        name: '吴王寿梦',
        personalName: '姬乘',
        title: '吴王（自号）',
        reignStart: -585,
        reignEnd: -561,
        orderLabel: '吴第19代君 · 始称王',
        eraTag: '通晋制楚',
        reforms: '始僭号称王；接受晋使巫臣授车战之法，始与中原诸侯会盟并连年袭扰楚国东境；欲传位于贤弟季札。',
        majorEvents: ['巫臣通吴教战（前584）'],
        evaluation: '吴国步入春秋大舞台的奠基之君，令吴迅速从边陲部族蜕变为足以牵制霸主楚国的劲旅。',
        quote: '“寿梦立而吴始益大，称王。”——《史记·吴太伯世家》'
      },
      {
        id: 'wu-helu',
        characterId: 'char-wu-helu',
        name: '吴王阖闾',
        personalName: '姬光',
        title: '吴王',
        reignStart: -514,
        reignEnd: -496,
        orderLabel: '吴第24代君',
        eraTag: '五战入郢',
        reforms: '夺位后命伍子胥筑大城、修水陆备战，以客礼拜孙武为将军，形成“行法严明、出奇制胜”的高效军事机器。',
        majorEvents: ['专诸刺王僚（前515）', '柏举之战破郢（前506）', '槜李之战负伤（前496）'],
        evaluation: '勤于政务、知人善任的枭雄之君，将吴国带至强盛巅峰，《荀子》列入春秋五霸；惜末年急于征越，败伤趾亡于槜李。',
        quote: '“西破强楚，北威齐晋，南服越人。”——《史记·孙子吴起列传》'
      },
      {
        id: 'wu-fuchai',
        characterId: 'char-wu-fuchai',
        name: '吴王夫差',
        personalName: '姬夫差',
        title: '吴王',
        reignStart: -495,
        reignEnd: -473,
        orderLabel: '吴第25代末代君',
        eraTag: '黄池争盟',
        reforms: '初政卧薪枕戈、大破越军于夫椒；凿邗沟沟通江淮运粮北伐，前484年艾陵破齐，前482年黄池之会争得中原盟主。',
        majorEvents: ['夫椒之战（前494）', '赐死伍子胥（前484）', '黄池之会（前482）', '笠泽之战（前478）', '越灭吴（前473）'],
        evaluation: '前期锐意复仇、才略过人，然胜越后志得意满，拒忠臣而信伯嚭，舍本逐末北争虚名，十余年间从全盛跌至国灭身死，为历史一大镜鉴。',
        quote: '“夫差！而忘越王之杀而父乎？”——《史记·伍子胥列传》'
      }
    ]
  },
  {
    id: 'yue',
    name: '越国',
    shortName: '越',
    sealText: '越',
    fullTitle: '于越政权（卧薪尝胆·后发制人）',
    surname: '姒姓',
    rank: '子爵（自号称王）',
    capitals: [
      { name: '会稽（山阴）', period: '周初—前468', note: '今浙江绍兴，勾践大城筑于此' },
      { name: '琅琊', period: '前468—前379', note: '今山东胶南一带，勾践灭吴后北迁以号令齐鲁' }
    ],
    region: '钱塘江、太湖以南，灭吴后北及淮泗（今浙江及苏南鲁南部分）',
    span: {
      start: -770,
      end: -403,
      peakStart: -473,
      peakEnd: -464,
      statusNote: '前494年兵败入臣于吴，前473年灭吴，迁都琅琊会盟徐州，春秋末代霸主'
    },
    hegemonSchoolA: '',
    hegemonSchoolB: '五霸之一（越王勾践）',
    colorVar: 'yue',
    summary: '居于浙东会稽山阴，“十年生聚，十年教训”。勾践兵败栖会稽而屈膝事吴，终灭吴国，北迁琅琊会盟称霸，创“狡兔死走狗烹”之警世悲剧。',
    riseAndFall: {
      origin: '传为夏后少康庶子无余之封国，至春秋晚期允常时渐强，始与吴国展开持久的越吴世仇战争。',
      hegemony: '前496年勾践槜李败吴致阖闾伤卒；前494年夫椒惨败栖于会稽，听文种之计入吴为奴三年。归国后用范蠡、文种“十年生聚、十年教训”，行奖励生育、轻赋劝农、练兵习水，趁夫差北征空虚一举灭吴（前473），徐州会盟获周天子胙肉命为伯。',
      decline: '灭吴后范蠡深知勾践“可与同患、难与处安”而浮海去，文种遭赐死。勾践迁都琅琊短暂耀兵江淮，死后子孙内乱频仍，渐趋衰微，终在战国前306年（一说前334年）为楚威王所灭并入楚。'
    },
    monarchs: [
      {
        id: 'yue-yunchang',
        characterId: 'char-yue-yunchang',
        name: '越王允常',
        personalName: '允常',
        title: '越王（自号）',
        reignStart: -510,
        reignEnd: -497,
        orderLabel: '越有明确纪年首君',
        eraTag: '拓土初兴',
        reforms: '趁吴国兴师西向伐楚之机袭吴后方，令越国脱离蛮荒附庸而成为东南不可忽视的力量。',
        majorEvents: ['越乘虚入吴（前505）'],
        evaluation: '揭开吴越百年血战序幕的开拓之君，为儿子勾践奠定了初具规模的国基与军队。',
        quote: '“至允常，拓土始大，称王……与吴王阖庐战而相怨伐。”——《越绝书》/《史记·越王勾践世家》'
      },
      {
        id: 'yue-goujian',
        characterId: 'char-yue-goujian',
        name: '越王勾践',
        personalName: '勾践',
        title: '越王',
        reignStart: -496,
        reignEnd: -464,
        orderLabel: '春秋末代霸主',
        eraTag: '卧薪尝胆',
        reforms: '入吴为质极尽卑屈，归国后置胆坐卧、与民同耕；推行“十年生聚、十年教训”（早婚增口、振贫恤孤、铸利剑、习水师），任范蠡、文种谋划伐吴。',
        majorEvents: ['槜李之战（前496）', '会稽之耻（前494）', '笠泽之战（前478）', '越灭吴（前473）', '徐州致伯（前472后）'],
        evaluation: '中国史上坚忍复仇与隐忍图强的极致象征；然功成后猜忌功臣、赐死文种，“长颈乌喙”之刻薄性格令史家慨叹。',
        quote: '“苦身焦思，置胆于坐，坐卧即仰胆，饮食亦尝胆也。”——《史记·越王勾践世家》'
      }
    ]
  },
  {
    id: 'zheng',
    name: '郑国',
    shortName: '郑',
    sealText: '鄭',
    fullTitle: '郑国（东周初小霸·晚年子产铸刑书）',
    surname: '姬姓',
    rank: '伯爵',
    capitals: [
      { name: '新郑', period: '前770前后—前375', note: '今河南新郑，雄居中原四通之冲' }
    ],
    region: '中原腹心豫中一带（今河南郑州、新郑、开封西）',
    span: {
      start: -770,
      end: -403,
      peakStart: -743,
      peakEnd: -701,
      statusNote: '“春秋小霸”首挫周室权威，中后期沦为晋楚争霸主战场，子产执政创成文法'
    },
    hegemonSchoolA: '',
    hegemonSchoolB: '',
    colorVar: 'zheng',
    summary: '周厉王幼子郑桓公始封。武、庄两世辅平王东迁并开拓新郑，郑庄公“春秋小霸”射王中肩；后国小而当晋楚要冲，赖子产改革护社稷、“铸刑书”开成文法先河。',
    riseAndFall: {
      origin: '西周末郑桓公寄孥于虢、郐；平王东迁时郑武公辅政为王卿士，尽灭东虢与郐定都新郑，与周王室关系最亲亦最险。',
      hegemony: '前743年郑庄公即位，“克段于鄢”扫除内患，先后联齐败宋、鲁、卫；前720年周郑交质，前707年繻葛之战布“鱼丽之阵”大败周桓王联军，威震诸侯，号“春秋小霸”。',
      decline: '庄公卒后诸子夺位（忽、突、亹、仪四公子内乱二十年），郑遂降为二等强国，夹在晋楚之间“牺牲玉帛待于二境”。前543年起贤相子产执政，“作丘赋”“铸刑书”“毁乡校听政”，以弱外交立于强邻之间，前375年为韩所灭。'
    },
    monarchs: [
      {
        id: 'zheng-wugong',
        characterId: 'char-zheng-wugong',
        name: '郑武公',
        personalName: '姬掘突',
        title: '郑伯',
        reignStart: -770,
        reignEnd: -744,
        orderLabel: '郑第2代君',
        eraTag: '东迁定郑',
        reforms: '与晋文侯共立平王并任东周卿士，稳固河南新郑新都，吞并郐、东虢十邑。',
        majorEvents: ['平王东迁·武公定新郑（前770前后）'],
        evaluation: '将郑国从中原边缘成功迁徙并扩张为中原腹心枢纽，为其子庄公称雄准备了雄厚资源。',
        quote: '“武公定平王于东都，亦为司徒，又得虢、郐之地，乃徙其封而施旧号于新邑。”——《国语·郑语》/《史记》'
      },
      {
        id: 'zheng-zhuanggong',
        characterId: 'char-zheng-zhuanggong',
        name: '郑庄公',
        personalName: '姬寤生',
        title: '郑伯',
        reignStart: -743,
        reignEnd: -701,
        orderLabel: '郑第3代君',
        eraTag: '春秋小霸',
        reforms: '以隐忍克除共叔段；首创“鱼丽之阵”打破旧车战古法；善以周王卿士身份“假王命讨不庭”扩展郑势。',
        majorEvents: ['郑伯克段于鄢（前722）', '周郑交质（前720）', '繻葛之战（前707）'],
        evaluation: '极富政治城府与军事革新才具的早期强主，率先以武力公开挑战周天子权威，为礼崩乐坏的实相揭开序幕。',
        quote: '“多行不义必自毙，子姑待之。”——《左传·隐公元年》'
      },
      {
        id: 'zheng-jiangong',
        characterId: 'char-zheng-jiangong',
        name: '郑简公',
        personalName: '姬嘉',
        title: '郑伯',
        reignStart: -565,
        reignEnd: -530,
        orderLabel: '郑第13代君',
        eraTag: '子产新政',
        reforms: '在位期间先后任用子罕与子产为执政卿；前536年子产主持“铸刑书”，公布中国历史上第一部成文法。',
        majorEvents: ['萧鱼之会附晋（前562）', '子产作封洫与丘赋（前543—前538）', '子产铸刑书（前536）'],
        evaluation: '年少即位后内有宗室专权、外有晋楚大兵压境，然始终信任子罕、子产等贤臣，保郑国安稳三十六年。',
        quote: '“郑人游于乡校，以论执政。……子产曰：‘何为？夫人朝夕退而游焉，以议执政之善否。其所善者，吾则行之；其所恶者，吾则改之。是吾师也！’”——《左传·襄公三十一年》'
      }
    ]
  },
  {
    id: 'lu',
    name: '鲁国',
    shortName: '鲁',
    sealText: '魯',
    fullTitle: '鲁国（周公封地·礼乐宗邦与三桓专政）',
    surname: '姬姓',
    rank: '侯爵（称公）',
    capitals: [
      { name: '曲阜', period: '前1043—前256', note: '今山东曲阜，东周礼乐文献大本营' }
    ],
    region: '泰山以南、泗水流域（今鲁南曲阜及周边）',
    span: {
      start: -770,
      end: -403,
      peakStart: -722,
      peakEnd: -660,
      statusNote: '《春秋》记事主轴，以周礼宗邦闻名，前594“初税亩”与三桓专政极具制度意义'
    },
    hegemonSchoolA: '',
    hegemonSchoolB: '',
    colorVar: 'lu',
    summary: '周公旦长子伯禽封国，“周礼尽在鲁”。鲁国军事虽不如齐晋强，却以《春秋》纪年、前594年“初税亩”税制改革及孕育孔子儒学而居中国文化核心。',
    riseAndFall: {
      origin: '周初重镇，保存最完整的周代典章与乐舞。春秋初鲁隐公、桓公时期尚能与齐、郑、宋分庭抗礼，长勺之战曹刿一鼓作气败齐。',
      hegemony: '鲁以文化宗邦自重而不称武霸，然制度与思想演进领风气之先：前594年“初税亩”承认私田合法并征实物地租；前562年“作三军”三桓瓜分公室；孔子在此兴私学、删六经、行仁政。',
      decline: '自鲁庄公后庆父之乱，鲁桓公三支后裔（季孙、孟孙、叔孙“三桓”）长期把持国政，“公室四分”乃至鲁昭公、鲁哀公相继被逐死于客乡。至战国渐沦二流弱国，前256年为楚所灭。'
    },
    monarchs: [
      {
        id: 'lu-yingong',
        characterId: 'char-lu-yingong',
        name: '鲁隐公',
        personalName: '姬息姑',
        title: '鲁侯（称公）',
        reignStart: -722,
        reignEnd: -712,
        orderLabel: '鲁第14代君',
        eraTag: '春秋开篇',
        reforms: '代幼弟桓公摄政，礼贤重农，不以私怨误邦交；然优柔寡断，未除奸臣公子翬。',
        majorEvents: ['《春秋》纪年首年（前722）', '公子翬弑隐公（前712）'],
        evaluation: '孔子修《春秋》恰始于隐公元年；其“欲让位反被弑”的悲剧揭示了宗法礼让面对权力倾轧时的脆弱。',
        quote: '“元年，春，王正月。”——《春秋·隐公元年》'
      },
      {
        id: 'lu-xuangong',
        characterId: 'char-lu-xuangong',
        name: '鲁宣公',
        personalName: '姬俀',
        title: '鲁侯（称公）',
        reforms: '前594年实行“初税亩”，废止“公田籍而不税”的旧井田制，不论公田私田一律按亩履亩而税。',
        reignStart: -608,
        reignEnd: -591,
        orderLabel: '鲁第20代君',
        eraTag: '初税亩',
        majorEvents: ['初税亩（前594）'],
        evaluation: '藉东门遂杀嫡庶篡位，德行有亏；但其在位期推行的“初税亩”在客观上成为中国土地私有制与田赋制度确立的里程碑。',
        quote: '“初税亩，非礼也。谷出不过藉，以丰财也。”——《左传·宣公十五年》'
      },
      {
        id: 'lu-dinggong',
        characterId: 'char-lu-dinggong',
        name: '鲁定公',
        personalName: '姬宋',
        title: '鲁侯（称公）',
        reignStart: -509,
        reignEnd: -495,
        orderLabel: '鲁第25代君',
        eraTag: '任用孔子',
        reforms: '逐家臣阳虎之后，任用孔子为中都宰、大司寇并摄行相事，推行“堕三都”（拆毁三桓私邑城墙）以强公室。',
        majorEvents: ['夹谷之会（前500）', '堕三都（前498）'],
        evaluation: '虽曾借孔子之谋外交扬眉于夹谷、一时削弱三桓，终因耽于齐国所赠女乐与权臣掣肘，致孔子去鲁周游列国。',
        quote: '“定公十四年，孔子年五十六，由大司寇行摄相事……齐人归女乐，季桓子受之，三日不朝，孔子行。”——《史记·孔子世家》'
      },
      {
        id: 'lu-aigong',
        characterId: 'char-lu-aigong',
        name: '鲁哀公',
        personalName: '姬将',
        title: '鲁侯（称公）',
        reignStart: -494,
        reignEnd: -468,
        orderLabel: '鲁第26代君',
        eraTag: '西狩获麟',
        reforms: '迎孔子返鲁尊为国老；在位期推行“用田赋”（前483）加重军赋；晚年欲借越兵铲除三桓不成。',
        majorEvents: ['西狩获麟（前481）', '孔子卒（前479）'],
        evaluation: '心怀重振公室之志却无驾驭季氏之才，终避难于越而客死；其在位十四年恰逢《春秋》绝笔。',
        quote: '“哀公十四年春，西狩获麟……孔子作《春秋》至此而止。”——《公羊传·哀公十四年》'
      }
    ]
  },
  {
    id: 'wei',
    name: '卫国',
    shortName: '卫',
    sealText: '衛',
    fullTitle: '卫国（康叔封国·屡经存亡而绵延最久）',
    surname: '姬姓',
    rank: '侯爵（称公）',
    capitals: [
      { name: '朝歌', period: '前1040—前660', note: '今河南淇县，为狄人所破' },
      { name: '楚丘', period: '前658—前629', note: '今河南滑县东，齐桓公率诸侯所筑' },
      { name: '帝丘', period: '前629—前241', note: '今河南濮阳，灵公孔子论政之地' }
    ],
    region: '黄河中下游北岸豫北冀南一带（今河南淇县、滑县、濮阳）',
    span: {
      start: -770,
      end: -403,
      peakStart: -659,
      peakEnd: -635,
      statusNote: '前660年为北狄所灭，赖齐桓公“存亡继绝”复国，系历代姬姓诸侯中最后灭亡者（前209年）'
    },
    hegemonSchoolA: '',
    hegemonSchoolB: '',
    colorVar: 'wei',
    summary: '周文王幼子康叔封于殷墟朝歌。卫懿公好鹤亡国，赖齐桓公救亡立卫文公中兴；晚年卫灵公虽有“父子争国”丑闻，然善用贤才、盛待孔子。',
    riseAndFall: {
      origin: '武王克商后封弟康叔于商故都朝歌，以“启以商政，疆以周索”治殷遗民。东迁时卫武公曾带兵勤王立大功，受封为公。',
      hegemony: '前660年卫懿公好鹤误国，北狄破朝歌。次年齐桓公率宋、曹联军筑楚丘城迎立卫文公“存亡继绝”，文公大布之衣、大帛之冠，劝农通商、革车由三十乘增至三百乘，国势复振。',
      decline: '自前629年成公迁都帝丘后国力转弱，常随晋霸征战。灵公时期君臣多贤士（蘧伯玉、史鱼），孔子五度居卫，然太子蒯聩与卫出公辄父子争国耗尽生机，延至秦二世元年（前209）方绝祀，国祚逾八百年。'
    },
    monarchs: [
      {
        id: 'wei-yigong',
        characterId: 'char-wei-yigong',
        name: '卫懿公',
        personalName: '姬赤',
        title: '卫侯',
        reignStart: -668,
        reignEnd: -660,
        orderLabel: '卫第18代君',
        eraTag: '好鹤亡国',
        reforms: '无实质建树，唯极度嗜好养鹤，竟赐鹤官俸与乘轩之车，耗尽军民离心。',
        majorEvents: ['狄人破卫·荧泽战死（前660）'],
        evaluation: '玩物丧志而致社稷倾覆的著名反面教材，“使鹤”典故流播千古。',
        quote: '“卫懿公好鹤，鹤有乘轩者。将战，国人受甲者皆曰：‘使鹤！鹤实有禄位，余焉能战！’”——《左传·闵公二年》'
      },
      {
        id: 'wei-wengong',
        characterId: 'char-wei-wengong',
        name: '卫文公',
        personalName: '姬毁',
        title: '卫侯',
        reignStart: -659,
        reignEnd: -635,
        orderLabel: '卫第20代君',
        eraTag: '中兴楚丘',
        reforms: '得齐桓公迁楚丘存卫后，躬行节俭（大布之衣、大帛之冠），“务材训农，通商惠工，敬教劝学，授方任能”，革车十倍增至三百乘。',
        majorEvents: ['齐桓公城楚丘存卫（前658）'],
        evaluation: '亡国废墟中崛起的中兴贤主，其兴邦十六字方针成为先秦治国理政的经典纲领。',
        quote: '“元年革车三十乘，季年乃三百乘。”——《左传·闵公二年》'
      },
      {
        id: 'wei-linggong',
        characterId: 'char-wei-linggong',
        name: '卫灵公',
        personalName: '姬元',
        title: '卫侯',
        reignStart: -534,
        reignEnd: -493,
        orderLabel: '卫第28代君',
        eraTag: '善用贤才',
        reforms: '委政贤大夫仲叔圉、祝鮀、王孙贾，内倚蘧伯玉、史鱼忠谏，优礼孔子居卫多年。',
        majorEvents: ['孔子适卫（前497等五次）', '太子蒯聩出奔（前496）'],
        evaluation: '虽私德与宠妻南子受时人诟病，然知人善任各尽其才，被孔子评价为“无道而不丧”的奇特君主。',
        quote: '“仲叔圉治宾客，祝鮀治宗庙，王孙贾治军旅，夫如是，奚其丧！”——《论语·宪问》'
      }
    ]
  }
];
