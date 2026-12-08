/**
 * 东汉五股政治势力消长时序数据集（公元25年—220年）
 * 数值代表朝廷及全国实际政治主导权占比（各项之和为100，用于反映结构性权力转移）
 * 势力维度：皇权、外戚、宦官、士族/清流、地方豪强与军阀
 */

export const POWER_FORCES = [
  {
    key: 'imperial',
    name: '皇权',
    shortDesc: '天子与尚书台直属集权',
    colorLight: '#A63429',
    colorDark: '#C94A3E',
    arcSummary: '自建武至章和高度稳固，和帝亲政昙花一现，此后因幼帝频出而长期虚化，建安以后彻底沦为符号。'
  },
  {
    key: 'consorts',
    name: '外戚',
    shortDesc: '窦、邓、阎、梁、窦、何六大外戚',
    colorLight: '#B38A4C',
    colorDark: '#D4AF6A',
    arcSummary: '伴随太后临朝而六度起落：明德马后克己自抑，窦宪、邓骘、阎显、梁冀相继执柄，何进召董卓而同归于尽。'
  },
  {
    key: 'eunuchs',
    name: '宦官',
    shortDesc: '郑众封侯→十九侯→五侯→十常侍',
    colorLight: '#5B4B6B',
    colorDark: '#8A76A0',
    arcSummary: '初为皇帝制衡外戚的工具，自郑众封侯、孙程拥立顺帝而制度化，桓灵朝达至巅峰，189年被袁绍屠戮殆尽。'
  },
  {
    key: 'gentry',
    name: '士族 / 清流',
    shortDesc: '经学世家、太学生与名士清议',
    colorLight: '#2B5B6C',
    colorDark: '#4A8B9C',
    arcSummary: '在察举制与太学兴盛中形成声望网络，桓灵时以“清议”抗衡宦官，遭两次党锢重创后，最终转而依附地方州牧与曹魏。'
  },
  {
    key: 'warlords',
    name: '地方豪强与军阀',
    shortDesc: '庄园大姓、边镇将领与州牧群雄',
    colorLight: '#6B705C',
    colorDark: '#8C947D',
    arcSummary: '自度田妥协后在乡里积聚宗族坞堡与部曲；中平五年州牧改制赋予合法军政财权，黄巾乱后迅速膨胀并终结汉室。'
  }
];

