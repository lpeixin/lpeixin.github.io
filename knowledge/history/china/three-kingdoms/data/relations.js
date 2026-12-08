/**
 * 三国核心人物关系网络数据模块
 * 节点分类：emperor（帝王/奠基）| royal（皇家子女/宗室）| consort（妻妾/太后）| minister（文臣武将/权臣）
 * 连线类型：family（父子/宗室）| marriage（夫妻/母子）| entrust（托孤/重臣）| rival（政敌/争储）| usurp（废立/篡权）| ally（盟友/搭档）
 */

export const PERSON_CATEGORIES = {
  emperor: { id: 'emperor', label: '帝王 / 奠基者', colorLight: '#A62C2B', colorDark: '#D9534F' },
  royal: { id: 'royal', label: '皇家子女与宗室', colorLight: '#B07D3B', colorDark: '#C8A96E' },
  consort: { id: 'consort', label: '妻妾与太后', colorLight: '#7D4E6D', colorDark: '#B37FA1' },
  minister: { id: 'minister', label: '文臣武将与权臣', colorLight: '#2C4A6E', colorDark: '#5B87BA' }
};

export const RELATION_TYPES = [
  { id: 'all', label: '全部关系' },
  { id: 'family', label: '父子 / 宗室' },
  { id: 'marriage', label: '夫妻 / 太后' },
  { id: 'entrust', label: '托孤 / 辅政' },
  { id: 'rival', label: '政敌 / 争储' },
  { id: 'usurp', label: '废立 / 篡权' },
  { id: 'ally', label: '盟友 / 将相' }
];

