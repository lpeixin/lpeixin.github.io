/**
 * 东汉核心人物关系网络数据集
 * 阵营分类：
 * - emperor: 帝王
 * - empress: 后妃 / 太后
 * - consort: 外戚权臣
 * - eunuch: 宦官集团
 * - minister: 重臣 / 名将 / 学者
 * - warlord: 民变 / 军阀
 *
 * 连线类型：
 * - kinship: 血缘 / 夫妻
 * - monarch_minister: 君臣
 * - consort_tie: 外戚依附 / 临朝同盟
 * - ally: 政治盟友
 * - rival: 政敌 / 诛杀
 */

export const FIGURE_GROUPS = [
  { id: 'emperor', label: '帝王', colorLight: '#A63429', colorDark: '#C94A3E' },
  { id: 'empress', label: '后妃 / 太后', colorLight: '#C25E4A', colorDark: '#E07A66' },
  { id: 'consort', label: '外戚', colorLight: '#B38A4C', colorDark: '#D4AF6A' },
  { id: 'eunuch', label: '宦官', colorLight: '#5B4B6B', colorDark: '#8A76A0' },
  { id: 'minister', label: '重臣 / 名将 / 学者', colorLight: '#2B5B6C', colorDark: '#4A8B9C' },
  { id: 'warlord', label: '民变 / 军阀', colorLight: '#6B705C', colorDark: '#8C947D' }
];

export const RELATION_TYPES = [
  { id: 'kinship', label: '血缘 / 夫妻', colorLight: '#B38A4C', colorDark: '#D4AF6A', dash: '' },
  { id: 'monarch_minister', label: '君臣', colorLight: '#2B5B6C', colorDark: '#4A8B9C', dash: '' },
  { id: 'consort_tie', label: '外戚依附', colorLight: '#C25E4A', colorDark: '#E07A66', dash: '5,3' },
  { id: 'ally', label: '政治盟友', colorLight: '#4A7C59', colorDark: '#6CA87E', dash: '4,2' },
  { id: 'rival', label: '政敌 / 诛杀', colorLight: '#A63429', colorDark: '#E05548', dash: '2,3' }
];

