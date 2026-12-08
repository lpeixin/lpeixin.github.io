/**
 * 184–280 三国重大历史事件与战役节点数据
 * 支持按类别筛选：军事战役 | 政治政变 | 外交盟约 | 制度改革
 * 严格依据《后汉书》《三国志》《晋书》《资治通鉴》
 */

export const EVENT_CATEGORIES = [
  { id: 'all', label: '全部节点' },
  { id: 'military', label: '军事战役' },
  { id: 'coup', label: '政治政变' },
  { id: 'diplomacy', label: '外交盟约' },
  { id: 'reform', label: '制度改革' }
];

export const EVENTS = [
  {
    id: 'yellow-turban',
    year: 184,
    yearDisplay: '184年',
    title: '黄巾起义',
    category: 'military',
    categoryLabel: '军事战役',
    regime: 'hanEnd',
    relatedRulers: ['cao-cao', 'liu-bei', 'sun-jian'],
    summary: '张角率太平道教徒以“苍天已死，黄天当立”号召三十六方起义。东汉皇甫嵩、朱儁等平乱过程中，曹操、刘备、孙坚皆借军功起家，东汉中央威权彻底动摇。',
    source: '《后汉书·皇甫嵩传》'
  },
  {
    id: 'province-governors',
    year: 188,
    yearDisplay: '188年',
    title: '州牧改制',
    category: 'reform',
    categoryLabel: '制度改革',
    regime: 'hanEnd',
    relatedRulers: [],
    summary: '汉灵帝采纳太常刘焉建议，改刺史为州牧，以重臣领州兼掌军、政、财大权，直接催生了刘焉、刘表、袁绍等割据州郡的地方军阀体制。',
    source: '《后汉书·刘焉传》'
  },
  {
    id: 'dong-zhuo-luoyang',
    year: 189,
    yearDisplay: '189年',
    title: '董卓入京与废立',
    category: 'coup',
    categoryLabel: '政治政变',
    regime: 'hanEnd',
    relatedRulers: ['cao-cao', 'sun-jian'],
    summary: '外戚何进谋诛宦官反遭杀害，袁绍等尽诛十常侍；凉州将领董卓趁乱入洛阳，废少帝刘辩而立献帝刘协，翌年焚洛阳西迁长安，触发关东群雄讨董。',
    source: '《后汉书·董卓传》《资治通鉴》'
  },
  {
    id: 'xuchang-tuntian',
    year: 196,
    yearDisplay: '196年',
    title: '迎献帝都许与兴置屯田',
    category: 'reform',
    categoryLabel: '制度改革',
    regime: 'wei',
    relatedRulers: ['cao-cao'],
    summary: '曹操采毛玠、荀彧之策迎汉献帝迁都许县，“奉天子以令不臣”；同年采枣祗、韩浩之议推行军屯与民屯，当年即于许下得谷百万斛，彻底扭转北方军粮窘境。',
    source: '《三国志·武帝纪》'
  },
  {
    id: 'guandu-battle',
    year: 200,
    yearDisplay: '200年',
    title: '官渡之战 · 孙策遇刺',
    category: 'military',
    categoryLabel: '军事战役',
    regime: 'wei',
    relatedRulers: ['cao-cao', 'sun-ce', 'sun-quan'],
    summary: '曹操以约两万劣势兵力相持袁绍十万大军于官渡，奇袭乌巢烧毁袁军粮草大获全胜，奠定统一北方基础。同年江东孙策遭许贡门客刺杀，临终托江东予十九岁孙权。',
    source: '《三国志·武帝纪》《孙讨逆传》'
  },
  {
    id: 'red-cliffs',
    year: 208,
    yearDisplay: '208年',
    title: '赤壁之战与孙刘联盟',
    category: 'diplomacy',
    categoryLabel: '外交盟约',
    regime: 'wu',
    relatedRulers: ['cao-cao', 'liu-bei', 'sun-quan'],
    summary: '曹操南下收荆州，诸葛亮出使柴桑促成孙刘联合。周瑜、程普与刘备在赤壁以黄盖火攻大破曹军（《三国志》载曹军兼逢疫病烧船退走），天下三分雏形由此定局。',
    source: '《三国志·周瑜传》《先主传》'
  },
  {
    id: 'yizhou-conquest',
    year: 214,
    yearDisplay: '214年',
    title: '刘备平定益州与《蜀科》制定',
    category: 'military',
    categoryLabel: '军事战役',
    regime: 'shu',
    relatedRulers: ['liu-bei'],
    summary: '刘备入蜀历时三年克绵竹、围成都，刘璋出降，蜀汉取得天府根基；随即与诸葛亮、法正、伊籍等共制《蜀科》，推行依法治蜀。',
    source: '《三国志·先主传》《诸葛亮传》'
  },
  {
    id: 'hanzhong-jingzhou',
    year: 219,
    yearDisplay: '219年',
    title: '汉中大捷与吕蒙袭取荆州',
    category: 'military',
    categoryLabel: '军事战役',
    regime: 'shu',
    relatedRulers: ['liu-bei', 'cao-cao', 'sun-quan'],
    summary: '春，刘备于定军山斩夏侯渊取汉中，七月进称汉中王。秋，关羽水淹七军威震华夏；冬，吕蒙白衣渡江奇袭南郡公安，关羽败走麦城遇害，孙刘联盟破裂。',
    source: '《三国志·关羽传》《吕蒙传》'
  },
  {
    id: 'wei-founding-jiupin',
    year: 220,
    yearDisplay: '220年',
    title: '曹丕受禅代汉与九品中正制',
    category: 'reform',
    categoryLabel: '制度改革',
    regime: 'wei',
    relatedRulers: ['cao-cao', 'cao-pi'],
    summary: '正月曹操卒；二月尚书陈群献议创立「九品中正制」；十月曹丕受汉献帝禅让建立曹魏，定都洛阳、改元黄初，东汉正式终结，开启魏晋士族政治序幕。',
    source: '《三国志·文帝纪》《陈群传》'
  },
  {
    id: 'shu-founding',
    year: 221,
    yearDisplay: '221年',
    title: '刘备成都称帝建蜀汉',
    category: 'coup',
    categoryLabel: '政治政变',
    regime: 'shu',
    relatedRulers: ['liu-bei', 'cao-pi'],
    summary: '四月，刘备闻曹丕代汉及献帝遇害传闻，于成都武担之南即皇帝位，仍称“汉”，改元章武，以诸葛亮为丞相，与曹魏抗衡正统。',
    source: '《三国志·先主传》'
  },
  {
    id: 'yiling-battle',
    year: 222,
    yearDisplay: '222年',
    title: '夷陵之战 · 孙权改元黄武',
    category: 'military',
    categoryLabel: '军事战役',
    regime: 'wu',
    relatedRulers: ['liu-bei', 'sun-quan', 'cao-pi'],
    summary: '刘备倾全国之兵东征，陆逊坚守相持半年后于闰六月顺风火攻破蜀军四十余营，刘备退保白帝城。十月孙权拒魏质子要求改元黄武，脱离曹魏独立。',
    source: '《三国志·陆逊传》《吴主传》'
  },
  {
    id: 'baidicheng-alliance',
    year: 223,
    yearDisplay: '223年',
    title: '白帝城托孤与吴蜀复盟',
    category: 'diplomacy',
    categoryLabel: '外交盟约',
    regime: 'shu',
    relatedRulers: ['liu-bei', 'liu-shan', 'sun-quan'],
    summary: '四月刘备逝于永安宫，托孤诸葛亮、李严，刘禅继位改元建兴；秋，诸葛亮遣邓芝出使东吴，恢复吴蜀唇齿同盟，该盟约延续四十年直至蜀亡。',
    source: '《三国志·诸葛亮传》《邓芝传》'
  },
  {
    id: 'nanzhong-pacification',
    year: 225,
    yearDisplay: '225年',
    title: '诸葛亮平定南中',
    category: 'military',
    categoryLabel: '军事战役',
    regime: 'shu',
    relatedRulers: ['liu-shan'],
    summary: '诸葛亮率军南征雍闿、高定、孟获，采取“攻心为上”方略“七纵七擒”（见于《汉晋春秋》），以当地豪强分治而征其耕牛战马与青羌兵源，稳固蜀汉大后方。',
    source: '《三国志·诸葛亮传》裴注'
  },
  {
    id: 'sun-quan-emperor',
    year: 229,
    yearDisplay: '229年',
    title: '孙权武昌称帝 · 迁都建业',
    category: 'coup',
    categoryLabel: '政治政变',
    regime: 'wu',
    relatedRulers: ['sun-quan', 'cao-rui', 'liu-shan'],
    summary: '四月，吴王孙权于武昌正式称帝，改元黄龙，与蜀汉使者陈震立盟约“中分天下”；九月迁都建业（今南京），留陆逊辅太子孙登镇武昌，三国鼎立法统格局完全成型。',
    source: '《三国志·吴主传》'
  },
  {
    id: 'wei-wen-yizhou',
    year: 230,
    yearDisplay: '230年',
    title: '卫温航海抵达夷洲（台湾）',
    category: 'reform',
    categoryLabel: '制度改革',
    regime: 'wu',
    relatedRulers: ['sun-quan'],
    summary: '孙权遣将军卫温、诸葛直率甲士万人浮海求夷洲及亶洲，虽军士多病损但成功抵达夷洲并带回数千人，成为正史首次明确记载大陆政府跨海经营台湾之举。',
    source: '《三国志·吴主传》'
  },
  {
    id: 'zhuge-northern-expeditions',
    year: 228,
    yearDisplay: '228–234年',
    title: '诸葛亮五次北伐',
    category: 'military',
    categoryLabel: '军事战役',
    regime: 'shu',
    relatedRulers: ['liu-shan', 'cao-rui'],
    summary: '建兴六年至十二年，诸葛亮五度出师北伐（仅一、四次出祁山，非“六出”）：首战马谡失街亭，二战陈仓，三战取武都阴平，四战卤城大破司马懿并射杀张郃，234年病逝五丈原。',
    source: '《三国志·诸葛亮传》'
  },
  {
    id: 'liaodong-campaign',
    year: 238,
    yearDisplay: '238年',
    title: '司马懿远征辽东灭公孙渊',
    category: 'military',
    categoryLabel: '军事战役',
    regime: 'wei',
    relatedRulers: ['cao-rui'],
    summary: '魏明帝命太尉司马懿率四万大军远征辽东，百日围克襄平，斩公孙渊父子，东北辽东诸郡重归曹魏，司马氏军功与关陇雍凉旧部声望空前提升。',
    source: '《晋书·宣帝纪》《三国志·明帝纪》'
  },
  {
    id: 'nanlu-factional-strife',
    year: 241,
    yearDisplay: '241–250年',
    title: '孙吴「南鲁党争」（二宫之争）',
    category: 'coup',
    categoryLabel: '政治政变',
    regime: 'wu',
    relatedRulers: ['sun-quan'],
    summary: '241年太子孙登早卒后，孙权立孙和为太子却以同礼待鲁王孙霸，引发陆逊、吾粲、顾谭拥太子派与全琮、步骘、杨竺拥鲁王派长达十年内斗，终致陆逊忧死、孙霸赐死、孙和被废。',
    source: '《三国志·孙和传》《陆逊传》'
  },
  {
    id: 'gaoping-tombs-coup',
    year: 249,
    yearDisplay: '249年',
    title: '高平陵之变',
    category: 'coup',
    categoryLabel: '政治政变',
    regime: 'wei',
    relatedRulers: ['cao-fang'],
    summary: '正始十年正月，太傅司马懿趁大将军曹爽随齐王曹芳出洛阳祭高平陵，发动政变控制洛阳武库、据洛水浮桥，诛曹爽三族及何晏、邓飏等，曹魏军政大权实质转归司马氏。',
    source: '《三国志·曹爽传》《晋书·宣帝纪》'
  },
  {
    id: 'huainan-rebellions',
    year: 255,
    yearDisplay: '251–258年',
    title: '淮南三叛（王凌·毌丘俭·诸葛诞）',
    category: 'military',
    categoryLabel: '军事战役',
    regime: 'wei',
    relatedRulers: ['cao-fang', 'cao-mao'],
    summary: '251年太尉王凌、255年毌丘俭与文钦、257–258年诸葛诞先后在寿春起兵讨伐司马氏，依次被司马懿、司马师、司马昭镇压，忠魏地方重兵集团彻底覆灭。',
    source: '《三国志·王毌丘诸葛邓钟传》'
  },
  {
    id: 'sun-xiu-kills-sun-chen',
    year: 258,
    yearDisplay: '258年',
    title: '孙休诛权臣孙綝',
    category: 'coup',
    categoryLabel: '政治政变',
    regime: 'wu',
    relatedRulers: ['sun-liang', 'sun-xiu'],
    summary: '宗室权臣孙綝废孙亮立孙休后益发专横；孙休即位仅两月，即与老将丁奉、张布密谋于腊八朝会设伏诛杀孙綝及其三族，收回东吴皇权。',
    source: '《三国志·孙休传》《孙綝传》'
  },
  {
    id: 'ganlu-regicide',
    year: 260,
    yearDisplay: '260年',
    title: '甘露之变（曹髦遇弑）',
    category: 'coup',
    categoryLabel: '政治政变',
    regime: 'wei',
    relatedRulers: ['cao-mao', 'cao-huan'],
    summary: '高贵乡公曹髦不堪司马昭进位逼宫，召侍中王沈等愤言“司马昭之心，路人所知也”，亲率宿卫击鼓出讨，在南阙下遭贾充部将成济刺杀，皇室反抗彻底落幕。',
    source: '《三国志·高贵乡公纪》裴注引《汉晋春秋》'
  },
  {
    id: 'wei-conquers-shu',
    year: 263,
    yearDisplay: '263年',
    title: '魏灭蜀之战',
    category: 'military',
    categoryLabel: '军事战役',
    regime: 'shu',
    relatedRulers: ['liu-shan', 'cao-huan'],
    summary: '司马昭遣钟会、邓艾、诸葛绪三路伐蜀；姜维扼守剑阁阻住钟会十余万大军，邓艾率精兵偷渡阴平无人区七百里奇袭江油、绵竹斩诸葛瞻，刘禅开成都出降，蜀汉亡。',
    source: '《三国志·后主传》《邓艾钟会传》'
  },
  {
    id: 'jin-replaces-wei',
    year: 265,
    yearDisplay: '265年',
    title: '司马炎受禅建西晋',
    category: 'coup',
    categoryLabel: '政治政变',
    regime: 'wei',
    relatedRulers: ['cao-huan'],
    summary: '八月司马昭卒，子司马炎嗣晋王位；十二月魏元帝曹奂禅位于司马炎，西晋建立、改元泰始，曹魏国祚四十五年至此终结。',
    source: '《晋书·武帝纪》《三国志·陈留王纪》'
  },
  {
    id: 'xiling-battle',
    year: 272,
    yearDisplay: '272年',
    title: '西陵之战（陆抗破晋）',
    category: 'military',
    categoryLabel: '军事战役',
    regime: 'wu',
    relatedRulers: ['sun-hao'],
    summary: '东吴西陵督步阐据城降晋，大都督陆抗筑内外重围，迎战并击退晋军羊祜、杨肇两路援兵，诛步阐夺回西陵，为东吴末期最后一场大型胜仗。',
    source: '《三国志·陆抗传》'
  },
  {
    id: 'jin-conquers-wu',
    year: 280,
    yearDisplay: '280年',
    title: '晋灭吴之战 · 三国归晋',
    category: 'diplomacy',
    categoryLabel: '外交盟约',
    regime: 'wu',
    relatedRulers: ['sun-hao'],
    summary: '279年底西晋杜预、王濬、王浑等六路伐吴；280年三月王濬楼船水师顺流破铁锁抵建业石头城，吴末帝孙皓面缚舆榇出降（受降礼仪成），三国分裂格局终结。',
    source: '《晋书·武帝纪》《王濬传》《三国志·孙皓传》'
  }
];
