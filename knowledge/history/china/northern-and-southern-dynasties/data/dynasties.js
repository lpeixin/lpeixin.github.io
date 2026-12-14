/**
 * 南北朝（420–589）政权体系与演进拓扑数据
 * 覆盖南朝四代（宋、齐、梁、陈）与北朝五代（北魏、东魏、北齐、西魏、北周）
 * 以及东晋禅宋（420）、隋代北周与灭陈统一（581–589）衔接节点
 */
window.NSDData = window.NSDData || {};

window.NSDData.dynasties = [
  {
    id: 'liu-song',
    name: '刘宋',
    fullName: '宋（南朝宋 / 刘宋）',
    sealChar: '宋',
    camp: 'south',
    campLabel: '南朝',
    branch: 'south',
    startYear: 420,
    endYear: 479,
    duration: 59,
    monarchCount: 8,
    avgReign: 7.4,
    capital: '建康（今江苏南京）',
    founder: '宋武帝刘裕',
    ethnicity: '汉族（彭城刘氏，寒门武人起家）',
    colorLight: '#A63429',
    colorDark: '#D4574A',
    summary:
      '公元420年，掌握东晋军政大权的北府军统帅刘裕受晋恭帝禅位建立宋朝，开启南朝历史。刘宋为南朝四代中疆域最广、国力最盛、存续最久的政权。',
    riseAndFall:
      '刘裕平定孙恩卢循起义、灭南燕与后秦，威望极隆，以武人禅代革除东晋高门专政之弊。宋文帝刘义隆时期推行劝课农桑、整顿吏治，开创“元嘉之治”，江南经济显著发展；然元嘉北伐失利后国力渐耗，孝武帝以后宗室骨肉相残屡发，军权逐步旁落至萧道成之手，479年顺帝禅位于齐。',
    institutions:
      '抑制高门士族，重用寒人典掌机要（中书舍人）；宗室诸王出镇方州，兼领军府；推行“土断”整顿户籍赋役，使中央财税与兵源得以加强。'
  },
  {
    id: 'southern-qi',
    name: '南齐',
    fullName: '齐（南朝齐 / 萧齐）',
    sealChar: '齐',
    camp: 'south',
    campLabel: '南朝',
    branch: 'south',
    startYear: 479,
    endYear: 502,
    duration: 23,
    monarchCount: 7,
    avgReign: 3.3,
    capital: '建康（今江苏南京）',
    founder: '齐高帝萧道成',
    ethnicity: '汉族（兰陵萧氏，侨姓次等士族武人）',
    colorLight: '#9E6334',
    colorDark: '#C98A52',
    summary:
      '公元479年，平定桂阳王、沈攸之等叛乱的军政重臣萧道成受宋顺帝禅位建齐。南齐国祚仅二十三年，却留下了极高水准的文学与思想遗产。',
    riseAndFall:
      '高帝萧道成与武帝萧赜父子励精图治，停罢苛役，对北魏维持相对和平，形成“永明之治”；此时竟陵王萧子良门下汇集沈约、谢朓、范缜等名士，创立“永明体”声律文学并提出《神灭论》。武帝崩逝后，齐明帝萧鸾以旁支大肆诛杀高、武子孙，至东昏侯萧宝卷暴虐失政，雍州刺史萧衍起兵攻入建康，502年禅代建梁。',
    institutions:
      '延续“典签”监镇制度以牵制诸王方镇；检籍制度因唐寓之起义而受挫；文化上声律学大兴，为唐代近体诗格律奠定关键基石。'
  },
  {
    id: 'southern-liang',
    name: '南梁',
    fullName: '梁（南朝梁 / 萧梁）',
    sealChar: '梁',
    camp: 'south',
    campLabel: '南朝',
    branch: 'south',
    startYear: 502,
    endYear: 557,
    duration: 55,
    monarchCount: 4,
    avgReign: 13.8,
    capital: '建康（元帝后期迁江陵）',
    founder: '梁武帝萧衍',
    ethnicity: '汉族（兰陵萧氏）',
    colorLight: '#2F5C6E',
    colorDark: '#5499B5',
    summary:
      '公元502年，萧衍以襄阳起兵平定东昏侯之乱，受齐和帝禅位建梁。前期文治武功达到南朝顶峰，晚年因侯景之乱而江左残破。',
    riseAndFall:
      '梁武帝萧衍在位四十八年，前期选贤任能、兴修水利、编纂《昭明文选》与《玉台新咏》，史称“天监之治”，南朝文化臻于极盛。然晚年崇佛过甚、多次舍身同泰寺耗费巨万，且宽纵宗室与降将。548年东魏降将侯景举兵叛乱，549年攻陷台城，武帝饥饿而崩；随后梁室诸王各自攻伐，554年西魏攻破江陵杀梁元帝，557年陈霸先受梁敬帝禅位建陈。（注：萧詧于江陵称帝之西梁附庸于西魏、北周，至587年方为隋废。）',
    institutions:
      '设立“流内十八班”选官新制，整顿士族品秩；佛教在江南获空前发展（“南朝四百八十寺”）；门阀士族则在侯景之乱后遭遇毁灭性打击。'
  },
  {
    id: 'southern-chen',
    name: '南陈',
    fullName: '陈（南朝陈 / 陈朝）',
    sealChar: '陈',
    camp: 'south',
    campLabel: '南朝',
    branch: 'south',
    startYear: 557,
    endYear: 589,
    duration: 32,
    monarchCount: 5,
    avgReign: 6.4,
    capital: '建康（今江苏南京）',
    founder: '陈武帝陈霸先',
    ethnicity: '汉族（吴兴长城陈氏，江南土著豪族）',
    colorLight: '#2D6A5B',
    colorDark: '#4DA48F',
    summary:
      '公元557年，平定侯景之乱、击退北齐南侵的吴兴名将陈霸先受梁敬帝禅位建立陈朝，成为南朝最后一个政权。',
    riseAndFall:
      '南陈疆域为南朝最小，立国之初北临长江天险、西失巴蜀荆襄，地方豪酋林立。武帝陈霸先与文帝陈蒨相继平定王琳、周迪、陈宝应等割据势力，恢复江南民生，形成“天嘉之治”。宣帝陈顼时趁北齐衰弱发动“太建北伐”，一度收复淮南；然577年北周灭齐后南下夺回淮南，南陈退守长江一线。后主陈叔宝沉溺声色、疏于防务，589年隋军大举渡江攻入建康，陈亡，天下重归统一。',
    institutions:
      '吴越江南土著豪族全面取代北方侨姓高门，登上南朝权力中心；军队由豪族部曲向募兵与将领世兵过渡，依托水军扼守长江。'
  },
  {
    id: 'northern-wei',
    name: '北魏',
    fullName: '北魏（拓跋魏 / 元魏）',
    sealChar: '魏',
    camp: 'north',
    campLabel: '北朝',
    branch: 'north-main',
    startYear: 386,
    endYear: 534,
    duration: 148,
    monarchCount: 12,
    avgReign: 12.3,
    capital: '盛乐 → 平城（今山西大同）→ 洛阳（493年迁都）',
    founder: '魏道武帝拓跋珪',
    ethnicity: '鲜卑拓跋部（孝文帝改姓元氏）',
    colorLight: '#355070',
    colorDark: '#6389B5',
    summary:
      '公元386年拓跋珪重建代国改称魏，398年定都平城称帝。439年太武帝拓跋焘统一北方，正式拉开与南朝长期对峙的序幕，534年因内部裂变分裂为东、西魏。',
    riseAndFall:
      '明元帝拓跋嗣南略河南后，太武帝拓跋焘陆续攻灭胡夏、北燕、北凉，于439年结束十六国百年战乱；冯太后与孝文帝元宏相继推行俸禄制、均田制、三长制，并于493年迁都洛阳、厉行汉化改革，使北魏由游牧部落联盟彻底转型为中原帝国。然迁都后洛阳勋贵奢靡而留守六镇鲜卑武人沦为府户，523年六镇起义爆发，尔朱荣发动河阴之变屠戮朝臣，高欢与宇文泰崛起，534年孝武帝西奔长安，北魏正式分裂。',
    institutions:
      '离散部落编户齐民；创立“均田制”与“三长制”奠定此后隋唐财政与基层治理蓝本；设“宗主督护制”到中央集权的转型；平城云冈石窟与洛阳龙门石窟开凿。'
  },
  {
    id: 'eastern-wei',
    name: '东魏',
    fullName: '东魏（高欢执政时期）',
    sealChar: '东',
    camp: 'north',
    campLabel: '北朝·东支',
    branch: 'north-east',
    startYear: 534,
    endYear: 550,
    duration: 16,
    monarchCount: 1,
    avgReign: 16.0,
    capital: '邺城（今河北临漳西南）',
    founder: '名义君主孝静帝元善见 / 实际奠基高欢',
    ethnicity: '皇室元魏鲜卑 · 实权勃海高氏（鲜卑化汉人）',
    colorLight: '#7A4E6D',
    colorDark: '#A87699',
    summary:
      '公元534年孝武帝西奔后，驻守晋阳的权臣高欢在洛阳立清河王世子元善见为帝，随即迁都邺城，与西魏展开长达十余年的东西争霸。',
    riseAndFall:
      '东魏继承了北魏最富庶的河北、河南与山东地区，人口与兵力远胜西魏，六镇精锐鲜卑兵亦多集于晋阳霸府。高欢重用鲜卑勋贵为军将、汉人高门执掌邺城朝政，形成“晋阳遥控邺城”的二元体制。高欢与宇文泰在沙苑、河桥、邙山、玉璧屡次交锋，未能吞并关中；547年高欢卒，长子高澄继掌霸府并于549年遇刺，次子高洋于550年迫孝静帝禅位，建立北齐。',
    institutions:
      '“霸府政治”典型形态：晋阳大丞相府总揽军政，邺城朝廷形同虚设；沿用均田制，但权贵兼并田宅与隐漏户口渐趋严重。'
  },
  {
    id: 'northern-qi',
    name: '北齐',
    fullName: '北齐（高齐）',
    sealChar: '齐',
    camp: 'north',
    campLabel: '北朝·东支',
    branch: 'north-east',
    startYear: 550,
    endYear: 577,
    duration: 27,
    monarchCount: 6,
    avgReign: 4.5,
    capital: '邺城（别都晋阳）',
    founder: '齐文宣帝高洋',
    ethnicity: '渤海高氏（长期鲜卑化之汉族豪强）',
    colorLight: '#843B47',
    colorDark: '#BA6170',
    summary:
      '公元550年，高欢次子高洋受东魏孝静帝禅位建立北齐。初期武功赫赫、法制修明，然皇室狂暴内乱频发，终在577年被北周所灭。',
    riseAndFall:
      '文宣帝高洋即位初年厉行改革、击破柔然与契丹、夺取淮南，军威极盛；然晚年纵酒狂暴、大杀元魏宗室。此后废帝被杀，孝昭帝早逝，武成帝高湛与后主高纬任用和士开、陆令萱等佞幸，猜忌宗室与名将，自毁长城冤杀斛律光、毒死兰陵王高长恭。576–577年北周武帝宇文邕两路东征攻克晋阳、邺城，北齐覆亡。',
    institutions:
      '颁行《齐律》十二篇（首创“重罪十条”，为隋唐《开皇律》“十恶”前身）；设“文林馆”纂修《修文殿御览》；鲜卑化勋贵与汉族士族在文化上深度碰撞。'
  },
  {
    id: 'western-wei',
    name: '西魏',
    fullName: '西魏（宇文泰执政时期）',
    sealChar: '西',
    camp: 'north',
    campLabel: '北朝·西支',
    branch: 'north-west',
    startYear: 535,
    endYear: 557,
    duration: 22,
    monarchCount: 3,
    avgReign: 7.3,
    capital: '长安（今陕西西安）',
    founder: '文帝元宝炬 / 实际奠基宇文泰',
    ethnicity: '皇室元魏鲜卑 · 实权鲜卑宇文部',
    colorLight: '#486B5A',
    colorDark: '#699982',
    summary:
      '公元535年，关中统帅宇文泰迎立孝武帝旋即鸩杀之，另立南阳王元宝炬为帝，定都长安，史称西魏。虽疆域狭小却以制度创新实现以弱抗强。',
    riseAndFall:
      '西魏初立时仅据关陇贫瘠之地，人口不足东魏之半。宇文泰以少胜多在沙苑之战击退高欢，并依托苏绰、卢辩等关陇士人推行全面制度革新：创立“府兵制”、改行《周礼》六官制、推行“计帐”“户籍”整顿财政，并将胡汉豪强融为一体（“关陇集团”）。553年乘梁朝内乱夺取巴蜀汉中，国力反超东魏北齐；556年宇文泰卒，侄宇文护辅佐其子宇文觉于557年受禅建北周。',
    institutions:
      '创立八柱国、十二大将军统率的“府兵制”，兵农结合且鲜卑化关陇汉族大姓（赐胡姓）；仿《周礼》设立六官制度，构建“关中本位政策”。'
  },
  {
    id: 'northern-zhou',
    name: '北周',
    fullName: '北周（宇文周）',
    sealChar: '周',
    camp: 'north',
    campLabel: '北朝·西支',
    branch: 'north-west',
    startYear: 557,
    endYear: 581,
    duration: 24,
    monarchCount: 5,
    avgReign: 4.8,
    capital: '长安（今陕西西安）',
    founder: '周孝闵帝宇文觉（追尊太祖宇文泰）',
    ethnicity: '鲜卑宇文氏',
    colorLight: '#3C5E72',
    colorDark: '#5B8EAD',
    summary:
      '公元557年，宇文泰之子宇文觉受西魏恭帝禅位建立北周。历经宇文护专权与武帝宇文邕励精图治，于577年灭北齐统一北方，为大隋统一奠基。',
    riseAndFall:
      '北周建立之初，大冢宰宇文护连续废杀孝闵帝、明帝，独揽朝政十五年。572年武帝宇文邕诛杀宇文护亲政，随后释放奴婢、扩充府兵、推行“建德灭佛”以充实国库兵源，于577年一举消灭北齐并趁势夺取南陈淮南之地，成为中国北方唯一霸主。惜578年武帝英年早逝，宣帝宇文赟荒诞继位旋亡，581年外戚杨坚受静帝禅位建立隋朝。',
    institutions:
      '深化府兵制，使“府兵”逐渐直接归属皇帝并打通胡汉均等服役之路；废除鲜卑旧习与佛教寺院经济；关陇军事贵族集团日趋成熟，直接孕育隋唐盛世。'
  }
];