export const FIGURES = [
  // 帝王
  {
    id: 'liu-xiu',
    name: '刘秀（光武帝）',
    group: 'emperor',
    phaseId: 'early-prosperity',
    years: '前5—57年',
    title: '东汉开国皇帝',
    importance: 10,
    bio: '字文叔，南阳蔡阳人。昆阳之战摧毁新莽主力，25年定都洛阳重建汉室。退功臣而进文吏，以尚书台强化皇权，开创光武中兴。',
    impact: '重塑大一统儒学帝国秩序，但因依赖豪强起家而在度田问题上妥协，奠定了东汉庄园经济与士族社会底色。'
  },
  {
    id: 'liu-zhuang',
    name: '刘庄（明帝）',
    group: 'emperor',
    phaseId: 'early-prosperity',
    years: '28—75年',
    title: '显宗孝明皇帝',
    importance: 8,
    bio: '光武帝第四子、阴丽华长子。为政严明察吏，严格压制外戚干政，遣班超通西域、王景治河，并建白马寺迎佛法入中原。',
    impact: '与章帝并称“明章之治”，将东汉推向内政清整、边疆开扩的鼎盛高峰。'
  },
  {
    id: 'liu-da',
    name: '刘炟（章帝）',
    group: 'emperor',
    phaseId: 'early-prosperity',
    years: '57—88年',
    title: '肃宗孝章皇帝',
    importance: 8,
    bio: '明帝第五子，马皇后抚养长大。改严切为宽厚，召开白虎观会议编纂《白虎通义》统一经学，然晚年信重窦宪，早逝致幼主嗣位。',
    impact: '完成了东汉官方经学法典化，却也在客观上开启了章德窦太后临朝与外戚窦氏专权之门。'
  },
  {
    id: 'liu-zhao',
    name: '刘肇（和帝）',
    group: 'emperor',
    phaseId: 'consort-eunuch-cycle',
    years: '79—106年',
    title: '穆宗孝和皇帝',
    importance: 8,
    bio: '九岁即位，十四岁联手宦官郑众诛灭大将军窦宪一党，亲政后平定西域、政治清明，号“永元之隆”，惜二十七岁早崩。',
    impact: '虽成功夺回皇权，但首开封宦官郑众为侯之先例，奠定东汉“皇权借宦官诛外戚”的路径依赖。'
  },
  {
    id: 'liu-hu',
    name: '刘祜（安帝）',
    group: 'emperor',
    phaseId: 'consort-eunuch-cycle',
    years: '94—125年',
    title: '恭宗孝安皇帝',
    importance: 7,
    bio: '清河王刘庆之子，首位旁支入继大统的东汉皇帝。前十五年由邓太后执政；亲政后联合江京等迫害邓氏，宠信阎氏外戚，遇西羌大乱。',
    impact: '自安帝始，旁支幼主入继与朝局频仍倾轧成为东汉中期政治常态。'
  },
  {
    id: 'liu-bao',
    name: '刘保（顺帝）',
    group: 'emperor',
    phaseId: 'consort-eunuch-cycle',
    years: '115—144年',
    title: '敬宗孝顺皇帝',
    importance: 7,
    bio: '安帝独子，被废后由孙程等十九宦官政变迎立。在位期间行“阳嘉新制”整顿察举、扩建太学，然封十九侯并重用梁商、梁冀父子。',
    impact: '宦官拥立皇帝且养子袭爵制度化，同时造就了外戚梁氏二十年极盛之势。'
  },
  {
    id: 'liu-zuan',
    name: '刘缵（质帝）',
    group: 'emperor',
    phaseId: 'consort-eunuch-cycle',
    years: '138—146年',
    title: '孝质皇帝',
    importance: 6,
    bio: '章帝玄孙，八岁（虚岁）被梁冀迎立。因聪慧敏锐、当朝斥梁冀为“跋扈将军”，次年即遭梁冀于煮饼中下毒弑杀。',
    impact: '“跋扈将军”典故出处，标志着外戚对皇权的凌驾已达到公然弑君的顶点。'
  },
  {
    id: 'liu-zhi',
    name: '刘志（桓帝）',
    group: 'emperor',
    phaseId: 'consort-eunuch-cycle',
    years: '132—168年',
    title: '威宗孝桓皇帝',
    importance: 8,
    bio: '章帝曾孙，由梁冀迎立。隐忍十三年后于159年联手单超等五侯诛灭梁氏，然从此五侯横行、宠信宦官，166年爆发首次党锢之祸。',
    impact: '终结了外戚长期专权的格局，却将朝政彻底推向宦官垄断与士族对立的深渊。'
  },
  {
    id: 'liu-hong',
    name: '刘宏（灵帝）',
    group: 'emperor',
    phaseId: 'partisan-crisis',
    years: '156—189年',
    title: '孝灵皇帝',
    importance: 8,
    bio: '章帝玄孙，十二岁入继。在位期间爆发第二次党锢、宠信十常侍、设鸿都门学与西园卖官，184年黄巾起义爆发，188年改设州牧。',
    impact: '卖官鬻爵与州牧改制直接瓦解了东汉基层统治与中央集权，死后引发京师大乱。'
  },
  {
    id: 'liu-bian',
    name: '刘辩（后少帝）',
    group: 'emperor',
    phaseId: 'turmoil-warlords',
    years: '176—190年',
    title: '少帝 / 弘农怀王',
    importance: 6,
    bio: '灵帝与何皇后长子。189年五月即位，即遭逢何进与十常侍火并、袁绍屠宦官，九月被董卓废为弘农王，190年春被害。',
    impact: '其短暂在位与被废杀象征着东汉皇统威严在军阀刀剑下彻底扫地。'
  },
  {
    id: 'liu-xie',
    name: '刘协（献帝）',
    group: 'emperor',
    phaseId: 'turmoil-warlords',
    years: '181—234年',
    title: '孝献皇帝（东汉末代皇帝）',
    importance: 9,
    bio: '灵帝次子，九岁被董卓拥立。历经西迁长安、李郭之乱东归洛阳，196年被曹操迎至许都挟持二十四年，220年禅位于曹丕降为山阳公。',
    impact: '虽终身无实权，却仍以正统汉帝名义维系了最后三十一年的王朝法统，“挟天子以令不臣”成为汉末政治核心格局。'
  },

  // 后妃 / 太后
  {
    id: 'yin-lihua',
    name: '阴丽华',
    group: 'empress',
    phaseId: 'early-prosperity',
    years: '5—64年',
    title: '光烈皇后（光武继后）',
    importance: 7,
    bio: '南阳新野大姓阴氏女，刘秀“仕宦当作执金吾，娶妻当得阴丽华”之原配。建武十七年复立为后，性恭谨仁孝，长子刘庄即明帝。',
    impact: '阴氏家族虽贵盛而不敢恣意干政，为东汉初期宫闱与外戚秩序树立典范。'
  },
  {
    id: 'guo-shengtong',
    name: '郭圣通',
    group: 'empress',
    phaseId: 'early-prosperity',
    years: '？—52年',
    title: '光武初立皇后（废后）',
    importance: 6,
    bio: '河北真定王刘杨外甥女，刘秀为联结河北豪强于建武二年立为皇后。建武十七年因宠衰被废，然光武帝仍善待郭氏宗族，长子刘彊逊位藩王。',
    impact: '反映了光武建国初期南阳豪强与河北豪强之间的政治联姻与权力平衡。'
  },
  {
    id: 'empress-ma',
    name: '马皇后（明德）',
    group: 'empress',
    phaseId: 'early-prosperity',
    years: '40—79年',
    title: '明德马皇后（明帝后）',
    importance: 8,
    bio: '伏波将军马援之女。明帝朝为后，好读《春秋》《楚辞》，穿大练衣，抚养章帝。章帝即位后坚决不许封母族马廖兄弟为侯，作《显宗起居注》。',
    impact: '东汉唯一以制度性克制成功遏制本族外戚封侯专权的贤后，后世史家誉之为外戚楷模。'
  },
  {
    id: 'empress-dou',
    name: '窦皇后（章德）',
    group: 'empress',
    phaseId: 'consort-eunuch-cycle',
    years: '？—97年',
    title: '章德窦太后（章帝后）',
    importance: 7,
    bio: '章帝皇后，无子而养育刘肇（和帝），陷害宋贵人、梁贵人。和帝即位后临朝称制，重用兄长窦宪、窦笃等，开启东汉外戚专权之始。',
    impact: '永元四年（92年）窦宪倒台后被软禁幽居至死，汉廷从此陷入“幼帝—太后临朝—外戚专权”循环。'
  },
  {
    id: 'empress-deng',
    name: '邓绥（和熹太后）',
    group: 'empress',
    phaseId: 'consort-eunuch-cycle',
    years: '81—121年',
    title: '和熹邓太后（和帝继后）',
    importance: 9,
    bio: '太傅邓禹孙女，博通经史，和帝崩后相继拥立殇帝、安帝，临朝称制十六年。遇永初十年水旱饥荒与西羌大乱，节衣缩食、开仓赈灾、重用良吏。',
    impact: '史学界公认东汉最具政治才能的女性执政者，然久不归政引起安帝忌恨，身后邓氏一门遭反攻诛戮。'
  },
  {
    id: 'empress-yan',
    name: '阎姬（安思太后）',
    group: 'empress',
    phaseId: 'consort-eunuch-cycle',
    years: '？—126年',
    title: '安思阎太后（安帝后）',
    importance: 6,
    bio: '安帝皇后，鸩杀顺帝生母李氏并废太子刘保。安帝骤崩后与兄阎显立北乡侯刘懿独揽朝政，不久即被孙程等十九宦官发动政变推翻幽死。',
    impact: '其专权与败亡直接诱发了东汉首次由宦官主导的皇位政变。'
  },
  {
    id: 'empress-liang',
    name: '梁妠（顺烈太后）',
    group: 'empress',
    phaseId: 'consort-eunuch-cycle',
    years: '116—150年',
    title: '顺烈梁太后（顺帝后）',
    importance: 7,
    bio: '大将军梁商之女、梁冀之妹。顺帝崩后临朝称制，初尚纳李固之言选贤任能，然终受兄梁冀挟制，纵容梁氏毒杀质帝、立桓帝。',
    impact: '梁妠逝后梁冀失去宫廷依托，九年后终被桓帝与宦官剪除。'
  },
  {
    id: 'empress-dou-miao',
    name: '窦妙（桓思太后）',
    group: 'empress',
    phaseId: 'partisan-crisis',
    years: '？—172年',
    title: '桓思窦太后（桓帝后）',
    importance: 6,
    bio: '窦武之女，桓帝第三任皇后。桓帝崩后临朝并迎立灵帝，支持父窦武与太傅陈蕃密谋诛灭宦官，失败后被曹节等软禁南宫云台。',
    impact: '九月政变失败后，外戚与清流联手除宦官的最后一次稳健尝试破产。'
  },
  {
    id: 'empress-he',
    name: '何皇后（灵思太后）',
    group: 'empress',
    phaseId: 'turmoil-warlords',
    years: '？—189年',
    title: '灵思何太后（灵帝后）',
    importance: 7,
    bio: '南阳屠户出身，因生皇子刘辩立为后并鸩杀王美人。灵帝崩后临朝，初拒兄何进尽诛宦官之议；何进遇刺及董卓入京后，被董卓毒杀于永安宫。',
    impact: '何太后之优柔与何进之莽撞召兵，直接葬送了东汉中央政权的最后防线。'
  },

  // 外戚
  {
    id: 'dou-xian',
    name: '窦宪',
    group: 'consort',
    phaseId: 'consort-eunuch-cycle',
    years: '？—92年',
    title: '大将军 · 燕然勒功',
    importance: 8,
    bio: '章德窦太后长兄。依仗太后势焰强夺沁水公主园田；永元元年（89年）率汉军大破北匈奴，登燕然山刻石勒功（班固作铭），后骄纵专横被和帝联手郑众诛杀。',
    impact: '兼具“破北匈奴”之军事大功与“外戚专权干政”之恶端，体现了东汉外戚政治的复杂两面性。'
  },
  {
    id: 'deng-zhi',
    name: '邓骘',
    group: 'consort',
    phaseId: 'consort-eunuch-cycle',
    years: '？—121年',
    title: '大将军（邓太后兄）',
    importance: 7,
    bio: '邓绥长兄，执政期间平定凉州羌乱并推举杨震、陈禅等名士，尚属谨慎谦抑；然安帝亲政后被宦官江京及阎氏构陷“谋逆”，与宗族多人自杀绝食而死。',
    impact: '反映出即便是相对廉谨的外戚，一旦失去太后庇护便在皇权清算中难逃灭族宿命。'
  },
  {
    id: 'liang-ji',
    name: '梁冀',
    group: 'consort',
    phaseId: 'consort-eunuch-cycle',
    years: '98—159年',
    title: '大将军 · 跋扈将军',
    importance: 9,
    bio: '梁妠兄长，把持冲、质、桓三朝政柄近二十年，独断朝政、鸩杀质帝、冤杀太尉李固与杜乔，大兴第宅聚敛三十余亿钱。159年被桓帝与单超等围宅逼死。',
    impact: '东汉外戚专权的最高峰与终结转折点，其倒台直接引爆了宦官全面掌权的时代。'
  },
  {
    id: 'dou-wu',
    name: '窦武',
    group: 'consort',
    phaseId: 'partisan-crisis',
    years: '？—168年',
    title: '大将军 · 清流盟友',
    importance: 8,
    bio: '窦融玄孙、窦妙之父，在士林颇有清望。灵帝初年与陈蕃合谋诛灭曹节等宦官，却因犹豫迟发反被宦官抢先矫诏夺兵，兵败自杀。',
    impact: '罕见的与清流士大夫结盟的外戚代表，其败亡使清流彻底丧失了中枢军事依靠。'
  },
  {
    id: 'he-jin',
    name: '何进',
    group: 'consort',
    phaseId: 'turmoil-warlords',
    years: '？—189年',
    title: '大将军（外召董卓）',
    importance: 8,
    bio: '何皇后兄，黄巾起义时总督京师兵马，灵帝崩后辅少帝。听袁绍策欲尽诛宦官，反召董卓等边将入京施压，未及施行即被张让等诱入嘉德殿刺杀。',
    impact: '其遇刺引发袁绍血洗北宫宦官与董卓趁乱控制洛阳，成为东汉崩塌的直接导火索。'
  },

  // 宦官
  {
    id: 'zheng-zhong',
    name: '郑众',
    group: 'eunuch',
    phaseId: 'consort-eunuch-cycle',
    years: '？—114年',
    title: '大长秋 · 鄼乡侯',
    importance: 8,
    bio: '为人谨敏有心计，永元四年助十四岁的和帝策划诛灭窦宪一党，由是升任大长秋并破例封侯，此后邓太后朝亦任用之，养子袭爵。',
    impact: '史称“宦官用权，自此始矣”，开启了东汉宦官封侯干政的制度先声。'
  },
  {
    id: 'cai-lun',
    name: '蔡伦',
    group: 'eunuch',
    phaseId: 'consort-eunuch-cycle',
    years: '63？—121年',
    title: '尚方令 / 龙亭侯',
    importance: 8,
    bio: '桂阳人，明帝末入宫，任尚方令监制御用器物，元兴元年（105年）总结前人经验以树皮、麻头、敝布、鱼网造出优质“蔡侯纸”献于朝廷，后因曾涉窦太后诬陷宋贵人案在安帝亲政时服毒自尽。',
    impact: '其改进的造纸术极大推动了世界文化与知识传播，亦展现史书中宦官群体并非单一脸谱的立体面向。'
  },
  {
    id: 'sun-cheng',
    name: '孙程',
    group: 'eunuch',
    phaseId: 'consort-eunuch-cycle',
    years: '？—132年',
    title: '浮阳侯 · 十九侯之首',
    importance: 7,
    bio: '延光四年（125年）前少帝死后，率王康等十九名中黄门发动宫廷政变，诛杀阎显迎立废太子刘保（顺帝），十九人同日封侯。',
    impact: '打破了皇位由太后与外戚决定的惯例，宦官自此具备废立拥立天子的独立政治能量。'
  },
  {
    id: 'shan-chao',
    name: '单超',
    group: 'eunuch',
    phaseId: 'consort-eunuch-cycle',
    years: '？—160年',
    title: '车骑将军 · 五侯之首',
    importance: 8,
    bio: '159年与徐璜、具瑗、左悺、唐衡共五名宦官助桓帝突袭诛灭梁冀，同日封县侯，世称“五侯”。五侯宗族宾客横行州郡，朝政急剧败坏。',
    impact: '标志着外戚时代彻底落幕、宦官独擅朝纲的开始，直接激起清流士大夫的强烈反弹。'
  },
  {
    id: 'cao-jie',
    name: '曹节',
    group: 'eunuch',
    phaseId: 'partisan-crisis',
    years: '？—181年',
    title: '长安乡侯 · 大长秋',
    importance: 8,
    bio: '桓灵之际核心权宦。建宁元年（168年）联合王甫矫诏击杀窦武、陈蕃，翌年大兴第二次党锢之祸，幽杀李膺、范滂等名士百余人，又逼杀勃海王刘悝。',
    impact: '将东汉清流士族打击殆尽，令士林对朝廷彻底绝望。'
  },
  {
    id: 'zhang-rang',
    name: '张让',
    group: 'eunuch',
    phaseId: 'partisan-crisis',
    years: '135？—189年',
    title: '十常侍之首',
    importance: 8,
    bio: '颍川人，灵帝最为宠信，曾言“张常侍是我父”。总领“十常侍”卖官鬻爵、构陷忠良、隐瞒黄巾初起军情；189年刺杀何进后劫持少帝逃亡北邙，投黄河自尽。',
    impact: '十常侍乱政成为东汉民心尽失、军阀藉口“清君侧”入京的直接根源。'
  },

  // 重臣 / 名将 / 学者
  {
    id: 'deng-yu',
    name: '邓禹',
    group: 'minister',
    phaseId: 'early-prosperity',
    years: '2—58年',
    title: '云台二十八将之首 · 太傅',
    importance: 7,
    bio: '南阳新野人，二十四岁拜大司徒，劝刘秀“延揽英雄、务悦民心”，协助定鼎关中，后主动交出兵权以功臣保全世泽（孙女即邓绥）。',
    impact: '东汉功臣退身保家与士族门第延续的代表人物。'
  },
  {
    id: 'wu-han',
    name: '吴汉',
    group: 'minister',
    phaseId: 'early-prosperity',
    years: '？—44年',
    title: '大司马 · 云台名将',
    importance: 7,
    bio: '南阳宛人，率渔阳突骑助刘秀定河北、平幽州、破公孙述，质厚少文而用兵沉毅，光武帝常赞“吴公差强人意”。',
    impact: '东汉开国军事支柱之一，见证河北豪强骑兵对统一战争的决定性作用。'
  },
  {
    id: 'dou-gu',
    name: '窦固',
    group: 'minister',
    phaseId: 'early-prosperity',
    years: '？—88年',
    title: '奉车都尉 · 破北匈奴名将',
    importance: 6,
    bio: '明帝永平十六年（73年）率军出酒泉大破北匈奴呼衍王，取伊吾卢地，并派遣假司马班超赴西域，开启汉廷重通西域之局。',
    impact: '为东汉中期北击匈奴、经略西域奠定了战略跳板。'
  },
  {
    id: 'ban-chao',
    name: '班超',
    group: 'minister',
    phaseId: 'early-prosperity',
    years: '32—102年',
    title: '西域都护 · 定远侯',
    importance: 9,
    bio: '班彪之子、班固之弟。投笔从戎随窦固出征，以三十六人奇袭鄯善，在西域孤悬坚持三十一年，平定五十余国，遣甘英出使大秦至波斯湾。',
    impact: '以极低兵力代价重振汉朝西域都护体系，畅通丝绸之路，奠定“定远”千古威名。'
  },
  {
    id: 'yang-zhen',
    name: '杨震',
    group: 'minister',
    phaseId: 'consort-eunuch-cycle',
    years: '54？—124年',
    title: '太尉 · “四知”名臣',
    importance: 7,
    bio: '弘农杨氏宗师，“关西孔子”，以“天知、神知、我知、子知”拒贿闻名。安帝朝屡次直谏弹劾乳母王圣及樊丰等宦官，反遭免官鸩死。',
    impact: '弘农杨氏“四世三公”门阀声望之基石，象征东汉清流士大夫的气节风骨。'
  },
  {
    id: 'zhang-heng',
    name: '张衡',
    group: 'minister',
    phaseId: 'consort-eunuch-cycle',
    years: '78—139年',
    title: '太史令 / 尚书 · 科圣',
    importance: 9,
    bio: '南阳西鄂人，历任两度太史令及尚书。发明水运浑天仪与世界最早地震监测仪器候风地动仪（132年），著《灵宪》《二京赋》，亦曾疏陈抑制宦官。',
    impact: '在天文学、地震学、数学与辞赋史上矗立巅峰，展现动荡时代士人的科学理性和忧患意识。'
  },
  {
    id: 'li-gu',
    name: '李固',
    group: 'minister',
    phaseId: 'consort-eunuch-cycle',
    years: '94—147年',
    title: '太尉 · 刚正名臣',
    importance: 7,
    bio: '司徒李郃之子。冲、质帝崩后皆力主立年长贤明的清河王刘蒜以抑梁冀；质帝遇弑后仍坚持正道不屈，终被梁冀诬陷下狱杀害并暴尸街市。',
    impact: '以身殉道捍卫法统与皇权尊严，深刻激励了此后太学生与党人的清议抗争。'
  },
  {
    id: 'chen-fan',
    name: '陈蕃',
    group: 'minister',
    phaseId: 'partisan-crisis',
    years: '97？—168年',
    title: '太傅 · 清流领袖',
    importance: 8,
    bio: '汝南人，“一室不扫，何以扫天下”之名士。桓帝朝极力救援第一次党锢名士而被免；灵帝初任太傅与窦武合谋除宦官，事败突入尚书门遇害。',
    impact: '与李膺、王畅并称“天下楷模”，其殉难标志着东汉朝堂正直官僚集团的全面失势。'
  },
  {
    id: 'li-ying',
    name: '李膺',
    group: 'minister',
    phaseId: 'partisan-crisis',
    years: '110—169年',
    title: '司隶校尉 · 党人宗师',
    importance: 8,
    bio: '颍川襄城人，破格提拔的清流领袖，“登龙门”典故主角。任司隶校尉不畏权贵、严惩宦官党羽，两次党锢皆遭首当其冲的迫害，169年自诣诏狱遇害。',
    impact: '太学生三万人推崇的清流精神图腾，其被杀令东汉士族彻底与中央皇权离心。'
  },
  {
    id: 'huangfu-song',
    name: '皇甫嵩',
    group: 'minister',
    phaseId: 'turmoil-warlords',
    years: '？—195年',
    title: '左车骑将军 · 平黄巾名将',
    importance: 7,
    bio: '凉州将门出身。184年与卢植、朱儁率官军平定张角黄巾主力，力谏减免冀州一年田租抚民，战功冠于一时，然恪守臣节未趁势拥兵割据。',
    impact: '东汉最后一位兼具军事威望与忠诚节操的帝国柱石名将。'
  },
  {
    id: 'wang-yun',
    name: '王允',
    group: 'minister',
    phaseId: 'turmoil-warlords',
    years: '137—192年',
    title: '司徒 · 诛董卓主谋',
    importance: 7,
    bio: '太原祁人，党人名士出身。初平三年（192年）暗中策动吕布在长安未央殿前诛杀董卓，然随后拒不赦免凉州旧部李傕、郭汜，致长安再度陷落而遇害。',
    impact: '虽成功铲除董卓，却因处置西凉军失策而引发关中混战与汉室二次流离。'
  },
  {
    id: 'xun-yu',
    name: '荀彧',
    group: 'minister',
    phaseId: 'turmoil-warlords',
    years: '163—212年',
    title: '侍中 · 尚书令',
    importance: 8,
    bio: '颍川荀氏领袖，“王佐之才”。劝曹操“奉天子以令不臣”，并推荐荀攸、郭嘉、钟繇等颍川士族辅曹；建安十七年因反对曹操进爵魏公，郁郁而终（或仰药自尽）。',
    impact: '集中体现了汉末名士在“兴复汉室”与“依附曹魏重建秩序”之间的深层分裂与悲剧。'
  },

  // 民变 / 军阀
  {
    id: 'zhang-jue',
    name: '张角',
    group: 'warlord',
    phaseId: 'turmoil-warlords',
    years: '？—184年',
    title: '太平道首领 · 天公将军',
    importance: 8,
    bio: '巨鹿人，以符水治病创立太平道，十余年间信徒遍及青、徐、幽、冀等八州数十万人。184年以“苍天已死，黄天当立”发动黄巾起义，同年病逝于广宗。',
    impact: '沉重打击了东汉全国地方统治机器，直接促成州牧改制与军阀武装崛起。'
  },
  {
    id: 'dong-zhuo',
    name: '董卓',
    group: 'warlord',
    phaseId: 'turmoil-warlords',
    years: '139？—192年',
    title: '相国 · 西凉军阀',
    importance: 9,
    bio: '陇西临洮人。189年借何进召兵之机率凉州铁骑入洛阳，废少帝、立献帝，纵兵劫掠；190年面对关东联军焚毁洛阳并强迫挟天子西迁长安，192年被吕布刺杀。',
    impact: '以赤裸的边疆军事暴力摧毁了东汉百年都城洛阳与礼制权威，正式揭开东汉末年军阀大混战序幕。'
  },
  {
    id: 'yuan-shao',
    name: '袁绍',
    group: 'warlord',
    phaseId: 'turmoil-warlords',
    years: '154？—202年',
    title: '大将军 · 关东盟主',
    importance: 8,
    bio: '汝南袁氏“四世三公”门阀子弟。189年主导诛杀洛阳宦官两千余人，190年任讨董联军盟主；随后兼并冀、青、幽、并四州成北方最强军阀，200年官渡之战惨败于曹操。',
    impact: '代表东汉顶级世家大族向军事割据集团的转化，官渡战败使其门阀军事霸权让位于曹操。'
  },
  {
    id: 'cao-cao',
    name: '曹操',
    group: 'warlord',
    phaseId: 'turmoil-warlords',
    years: '155—220年',
    title: '东汉丞相 · 魏武帝',
    importance: 10,
    bio: '沛国谯县人，中常侍曹腾养孙。196年迎献帝都许“奉天子以令不臣”，推行屯田、唯才是举；200年官渡破袁绍统一北方，208年赤壁败于孙刘联军，奠定三分雏形。',
    impact: '以法家务实机制整合北方士族与军阀资源，重塑了北中国社会秩序，为曹魏代汉奠定全部基础。'
  },
  {
    id: 'liu-bei',
    name: '刘备',
    group: 'warlord',
    phaseId: 'turmoil-warlords',
    years: '161—223年',
    title: '左将军 / 汉中王',
    importance: 8,
    bio: '中山靖王之后，起兵平黄巾。历经颠沛后三顾茅庐得诸葛亮，208年联吴破曹于赤壁，继取荆、益二州，在曹丕代汉后称帝续汉统（蜀汉）。',
    impact: '以“兴复汉室”旗号聚拢流散士人与西南豪强，塑造了三国鼎立的西南一极。'
  },
  {
    id: 'sun-quan',
    name: '孙权',
    group: 'warlord',
    phaseId: 'turmoil-warlords',
    years: '182—252年',
    title: '讨虏将军 / 吴大帝',
    importance: 8,
    bio: '孙坚次子、孙策之弟。承兄业与江东大族（张昭、周瑜、顾雍、陆逊等）共治江表，208年联合刘备于赤壁大败曹操，稳固东南半壁江山。',
    impact: '成功将江东本土士族与淮泗军事集团融为一体，确立长江中下游长期割据政权。'
  },
  {
    id: 'cao-pi',
    name: '曹丕',
    group: 'warlord',
    phaseId: 'turmoil-warlords',
    years: '187—226年',
    title: '魏王 → 魏文帝',
    importance: 8,
    bio: '曹操次子。220年嗣魏王位，采纳陈群“九品中正制”争取世家大族支持；同年十月迫使汉献帝禅让，建曹魏，正式终结东汉王朝。',
    impact: '以“禅让”礼制完成改朝换代，九品官人法开启了魏晋南北朝数百年门阀士族政治。'
  }
];

