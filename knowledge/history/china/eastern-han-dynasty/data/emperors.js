/**
 * 东汉十四位皇帝完整档案数据集（公元25年—220年）
 * 史料基准：《后汉书》《资治通鉴》
 * 年龄说明：正史多以虚岁记寿数，本数据集统一提供规范化的周岁/正史纪年标注，便于精确统计与学术对照。
 */

export const PHASES = [
  {
    id: 'early-prosperity',
    name: '光武中兴与明章之治',
    shortName: '中兴盛世',
    startYear: 25,
    endYear: 88,
    colorVar: '--accent-ochre',
    hexLight: '#B38A4C',
    hexDark: '#D4AF6A',
    summary:
      '刘秀以“柔道”安抚天下、重塑经学儒风，明章二帝承袭稳健吏治，东汉国力与西域经略达于极盛，然豪强地主与“度田”妥协已埋下结构性伏笔。'
  },
  {
    id: 'consort-eunuch-cycle',
    name: '戚宦交替专权',
    shortName: '戚宦交替',
    startYear: 88,
    endYear: 159,
    colorVar: '--accent-purple',
    hexLight: '#5B4B6B',
    hexDark: '#8A76A0',
    summary:
      '和帝以降幼帝频出、母后临朝成为常态。皇帝成年后往往借助内廷宦官诛除专权外戚（窦宪、阎显、梁冀），却由此开启宦官封侯干政的恶性循环。'
  },
  {
    id: 'partisan-crisis',
    name: '党锢与帝国危机',
    shortName: '党锢危机',
    startYear: 159,
    endYear: 184,
    colorVar: '--accent-cyan',
    hexLight: '#2B5B6C',
    hexDark: '#4A8B9C',
    summary:
      '桓帝诛梁冀后五侯横行，灵帝朝“十常侍”与鸿都门学、卖官鬻爵并作。士大夫清流与太学生以清议抗衡内廷，反遭两次“党锢之祸”重创，朝野离心。'
  },
  {
    id: 'turmoil-warlords',
    name: '黄巾起义与群雄割据',
    shortName: '民变割据',
    startYear: 184,
    endYear: 220,
    colorVar: '--accent-red',
    hexLight: '#A63429',
    hexDark: '#C94A3E',
    summary:
      '黄巾大起义动摇帝国根基，朝廷改刺史为州牧以镇压地方，反使军政财权归于地方豪强。董卓入京焚洛阳，随后曹操“奉天子以令不臣”，东汉名存实亡直至禅魏。'
  }
];