/**
 * 前后衔接政权节点（用于拓扑流向图展示 420 前与 589 归宿）
 */
window.NSDData.framingNodes = [
  {
    id: 'eastern-jin',
    name: '东晋',
    yearLabel: '317–420',
    capital: '建康',
    note: '420年晋恭帝司马德文禅位于刘裕，东晋终结，南朝开启。'
  },
  {
    id: 'sui',
    name: '大隋一统',
    yearLabel: '581 建隋 · 589 灭陈',
    capital: '大兴（长安）',
    note: '581年杨坚代北周建隋，589年隋军渡江灭南陈，结束自西晋永嘉以来近三百年的大分裂。'
  }
];

/**
 * 政权更迭拓扑连线（标注具体交替方式与年份）
 */
window.NSDData.transitions = [
  {
    id: 't-ejin-song',
    from: 'eastern-jin',
    to: 'liu-song',
    year: 420,
    mode: '武人禅代',
    badge: '420 · 北府军统帅禅代',
    detail: '刘裕凭借平乱与北伐军功架空晋室，420年迫晋恭帝禅位建宋，终结东晋百年门阀共治。'
  },
  {
    id: 't-song-qi',
    from: 'liu-song',
    to: 'southern-qi',
    year: 479,
    mode: '权臣篡代',
    badge: '479 · 权臣禅代',
    detail: '刘宋后期宗室自相残杀，萧道成掌握禁军与朝政，479年迫宋顺帝禅位建立南齐。'
  },
  {
    id: 't-qi-liang',
    from: 'southern-qi',
    to: 'southern-liang',
    year: 502,
    mode: '宗室平乱禅代',
    badge: '502 · 雍州起兵禅代',
    detail: '齐东昏侯残暴失政，宗室雍州刺史萧衍起兵攻入建康，502年受齐和帝禅位建梁。'
  },
  {
    id: 't-liang-chen',
    from: 'southern-liang',
    to: 'southern-chen',
    year: 557,
    mode: '平叛复国禅代',
    badge: '557 · 平侯景后禅代',
    detail: '侯景之乱与西魏破江陵使梁室倾颓，名将陈霸先力挽狂澜后于557年受梁敬帝禅位建陈。'
  },
  {
    id: 't-nwei-ewei',
    from: 'northern-wei',
    to: 'eastern-wei',
    year: 534,
    mode: '六镇分裂·东支',
    badge: '534 · 高欢立元善见迁邺',
    detail: '六镇起义与河阴之变后北魏政局崩解，高欢于534年拥立孝静帝并迁都邺城，史称东魏。'
  },
  {
    id: 't-nwei-wwei',
    from: 'northern-wei',
    to: 'western-wei',
    year: 535,
    mode: '六镇分裂·西支',
    badge: '535 · 宇文泰立元宝炬于长安',
    detail: '孝武帝元修西奔长安依附宇文泰后被鸩杀，宇文泰于535年立文帝元宝炬，建立西魏。'
  },
  {
    id: 't-ewei-nqi',
    from: 'eastern-wei',
    to: 'northern-qi',
    year: 550,
    mode: '权臣高氏禅代',
    badge: '550 · 高洋受禅建齐',
    detail: '高欢、高澄父子长期掌控东魏军政，550年高洋迫孝静帝禅位，正式建号大齐。'
  },
  {
    id: 't-wwei-nzhou',
    from: 'western-wei',
    to: 'northern-zhou',
    year: 557,
    mode: '权臣宇文氏禅代',
    badge: '557 · 宇文觉受禅建周',
    detail: '宇文泰确立关陇军功体制后于556年卒，其侄宇文护辅佐宇文觉于557年受禅建立北周。'
  },
  {
    id: 't-nqi-nzhou',
    from: 'northern-qi',
    to: 'northern-zhou',
    year: 577,
    mode: '武力吞并',
    badge: '577 · 周武帝东征灭齐',
    detail: '北周武帝宇文邕亲政改革后兵力大振，577年攻克晋阳与邺城灭亡北齐，统一中国北方。'
  },
  {
    id: 't-nzhou-sui',
    from: 'northern-zhou',
    to: 'sui',
    year: 581,
    mode: '外戚禅代',
    badge: '581 · 杨坚代周建隋',
    detail: '北周宣帝早逝，外戚杨坚总揽大政并平定尉迟迥之乱，581年受静帝禅位建立隋朝。'
  },
  {
    id: 't-schen-sui',
    from: 'southern-chen',
    to: 'sui',
    year: 589,
    mode: '武力灭陈一统',
    badge: '589 · 隋军渡江灭陈',
    detail: '589年隋文帝命杨广统率五十一万大军南下攻克建康，俘陈后主，南北朝正式归于大一统。'
  }
];