export const POWER_TIMELINE = [
  {
    year: 25,
    label: '25年 · 建武定鼎',
    emperorId: 'liu-xiu',
    imperial: 56,
    consorts: 6,
    eunuchs: 2,
    gentry: 16,
    warlords: 20,
    headline: '退功臣、事归台阁，皇权强势重建',
    analysis: '光武帝借南阳、河北豪强力量平定群雄，随即“退功臣而进文吏”，以尚书台收归相权，皇权稳居主导。',
    keyEventId: 'ev-kunyang-luoyang'
  },
  {
    year: 39,
    label: '39年 · 度田妥协',
    emperorId: 'liu-xiu',
    imperial: 52,
    consorts: 7,
    eunuchs: 2,
    gentry: 17,
    warlords: 22,
    headline: '核查田亩遇阻，豪强庄园获得合法空间',
    analysis: '度田触动大姓与功臣根本利益，引发郡国反抗。光武帝妥协后，地方豪强兼并土地与蓄养宗族依附人口成为帝国底色。',
    keyEventId: 'ev-dutian'
  },
  {
    year: 57,
    label: '57年 · 明帝初立',
    emperorId: 'liu-zhuang',
    imperial: 58,
    consorts: 5,
    eunuchs: 3,
    gentry: 18,
    warlords: 16,
    headline: '明帝严明察吏，外戚阴马皆被抑制',
    analysis: '明帝与马皇后严束外戚不得封侯预政，皇权与儒学官僚系统配合严密，迎来东汉治理最严整的时期。',
    keyEventId: 'ev-mingzhang'
  },
  {
    year: 79,
    label: '79年 · 白虎观会议',
    emperorId: 'liu-da',
    imperial: 50,
    consorts: 13,
    eunuchs: 3,
    gentry: 20,
    warlords: 14,
    headline: '皇权借经学大一统整合士族，然窦氏萌芽',
    analysis: '章帝亲临白虎观裁决经义，士大夫经学世家地位稳固；同时章帝信任窦皇后兄长窦宪，外戚开始进入中枢。',
    keyEventId: 'ev-mingzhang'
  },
  {
    year: 89,
    label: '89年 · 窦氏专政',
    emperorId: 'liu-zhao',
    imperial: 16,
    consorts: 44,
    eunuchs: 6,
    gentry: 18,
    warlords: 16,
    headline: '和帝幼冲，窦太后临朝、窦宪燕然勒功',
    analysis: '九岁幼帝登基，窦太后称制，窦宪兄弟总揽军政大权，外戚第一次形成压倒皇权的垄断性势力。',
    keyEventId: 'ev-banchao-douxian'
  },
  {
    year: 92,
    label: '92年 · 和帝诛窦',
    emperorId: 'liu-zhao',
    imperial: 42,
    consorts: 10,
    eunuchs: 16,
    gentry: 18,
    warlords: 14,
    headline: '联手郑众诛灭窦氏，宦官首次封侯干政',
    analysis: '十四岁的和帝无法倚靠朝堂外臣，遂借内廷宦官郑众清君侧。皇权短暂复兴，但宦官从此成为合法政治博弈方。',
    keyEventId: 'ev-banchao-douxian'
  },
  {
    year: 106,
    label: '106年 · 邓绥临朝',
    emperorId: 'liu-hu',
    imperial: 12,
    consorts: 42,
    eunuchs: 14,
    gentry: 17,
    warlords: 15,
    headline: '百日殇帝崩，邓太后迎立安帝并执政十五年',
    analysis: '邓绥虽属外戚，却能抑退兄弟邓骘贪求、任用名士赈济永初水旱与羌乱，展现东汉罕见的稳定摄政局面。',
    keyEventId: 'ev-deng-regency'
  },
  {
    year: 121,
    label: '121年 · 邓氏覆灭',
    emperorId: 'liu-hu',
    imperial: 24,
    consorts: 28,
    eunuchs: 20,
    gentry: 14,
    warlords: 14,
    headline: '安帝亲政诛邓氏，乳母宦官与阎氏崛起',
    analysis: '安帝不满长期受制于邓太后，亲政后联合江京等宦官与乳母王圣迫害邓氏，随即又被阎皇后兄长阎显架空。',
    keyEventId: 'ev-deng-regency'
  },
  {
    year: 125,
    label: '125年 · 十九侯拥立',
    emperorId: 'liu-bao',
    imperial: 20,
    consorts: 18,
    eunuchs: 32,
    gentry: 16,
    warlords: 14,
    headline: '孙程等十九宦官诛阎立顺帝，内廷首度定策',
    analysis: '前少帝病逝后，宦官集团首次主动发动政变决定皇位归属，并获准养子袭爵，宦官势力彻底制度化。',
    keyEventId: 'ev-liangji-eunuchs'
  },
  {
    year: 146,
    label: '146年 · 梁冀专横',
    emperorId: 'liu-zuan',
    imperial: 8,
    consorts: 50,
    eunuchs: 14,
    gentry: 14,
    warlords: 14,
    headline: '毒杀质帝、迎立桓帝，外戚专权达于极点',
    analysis: '梁冀先后掌控冲、质、桓三朝达二十年，公然弑君并杀害李固、杜乔等重臣，士大夫对其深恶痛绝。',
    keyEventId: 'ev-liangji-eunuchs'
  },
  {
    year: 159,
    label: '159年 · 五侯诛梁',
    emperorId: 'liu-zhi',
    imperial: 24,
    consorts: 8,
    eunuchs: 40,
    gentry: 15,
    warlords: 13,
    headline: '桓帝厕所密谋，单超五侯取代梁氏执掌朝纲',
    analysis: '桓帝再演“借宦官倒外戚”旧戏。梁氏虽灭，单超等“五侯”暴敛无度，外戚专权转向宦官全面专权。',
    keyEventId: 'ev-liangji-eunuchs'
  },
  {
    year: 169,
    label: '169年 · 第二次党锢',
    emperorId: 'liu-hong',
    imperial: 14,
    consorts: 8,
    eunuchs: 44,
    gentry: 18,
    warlords: 16,
    headline: '窦武陈蕃败死，清流士人遭血腥禁锢',
    analysis: '窦武联合陈蕃试图彻底清剿宦官失败反被诛，曹节、王甫大兴党锢，“天下名贤”非死即贬，士林与皇室纽带断裂。',
    keyEventId: 'ev-danggu'
  },
  {
    year: 178,
    label: '178年 · 卖官鬻爵',
    emperorId: 'liu-hong',
    imperial: 12,
    consorts: 10,
    eunuchs: 46,
    gentry: 12,
    warlords: 20,
    headline: '灵帝开西园卖官，“十常侍”把持朝政',
    analysis: '国家公器沦为明码标价的商品，买官者赴任后大肆搜刮百姓还债，直接催化民间大规模起义。',
    keyEventId: 'ev-hongdu-maiguan'
  },
  {
    year: 184,
    label: '184年 · 黄巾大起义',
    emperorId: 'liu-hong',
    imperial: 10,
    consorts: 12,
    eunuchs: 32,
    gentry: 16,
    warlords: 30,
    headline: '太平道三十六方并发，地方宗族武装兴起',
    analysis: '朝廷被迫解党锢、依仗地方豪强宗室自募义军镇压起义（如曹操、刘备、孙坚），地方武力正式走上台前。',
    keyEventId: 'ev-yellow-turban'
  },
  {
    year: 188,
    label: '188年 · 州牧改制',
    emperorId: 'liu-hong',
    imperial: 8,
    consorts: 14,
    eunuchs: 24,
    gentry: 16,
    warlords: 38,
    headline: '改刺史为州牧，军政财权下移州郡',
    analysis: '采刘焉建议派宗室重臣出任州牧统领一州军政，本意镇乱，实则制造出刘表、刘璋、袁绍等割据诸侯。',
    keyEventId: 'ev-yellow-turban'
  },
  {
    year: 189,
    label: '189年 · 洛阳剧变',
    emperorId: 'liu-bian',
    imperial: 4,
    consorts: 14,
    eunuchs: 4,
    gentry: 18,
    warlords: 60,
    headline: '何进遇刺、尽诛宦官、董卓入京废少帝',
    analysis: '外戚与宦官两败俱伤同归于尽，西凉边将董卓率军入洛阳废立天子，延续百年的戚宦博弈被军事强权彻底终结。',
    keyEventId: 'ev-ten-attendants-dong'
  },
  {
    year: 196,
    label: '196年 · 迎帝都许',
    emperorId: 'liu-xie',
    imperial: 4,
    consorts: 2,
    eunuchs: 0,
    gentry: 22,
    warlords: 72,
    headline: '曹操奉天子以令不臣，颍川士族归附曹营',
    analysis: '献帝流离长安洛阳后归于许都，大权尽归曹操；荀彧、郭嘉等士族名士转向曹氏谋划霸业。',
    keyEventId: 'ev-changan-xuchang'
  },
  {
    year: 208,
    label: '208年 · 赤壁鼎立',
    emperorId: 'liu-xie',
    imperial: 2,
    consorts: 2,
    eunuchs: 0,
    gentry: 22,
    warlords: 74,
    headline: '官渡定北、赤壁南折，三分天下大势已定',
    analysis: '北方曹操统一中原并设魏公魏王，江东孙权与荆益刘备抗衡南国，东汉皇室仅存空名。',
    keyEventId: 'ev-guandu-chibi'
  },
  {
    year: 220,
    label: '220年 · 曹丕代汉',
    emperorId: 'liu-xie',
    imperial: 0,
    consorts: 0,
    eunuchs: 0,
    gentry: 24,
    warlords: 76,
    headline: '魏代汉兴，士族九品官人法开启门阀时代',
    analysis: '汉献帝禅让于曹丕，陈群制九品中正制整合士族与强权政治，东汉一百九十五年国祚终结。',
    keyEventId: 'ev-caopi-abdication'
  }
];