export const PEOPLE_NODES = [
  // ---------- 曹魏帝王 ----------
  {
    id: 'cao-cao',
    name: '曹操',
    courtesy: '孟德',
    regime: 'wei',
    category: 'emperor',
    life: '155–220',
    title: '丞相 · 魏王（追尊武皇帝）',
    rulerId: 'cao-cao',
    bio: '曹魏政权奠基者。迎汉献帝都许“奉天子以令不臣”，行屯田制与《求贤令》唯才是举，破袁绍平北方，临终未称帝。',
    events: ['迎献帝都许与兴置屯田 (196)', '官渡之战 (200)', '赤壁之战 (208)']
  },
  {
    id: 'cao-pi',
    name: '曹丕',
    courtesy: '子桓',
    regime: 'wei',
    category: 'emperor',
    life: '187–226',
    title: '魏文帝（220–226在位）',
    rulerId: 'cao-pi',
    bio: '曹魏开国皇帝。受汉献帝禅让建魏，采陈群议创立九品中正制，著《典论》，但严苛防闲宗室诸王，导致魏室缺乏藩屏。',
    events: ['曹丕受禅代汉与九品中正制 (220)']
  },
  {
    id: 'cao-rui',
    name: '曹叡',
    courtesy: '元仲',
    regime: 'wei',
    category: 'emperor',
    life: '约204–239',
    title: '魏明帝（226–239在位）',
    rulerId: 'cao-rui',
    bio: '曹丕长子。抵御蜀吴进攻、平定辽东并制定《魏律》，后期大兴宫室，临终改诏托孤曹爽与司马懿，种下权力失衡之因。',
    events: ['诸葛亮五次北伐 (228–234)', '司马懿平辽东 (238)']
  },
  {
    id: 'cao-fang',
    name: '曹芳',
    courtesy: '兰卿',
    regime: 'wei',
    category: 'emperor',
    life: '232–274',
    title: '魏齐王（239–254在位）',
    rulerId: 'cao-fang',
    bio: '明帝养子，八岁即位。在位期间爆发高平陵之变，曹爽被诛；254年密谋除司马师败露而被废为齐王。',
    events: ['高平陵之变 (249)']
  },
  {
    id: 'cao-mao',
    name: '曹髦',
    courtesy: '彦士',
    regime: 'wei',
    category: 'emperor',
    life: '241–260',
    title: '高贵乡公（254–260在位）',
    rulerId: 'cao-mao',
    bio: '曹丕之孙。才慧好学、志复皇权，甘露五年怒言“司马昭之心，路人所知也”，亲率宿卫讨司马昭，遇弑于南阙下。',
    events: ['甘露之变 (260)']
  },
  {
    id: 'cao-huan',
    name: '曹奂',
    courtesy: '景明',
    regime: 'wei',
    category: 'emperor',
    life: '246–302',
    title: '魏元帝（260–265在位）',
    rulerId: 'cao-huan',
    bio: '曹操之孙。司马昭拥立的末代魏帝，265年禅位于司马炎，降封陈留王，优礼善终。',
    events: ['魏灭蜀之战 (263)', '司马炎受禅建西晋 (265)']
  },

  // ---------- 曹魏宗室与后妃 ----------
  {
    id: 'cao-chong',
    name: '曹冲',
    courtesy: '仓舒',
    regime: 'wei',
    category: 'royal',
    life: '196–208',
    title: '邓哀王（曹操爱子）',
    bio: '曹操与环夫人所生，少聪颖仁爱（称象、救库吏），深得曹操钟爱而有意立嗣，建安十三年十三岁早夭，曹操曾言“此我之不幸，而汝曹之幸也”。',
    events: []
  },
  {
    id: 'cao-zhi',
    name: '曹植',
    courtesy: '子建',
    regime: 'wei',
    category: 'royal',
    life: '192–232',
    title: '陈思王（建安文学代表）',
    bio: '曹操与卞太后第三子。才华横溢，获杨修等拥戴与曹丕争世子位；曹丕、曹叡朝长期遭贬爵迁封，郁郁而终，《洛神赋》《白马篇》传世。',
    events: []
  },
  {
    id: 'cao-shuang',
    name: '曹爽',
    courtesy: '昭伯',
    regime: 'wei',
    category: 'royal',
    life: '？–249',
    title: '大将军 · 宗室辅政大臣',
    bio: '曹真长子。受明帝托孤与司马懿共辅曹芳，排挤司马懿、重用何晏等名士；249年随驾谒高平陵时遭司马懿政变，弃兵权投降后被诛灭三族。',
    events: ['高平陵之变 (249)']
  },
  {
    id: 'bian-taihou',
    name: '卞太后',
    courtesy: '（武宣卞皇后）',
    regime: 'wei',
    category: 'consort',
    life: '160–230',
    title: '曹操正室 · 皇太后',
    bio: '出身倡家而节俭谦谨，生曹丕、曹彰、曹植、曹熊。多次在曹丕、曹叡欲加害曹植等宗室时出面保全，在曹魏后宫威望极高。',
    events: []
  },
  {
    id: 'zhen-shi',
    name: '甄氏',
    courtesy: '（文昭甄皇后）',
    regime: 'wei',
    category: 'consort',
    life: '183–221',
    title: '曹丕元配 · 曹叡生母',
    bio: '原为袁熙妻，邺城破后嫁曹丕，生魏明帝曹叡。黄初二年因失宠及怨言被曹丕赐死；曹叡即位后追尊为文昭皇后。',
    events: []
  },
  {
    id: 'guo-taihou',
    name: '明元郭皇后',
    courtesy: '（郭太后）',
    regime: 'wei',
    category: 'consort',
    life: '？–264',
    title: '曹叡皇后 · 皇太后',
    bio: '魏明帝皇后，曹芳、曹髦、曹奂三朝太后。高平陵之变及司马师废曹芳时名义上由其颁诏，但她曾力主改立曹髦以维系魏室血脉抗衡。',
    events: ['高平陵之变 (249)']
  },

  // ---------- 曹魏文臣武将与权臣 ----------
  {
    id: 'xun-yu',
    name: '荀彧',
    courtesy: '文若',
    regime: 'wei',
    category: 'minister',
    life: '163–212',
    title: '侍中 · 尚书令（曹操首席谋主）',
    bio: '颍川名士，被曹操赞为“吾之子房”。力主迎献帝都许、推荐郭嘉荀攸等大批人才；建安十七年反对曹操进爵魏公、加九锡，忧愤而卒。',
    events: ['迎献帝都许与兴置屯田 (196)']
  },
  {
    id: 'chen-qun',
    name: '陈群',
    courtesy: '长文',
    regime: 'wei',
    category: 'minister',
    life: '？–237',
    title: '司空 · 九品中正制创立者',
    bio: '曹魏制度建筑师。220年建议曹丕实行九品中正制，后主修《魏律》十八篇，并为曹丕四大托孤重臣之一，奠定门阀士族制度基础。',
    events: ['曹丕受禅代汉与九品中正制 (220)']
  },
  {
    id: 'sima-yi',
    name: '司马懿',
    courtesy: '仲达',
    regime: 'wei',
    category: 'minister',
    life: '179–251',
    title: '太傅 · 晋宣帝（追尊）',
    bio: '河内司马氏宗主。历仕曹操、曹丕、曹叡、曹芳四代，抗诸葛亮、灭公孙渊；249年发动高平陵之变诛曹爽一党，为西晋代魏奠定决定性根基。',
    events: ['诸葛亮五次北伐 (228–234)', '司马懿平辽东 (238)', '高平陵之变 (249)']
  },
  {
    id: 'sima-shi',
    name: '司马师',
    courtesy: '子元',
    regime: 'wei',
    category: 'minister',
    life: '208–255',
    title: '大将军 · 晋景帝（追尊）',
    bio: '司马懿长子。高平陵政变核心策划者之一（“阴养死士三千”）；254年诛李丰、夏侯玄并废齐王曹芳，255年平毌丘俭叛乱后病逝许昌。',
    events: ['高平陵之变 (249)', '淮南三叛 (251–258)']
  },
  {
    id: 'sima-zhao',
    name: '司马昭',
    courtesy: '子上',
    regime: 'wei',
    category: 'minister',
    life: '211–265',
    title: '相国 · 晋王（追尊文帝）',
    bio: '司马懿次子。平诸葛诞、专擅魏政；260年甘露之变后立曹奂，263年指挥邓艾、钟会灭蜀汉，264年进封晋王，次年病逝，子司马炎旋即代魏。',
    events: ['甘露之变 (260)', '魏灭蜀之战 (263)']
  },
  {
    id: 'xiahou-xuan',
    name: '夏侯玄',
    courtesy: '太初',
    regime: 'wei',
    category: 'minister',
    life: '209–254',
    title: '太常 · 正始名士领袖',
    bio: '夏侯尚之子、曹爽表弟。才望冠绝正始名士，提出“本末并用”选官与分权论；高平陵之变后失兵权，254年因曹芳与李丰密谋以之代司马师而遭夷三族。',
    events: []
  },
  {
    id: 'sima-yan',
    name: '司马炎',
    courtesy: '安世',
    regime: 'wei',
    category: 'minister',
    life: '236–290',
    title: '晋武帝（西晋开国皇帝）',
    bio: '司马昭长子。265年受魏元帝曹奂禅让建立西晋，280年平灭孙吴，终结三国鼎立时代。',
    events: ['司马炎受禅建西晋 (265)', '晋灭吴之战 (280)']
  },

  // ---------- 蜀汉帝王、宗室与后妃 ----------
  {
    id: 'liu-bei',
    name: '刘备',
    courtesy: '玄德',
    regime: 'shu',
    category: 'emperor',
    life: '161–223',
    title: '汉昭烈帝（221–223在位）',
    rulerId: 'liu-bei',
    bio: '蜀汉开国皇帝。以“兴复汉室”号召天下，联吴破曹、定益州、取汉中，终在夷陵惨败后白帝城托孤诸葛亮、李严。',
    events: ['赤壁之战 (208)', '刘备平定益州 (214)', '夷陵之战 (222)', '白帝城托孤 (223)']
  },
  {
    id: 'liu-shan',
    name: '刘禅',
    courtesy: '公嗣',
    regime: 'shu',
    category: 'emperor',
    life: '207–271',
    title: '蜀汉后主（223–263在位）',
    rulerId: 'liu-shan',
    bio: '刘备长子，三国在位最久皇帝（41年）。前期全权信任诸葛亮、蒋琬、费祎，后期宠信黄皓，263年降魏封安乐公。',
    events: ['白帝城托孤 (223)', '诸葛亮五次北伐 (228–234)', '魏灭蜀之战 (263)']
  },
  {
    id: 'liu-yong',
    name: '刘永',
    courtesy: '公寿',
    regime: 'shu',
    category: 'royal',
    life: '？–约264+',
    title: '鲁王 → 甘陵王',
    bio: '刘备庶子、刘禅异母弟。因厌恶宦官黄皓擅权，受黄皓谗毁而遭刘禅疏远十余年不得朝见；蜀亡后东迁洛阳封奉车都尉。',
    events: []
  },
  {
    id: 'liu-chen',
    name: '刘谌',
    courtesy: '（北地王）',
    regime: 'shu',
    category: 'royal',
    life: '？–263',
    title: '北地王（刘禅第五子）',
    bio: '263年邓艾兵临成都时，力主背城一战以死社稷；刘禅采谯周议出降，刘谌悲愤“先杀妻子，次以自杀”于昭烈庙，留蜀汉皇室最后血性。',
    events: ['魏灭蜀之战 (263)']
  },
  {
    id: 'gan-furen',
    name: '甘夫人',
    courtesy: '（昭烈甘皇后）',
    regime: 'shu',
    category: 'consort',
    life: '？–约209',
    title: '刘备妾室 · 刘禅生母',
    bio: '沛国人，随刘备颠沛流离，于荆州新野生下刘禅；长坂坡为赵云所护，不久病逝南郡，后追尊皇思夫人、昭烈皇后。',
    events: []
  },
  {
    id: 'mu-huanghou',
    name: '穆皇后（吴氏）',
    courtesy: '（吴懿之妹）',
    regime: 'shu',
    category: 'consort',
    life: '？–245',
    title: '刘备皇后 · 蜀汉皇太后',
    bio: '原为刘璋兄长刘瑁之妻，刘备定益州后纳为夫人，建安二十四年立为汉中王后，221年立为皇后，刘禅尊为皇太后。',
    events: []
  },

  // ---------- 蜀汉核心文臣武将 ----------
  {
    id: 'zhuge-liang',
    name: '诸葛亮',
    courtesy: '孔明',
    regime: 'shu',
    category: 'minister',
    life: '181–234',
    title: '丞相 · 武乡侯（忠武侯）',
    bio: '蜀汉政治与战略灵魂。《隆中对》擘画三分，治蜀严明（《蜀科》），白帝城受托孤后复吴盟、平南中、五次北伐，“鞠躬尽瘁，死而后已”。',
    events: ['赤壁之战 (208)', '白帝城托孤 (223)', '诸葛亮平定南中 (225)', '诸葛亮五次北伐 (228–234)']
  },
  {
    id: 'guan-yu',
    name: '关羽',
    courtesy: '云长',
    regime: 'shu',
    category: 'minister',
    life: '？–220',
    title: '前将军 · 假节钺董督荆州',
    bio: '刘备早年核心猛将，“万人之敌”。镇守荆州，219年襄樊之战水淹七军擒于禁、斩庞德，然因后方空虚与孙权背盟袭荆州而兵败麦城遇害。',
    events: ['汉中大捷与吕蒙袭取荆州 (219)']
  },
  {
    id: 'zhang-fei',
    name: '张飞',
    courtesy: '益德',
    regime: 'shu',
    category: 'minister',
    life: '？–221',
    title: '车骑将军 · 领司隶校尉',
    bio: '与关羽同随刘备起兵，当阳长坂拒曹军、入川义释严颜、巴西破张郃。221年东征前因严酷鞭挞部将遭范强、张达刺杀。',
    events: ['刘备平定益州 (214)']
  },
  {
    id: 'jiang-wan',
    name: '蒋琬',
    courtesy: '公琰',
    regime: 'shu',
    category: 'minister',
    life: '？–246',
    title: '大司马 · 尚书事（诸葛亮接班人）',
    bio: '诸葛亮生前密表指定“社稷之器”。234年后执政十二年，秉持稳健守成、休养生息路线，镇静蜀中朝野，维持吴蜀盟好。',
    events: []
  },
  {
    id: 'fei-yi',
    name: '费祎',
    courtesy: '文伟',
    regime: 'shu',
    category: 'minister',
    life: '？–253',
    title: '大将军 · 录尚书事',
    bio: '屡使东吴获孙权敬重；蒋琬逝后执政，244年兴势之战击退曹爽大军，主张裁制姜维大规模北伐以养民力。253年元旦大宴被魏降人郭脩刺杀。',
    events: []
  },
  {
    id: 'jiang-wei',
    name: '姜维',
    courtesy: '伯约',
    regime: 'shu',
    category: 'minister',
    life: '202–264',
    title: '大将军 · 蜀汉晚期军事支柱',
    bio: '天水降将而深获诸葛亮器重。费祎死后领兵十一次北伐（狄道大胜等），后期遭黄皓排挤屯田沓中；263年阻钟会于剑阁，蜀亡后图谋联合钟会复汉失败遇害。',
    events: ['魏灭蜀之战 (263)']
  },
  {
    id: 'huang-hao',
    name: '黄皓',
    courtesy: '（中常侍）',
    regime: 'shu',
    category: 'minister',
    life: '？–263+',
    title: '黄门令 · 中常侍（弄权宦官）',
    bio: '董允在世时不敢专横；延熙末年以后渐获刘禅宠信，排斥姜维、罗宪等良将，甚至以鬼巫之言轻敌误国，加速蜀汉覆亡。',
    events: ['魏灭蜀之战 (263)']
  },

  // ---------- 孙吴帝王、宗室与后妃 ----------
  {
    id: 'sun-jian',
    name: '孙坚',
    courtesy: '文台',
    regime: 'wu',
    category: 'emperor',
    life: '155–191',
    title: '破虏将军 · 追尊武烈皇帝',
    rulerId: 'sun-jian',
    bio: '孙吴基业开创者。讨黄巾、阳人聚斩华雄击退董卓；191年攻荆州刘表时中黄祖伏兵箭矢而亡。',
    events: ['黄巾起义 (184)', '董卓入京与废立 (189)']
  },
  {
    id: 'sun-ce',
    name: '孙策',
    courtesy: '伯符',
    regime: 'wu',
    category: 'emperor',
    life: '175–200',
    title: '讨逆将军 · 长沙桓王',
    rulerId: 'sun-ce',
    bio: '孙坚长子。五年横扫江东六郡奠定版图；200年遭许贡门客刺杀，临终舍子而传位弟弟孙权。',
    events: ['官渡之战 · 孙策遇刺 (200)']
  },
  {
    id: 'sun-quan',
    name: '孙权',
    courtesy: '仲谋',
    regime: 'wu',
    category: 'emperor',
    life: '182–252',
    title: '吴大帝（229–252在位）',
    rulerId: 'sun-quan',
    bio: '统领江东52年，先后赢赤壁、取荆州、胜夷陵，229年称帝建吴；晚年南鲁党争重创宗室与重臣。',
    events: ['赤壁之战 (208)', '夷陵之战 (222)', '孙权武昌称帝 (229)', '南鲁党争 (241–250)']
  },
  {
    id: 'sun-liang',
    name: '孙亮',
    courtesy: '子明',
    regime: 'wu',
    category: 'emperor',
    life: '243–260',
    title: '吴废帝 · 会稽王（252–258在位）',
    rulerId: 'sun-liang',
    bio: '孙权幼子，十岁即位。虽聪慧且试图摆脱孙綝专权，258年密谋反被孙綝废黜。',
    events: ['孙休诛权臣孙綝 (258)']
  },
  {
    id: 'sun-xiu',
    name: '孙休',
    courtesy: '子烈',
    regime: 'wu',
    category: 'emperor',
    life: '235–264',
    title: '吴景帝（258–264在位）',
    rulerId: 'sun-xiu',
    bio: '孙权第六子。即位两月联手丁奉诛杀权臣孙綝收回皇权，兴文教太学，惜三十岁早逝。',
    events: ['孙休诛权臣孙綝 (258)']
  },
  {
    id: 'sun-hao',
    name: '孙皓',
    courtesy: '元宗',
    regime: 'wu',
    category: 'emperor',
    life: '242–284',
    title: '吴末帝 · 归命侯（264–280在位）',
    rulerId: 'sun-hao',
    bio: '孙权之孙、孙和长子。初立尚有新政，旋即残暴酷刑、迁都武昌、杀戮大臣，280年降晋。',
    events: ['西陵之战 (272)', '晋灭吴之战 (280)']
  },
  {
    id: 'sun-deng',
    name: '孙登',
    courtesy: '子高',
    regime: 'wu',
    category: 'royal',
    life: '209–241',
    title: '宣太子（孙权长子）',
    bio: '孙权长子，贤明好学、礼贤下士（周瑜之子周胤等皆受其厚待），在储位二十一年深孚众望，241年三十三岁早逝，直接引发后续南鲁党争。',
    events: []
  },
  {
    id: 'sun-he',
    name: '孙和',
    courtesy: '子孝',
    regime: 'wu',
    category: 'royal',
    life: '224–253',
    title: '废太子 · 南阳王（孙皓之父）',
    bio: '孙权第三子，孙登卒后被立为太子；因孙霸争储与全公主谗毁，250年被废徙故鄣，253年遭孙峻赐死。孙皓即位后追尊为文皇帝。',
    events: ['南鲁党争 (241–250)']
  },
  {
    id: 'sun-ba',
    name: '孙霸',
    courtesy: '子威',
    regime: 'wu',
    category: 'royal',
    life: '？–250',
    title: '鲁王（南鲁党争主角）',
    bio: '孙权第四子，获孙权宠爱并受全琮、杨竺等人拥戴觊觎储位，与太子孙和形成十年党争；250年孙权决意平息内斗，赐死孙霸并诛其党羽。',
    events: ['南鲁党争 (241–250)']
  },
  {
    id: 'wu-taifuren',
    name: '吴太夫人',
    courtesy: '（武烈吴皇后）',
    regime: 'wu',
    category: 'consort',
    life: '？–202',
    title: '孙坚正室 · 孙策孙权之母',
    bio: '吴郡吴县人，深明大义，孙策、孙权创业初期多次在政局关头辅弼决断（如劝阻孙策误杀魏滕），临终嘱张昭好好辅佐孙权。',
    events: []
  },
  {
    id: 'bu-lianshi',
    name: '步练师',
    courtesy: '（追尊步皇后）',
    regime: 'wu',
    category: 'consort',
    life: '？–238',
    title: '孙权宠妃（全公主生母）',
    bio: '临淮步骘族人，以宽容不妒深得孙权长达二十余年宠爱，育有鲁班（全公主）、鲁育（朱公主）二女；死后孙权追封为皇后。',
    events: []
  },

  // ---------- 孙吴核心文臣武将与权臣 ----------
  {
    id: 'zhou-yu',
    name: '周瑜',
    courtesy: '公瑾',
    regime: 'wu',
    category: 'minister',
    life: '175–210',
    title: '偏将军 · 领南郡太守（赤壁主帅）',
    bio: '与孙策同年相交如骨肉，助平江东。208年力排众议主战，以赤壁大捷扭转历史；后定“二分天下”之策未成，210年三十六岁病逝巴丘。',
    events: ['赤壁之战 (208)']
  },
  {
    id: 'lu-su',
    name: '鲁肃',
    courtesy: '子敬',
    regime: 'wu',
    category: 'minister',
    life: '172–217',
    title: '横江将军 · 东吴战略大师',
    bio: '提出《榻上策》劝孙权“鼎足江东以观天下之衅”；力主联刘抗曹与“借荆州”分担曹军压力，217年逝世前仍以巩固孙刘同盟为大局。',
    events: ['赤壁之战 (208)']
  },
  {
    id: 'lu-meng',
    name: '吕蒙',
    courtesy: '子明',
    regime: 'wu',
    category: 'minister',
    life: '178–220',
    title: '南郡太守 · 袭取荆州主将',
    bio: '行伍出身而发愤读书（“士别三日，即更刮目相待”）。接替鲁肃后改采联曹袭蜀方略，219年白衣渡江奇袭取荆州，旋即病逝。',
    events: ['汉中大捷与吕蒙袭取荆州 (219)']
  },
  {
    id: 'lu-xun',
    name: '陆逊',
    courtesy: '伯言',
    regime: 'wu',
    category: 'minister',
    life: '183–245',
    title: '丞相 · 上大将军（江东世族代表）',
    bio: '协助吕蒙袭荆州，222年任大都督火烧连营破刘备于夷陵，228年石亭大破曹休，出将入相；晚年因力保太子孙和遭孙权连番斥责，忧愤而卒。',
    events: ['夷陵之战 (222)', '南鲁党争 (241–250)']
  },
  {
    id: 'zhuge-ke',
    name: '诸葛恪',
    courtesy: '元逊',
    regime: 'wu',
    category: 'minister',
    life: '203–253',
    title: '太傅（孙亮朝首辅权臣）',
    bio: '诸葛瑾长子，才思敏捷而刚愎自用。252年东兴之战大破魏军后威望极盛，然次年不顾众议强攻合肥新城惨败归来，旋遭孙峻设伏诛杀。',
    events: []
  },
  {
    id: 'sun-chen',
    name: '孙綝',
    courtesy: '子通',
    regime: 'wu',
    category: 'minister',
    life: '231–258',
    title: '大将军 · 丞相（专权宗室）',
    bio: '孙峻从弟，继执吴政后专横残暴，杀滕胤、吕据、朱异，258年废吴主孙亮而立孙休；同年腊月被孙休与丁奉设计伏杀。',
    events: ['孙休诛权臣孙綝 (258)']
  },
  {
    id: 'lu-kang',
    name: '陆抗',
    courtesy: '幼节',
    regime: 'wu',
    category: 'minister',
    life: '226–274',
    title: '大司马 · 荆州牧（东吴最后支柱）',
    bio: '陆逊次子。272年西陵之战大败晋军羊祜、杨肇，与羊祜对峙江陵亦以仁信相重；屡上疏劝谏孙皓暴政未纳，274年病逝，六年后吴亡。',
    events: ['西陵之战 (272)']
  }
];

