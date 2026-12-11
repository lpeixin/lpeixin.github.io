(function (global) {
  'use strict';

  var SongData = (global.SongData = global.SongData || {});

  SongData.XIXIA_EMPERORS = [
    {
      id: 'xixia-jingzong',
      order: 1,
      regime: 'xixia',
      dynasty: 'xixia',
      dynastyLabel: '西夏（党项）',
      ethnicity: '党项羌（嵬名氏 / 李氏）',
      capital: '兴庆府（今宁夏银川）',
      templeName: '夏景宗',
      personalName: '李元昊',
      pinyinHint: '党项名 嵬名曩霄',
      reignStart: 1038,
      reignEnd: 1048,
      reignYears: 10,
      birthYear: 1003,
      deathYear: 1048,
      lifespan: 45,
      eraNames: ['显道 (1032–1034)', '开运 (1034)', '广运 (1034–1036)', '大庆 (1036–1038)', '天授礼法延祚 (1038–1048)'],
      successionMethod: '承袭夏王爵位后自立称帝建国（大白高国）',
      successionCategory: '开国建统',
      systemTags: ['创制西夏文', '颁布秃发令', '番汉官制', '十二监军司兵制'],
      songRelationSummary: '1038年公然脱离北宋称帝，1040–1042年在三川口、好水川、定川寨连续三败宋军；后因耗竭与北宋订立「庆历和议」，名义向宋称臣换取岁赐银绢茶25.5万与边市贸易。',
      keywords: ['建立大夏', '创制西夏文', '三战败宋', '庆历和议', '河曲败辽'],
      lineage: '西夏开国皇帝（李德明长子）',
      achievements: [
        '1038年十月筑坛受册称「大夏国皇帝」，定都兴庆府，建立横跨宁夏、甘青与河套的西夏政权。',
        '命野利仁荣创制西夏文字（繁复严整的表意方块字），立番学、汉学并设立中书、枢密等番汉官制，推行「秃发令」强化民族认同。',
        '在宋夏战场连败宋军、又于1044年河曲之战大破辽兴宗十万大军，正式奠定宋、辽、夏三足鼎立格局。'
      ],
      flaws: [
        '后期嗜酒猜忌、大杀功臣（冤杀岳父野利旺荣及名将野利遇乞），甚至强夺太子宁令哥之妻没藏氏为妃，终在1048年正月被儿子宁令哥削鼻刺杀而死。'
      ],
      evaluation:
        '雄才大略而刚愎残暴的帝国缔造者，兼具军事天才与文化创制气魄，可惜晚年荒淫失德酿成宫廷弑父血案，使西夏陷入母党外戚专政乱局。',
      events: [
        {
          id: 'ev-1038-xixia-found',
          year: 1038,
          title: '李元昊称帝建立西夏',
          type: '王朝转折',
          isTurningPoint: true,
          regimePair: ['西夏', '宋'],
          summary: '李元昊于兴庆府登基改元「天授礼法延祚」，上表北宋要求承认大夏皇号，北宋削其官爵发兵讨伐。',
          detail: '此前他已颁秃发令、制西夏文、置十二监军司，完成从藩镇向独立帝国的转型。'
        },
        {
          id: 'ev-1040-sanchuankou',
          year: 1040,
          title: '三川口、好水川、定川寨三败宋军',
          type: '军事外交',
          isTurningPoint: false,
          regimePair: ['宋', '西夏'],
          summary: '1040–1042年李元昊凭借诱敌伏击战法接连重创刘平、任福、葛怀敏三路宋军，震动汴京。',
          detail: '战事迫使宋仁宗起用范仲淹、韩琦整顿西北防务并推行「庆历新政」。'
        },
        {
          id: 'ev-1044-xixia-qingli',
          year: 1044,
          title: '庆历和议与河曲破辽',
          type: '王朝转折',
          isTurningPoint: true,
          regimePair: ['宋', '西夏', '辽'],
          summary: '同年夏与宋达成「庆历和议」名义称臣换岁赐，十月又在河曲坚壁清野大败辽兴宗亲征军。',
          detail: '一战一和之间，西夏在宋辽夹缝中确立起稳固的强国地位。'
        }
      ]
    },
    {
      id: 'xixia-yizong',
      order: 2,
      regime: 'xixia',
      dynasty: 'xixia',
      dynastyLabel: '西夏（党项）',
      ethnicity: '党项羌（嵬名氏）',
      capital: '兴庆府',
      templeName: '夏毅宗',
      personalName: '李谅祚',
      pinyinHint: '祚 zuò',
      reignStart: 1048,
      reignEnd: 1067,
      reignYears: 19,
      birthYear: 1047,
      deathYear: 1067,
      lifespan: 20,
      eraNames: ['延嗣宁国 (1049)', '天祐垂圣 (1050–1052)', '福圣承道 (1053–1056)', '奲都 (1057–1062)', '拱化 (1063–1067)'],
      successionMethod: '幼主继位、母后没藏氏及外戚没藏讹庞专政',
      successionCategory: '父死子继·外戚专政',
      systemTags: ['没藏氏专权', '汉仪改革', '向宋求书建汉学'],
      songRelationSummary: '前期依托庆历和议与宋保持通好；亲政后力图突破没藏外戚并向宋求赐《九经》汉典，但在1066年发兵攻宋大顺城中箭受伤，不久病卒。',
      keywords: ['一岁登基', '没藏氏专权', '诛杀没藏讹庞', '行汉礼求汉书'],
      lineage: '景宗李元昊幼子（生母没藏太后）',
      achievements: [
        '十四岁亲政后联合大梁氏果断诛杀专横跋扈的舅父国相没藏讹庞，收回皇权。',
        '废除部分游牧旧俗，改用汉官礼仪并多次遣使向宋朝请求《九经》《唐史》及儒学典籍，促进党项汉化。'
      ],
      flaws: [
        '亲政后急于对外炫耀武力，频繁挑起宋夏边界冲突，1066年亲攻宋大顺城（今甘肃庆城）战败中矢，年仅二十岁英年早逝。'
      ],
      evaluation:
        '少年英主，能忍辱蛰伏除掉外戚没藏讹庞并推崇汉文化，惜乎好大喜功、壮年骤逝，又把幼子置于梁氏外戚掌心。',
      events: [
        {
          id: 'ev-1061-mozang',
          year: 1061,
          title: '诛杀没藏讹庞，行汉仪',
          type: '政治变法',
          isTurningPoint: false,
          regimePair: ['西夏', '宋'],
          summary: '毅宗忍辱诛除舅父权臣没藏讹庞，并宣布「改用汉仪」，向宋求赐儒学经典与工匠。',
          detail: '西夏国家治理开始显著向中原儒家制度靠拢，但随后很快再陷梁氏外戚专权。'
        }
      ]
    },
    {
      id: 'xixia-huizong',
      order: 3,
      regime: 'xixia',
      dynasty: 'xixia',
      dynastyLabel: '西夏（党项）',
      ethnicity: '党项羌（嵬名氏）',
      capital: '兴庆府',
      templeName: '夏惠宗',
      personalName: '李秉常',
      pinyinHint: '',
      reignStart: 1067,
      reignEnd: 1086,
      reignYears: 19,
      birthYear: 1061,
      deathYear: 1086,
      lifespan: 25,
      eraNames: ['乾道 (1067–1068)', '天赐礼盛国庆 (1069–1074)', '大安 (1075–1085)', '天安礼定 (1086)'],
      successionMethod: '幼年继位、生母大梁太后及舅父梁乙埋专政',
      successionCategory: '父死子继·太后垂帘',
      systemTags: ['梁氏外戚专政', '诱敌坚壁清野', '抵御宋神宗五路伐夏'],
      songRelationSummary: '在位恰逢宋神宗熙宁至元丰年间，先遭王韶熙河开边威慑，1081–1082年又遭宋朝「五路伐夏」；母党大梁太后采取「坚壁清野、断宋粮道」战略并在永乐城之战大破宋军二十万众。',
      keywords: ['大梁太后专政', '汉礼番礼之争', '灵州拒宋', '永乐城大捷'],
      lineage: '夏毅宗长子',
      achievements: [
        '在梁太后主导的「反五路伐夏」与1082年永乐城之战中成功粉碎北宋灭夏企图，保住西夏立国根基。'
      ],
      flaws: [
        '惠宗本人倾向重用汉人礼法与宋修好，却遭崇尚党项旧俗的生母大梁太后及舅父梁乙埋囚禁幽闭；郁郁不得志，1086年年仅25岁崩逝。'
      ],
      evaluation:
        '生在母党强权阴影下的悲情君主，个人倾心汉化而身陷囹圄；然梁氏在军事上坚壁清野抗击宋军确使西夏转危为安。',
      events: [
        {
          id: 'ev-1081-wulu',
          year: 1081,
          title: '大梁太后破宋「五路伐夏」与永乐城大捷',
          type: '军事外交',
          isTurningPoint: true,
          regimePair: ['宋', '西夏'],
          summary: '宋神宗发五路大军攻夏，大梁太后采纳仁多保忠建议放宋军深入兴庆府外围再绝其粮道，次年又攻陷永乐城全歼宋军。',
          detail: '永乐城惨败重创北宋国势，西夏自此稳住阵脚。'
        }
      ]
    },
    {
      id: 'xixia-chongzong',
      order: 4,
      regime: 'xixia',
      dynasty: 'xixia',
      dynastyLabel: '西夏（党项）',
      ethnicity: '党项羌（嵬名氏）',
      capital: '兴庆府',
      templeName: '夏崇宗',
      personalName: '李乾顺',
      pinyinHint: '',
      reignStart: 1086,
      reignEnd: 1139,
      reignYears: 53,
      birthYear: 1083,
      deathYear: 1139,
      lifespan: 56,
      eraNames: ['天仪治平 (1086–1089)', '天祐民安 (1090–1097)', '永安 (1098–1100)', '贞观 (1101–1113)', '雍宁 (1114–1118)', '元德 (1119–1127)', '正德 (1127–1134)', '大德 (1135–1139)'],
      successionMethod: '三岁继位、小梁太后专政；1099年辽助诛梁氏后亲政',
      successionCategory: '父死子继·太后垂帘',
      systemTags: ['摆脱母党干政', '由联辽抗宋转联金灭辽', '尊儒兴学'],
      songRelationSummary: '在位53年经历北宋哲宗平夏城大捷、徽宗童贯筑城逼迫；敏锐捕捉金朝兴起之机，1124年背辽向金称臣，助金牵制宋并趁靖康前后夺取宋朝天德、云内及河西重镇。',
      keywords: ['小梁太后', '平夏城之败', '摆脱外戚', '背辽附金', '抢占宋地'],
      lineage: '夏惠宗长子',
      achievements: [
        '1099年借辽道宗遣使毒杀专权的小梁太后，彻底结束西夏长达半个世纪的外戚干政时代。',
        '重振儒学太学、修整农田水利、轻徭薄赋，使经历平夏城战败的西夏迅速恢复元气。',
        '极具外交眼光：先联辽制宋，1124年果断转附强金，趁金灭北宋之际掠占横山、湟水及关陕部分故地，实现西夏疆域最大拓展。'
      ],
      flaws: [
        '亲政早期对宋哲宗筑平夏城、徽宗朝熙河军压境一度被动丧地，被迫遣使谢罪。'
      ],
      evaluation:
        '西夏中兴关键雄主，审时度势、内除母党外戚、外借强金拓土，顺利将西夏从外戚动荡与宋军压迫中带入百年盛世前夜。',
      events: [
        {
          id: 'ev-1099-lianghou',
          year: 1099,
          title: '小梁太后暴卒，崇宗亲政',
          type: '政治变法',
          isTurningPoint: false,
          regimePair: ['西夏', '辽'],
          summary: '宋夏平夏城大败后，崇宗借辽使毒杀挟持朝政的小梁太后，彻底廓清长达五十年的母党外戚专政。',
          detail: '西夏皇室皇权自此稳固集中，开启文治改革。'
        },
        {
          id: 'ev-1124-liaojin',
          year: 1124,
          title: '西夏叛辽附金，乘机拓土关陕',
          type: '王朝转折',
          isTurningPoint: true,
          regimePair: ['西夏', '金', '辽', '宋'],
          summary: '见辽大势已去，李乾顺于1124年向金太宗称臣受封，并在随后宋金战争中乘虚攻占宋朝西安州、乐州及河湟要地。',
          detail: '西夏与金朝维持了近九十年的宗藩和好关系，进入长期和平时期。'
        }
      ]
    },
    {
      id: 'xixia-renzong',
      order: 5,
      regime: 'xixia',
      dynasty: 'xixia',
      dynastyLabel: '西夏（党项）',
      ethnicity: '党项羌（嵬名氏）',
      capital: '兴庆府（改称中兴府）',
      templeName: '夏仁宗',
      personalName: '李仁孝',
      pinyinHint: '',
      reignStart: 1139,
      reignEnd: 1193,
      reignYears: 54,
      birthYear: 1124,
      deathYear: 1193,
      lifespan: 69,
      eraNames: ['大庆 (1139–1143)', '人庆 (1144–1148)', '天盛 (1149–1169)', '乾祐 (1170–1193)'],
      successionMethod: '父死子继（崇宗长子）',
      successionCategory: '父死子继',
      systemTags: ['天盛改旧新定律令', '尊孔立科举', '刻译藏传与汉文佛经', '除权相任得敬'],
      songRelationSummary: '在位54年与南宋高宗、孝宗几乎同步盛世，因地理被金隔绝，宋夏不再接壤，双方仅维持使节往来；仁孝在位时期金夏和平，促成西夏「天盛—乾祐」极盛时代。',
      keywords: ['天盛盛世', '《天盛律令》', '智勇除任得敬', '尊孔科举', '黑水城文化'],
      lineage: '夏崇宗长子（西夏在位最长之君）',
      achievements: [
        '全面推行文教兴国：尊孔子为文宣帝，遍设州县学与「内学」，1147年首设西夏科举考试，编译《贞观政要》《论语》及巨型《番汉合时掌中珠》。',
        '颁行二十卷宏大成文法典《天盛改旧新定律令》（今存最早、最完整少数民族汉文对照法典实物），精细规范行政、军事与民生。',
        '1170年果断粉碎权臣任得敬「分国自立」图谋（联金并密谋伏诛任氏），保全西夏疆土完整。'
      ],
      flaws: [
        '盛世之下贵族与寺院势力膨胀，军备长期松弛；前期曾长期纵容岳父任得敬专权近二十年，几乎酿成国土分裂。'
      ],
      evaluation:
        '比肩宋仁宗与金世宗的西夏文治之主，「天盛盛世」使党项文化、法典、佛经印刷与丝路贸易达到不可逾越的巅峰，然重文轻武亦种下日后抗蒙乏力之因。',
      events: [
        {
          id: 'ev-1149-tiansheng',
          year: 1149,
          title: '天盛盛世与《天盛改旧新定律令》',
          type: '文化科技',
          isTurningPoint: true,
          regimePair: ['西夏'],
          summary: '李仁孝颁行百余条完备的西夏文法典《天盛律令》，同时兴科举、尊儒释、译印海量西夏文典籍。',
          detail: '西夏由游牧军事强权彻底转型为礼法完备的文化大国。'
        },
        {
          id: 'ev-1170-rendejing',
          year: 1170,
          title: '诛杀权相任得敬，粉碎分国之谋',
          type: '政治变法',
          isTurningPoint: false,
          regimePair: ['西夏', '金'],
          summary: '权臣任得敬胁迫仁宗割让半壁国土求金世宗册封，遭金世宗拒绝后，仁宗密结心腹诛灭任得敬全族。',
          detail: '粉碎了西夏立国以来最危险的内部分裂危机。'
        }
      ]
    },
    {
      id: 'xixia-huanzong',
      order: 6,
      regime: 'xixia',
      dynasty: 'xixia',
      dynastyLabel: '西夏（党项）',
      ethnicity: '党项羌（嵬名氏）',
      capital: '中兴府',
      templeName: '夏桓宗',
      personalName: '李纯佑',
      pinyinHint: '',
      reignStart: 1193,
      reignEnd: 1206,
      reignYears: 13,
      birthYear: 1177,
      deathYear: 1206,
      lifespan: 29,
      eraNames: ['天庆 (1194–1206)'],
      successionMethod: '父死子继（仁宗长子）',
      successionCategory: '父死子继',
      systemTags: ['奉金守成', '蒙古初侵西夏前夜', '宗室政变被废'],
      songRelationSummary: '在位恰值南宋宁宗朝，保持对金恭顺与内部偏安，未与南宋发生战事，然1205年成吉思汗首次试探性劫掠西夏边城力吉里寨。',
      keywords: ['偏安守成', '蒙古初犯', '李安全篡位'],
      lineage: '夏仁宗长子',
      achievements: [
        '遵行先朝法度与金保持和平，任内尚无大规模内乱。'
      ],
      flaws: [
        '性格软弱无能，面对新兴蒙古铁骑1205年首次南侵束手无策，翌年即遭堂兄李安全联合罗太后发动政变废黜，不久暴卒。'
      ],
      evaluation:
        '守成暗弱之君，恰逢大漠草原风暴初起，不仅未能整军备战，反在宗室夺权政变中丢掉皇位与性命。',
      events: [
        {
          id: 'ev-1205-mongol-raid',
          year: 1205,
          title: '蒙古首次入侵西夏（力吉里寨之役）',
          type: '军事外交',
          isTurningPoint: false,
          regimePair: ['西夏'],
          summary: '铁木真统帅蒙古军首次入寇西夏河西外围，攻破力吉里寨并掠夺大量牲畜人口而去。',
          detail: '揭开了持续二十二年惨烈蒙夏战争的序幕。'
        }
      ]
    },
    {
      id: 'xixia-xiangzong',
      order: 7,
      regime: 'xixia',
      dynasty: 'xixia',
      dynastyLabel: '西夏（党项）',
      ethnicity: '党项羌（嵬名氏）',
      capital: '中兴府',
      templeName: '夏襄宗',
      personalName: '李安全',
      pinyinHint: '',
      reignStart: 1206,
      reignEnd: 1211,
      reignYears: 5,
      birthYear: 1170,
      deathYear: 1211,
      lifespan: 41,
      eraNames: ['应天 (1206–1209)', '皇建 (1210–1211)'],
      successionMethod: '宗室政变废立（仁宗弟越王李仁友之子废桓宗自立）',
      successionCategory: '宗室篡立',
      systemTags: ['背金附蒙', '中兴府水淹危机', '夏金百年盟约破裂'],
      songRelationSummary: '1207年曾遣使与南宋四川安丙试探联合抗金未果；1210年被迫向成吉思汗献女请降并调转兵锋攻金，彻底恶化夏金关系。',
      keywords: ['篡位登基', '成吉思汗三征西夏', '中兴府决河灌城', '夏金反目'],
      lineage: '崇宗之孙，越王李仁友子',
      achievements: [
        '1209年依托中兴府高墙与军民死守抵抗蒙古围城，使成吉思汗久攻不克而接受城下之盟。'
      ],
      flaws: [
        '篡夺正统致国内宗室分裂；向金朝求救遭卫绍王冷漠拒绝后怨恨反目，甘当蒙古攻金前驱，酿成「夏金互耗、两败俱伤」的战略绝境；1211年被宗室李遵顼政变废黜后忧愤而死。'
      ],
      evaluation:
        '短视自私的篡位之君，对内残害皇室团结，对外在蒙金之间失策附蒙攻金，亲手断送西北抗蒙联合阵线。',
      events: [
        {
          id: 'ev-1209-zhongxing',
          year: 1209,
          title: '成吉思汗围攻中兴府，西夏纳女请盟',
          type: '王朝转折',
          isTurningPoint: true,
          regimePair: ['西夏', '金'],
          summary: '蒙古军破克夷门兵临中兴府并引黄河水灌城，因堤坝溃决淹及蒙营，双方达成城下之盟，西夏称臣纳女并承诺出兵助蒙攻金。',
          detail: '从此西夏沦为蒙古征金战争的附庸消耗品，十年间丧师无数。'
        }
      ]
    },
    {
      id: 'xixia-shenzong',
      order: 8,
      regime: 'xixia',
      dynasty: 'xixia',
      dynastyLabel: '西夏（党项）',
      ethnicity: '党项羌（嵬名氏）',
      capital: '中兴府',
      templeName: '夏神宗',
      personalName: '李遵顼',
      pinyinHint: '顼 xū',
      reignStart: 1211,
      reignEnd: 1223,
      reignYears: 12,
      birthYear: 1163,
      deathYear: 1226,
      lifespan: 63,
      eraNames: ['光定 (1211–1223)'],
      successionMethod: '政变废立（宗室齐王李彦宗之子，中国历史上唯一科举状元出身的皇帝）',
      successionCategory: '宗室篡立',
      systemTags: ['唯一状元皇帝', '联蒙攻金十年血战', '联宋图金未果', '禅位避祸'],
      songRelationSummary: '1220年曾遣使与南宋宁宗四川宣抚使安丙商议「宋夏夹击金朝」并一度会师巩州，但因战略互信不足无功而返。',
      keywords: ['唯一状元皇帝', '攻金血耗国力', '宋夏夹攻巩州', '禅位自保'],
      lineage: '景宗七世孙（西夏皇族旁支进士第一）',
      achievements: [
        '早年于1203年高中西夏进士科状元，精通儒释典籍，是中国帝王史上唯一的状元皇帝；晚年见蒙军压力剧增主动禅位儿子以求缓和内乱。'
      ],
      flaws: [
        '不顾金朝唇亡齿寒之理，整整十余年倾举国青壮反复进攻金国秦巩、兰州等地，精锐消耗殆尽、民怨沸腾；当蒙古西征要求西夏派军随征遭拒后，招致成吉思汗毁灭性报复。'
      ],
      evaluation:
        '「以文章状元登大宝，却以战略愚行丧国本」。十余年死磕同处危境的金朝，既未能大拓关中，反令西夏沦为待宰羔羊。',
      events: [
        {
          id: 'ev-1220-songxia',
          year: 1220,
          title: '联蒙攻金与宋夏会攻巩州',
          type: '军事外交',
          isTurningPoint: false,
          regimePair: ['宋', '西夏', '金'],
          summary: '西夏在蒙古胁迫与复仇情绪下连年攻金，1220年更与南宋安丙联兵围攻金巩州，终因不克退兵。',
          detail: '夏金在亡国前夜相互流血消耗，为蒙古各个击破扫平道路。'
        }
      ]
    },
    {
      id: 'xixia-xianzong',
      order: 9,
      regime: 'xixia',
      dynasty: 'xixia',
      dynastyLabel: '西夏（党项）',
      ethnicity: '党项羌（嵬名氏）',
      capital: '中兴府',
      templeName: '夏献宗',
      personalName: '李德旺',
      pinyinHint: '',
      reignStart: 1223,
      reignEnd: 1226,
      reignYears: 3,
      birthYear: 1181,
      deathYear: 1226,
      lifespan: 45,
      eraNames: ['乾定 (1223–1226)'],
      successionMethod: '父禅子受（神宗次子受让）',
      successionCategory: '父禅子受',
      systemTags: ['弃蒙联金自救', '甘州肃州血战', '忧悸而崩'],
      songRelationSummary: '在位期间全面转向「联金抗蒙」，1225年与金哀宗正式结为兄弟之国，不再与宋交兵，全力面对蒙古大军毁灭性南征。',
      keywords: ['夏金复交抗蒙', '察罕抗战', '惊忧而崩'],
      lineage: '夏神宗次子',
      achievements: [
        '果断终止附蒙攻金的错误国策，于1225年与金哀宗消除宿怨订约共抗蒙古。'
      ],
      flaws: [
        '醒悟为时已晚：1226年成吉思汗亲统大军自西域凯旋全力灭夏，黑水城、肃州、甘州接连屠城陷落，献宗在惊恐绝望中病逝。'
      ],
      evaluation:
        '临危转向「联金抗蒙」颇具识见，但面对西域凯旋的成吉思汗十万铁骑已回天乏力，忧愤殉社稷前夜。',
      events: [
        {
          id: 'ev-1225-xiajin',
          year: 1225,
          title: '夏金复交共抗蒙古',
          type: '军事外交',
          isTurningPoint: false,
          regimePair: ['西夏', '金'],
          summary: '献宗遣使与金哀宗议和，改十余年敌对为兄弟同盟；然而数月后蒙古灭夏之役全面爆发。',
          detail: '河西走廊要塞在蒙古绝对兵力优势下逐一沦陷。'
        }
      ]
    },
    {
      id: 'xixia-modi',
      order: 10,
      regime: 'xixia',
      dynasty: 'xixia',
      dynastyLabel: '西夏（党项）',
      ethnicity: '党项羌（嵬名氏）',
      capital: '中兴府',
      templeName: '夏末帝',
      personalName: '李睍',
      pinyinHint: '睍 xiàn',
      reignStart: 1226,
      reignEnd: 1227,
      reignYears: 1,
      birthYear: 1200,
      deathYear: 1227,
      lifespan: 27,
      eraNames: ['宝义 (1226–1227)'],
      successionMethod: '叔死侄继（献宗弟清平郡王之子在危城中被拥立）',
      successionCategory: '宗室承统',
      systemTags: ['中兴府半年保卫战', '大地震瘟疫绝境', '城破献降遇害'],
      songRelationSummary: '在位仅一年余，全境陷于蒙古绝杀围困之中，无暇顾及宋事；1227年六月西夏灭亡后，蒙古遂转锋直指金国与南宋川陕防线。',
      keywords: ['孤城抗蒙', '六盘山之秘', '成吉思汗病逝', '西夏灭亡'],
      lineage: '献宗侄子（末代皇帝）',
      achievements: [
        '在灵州失陷、大地震与瘟疫肆虐的绝境下，激励中兴府军民顽强固守半年之久。'
      ],
      flaws: [
        '弹尽粮绝且地震毁城后，1227年六月听信蒙古招降赴营请降，适逢成吉思汗临终遗命杀害李睍并洗劫中兴府，西夏享国189年灭亡。'
      ],
      evaluation:
        '末世亡国之君，固守孤城半年已尽人事，终因成吉思汗遗命遭诛，党项文脉随之散落大漠黄沙。',
      events: [
        {
          id: 'ev-1227-xixia-fall',
          year: 1227,
          title: '中兴府陷落 · 西夏灭亡',
          type: '王朝转折',
          isTurningPoint: true,
          regimePair: ['西夏'],
          summary: '1227年六月李睍因饥疫地震出降被杀，同年七月成吉思汗亦病逝于六盘山；蒙军随后南下专攻金国。',
          detail: '西夏历十帝189年终结，党项遗民部分迁入中原、川滇及蒙古诸部，西夏文直至明代方渐失传。'
        }
      ]
    }
  ];

  SongData.XIXIA_PEOPLE = [
    { id: 'px-liyuanhao', name: '李元昊', title: '夏景宗', role: 'emperor', roleLabel: '皇帝', regime: 'xixia', emperorIds: ['xixia-jingzong'], emperorRef: 'xixia-jingzong', years: '1003–1048', bio: '建立西夏，创西夏文，三败宋军并迫使北宋订立庆历和议。' },
    { id: 'px-yeliyouqi', name: '野利遇乞', title: '西夏第一名将', role: 'general', roleLabel: '武将', regime: 'xixia', emperorIds: ['xixia-jingzong'], years: '？–1042', bio: '李元昊大舅哥，统帅天都山精兵，好水川、定川寨重创宋军主将，后中宋将种世衡反间计被李元昊冤杀。' },
    { id: 'px-mozangshi', name: '没藏氏', title: '宣穆惠文皇太后', role: 'empress', roleLabel: '后妃/太后', regime: 'xixia', emperorIds: ['xixia-jingzong', 'xixia-yizong'], years: '？–1056', bio: '原野利遇乞妻，李元昊夺入宫生毅宗李谅祚，毅宗即位后与其兄没藏讹庞专擅国政。' },
    { id: 'px-liliangzuo', name: '李谅祚', title: '夏毅宗', role: 'emperor', roleLabel: '皇帝', regime: 'xixia', emperorIds: ['xixia-yizong'], emperorRef: 'xixia-yizong', years: '1047–1067', bio: '一岁登基，诛除没藏讹庞并推行汉礼求书。' },
    { id: 'px-libingchang', name: '李秉常', title: '夏惠宗', role: 'emperor', roleLabel: '皇帝', regime: 'xixia', emperorIds: ['xixia-huizong'], emperorRef: 'xixia-huizong', years: '1061–1086', bio: '倾向汉化礼法却遭母党大梁太后囚禁，母党于永乐城大捷破宋。' },
    { id: 'px-dalianghou', name: '大梁太后', title: '恭肃章宪皇后', role: 'empress', roleLabel: '后妃/太后', regime: 'xixia', emperorIds: ['xixia-yizong', 'xixia-huizong'], years: '？–1085', bio: '惠宗生母，囚禁倾向汉化的惠宗，坚壁清野粉碎宋神宗五路伐夏并在永乐城大捷。' },
    { id: 'px-xiaolianghou', name: '小梁太后', title: '昭简文穆皇后', role: 'empress', roleLabel: '后妃/太后', regime: 'xixia', emperorIds: ['xixia-chongzong'], years: '？–1099', bio: '大梁太后侄女、崇宗生母，秉政期间屡次亲自督战攻宋，1099年遭辽使毒杀。' },
    { id: 'px-liqianshun', name: '李乾顺', title: '夏崇宗', role: 'emperor', roleLabel: '皇帝', regime: 'xixia', emperorIds: ['xixia-chongzong'], emperorRef: 'xixia-chongzong', years: '1083–1139', bio: '摆脱外戚专政，背辽附金拓土关陕，开创西夏百年和平根基。' },
    { id: 'px-lireniao', name: '李仁孝', title: '夏仁宗', role: 'emperor', roleLabel: '皇帝', regime: 'xixia', emperorIds: ['xixia-renzong', 'xixia-huanzong'], emperorRef: 'xixia-renzong', years: '1124–1193', bio: '开创天盛盛世，颁行《天盛律令》，兴科举、除任得敬。' },
    { id: 'px-rendejing', name: '任得敬', title: '西夏权相/楚王', role: 'villain', roleLabel: '权臣/奸臣', regime: 'xixia', emperorIds: ['xixia-renzong'], years: '？–1170', bio: '原北宋降将之后，任仁宗朝国相近二十年，阴谋分裂西夏半壁国土自立，终被仁宗伏诛。' },
    { id: 'px-lichunyou', name: '李纯佑', title: '夏桓宗', role: 'emperor', roleLabel: '皇帝', regime: 'xixia', emperorIds: ['xixia-huanzong', 'xixia-xiangzong'], emperorRef: 'xixia-huanzong', years: '1177–1206', bio: '仁宗长子，偏安守成，面对蒙古初侵束手无策后被李安全废黜。' },
    { id: 'px-lianquan', name: '李安全', title: '夏襄宗', role: 'emperor', roleLabel: '皇帝', regime: 'xixia', emperorIds: ['xixia-huanzong', 'xixia-xiangzong', 'xixia-shenzong'], emperorRef: 'xixia-xiangzong', years: '1170–1211', bio: '政变篡立后中兴府城下请盟蒙古，开启附蒙攻金时代，后被李遵顼废黜。' },
    { id: 'px-lizunxu', name: '李遵顼', title: '夏神宗', role: 'emperor', roleLabel: '皇帝', regime: 'xixia', emperorIds: ['xixia-xiangzong', 'xixia-shenzong', 'xixia-xianzong'], emperorRef: 'xixia-shenzong', years: '1163–1226', bio: '中国唯一状元皇帝，执政十年联蒙攻金耗空国力。' },
    { id: 'px-lidewang', name: '李德旺', title: '夏献宗', role: 'emperor', roleLabel: '皇帝', regime: 'xixia', emperorIds: ['xixia-xianzong', 'xixia-modi'], emperorRef: 'xixia-xianzong', years: '1181–1226', bio: '受禅后改弦更张联金抗蒙，惜乎蒙古全面灭夏，惊忧崩逝。' },
    { id: 'px-lixian', name: '李睍', title: '夏末帝', role: 'emperor', roleLabel: '皇帝', regime: 'xixia', emperorIds: ['xixia-xianzong', 'xixia-modi'], emperorRef: 'xixia-modi', years: '1200–1227', bio: '死守中兴府半年，终因地震绝粮出降被杀，西夏灭亡。' }
  ];

  SongData.XIXIA_RELATIONS = [
    { source: 'px-liyuanhao', target: 'px-yeliyouqi', label: '功高遭忌冤杀', emperorIds: ['xixia-jingzong'], desc: '野利遇乞屡破宋军，因中北宋种世衡反间计遭元昊猜忌处死。' },
    { source: 'px-liyuanhao', target: 'px-mozangshi', label: '夺妻生嗣', emperorIds: ['xixia-jingzong', 'xixia-yizong'], desc: '没藏氏因夫死入宫受宠生毅宗，开启没藏氏外戚干政。' },
    { source: 'px-mozangshi', target: 'px-liliangzuo', label: '母子垂帘', emperorIds: ['xixia-yizong'], desc: '没藏太后与其兄没藏讹庞把持幼主毅宗朝政。' },
    { source: 'px-liliangzuo', target: 'px-dalianghou', label: '联手除没藏', emperorIds: ['xixia-yizong', 'xixia-huizong'], desc: '毅宗联合情人梁氏诛杀没藏讹庞，却开启了梁氏外戚长达四十年的统治。' },
    { source: 'px-dalianghou', target: 'px-xiaolianghou', label: '姑侄接力专政', emperorIds: ['xixia-huizong', 'xixia-chongzong'], desc: '大小梁太后先后垂帘执掌西夏军政大权，对抗北宋攻势。' },
    { source: 'px-dalianghou', target: 'px-libingchang', label: '母党囚禁垂帘', emperorIds: ['xixia-huizong'], desc: '大梁太后因政见不合软禁惠宗李秉常，独掌军政大败宋神宗五路伐夏。' },
    { source: 'px-xiaolianghou', target: 'px-liqianshun', label: '母党压制与除弊', emperorIds: ['xixia-chongzong'], desc: '崇宗幼年受制于小梁太后，1099年终借辽之力除掉母党实现亲政。' },
    { source: 'px-lireniao', target: 'px-rendejing', label: '权相企图分国', emperorIds: ['xixia-renzong'], desc: '任得敬专权二十年欲割半国自立，1170年被仁宗果断铲除。' },
    { source: 'px-lireniao', target: 'px-lichunyou', label: '父死子继', emperorIds: ['xixia-huanzong'], desc: '仁宗崩后长子桓宗继位，维持表面和平却疏于备战。' },
    { source: 'px-lichunyou', target: 'px-lianquan', label: '宗室废立', emperorIds: ['xixia-huanzong', 'xixia-xiangzong'], desc: '1206年李安全联合罗太后发动政变废桓宗李纯佑自立，旋遭蒙古围困中兴府。' },
    { source: 'px-lianquan', target: 'px-lizunxu', label: '状元政变篡立', emperorIds: ['xixia-xiangzong', 'xixia-shenzong'], desc: '1211年李遵顼废襄宗李安全自立，并继续倾国力联蒙攻金。' },
    { source: 'px-lizunxu', target: 'px-lidewang', label: '父禅子受', emperorIds: ['xixia-xianzong'], desc: '神宗见蒙军报复危机主动禅位次子献宗李德旺，献宗遂转而联金抗蒙。' },
    { source: 'px-lidewang', target: 'px-lixian', label: '叔侄临危接力', emperorIds: ['xixia-xianzong', 'xixia-modi'], desc: '献宗忧愤崩逝后，侄儿末帝李睍接守中兴府半年直至西夏亡国。' },
    { source: 'px-lizunxu', target: 'px-lixian', label: '危局延续与亡国', emperorIds: ['xixia-shenzong', 'xixia-modi'], desc: '神宗联蒙攻金损耗国本，留给末帝李睍一个无力回天的残破中兴府。' }
  ];
})(window);