export const RELATIONS = [
  // 光武—明—章早期脉络
  { source: 'liu-xiu', target: 'yin-lihua', type: 'kinship', label: '原配夫妻 / 复立皇后' },
  { source: 'liu-xiu', target: 'guo-shengtong', type: 'kinship', label: '政治联姻 / 废后' },
  { source: 'liu-xiu', target: 'deng-yu', type: 'monarch_minister', label: '云台首功 · 托付政事' },
  { source: 'liu-xiu', target: 'wu-han', type: 'monarch_minister', label: '平定河北与巴蜀主将' },
  { source: 'liu-xiu', target: 'liu-zhuang', type: 'kinship', label: '父子（改立太子）' },
  { source: 'yin-lihua', target: 'liu-zhuang', type: 'kinship', label: '生母' },
  { source: 'liu-zhuang', target: 'empress-ma', type: 'kinship', label: '夫妻（抑外戚典范）' },
  { source: 'liu-zhuang', target: 'dou-gu', type: 'monarch_minister', label: '遣北击匈奴' },
  { source: 'dou-gu', target: 'ban-chao', type: 'ally', label: '举荐任使西域' },
  { source: 'liu-zhuang', target: 'liu-da', type: 'kinship', label: '父子（明章继统）' },
  { source: 'empress-ma', target: 'liu-da', type: 'kinship', label: '养母（视如己出）' },
  { source: 'liu-da', target: 'ban-chao', type: 'monarch_minister', label: '授西域都护' },

  // 章和至安顺：戚宦交替
  { source: 'liu-da', target: 'empress-dou', type: 'kinship', label: '夫妻' },
  { source: 'empress-dou', target: 'dou-xian', type: 'consort_tie', label: '兄妹（临朝重用）' },
  { source: 'liu-da', target: 'liu-zhao', type: 'kinship', label: '父子' },
  { source: 'empress-dou', target: 'liu-zhao', type: 'consort_tie', label: '养母临朝称制' },
  { source: 'liu-zhao', target: 'dou-xian', type: 'rival', label: '永元四年密谋诛杀' },
  { source: 'liu-zhao', target: 'zheng-zhong', type: 'ally', label: '联手诛窦宪（封鄼乡侯）' },
  { source: 'zheng-zhong', target: 'dou-xian', type: 'rival', label: '宫廷政变剪除' },
  { source: 'liu-zhao', target: 'cai-lun', type: 'monarch_minister', label: '监作御器 / 献蔡侯纸' },
  { source: 'liu-zhao', target: 'empress-deng', type: 'kinship', label: '夫妻（和熹皇后）' },
  { source: 'deng-yu', target: 'empress-deng', type: 'kinship', label: '祖孙' },
  { source: 'empress-deng', target: 'deng-zhi', type: 'consort_tie', label: '兄妹（共同辅政）' },
  { source: 'empress-deng', target: 'liu-hu', type: 'consort_tie', label: '迎立安帝并临朝十六年' },
  { source: 'liu-hu', target: 'deng-zhi', type: 'rival', label: '亲政后逼死邓氏一门' },
  { source: 'deng-zhi', target: 'yang-zhen', type: 'ally', label: '举荐入朝' },
  { source: 'liu-hu', target: 'empress-yan', type: 'kinship', label: '夫妻' },
  { source: 'liu-hu', target: 'yang-zhen', type: 'rival', label: '直谏乳母宦官遭逼死' },
  { source: 'liu-hu', target: 'liu-bao', type: 'kinship', label: '父子（曾废为济阴王）' },
  { source: 'empress-yan', target: 'liu-bao', type: 'rival', label: '废太子并阻其继位' },
  { source: 'sun-cheng', target: 'empress-yan', type: 'rival', label: '十九侯政变诛阎氏' },
  { source: 'sun-cheng', target: 'liu-bao', type: 'ally', label: '政变迎立顺帝' },

  // 顺冲质桓：梁氏巅峰与五侯诛梁
  { source: 'liu-bao', target: 'zhang-heng', type: 'monarch_minister', label: '任太史令造地动仪' },
  { source: 'liu-bao', target: 'empress-liang', type: 'kinship', label: '夫妻' },
  { source: 'empress-liang', target: 'liang-ji', type: 'consort_tie', label: '兄妹（共掌冲质桓三朝）' },
  { source: 'liang-ji', target: 'liu-zuan', type: 'rival', label: '忌“跋扈将军”毒杀质帝' },
  { source: 'liang-ji', target: 'li-gu', type: 'rival', label: '争立清河王不成遭杀害' },
  { source: 'liang-ji', target: 'liu-zhi', type: 'consort_tie', label: '迎立妹婿桓帝并专政十三年' },
  { source: 'liu-zhi', target: 'liang-ji', type: 'rival', label: '延熹二年厕所密谋诛梁氏' },
  { source: 'liu-zhi', target: 'shan-chao', type: 'ally', label: '联手诛梁冀（封五侯）' },
  { source: 'shan-chao', target: 'liang-ji', type: 'rival', label: '领兵围府铲除梁氏' },
  { source: 'liu-zhi', target: 'empress-dou-miao', type: 'kinship', label: '夫妻' },

  // 党锢与桓灵崩坏
  { source: 'liu-zhi', target: 'li-ying', type: 'rival', label: '首次党锢禁锢名士' },
  { source: 'chen-fan', target: 'li-ying', type: 'ally', label: '清流同道 · 共抗阉竖' },
  { source: 'chen-fan', target: 'shan-chao', type: 'rival', label: '弹劾五侯及宦官党羽' },
  { source: 'empress-dou-miao', target: 'dou-wu', type: 'kinship', label: '父女（共迎立灵帝）' },
  { source: 'dou-wu', target: 'liu-hong', type: 'consort_tie', label: '迎立解渎亭侯入继' },
  { source: 'dou-wu', target: 'chen-fan', type: 'ally', label: '外戚与清流结盟谋诛宦官' },
  { source: 'cao-jie', target: 'dou-wu', type: 'rival', label: '168年九月政变杀窦武' },
  { source: 'cao-jie', target: 'chen-fan', type: 'rival', label: '九月政变杀陈蕃并兴党锢' },
  { source: 'cao-jie', target: 'li-ying', type: 'rival', label: '169年第二次党锢杀李膺' },
  { source: 'liu-hong', target: 'zhang-rang', type: 'monarch_minister', label: '极端宠信（称“阿父”）' },
  { source: 'liu-hong', target: 'empress-he', type: 'kinship', label: '夫妻' },
  { source: 'liu-hong', target: 'huangfu-song', type: 'monarch_minister', label: '遣将平定黄巾主力' },
  { source: 'huangfu-song', target: 'zhang-jue', type: 'rival', label: '184年广宗大破黄巾军' },

  // 汉末倾覆与三国开启
  { source: 'empress-he', target: 'he-jin', type: 'consort_tie', label: '兄妹（共同迎立少帝）' },
  { source: 'liu-hong', target: 'liu-bian', type: 'kinship', label: '父子' },
  { source: 'liu-hong', target: 'liu-xie', type: 'kinship', label: '父子' },
  { source: 'he-jin', target: 'yuan-shao', type: 'ally', label: '密谋尽诛十常侍' },
  { source: 'he-jin', target: 'zhang-rang', type: 'rival', label: '被诱入宫刺杀' },
  { source: 'yuan-shao', target: 'zhang-rang', type: 'rival', label: '领兵屠尽洛阳宦官' },
  { source: 'he-jin', target: 'dong-zhuo', type: 'consort_tie', label: '失策外召边军入京' },
  { source: 'dong-zhuo', target: 'liu-bian', type: 'rival', label: '废为弘农王并鸩杀' },
  { source: 'dong-zhuo', target: 'liu-xie', type: 'rival', label: '拥立傀儡并挟迁长安' },
  { source: 'yuan-shao', target: 'dong-zhuo', type: 'rival', label: '任关东讨董盟主' },
  { source: 'wang-yun', target: 'dong-zhuo', type: 'rival', label: '初平三年策动吕布诛董' },
  { source: 'cao-cao', target: 'liu-xie', type: 'monarch_minister', label: '196年迎都许（挟天子以令不臣）' },
  { source: 'xun-yu', target: 'cao-cao', type: 'ally', label: '献策迎帝 · 后因魏公之议决裂' },
  { source: 'xun-yu', target: 'liu-xie', type: 'monarch_minister', label: '侍中守汉室法统' },
  { source: 'cao-cao', target: 'yuan-shao', type: 'rival', label: '200年官渡之战决胜北方' },
  { source: 'liu-bei', target: 'sun-quan', type: 'ally', label: '208年孙刘联盟赤壁拒曹' },
  { source: 'cao-cao', target: 'sun-quan', type: 'rival', label: '赤壁之战南北对峙' },
  { source: 'cao-cao', target: 'liu-bei', type: 'rival', label: '争雄中原与汉中' },
  { source: 'cao-cao', target: 'cao-pi', type: 'kinship', label: '父子（奠基曹魏）' },
  { source: 'cao-pi', target: 'liu-xie', type: 'rival', label: '220年受禅代汉' }
];