export const PEOPLE_LINKS = [
  // ---------- 曹魏关系 ----------
  { source: 'cao-cao', target: 'bian-taihou', type: 'marriage', label: '夫妻' },
  { source: 'cao-cao', target: 'cao-pi', type: 'family', label: '父子·嗣位' },
  { source: 'cao-cao', target: 'cao-zhi', type: 'family', label: '父子' },
  { source: 'cao-cao', target: 'cao-chong', type: 'family', label: '父子·钟爱' },
  { source: 'cao-cao', target: 'xun-yu', type: 'entrust', label: '君臣·决裂' },
  { source: 'cao-cao', target: 'sima-yi', type: 'entrust', label: '征辟·猜忌' },
  { source: 'cao-pi', target: 'bian-taihou', type: 'marriage', label: '母子' },
  { source: 'cao-pi', target: 'zhen-shi', type: 'marriage', label: '夫妻·赐死' },
  { source: 'cao-pi', target: 'cao-zhi', type: 'rival', label: '兄弟争储·监防' },
  { source: 'cao-pi', target: 'chen-qun', type: 'entrust', label: '九品中正·托孤' },
  { source: 'cao-pi', target: 'sima-yi', type: 'entrust', label: '托孤重臣' },
  { source: 'cao-pi', target: 'cao-rui', type: 'family', label: '父子' },
  { source: 'zhen-shi', target: 'cao-rui', type: 'marriage', label: '生母' },
  { source: 'cao-rui', target: 'guo-taihou', type: 'marriage', label: '夫妻' },
  { source: 'cao-rui', target: 'sima-yi', type: 'entrust', label: '托孤辅政' },
  { source: 'cao-rui', target: 'cao-shuang', type: 'entrust', label: '托孤辅政' },
  { source: 'cao-rui', target: 'cao-fang', type: 'family', label: '养父子' },
  { source: 'cao-fang', target: 'cao-shuang', type: 'entrust', label: '宗室辅政' },
  { source: 'cao-fang', target: 'sima-yi', type: 'rival', label: '高平陵政变' },
  { source: 'cao-shuang', target: 'sima-yi', type: 'rival', label: '政敌·夷三族' },
  { source: 'cao-shuang', target: 'xiahou-xuan', type: 'ally', label: '宗室名士同党' },
  { source: 'sima-yi', target: 'sima-shi', type: 'family', label: '父子' },
  { source: 'sima-yi', target: 'sima-zhao', type: 'family', label: '父子' },
  { source: 'sima-shi', target: 'cao-fang', type: 'usurp', label: '废黜齐王(254)' },
  { source: 'sima-shi', target: 'xiahou-xuan', type: 'rival', label: '诛杀' },
  { source: 'sima-shi', target: 'guo-taihou', type: 'usurp', label: '逼诏废立' },
  { source: 'cao-mao', target: 'guo-taihou', type: 'family', label: '拥立·抗衡' },
  { source: 'cao-mao', target: 'sima-zhao', type: 'usurp', label: '甘露之变弑君(260)' },
  { source: 'cao-huan', target: 'sima-zhao', type: 'usurp', label: '傀儡·进晋王' },
  { source: 'sima-zhao', target: 'sima-yan', type: 'family', label: '父子' },
  { source: 'cao-huan', target: 'sima-yan', type: 'usurp', label: '禅代建晋(265)' },

  // ---------- 蜀汉关系 ----------
  { source: 'liu-bei', target: 'gan-furen', type: 'marriage', label: '夫妻' },
  { source: 'liu-bei', target: 'mu-huanghou', type: 'marriage', label: '夫妻' },
  { source: 'liu-bei', target: 'liu-shan', type: 'family', label: '父子' },
  { source: 'liu-bei', target: 'liu-yong', type: 'family', label: '父子' },
  { source: 'liu-bei', target: 'zhuge-liang', type: 'entrust', label: '鱼水君臣·托孤' },
  { source: 'liu-bei', target: 'guan-yu', type: 'ally', label: '恩若兄弟·股肱' },
  { source: 'liu-bei', target: 'zhang-fei', type: 'ally', label: '恩若兄弟·股肱' },
  { source: 'gan-furen', target: 'liu-shan', type: 'marriage', label: '生母' },
  { source: 'liu-shan', target: 'liu-yong', type: 'family', label: '兄弟·疏远' },
  { source: 'liu-shan', target: 'liu-chen', type: 'family', label: '父子·降亡殉国' },
  { source: 'liu-shan', target: 'zhuge-liang', type: 'entrust', label: '相父·总揽朝政' },
  { source: 'liu-shan', target: 'jiang-wan', type: 'entrust', label: '辅政宰相' },
  { source: 'liu-shan', target: 'fei-yi', type: 'entrust', label: '辅政宰相' },
  { source: 'liu-shan', target: 'huang-hao', type: 'rival', label: '宠信误国' },
  { source: 'zhuge-liang', target: 'jiang-wan', type: 'entrust', label: '推荐接班' },
  { source: 'zhuge-liang', target: 'fei-yi', type: 'entrust', label: '推重辅政' },
  { source: 'zhuge-liang', target: 'jiang-wei', type: 'entrust', label: '赏识托付' },
  { source: 'jiang-wei', target: 'huang-hao', type: 'rival', label: '政敌·避祸沓中' },
  { source: 'jiang-wei', target: 'liu-shan', type: 'entrust', label: '军事支柱' },
  { source: 'liu-bei', target: 'sun-quan', type: 'ally', label: '赤壁联吴·夷陵交兵' },
  { source: 'zhuge-liang', target: 'lu-su', type: 'ally', label: '孙刘联盟缔造' },

  // ---------- 孙吴关系 ----------
  { source: 'sun-jian', target: 'wu-taifuren', type: 'marriage', label: '夫妻' },
  { source: 'sun-jian', target: 'sun-ce', type: 'family', label: '父子' },
  { source: 'sun-jian', target: 'sun-quan', type: 'family', label: '父子' },
  { source: 'sun-ce', target: 'wu-taifuren', type: 'marriage', label: '母子' },
  { source: 'sun-ce', target: 'sun-quan', type: 'family', label: '兄弟传位(200)' },
  { source: 'sun-ce', target: 'zhou-yu', type: 'ally', label: '总角之好·平江东' },
  { source: 'sun-quan', target: 'bu-lianshi', type: 'marriage', label: '宠妃·追尊皇后' },
  { source: 'sun-quan', target: 'sun-deng', type: 'family', label: '父子·早逝' },
  { source: 'sun-quan', target: 'sun-he', type: 'family', label: '父子·废太子' },
  { source: 'sun-quan', target: 'sun-ba', type: 'rival', label: '父子·赐死' },
  { source: 'sun-quan', target: 'sun-liang', type: 'family', label: '父子·幼子嗣位' },
  { source: 'sun-quan', target: 'sun-xiu', type: 'family', label: '父子' },
  { source: 'sun-quan', target: 'zhou-yu', type: 'entrust', label: '赤壁主帅' },
  { source: 'sun-quan', target: 'lu-su', type: 'entrust', label: '战略谋主' },
  { source: 'sun-quan', target: 'lu-meng', type: 'entrust', label: '袭取荆州' },
  { source: 'sun-quan', target: 'lu-xun', type: 'entrust', label: '夷陵大捷·晚年猜忌' },
  { source: 'sun-quan', target: 'zhuge-ke', type: 'entrust', label: '临终托孤' },
  { source: 'sun-he', target: 'sun-ba', type: 'rival', label: '南鲁党争(241–250)' },
  { source: 'lu-xun', target: 'sun-he', type: 'entrust', label: '死谏保太子' },
  { source: 'sun-liang', target: 'zhuge-ke', type: 'entrust', label: '辅政太傅' },
  { source: 'sun-liang', target: 'sun-chen', type: 'usurp', label: '权臣废主(258)' },
  { source: 'sun-xiu', target: 'sun-chen', type: 'rival', label: '设伏诛杀(258)' },
  { source: 'sun-he', target: 'sun-hao', type: 'family', label: '父子' },
  { source: 'lu-xun', target: 'lu-kang', type: 'family', label: '父子' },
  { source: 'sun-hao', target: 'lu-kang', type: 'entrust', label: '西陵守将·忠谏未纳' }
];