export const EMPERORS = [
  {
    id: 'liu-xiu',
    order: 1,
    name: '刘秀',
    courtesyName: '文叔',
    templeName: '世祖',
    posthumousName: '光武皇帝',
    displayName: '光武帝刘秀',
    phaseId: 'early-prosperity',
    birthYear: -5,
    deathYear: 57,
    reignStart: 25,
    reignEnd: 57,
    reignYears: 32,
    reignLabel: '25年—57年',
    accessionAge: 30,
    lifespan: 62,
    ageNote: '周岁30即位，崩年62岁（虚岁63）',
    isChildEmperor: false,
    successionType: '开国重建（高祖九世孙）',
    isCollateral: false,
    eraNames: ['建武（25–56）', '建武中元（56–57）'],
    mausoleum: '原陵（今河南洛阳孟津）',
    capital: '洛阳',
    powerTags: ['皇权稳固', '功臣不任政事', '柔道治国'],
    powerTagTone: 'imperial',
    lineageNote: '汉景帝之子长沙定王刘发后裔，新莽末年与兄刘縯起兵南阳，昆阳一战摧毁新莽主力，定都洛阳重建汉室。',
    achievements: [
      '平定赤眉、铜马、隗嚣、公孙述等割据势力，完成东汉全国统一。',
      '“退功臣而进文吏”，削弱三公实权，事归尚书台（“虽置三公，事归台阁”），强化皇权中枢。',
      '推行“度田”核查户口与垦田，虽遇豪强反抗而妥协收场，仍奠定了东汉前期财政与编户基础。',
      '屡下诏释放奴婢、减免田租（恢复三十税一）、精简郡县与撤并兵员，开创“光武中兴”。'
    ],
    flawsOrLimits: [
      '依赖南阳、河北豪强地主起家，度田遇阻后对大姓势力有所妥协，豪强庄园经济由此滋长。',
      '后期过分推崇谶纬神学（宣布图谶于天下），并易储立刘庄，埋下外戚马、阴氏平衡的政治格局。'
    ],
    consorts: [
      { name: '阴丽华', role: '光烈皇后（继后，原配结发妻）', figureId: 'yin-lihua' },
      { name: '郭圣通', role: '初封皇后，后废为中山王太后', figureId: 'guo-shengtong' }
    ],
    heirsAndLineage: '原立郭圣通长子刘彊为太子；建武十七年废郭后，十九年改立阴丽华长子刘阳（即汉明帝刘庄）为太子，刘彊逊让东海王以终。',
    keyFigures: [
      { name: '邓禹', role: '云台二十八将之首、太傅', figureId: 'deng-yu' },
      { name: '吴汉', role: '大司马、平定蜀地主将', figureId: 'wu-han' },
      { name: '阴丽华', role: '光烈皇后', figureId: 'yin-lihua' }
    ]
  },
  {
    id: 'liu-zhuang',
    order: 2,
    name: '刘庄',
    courtesyName: '显宗（原名刘阳）',
    templeName: '显宗',
    posthumousName: '孝明皇帝',
    displayName: '明帝刘庄',
    phaseId: 'early-prosperity',
    birthYear: 28,
    deathYear: 75,
    reignStart: 57,
    reignEnd: 75,
    reignYears: 18,
    reignLabel: '57年—75年',
    accessionAge: 29,
    lifespan: 47,
    ageNote: '周岁29即位，崩年47岁（正史作年四十八）',
    isChildEmperor: false,
    successionType: '嫡长子继位（光武帝第四子）',
    isCollateral: false,
    eraNames: ['永平（58–75）'],
    mausoleum: '显节陵（洛阳东南）',
    capital: '洛阳',
    powerTags: ['皇权稳固', '严切察吏', '外戚克制'],
    powerTagTone: 'imperial',
    lineageNote: '光武帝与光烈皇后阴丽华长子，早年受严格经学训练，十岁通《春秋》，深谙吏治与政务。',
    achievements: [
      '严明法度，整顿吏治，严禁外戚阴氏、马氏干政，并图画“云台二十八将”于南宫以彰功臣而不授实权。',
      '任用王景治黄河与汴渠，此后数百年黄河少有大患；亲临辟雍行养老礼，兴太学而尊师儒。',
      '永平十六年（73年）遣窦固北击匈奴、班超经营西域，重设西域都护，重启丝绸之路。',
      '遣使求佛法并建白马寺，标志着佛教正式通过官方渠道传入中原。'
    ],
    flawsOrLimits: [
      '执法偏于严苛峻急，“察察为政”，常以苛细之事责罚公卿，致使群臣战栗、政风趋紧。',
      '兴建楚王英大狱（永平十三年）株连甚广，后虽经袁安等力谏平反，仍显盛世隐忧。'
    ],
    consorts: [
      { name: '马皇后', role: '明德皇后（马援之女，克己抑外戚）', figureId: 'empress-ma' }
    ],
    heirsAndLineage: '马皇后无子，抚养贾贵人所生皇五子刘炟（即汉章帝），视如己出，确保了皇位平稳交接。',
    keyFigures: [
      { name: '马皇后', role: '明德皇后', figureId: 'empress-ma' },
      { name: '班超', role: '定远侯、西域都护', figureId: 'ban-chao' },
      { name: '窦固', role: '奉车都尉、北击匈奴名将', figureId: 'dou-gu' }
    ]
  },
  {
    id: 'liu-da',
    order: 3,
    name: '刘炟',
    courtesyName: '（未详）',
    templeName: '肃宗',
    posthumousName: '孝章皇帝',
    displayName: '章帝刘炟',
    phaseId: 'early-prosperity',
    birthYear: 57,
    deathYear: 88,
    reignStart: 75,
    reignEnd: 88,
    reignYears: 13,
    reignLabel: '75年—88年',
    accessionAge: 18,
    lifespan: 31,
    ageNote: '周岁18即位，崩年31岁（正史作年三十三）',
    isChildEmperor: false,
    successionType: '皇太子继位（明帝第五子）',
    isCollateral: false,
    eraNames: ['建初（76–84）', '元和（84–87）', '章和（87–88）'],
    mausoleum: '敬陵（洛阳东南）',
    capital: '洛阳',
    powerTags: ['宽厚仁政', '外戚萌芽', '白虎通义'],
    powerTagTone: 'scholar',
    lineageNote: '明帝第五子，由明德马皇后抚养长成，性格宽厚崇儒，在位与明帝并称“明章之治”。',
    achievements: [
      '纠正明帝后期苛政，“政尚宽厚”，减省刑罚、废除妖言诽谤等严刑，社会经济达到东汉峰值。',
      '建初四年（79年）亲自召集群儒召开“白虎观会议”，编纂《白虎通义》，确立汉代官方经学与礼制大一统。',
      '元和二年推行“胎养谷”等抚恤流民与生育政策，休养生息，人口大幅恢复。'
    ],
    flawsOrLimits: [
      '晚年重用窦皇后兄长窦宪、窦笃等，外戚窦氏始得专权萌芽；又罢西域都护（后因班超坚持而恢复）。',
      '年仅三十一岁早逝，太子刘肇尚幼，直接导致太后临朝与外戚专权的制度开端。'
    ],
    consorts: [
      { name: '窦皇后（章德窦太后）', role: '皇后、后临朝称制', figureId: 'empress-dou' },
      { name: '梁贵人', role: '和帝生母，遭窦氏诬陷忧死', figureId: null }
    ],
    heirsAndLineage: '初立宋贵人所生刘庆为太子；因窦皇后忌惮宋氏与梁氏，刘庆被废为清河王（其子刘祜后来入继为安帝），改立梁贵人所生皇四子刘肇为太子。',
    keyFigures: [
      { name: '窦太后', role: '章德窦太后', figureId: 'empress-dou' },
      { name: '窦宪', role: '大将军（外戚专权之始）', figureId: 'dou-xian' },
      { name: '班超', role: '西域都护', figureId: 'ban-chao' }
    ]
  },
  {
    id: 'liu-zhao',
    order: 4,
    name: '刘肇',
    courtesyName: '（未详）',
    templeName: '穆宗（后去）',
    posthumousName: '孝和皇帝',
    displayName: '和帝刘肇',
    phaseId: 'consort-eunuch-cycle',
    birthYear: 79,
    deathYear: 106,
    reignStart: 88,
    reignEnd: 106,
    reignYears: 17.8,
    reignLabel: '88年—106年',
    accessionAge: 9,
    lifespan: 27,
    ageNote: '周岁9岁（虚岁10）即位，崩年27岁',
    isChildEmperor: true,
    successionType: '皇太子继位（章帝第四子）',
    isCollateral: false,
    eraNames: ['永元（89–105）', '元兴（105）'],
    mausoleum: '慎陵（洛阳东南）',
    capital: '洛阳',
    powerTags: ['太后临朝', '亲政诛外戚', '宦官封侯之始'],
    powerTagTone: 'eunuch',
    lineageNote: '章帝第四子，九岁即位，由养母窦太后临朝称制，窦宪兄弟把持朝政，十四岁时亲政反击。',
    achievements: [
      '永元四年（92年）果断联手宦官郑众等密谋诛灭跋扈外戚窦宪兄弟，夺回皇权，亲政后号称“永元之隆”。',
      '亲政期间勤于政务、减赋赈灾，任用班超彻底平定西域五十余国，东汉版图与对外威望达致顶点；蔡伦亦在元兴元年（105年）献改进之纸。'
    ],
    flawsOrLimits: [
      '为酬谢郑众诛窦之功，封郑众为鄼乡侯并升任大长秋，开创东汉“宦官封侯、参与机密”之先例。',
      '因幼子多夭折，皇子寄养民间，二十七岁早逝，留下百日幼帝与连续半世纪的戚宦循环。'
    ],
    consorts: [
      { name: '阴皇后', role: '初立皇后，因巫蛊案被废', figureId: null },
      { name: '邓绥（和熹邓太后）', role: '继后，和帝崩后临朝十六年', figureId: 'empress-deng' }
    ],
    heirsAndLineage: '长子平原王刘胜有痼疾，次子刘隆（生才百余日）被邓绥迎立为殇帝。',
    keyFigures: [
      { name: '窦宪', role: '大将军、燕然勒功后被诛', figureId: 'dou-xian' },
      { name: '郑众', role: '大长秋、东汉首位封侯宦官', figureId: 'zheng-zhong' },
      { name: '邓绥', role: '和熹皇后', figureId: 'empress-deng' },
      { name: '蔡伦', role: '中常侍、改进造纸术', figureId: 'cai-lun' }
    ]
  },
  {
    id: 'liu-long',
    order: 5,
    name: '刘隆',
    courtesyName: '（未详）',
    templeName: '无',
    posthumousName: '孝殇皇帝',
    displayName: '殇帝刘隆',
    phaseId: 'consort-eunuch-cycle',
    birthYear: 105,
    deathYear: 106,
    reignStart: 106,
    reignEnd: 106.7,
    reignYears: 0.6,
    reignLabel: '106年2月—9月',
    accessionAge: 0.3,
    lifespan: 1,
    ageNote: '生百余日即位，同年八月崩（虚岁2岁，未满周岁）',
    isChildEmperor: true,
    successionType: '幼子继位（和帝次子）',
    isCollateral: false,
    eraNames: ['延平（106）'],
    mausoleum: '康陵（附葬慎陵旁）',
    capital: '洛阳',
    powerTags: ['百日幼主', '太后临朝', '邓氏执政'],
    powerTagTone: 'consort',
    lineageNote: '和帝幼子，因长兄平原王刘胜有痼疾，邓太后择立生仅百余日的刘隆为帝，实为稳定中枢与避立长君。',
    achievements: [
      '太后邓绥临朝摄政，在天灾初起之际颁布诏书减省宫廷用度、放免宫人并清理冤狱。'
    ],
    flawsOrLimits: [
      '中国历史上即位年龄最小、寿命最短的皇帝之一，未能亲政即夭折，使皇权完全转入太后与外戚邓氏手中。'
    ],
    consorts: [],
    heirsAndLineage: '未及成年而崩，无子嗣。邓绥与兄邓骘迎立年仅十二岁的清河王之子刘祜入继大统（实则隔绝和帝一脉而回溯章帝血统）。',
    keyFigures: [
      { name: '邓绥', role: '皇太后临朝', figureId: 'empress-deng' },
      { name: '邓骘', role: '车骑将军、邓太后兄', figureId: 'deng-zhi' }
    ]
  },
  {
    id: 'liu-hu',
    order: 6,
    name: '刘祜',
    courtesyName: '（未详）',
    templeName: '恭宗（后去）',
    posthumousName: '孝安皇帝',
    displayName: '安帝刘祜',
    phaseId: 'consort-eunuch-cycle',
    birthYear: 94,
    deathYear: 125,
    reignStart: 106,
    reignEnd: 125,
    reignYears: 18.6,
    reignLabel: '106年—125年',
    accessionAge: 12,
    lifespan: 31,
    ageNote: '周岁12（虚岁13）旁支入继，崩年31岁（虚岁32）',
    isChildEmperor: true,
    successionType: '旁支入继（章帝孙、清河王刘庆子）',
    isCollateral: true,
    eraNames: ['永初（107–113）', '元初（114–120）', '永宁（120–121）', '建光（121–122）', '延光（122–125）'],
    mausoleum: '恭陵（洛阳西北）',
    capital: '洛阳',
    powerTags: ['太后长期临朝', '外戚反复', '宦官乳母乱政'],
    powerTagTone: 'consort',
    lineageNote: '原废太子清河王刘庆之子，东汉首位由旁支藩王入继大统的皇帝，前十五年均处于邓太后临朝之下。',
    achievements: [
      '永初至元初年间，邓太后虽遇羌乱与水旱频仍（永初大饥荒），仍厉行节俭、开仓赈灾、重用良吏，维持住帝国基本盘。',
      '班勇（班超之子）于延光年间再出西域，重振汉廷在西域的影响力。'
    ],
    flawsOrLimits: [
      '邓太后崩后（121年），安帝亲政随即联合乳母王圣与宦官江京、李闰逼死邓骘家族，转而重用阎皇后家族（阎显），朝局剧烈动荡。',
      '西羌爆发十余年大叛乱，耗费国帑逾二百四十亿钱，东汉国势自此转衰。'
    ],
    consorts: [
      { name: '阎姬（安思阎太后）', role: '皇后、后临朝与兄阎显专权', figureId: 'empress-yan' },
      { name: '李氏', role: '顺帝生母，被阎姬鸩杀', figureId: null }
    ],
    heirsAndLineage: '独子刘保初立为太子，遭阎皇后与江京诬陷被废为济阴王。安帝巡幸叶县途中骤崩于南阳，阎氏秘不发丧，拥立更年幼的旁支北乡侯刘懿。',
    keyFigures: [
      { name: '邓绥', role: '临朝太后（106–121）', figureId: 'empress-deng' },
      { name: '邓骘', role: '大将军', figureId: 'deng-zhi' },
      { name: '阎姬', role: '安思皇后', figureId: 'empress-yan' },
      { name: '杨震', role: '太尉、“四知”清流名臣', figureId: 'yang-zhen' }
    ]
  },
  {
    id: 'liu-yi',
    order: 7,
    name: '刘懿',
    courtesyName: '（未详）',
    templeName: '无',
    posthumousName: '无（史称前少帝 / 北乡侯）',
    displayName: '前少帝刘懿',
    phaseId: 'consort-eunuch-cycle',
    birthYear: 112,
    deathYear: 125,
    reignStart: 125.3,
    reignEnd: 125.9,
    reignYears: 0.6,
    reignLabel: '125年5月—12月',
    accessionAge: 13,
    lifespan: 13,
    ageNote: '约12–13岁被迎立，在位二百余日病卒（生年正史未明载，约112年前后）',
    isChildEmperor: true,
    successionType: '旁支入继（章帝孙、济北惠王刘寿子）',
    isCollateral: true,
    eraNames: ['延光（沿用安帝年号，未改元）'],
    mausoleum: '以诸侯王礼葬（无帝陵）',
    capital: '洛阳',
    powerTags: ['外戚傀儡', '阎氏专权', '宦官政变前夜'],
    powerTagTone: 'consort',
    lineageNote: '安帝崩后，阎太后与阎显为长久把持朝政，跳过已被废的皇子刘保，强立更年少且无根基的北乡侯刘懿。',
    achievements: [
      '在位仅二百余日且未及亲政，政事悉决于阎太后与车骑将军阎显兄弟。'
    ],
    flawsOrLimits: [
      '纯粹作为外戚延揽权力的傀儡工具；其病逝后阎显密谋再立他王，直接触发孙程等十九名宦官发动宫廷政变。'
    ],
    consorts: [],
    heirsAndLineage: '无子嗣，死后以诸侯王礼仪安葬。十九宦官诛灭阎氏后，迎原太子济阴王刘保即位。',
    keyFigures: [
      { name: '阎姬', role: '临朝太后', figureId: 'empress-yan' },
      { name: '孙程', role: '中黄门、诛阎拥立顺帝', figureId: 'sun-cheng' }
    ]
  },
  {
    id: 'liu-bao',
    order: 8,
    name: '刘保',
    courtesyName: '（未详）',
    templeName: '敬宗（后去）',
    posthumousName: '孝顺皇帝',
    displayName: '顺帝刘保',
    phaseId: 'consort-eunuch-cycle',
    birthYear: 115,
    deathYear: 144,
    reignStart: 125,
    reignEnd: 144,
    reignYears: 18.8,
    reignLabel: '125年—144年',
    accessionAge: 10,
    lifespan: 29,
    ageNote: '周岁10（虚岁11）即位，崩年29岁（正史作年三十）',
    isChildEmperor: true,
    successionType: '废太子复位（安帝独子）',
    isCollateral: false,
    eraNames: ['永建（126–132）', '阳嘉（132–135）', '永和（136–141）', '汉安（142–144）', '建康（144）'],
    mausoleum: '宪陵（洛阳西北）',
    capital: '洛阳',
    powerTags: ['宦官拥立', '梁氏外戚崛起', '制度改革尝试'],
    powerTagTone: 'eunuch',
    lineageNote: '安帝独子，被废后居于西钟下。延光四年十月，中黄门孙程等十九人诛杀阎显迎立之，始开宦官直接拥立皇帝之先河。',
    achievements: [
      '采纳尚书令左雄建议，实行“阳嘉新制”：规定察举孝廉须年满四十、试以儒术与笺奏，一时改善选官风气。',
      '太学重建规模达二百四十房、一千八百余室，士人清议风潮逐步酝酿；张衡于阳嘉元年（132年）制成候风地动仪。',
      '遣张纲、杜乔等“八使”分行州郡，弹劾贪腐权贵。'
    ],
    flawsOrLimits: [
      '封拥立有功的孙程等十九宦官为侯（“十九侯”），并允许养子袭爵，宦官集团由此世袭制度化。',
      '立梁妠为皇后，外戚梁商、梁冀父子相继任大将军，为日后梁冀二十年跋扈专权埋下祸根。'
    ],
    consorts: [
      { name: '梁妠（顺烈梁太后）', role: '皇后、后临朝称制', figureId: 'empress-liang' },
      { name: '虞美人', role: '冲帝生母', figureId: null }
    ],
    heirsAndLineage: '长年无子，临终前仅有一岁余的独子刘炳（冲帝），托付予梁太后与大将军梁冀。',
    keyFigures: [
      { name: '孙程', role: '浮阳侯、十九侯之首', figureId: 'sun-cheng' },
      { name: '梁妠', role: '顺烈皇后', figureId: 'empress-liang' },
      { name: '梁冀', role: '大将军（梁太后兄）', figureId: 'liang-ji' },
      { name: '张衡', role: '太史令、尚书', figureId: 'zhang-heng' }
    ]
  },
  {
    id: 'liu-bing',
    order: 9,
    name: '刘炳',
    courtesyName: '（未详）',
    templeName: '无',
    posthumousName: '孝冲皇帝',
    displayName: '冲帝刘炳',
    phaseId: 'consort-eunuch-cycle',
    birthYear: 143,
    deathYear: 145,
    reignStart: 144.7,
    reignEnd: 145.1,
    reignYears: 0.4,
    reignLabel: '144年9月—145年2月',
    accessionAge: 1.5,
    lifespan: 2,
    ageNote: '虚岁2岁即位（约1岁半），半年后崩（虚岁3岁）',
    isChildEmperor: true,
    successionType: '幼子继位（顺帝独子）',
    isCollateral: false,
    eraNames: ['永憙（145，又作永嘉）'],
    mausoleum: '怀陵（洛阳西北）',
    capital: '洛阳',
    powerTags: ['幼帝频出', '太后临朝', '梁冀专断'],
    powerTagTone: 'consort',
    lineageNote: '顺帝唯一存活的皇子，出生即病弱，即位不到半年即崩逝。',
    achievements: [
      '梁太后初临朝尚能任用李固、杜乔等贤臣，试图平衡其兄梁冀专权，并平定九江、徐州一带民变。'
    ],
    flawsOrLimits: [
      '幼主早夭使大权彻底向大将军梁冀集中，朝廷失去最高皇权制衡。'
    ],
    consorts: [],
    heirsAndLineage: '无子。太尉李固力主迎立年长的清河王刘蒜，梁冀为长期控权拒绝之，强立八岁的勃海孝王之子刘缵。',
    keyFigures: [
      { name: '梁妠', role: '顺烈梁太后', figureId: 'empress-liang' },
      { name: '梁冀', role: '大将军', figureId: 'liang-ji' },
      { name: '李固', role: '太尉、正直名臣', figureId: 'li-gu' }
    ]
  },
  {
    id: 'liu-zuan',
    order: 10,
    name: '刘缵',
    courtesyName: '（未详）',
    templeName: '无',
    posthumousName: '孝质皇帝',
    displayName: '质帝刘缵',
    phaseId: 'consort-eunuch-cycle',
    birthYear: 138,
    deathYear: 146,
    reignStart: 145.2,
    reignEnd: 146.5,
    reignYears: 1.3,
    reignLabel: '145年3月—146年7月',
    accessionAge: 7,
    lifespan: 8,
    ageNote: '周岁7（虚岁8）旁支入继，周岁8（虚岁9）遇害',
    isChildEmperor: true,
    successionType: '旁支入继（章帝玄孙、勃海孝王刘鸿子）',
    isCollateral: true,
    eraNames: ['本初（146）'],
    mausoleum: '静陵（洛阳东）',
    capital: '洛阳',
    powerTags: ['幼主遇弑', '外戚极盛', '“跋扈将军”'],
    powerTagTone: 'consort',
    lineageNote: '章帝玄孙、勃海孝王刘鸿之子，因梁冀拒立成年藩王刘蒜而被选入皇宫。',
    achievements: [
      '虽年仅八岁而聪慧过人，洞察朝局实情，当朝目视梁冀曰：“此跋扈将军也！”'
    ],
    flawsOrLimits: [
      '因“跋扈将军”一语招致梁冀忌恨，本初元年闰六月被梁冀置毒于煮饼之中弑杀，临终犹召太尉李固泣言中毒之状。'
    ],
    consorts: [],
    heirsAndLineage: '无子。质帝遇弑后，李固、杜乔仍主立清河王刘蒜，梁冀却在太后支持下拥立已定婚梁太后之妹（梁女莹）的蠡吾侯刘志为帝，并随后冤杀李固、杜乔。',
    keyFigures: [
      { name: '梁冀', role: '大将军、弑君外戚', figureId: 'liang-ji' },
      { name: '李固', role: '太尉（遭梁冀杀害）', figureId: 'li-gu' },
      { name: '梁妠', role: '临朝太后', figureId: 'empress-liang' }
    ]
  },
  {
    id: 'liu-zhi',
    order: 11,
    name: '刘志',
    courtesyName: '（未详）',
    templeName: '威宗（后去）',
    posthumousName: '孝桓皇帝',
    displayName: '桓帝刘志',
    phaseId: 'consort-eunuch-cycle',
    birthYear: 132,
    deathYear: 168,
    reignStart: 146,
    reignEnd: 168,
    reignYears: 21.5,
    reignLabel: '146年—168年',
    accessionAge: 14,
    lifespan: 36,
    ageNote: '周岁14（虚岁15）旁支入继，崩年36岁',
    isChildEmperor: true,
    successionType: '旁支入继（章帝曾孙、蠡吾侯刘翼子）',
    isCollateral: true,
    eraNames: [
      '建和（147–149）',
      '和平（150）',
      '元嘉（151–153）',
      '永兴（153–154）',
      '永寿（155–158）',
      '延熹（158–167）',
      '永康（167）'
    ],
    mausoleum: '宣陵（洛阳东南）',
    capital: '洛阳',
    powerTags: ['外戚倒台', '五侯专权', '首次党锢'],
    powerTagTone: 'eunuch',
    lineageNote: '河间孝王刘开之孙、蠡吾侯刘翼之子，因迎娶梁太后妹梁女莹而被梁冀拥立，隐忍十三年后发难。',
    achievements: [
      '延熹二年（159年）与单超、徐璜、具瑗、左悺、唐衡五名宦官在厕所密谋政变，一举铲除专横二十年的梁冀家族，收没梁氏家财三十余亿，减半天下当年租税。',
      '任用张奂、段颎、皇甫规（“凉州三明”）征讨西羌与鲜卑，稳住西北边防。'
    ],
    flawsOrLimits: [
      '诛梁冀后大封“五侯”宦官，外戚专权终结而宦官全面掌权，政治更加腐败（“五侯之乱”）。',
      '延熹九年（166年）因李膺诛杀张成弟子案激怒内廷，爆发首次“党锢之祸”，二百余名清流士人被捕禁锢。'
    ],
    consorts: [
      { name: '梁女莹', role: '懿献皇后（梁冀之妹，郁郁而终）', figureId: null },
      { name: '邓猛女', role: '第二任皇后，后被废', figureId: null },
      { name: '窦妙（桓思窦太后）', role: '第三任皇后，后临朝', figureId: 'empress-dou-miao' }
    ],
    heirsAndLineage: '后宫数千而无皇子传位，崩后由窦太后与窦武迎立章帝玄孙、年仅十二岁的解渎亭侯刘宏入继。',
    keyFigures: [
      { name: '梁冀', role: '大将军（159年被诛）', figureId: 'liang-ji' },
      { name: '单超', role: '五侯之首、车骑将军', figureId: 'shan-chao' },
      { name: '陈蕃', role: '太尉、清流领袖', figureId: 'chen-fan' },
      { name: '李膺', role: '司隶校尉、太学生宗师', figureId: 'li-ying' },
      { name: '窦妙', role: '桓思皇后', figureId: 'empress-dou-miao' }
    ]
  },
  {
    id: 'liu-hong',
    order: 12,
    name: '刘宏',
    courtesyName: '（未详）',
    templeName: '无',
    posthumousName: '孝灵皇帝',
    displayName: '灵帝刘宏',
    phaseId: 'partisan-crisis',
    birthYear: 156,
    deathYear: 189,
    reignStart: 168,
    reignEnd: 189,
    reignYears: 21.3,
    reignLabel: '168年—189年',
    accessionAge: 12,
    lifespan: 33,
    ageNote: '周岁12（虚岁13）旁支入继，崩年33岁（正史作年三十四）',
    isChildEmperor: true,
    successionType: '旁支入继（章帝玄孙、解渎亭侯刘苌子）',
    isCollateral: true,
    eraNames: ['建宁（168–172）', '熹平（172–178）', '光和（178–184）', '中平（184–189）'],
    mausoleum: '文陵（洛阳西北）',
    capital: '洛阳',
    powerTags: ['宦官弄权', '第二次党锢', '卖官鬻爵', '黄巾起义'],
    powerTagTone: 'eunuch',
    lineageNote: '河间孝王曾孙、解渎亭侯刘苌之子，建宁元年被窦太后与窦武迎立，同年九月“九月政变”即爆发。',
    achievements: [
      '熹平四年（175年）下令校定五经刻石于太学门外，成“熹平石经”，成为古代经学文献与书法重宝；设“鸿都门学”客观上打破儒学经师对文艺的垄断。',
      '在位末期设西园八校尉、改刺史为州牧（中平五年），以镇压各地民变。'
    ],
    flawsOrLimits: [
      '建宁元年宦官曹节、王甫矫诏诛杀窦武、陈蕃，次年（169年）兴第二次“党锢之祸”，杀戮幽禁名士数百人，士人彻底寒心。',
      '宠信张让、赵忠等“十常侍”（“张常侍是我父，赵常侍是我母”），公然于西园“卖官鬻爵”聚敛私财。',
      '中平元年（184年）黄巾大起义爆发；中平五年采刘焉议设州牧，军政大权下移地方，直接开启军阀割据局面。'
    ],
    consorts: [
      { name: '宋皇后', role: '初立皇后，遭宦官诬陷被废', figureId: null },
      { name: '何皇后（灵思何太后）', role: '屠户出身，兄为何进', figureId: 'empress-he' },
      { name: '王美人', role: '献帝生母，被何皇后鸩杀', figureId: null }
    ],
    heirsAndLineage: '长子刘辩为何皇后所生，轻佻失威仪；次子刘协为王美人所生、董太后抚养。灵帝病重欲托刘协于蹇硕，未果而崩，引爆外戚何进与十常侍火并。',
    keyFigures: [
      { name: '陈蕃', role: '太傅（168年殉难）', figureId: 'chen-fan' },
      { name: '窦武', role: '大将军（168年兵败自杀）', figureId: 'dou-wu' },
      { name: '张让', role: '十常侍之首', figureId: 'zhang-rang' },
      { name: '皇甫嵩', role: '平定黄巾名将', figureId: 'huangfu-song' },
      { name: '何进', role: '大将军（何皇后兄）', figureId: 'he-jin' }
    ]
  },
  {
    id: 'liu-bian',
    order: 13,
    name: '刘辩',
    courtesyName: '（未详）',
    templeName: '无',
    posthumousName: '无（废为弘农王，谥怀王 / 后少帝）',
    displayName: '后少帝刘辩',
    phaseId: 'turmoil-warlords',
    birthYear: 176,
    deathYear: 190,
    reignStart: 189.3,
    reignEnd: 189.7,
    reignYears: 0.4,
    reignLabel: '189年5月—9月',
    accessionAge: 13,
    lifespan: 14,
    ageNote: '周岁13（虚岁14）即位，同年被废，190年遇害年14–15岁',
    isChildEmperor: true,
    successionType: '嫡长子继位（灵帝长子）',
    isCollateral: false,
    eraNames: ['光熹（189）', '昭宁（189）'],
    mausoleum: '以王礼葬（洛阳北邙故赵忠墓）',
    capital: '洛阳',
    powerTags: ['戚宦火并', '董卓废立', '皇权崩溃'],
    powerTagTone: 'warlord',
    lineageNote: '灵帝与何皇后长子。灵帝崩后由何进、何太后拥立，随即陷入外戚何进与十常侍血腥清洗漩涡。',
    achievements: [
      '在位仅五月，历经何进遇刺、袁绍尽诛宦官两千余人、十常侍劫帝出宫至北邙，见证洛阳中枢体系彻底瘫痪。'
    ],
    flawsOrLimits: [
      '面对军阀董卓入京毫无抵抗之力，九月被董卓以“少帝暗弱”为由废为弘农王，次年春被董卓派李儒鸩杀。'
    ],
    consorts: [
      { name: '唐姬', role: '弘农王妃，少帝临终饮酒作歌别离', figureId: null }
    ],
    heirsAndLineage: '被废后由同父异母弟陈留王刘协继位。',
    keyFigures: [
      { name: '何皇后', role: '临朝太后', figureId: 'empress-he' },
      { name: '何进', role: '大将军（召董卓而遇刺）', figureId: 'he-jin' },
      { name: '张让', role: '十常侍（劫帝后投河）', figureId: 'zhang-rang' },
      { name: '董卓', role: '强入洛阳废立天子', figureId: 'dong-zhuo' }
    ]
  },
  {
    id: 'liu-xie',
    order: 14,
    name: '刘协',
    courtesyName: '伯和',
    templeName: '无',
    posthumousName: '孝献皇帝（曹魏谥）／孝愍皇帝（蜀汉谥）',
    displayName: '献帝刘协',
    phaseId: 'turmoil-warlords',
    birthYear: 181,
    deathYear: 234,
    reignStart: 189,
    reignEnd: 220,
    reignYears: 31,
    reignLabel: '189年—220年',
    accessionAge: 8,
    lifespan: 53,
    ageNote: '周岁8（虚岁9）即位，220年禅位，234年卒享年53周岁（虚岁54）',
    isChildEmperor: true,
    successionType: '强臣拥立（灵帝次子）',
    isCollateral: false,
    eraNames: [
      '永汉（189）',
      '初平（190–193）',
      '兴平（194–195）',
      '建安（196–220）',
      '延康（220，曹丕改元）'
    ],
    mausoleum: '禅陵（今河南修武，山阳公陵）',
    capital: '洛阳（189–190）→ 长安（190–196）→ 许昌（196–220）',
    powerTags: ['权臣挟持', '三都流离', '禅代终局'],
    powerTagTone: 'warlord',
    lineageNote: '灵帝次子、王美人所生，董太后抚养。九岁被董卓拥立，自幼聪敏却终身沦为军阀“挟天子以令诸侯”的象征。',
    achievements: [
      '在董卓死后李傕、郭汜之乱中历经艰险，兴平二年（195年）决意东归洛阳，展现出维系汉室正统的坚韧意志。',
      '虽在许都大权旁落，仍暗颁衣带诏（或史载与董承等密谋）并曾试图制衡曹操，保持汉廷法统名义长达三十二年；禅位为山阳公后在封地行汉礼乐，行医济民。'
    ],
    flawsOrLimits: [
      '政局完全由权臣主导：先遭董卓挟持西迁长安（洛阳化为废墟），后受曹操“奉天子以令不臣”控制于许都二十四年，伏皇后、董贵人皆惨死于曹操之手。',
      '延康元年（220年）十月迫于曹魏势力，在繁阳受禅台禅位于魏王曹丕，延续一百九十五年的东汉王朝正式画上句号。'
    ],
    consorts: [
      { name: '伏寿', role: '伏皇后，建安十九年因密谋讨曹事泄遇害', figureId: null },
      { name: '曹节', role: '献穆皇后（曹操之女，护持汉室玉玺）', figureId: null }
    ],
    heirsAndLineage: '长子冯翊王刘冯早卒，二皇子在伏皇后案中被杀；禅位后降为山阳公，由孙刘康袭封，绵延至西晋永嘉之乱。',
    keyFigures: [
      { name: '董卓', role: '相国、挟帝迁都长安', figureId: 'dong-zhuo' },
      { name: '王允', role: '司徒、密谋诛董卓', figureId: 'wang-yun' },
      { name: '曹操', role: '丞相、魏王（迎帝都许）', figureId: 'cao-cao' },
      { name: '曹丕', role: '受禅代汉建立曹魏', figureId: 'cao-pi' }
    ]
  }
];
