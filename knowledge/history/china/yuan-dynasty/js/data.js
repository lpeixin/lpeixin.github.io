/**
 * 大元九十八年（1271—1368）全景交互图谱 · 结构化历史数据集
 * 涵盖：蒙古帝国渊源、宏观国运曲线、正统十一帝、皇室与朝野核心人物关系网、重大历史事件、汉地视角专题与北元余绪
 * 注：本文件采用全局变量挂载，支持纯静态部署及本地 file:// 直接双击打开，无后端或构建依赖。
 */

window.YUAN_DATA = {
  meta: {
    dynastyName: '大元',
    span: '1271—1368',
    durationYears: 98,
    khanateToEndYears: 109,
    emperorCount: 11,
    capitals: '大都（今北京） · 上都（今正蓝旗）',
    quote: {
      text: '大哉乾元，万物资始。乃顺承天，建国号曰大元。',
      source: '—— 忽必烈《建国号诏》（至元八年 / 1271年，引《易经》）'
    },
    kpis: [
      {
        label: '大元国祚',
        value: '98 年',
        sub: '1271建元—1368北遁（含1260即位共109年）'
      },
      {
        label: '正统帝系',
        value: '11 帝',
        sub: '世祖至顺帝 · 中期25年频迭8帝'
      },
      {
        label: '双都巡幸',
        value: '大都 · 上都',
        sub: '中书省腹里与十行省格局'
      },
      {
        label: '疆域体制',
        value: '行省大一统',
        sub: '结束三百余年分裂 · 宣政院辖吐蕃'
      }
    ]
  },

  /* 序章与尾声：草原渊源与北元余绪 */
  prologueEpilogue: {
    prologue: [
      {
        year: '1206',
        title: '成吉思汗建大蒙古国',
        badge: '草原渊源',
        summary: '铁木真统一蒙古各部，于斡难河源召开忽里台大会，即大汗位，建立大蒙古国（Yeke Monggol Ulus），颁行大扎撒与十户百户千户制。'
      },
      {
        year: '1229—1241',
        title: '窝阔台灭金与汉法初萌',
        badge: '中原经略',
        summary: '1234年联宋灭金，耶律楚材主理中书省事务，劝阻“空汉地为牧场”，设立十路课税所并举行戊戌选试（1238年），此后北方科举长期停废。'
      },
      {
        year: '1251—1259',
        title: '蒙哥即位与钓鱼城之变',
        badge: '转折前夜',
        summary: '宪宗蒙哥命弟忽必烈总领漠南汉地军国庶事（幕府聚拢刘秉忠、姚枢等汉人儒士）。1259年蒙哥亲征南宋，卒于合州钓鱼城下，引发大汗继承危机。'
      }
    ],
    epilogue: [
      {
        year: '1368',
        title: '顺帝北遁 · 退出中原',
        badge: '政权北迁',
        summary: '明将徐达、常遇春率军攻克通州，逼近大都。七月廿八日，元顺帝妥懽帖睦尔携后妃皇太子出健德门北遁上都，次年迁应昌（今内蒙古克什克腾旗）。'
      },
      {
        year: '1368—1388',
        title: '北元延续与捕鱼儿海之役',
        badge: '塞外余绪',
        summary: '退居草原的元室仍沿用“大元”国号，史称北元。1370年顺帝卒于应昌，庙号惠宗，子爱猷识理达腊（昭宗）继位，屡与明军抗衡，直至1388年脱古思帖木儿败于捕鱼儿海，黄金家族渐分瓦剌、鞑靼。'
      }
    ]
  },

  /* 模块 1：王朝国运 / 政局稳定度曲线（1260—1368） */
  fortuneSeries: [
    {
      year: 1260,
      label: '1260 中统建元',
      score: 68,
      phase: '开国奠基',
      emperorId: 'kublai',
      eventId: 'evt-yuan-founding',
      note: '忽必烈即大汗位，设中书省、行中统钞，与阿里不哥争位。'
    },
    {
      year: 1271,
      label: '1271 定号大元',
      score: 82,
      phase: '开国鼎盛',
      emperorId: 'kublai',
      eventId: 'evt-yuan-founding',
      note: '《建国号诏》颁行，翌年定都大都，确立行省与两都巡幸制。'
    },
    {
      year: 1279,
      label: '1279 崖山一统',
      score: 94,
      phase: '开国鼎盛',
      emperorId: 'kublai',
      eventId: 'evt-xiangfan-yashan',
      note: '南宋灭亡，结束唐末五代以来数百年分裂，疆域空前辽阔。'
    },
    {
      year: 1287,
      label: '1287 至元后期',
      score: 84,
      phase: '盛极转折',
      emperorId: 'kublai',
      eventId: 'evt-baochao-inflation',
      note: '征日、征爪哇受挫与理财臣阿合马、桑哥敛财，发行至元钞，海运与大运河开凿推进。'
    },
    {
      year: 1294,
      label: '1294 成宗守成',
      score: 81,
      phase: '守成稳定',
      emperorId: 'temur',
      eventId: 'evt-province-system',
      note: '元成宗铁穆耳即位，停罢征日与安南战事，减免赋税，保持“大德之治”平稳。'
    },
    {
      year: 1307,
      label: '1307 武宗登极',
      score: 64,
      phase: '皇位频迭',
      emperorId: 'khayishan',
      eventId: 'evt-nanpo-coup',
      note: '武宗海山击败安西王阿难答即位，滥赏功臣、增设尚书省致财政透支。'
    },
    {
      year: 1315,
      label: '1315 延祐复科',
      score: 71,
      phase: '文治回暖',
      emperorId: 'ayurbarwada',
      eventId: 'evt-yanyou-keju',
      note: '元仁宗尊儒重道，停罢近八十年的科举得以恢复，编修《风宪宏纲》。'
    },
    {
      year: 1323,
      label: '1323 南坡之变',
      score: 43,
      phase: '皇位频迭',
      emperorId: 'shidebala',
      eventId: 'evt-nanpo-coup',
      note: '锐意革新的元英宗与右丞相拜住被御史大夫铁失刺杀于南坡，政局剧烈震荡。'
    },
    {
      year: 1328,
      label: '1328 两都之战',
      score: 30,
      phase: '皇位频迭',
      emperorId: 'tugtemur',
      eventId: 'evt-two-capitals-war',
      note: '泰定帝卒后，上都（天顺帝）与大都（燕铁木儿拥文宗）兵戎相见，开启25年换8帝的最动荡节点。'
    },
    {
      year: 1329,
      label: '1329 旺忽察都之变',
      score: 33,
      phase: '权臣专政',
      emperorId: 'kusala',
      eventId: 'evt-two-capitals-war',
      note: '明宗和世㻋迎立后旋即暴卒，燕铁木儿独揽大权，“以燕铁木儿一人之身，系天下安危”。'
    },
    {
      year: 1341,
      label: '1341 至正更化',
      score: 54,
      phase: '末世中兴',
      emperorId: 'toghontemur',
      eventId: 'evt-jialu-river',
      note: '脱脱罢黜权臣伯颜，辅佐顺帝行“至正新政”，开科举、修辽金宋三史，一度呈现回光返照。'
    },
    {
      year: 1351,
      label: '1351 红巾起义',
      score: 24,
      phase: '末世危机',
      emperorId: 'toghontemur',
      eventId: 'evt-red-turban',
      note: '贾鲁治河征夫十五万，“石人一只眼”民谣广传，韩山童、刘福通揭竿而起，天下大乱。'
    },
    {
      year: 1368,
      label: '1368 退出大都',
      score: 10,
      phase: '王朝崩解',
      emperorId: 'toghontemur',
      eventId: 'evt-ming-northward',
      note: '脱脱被谗杀后元廷军阀割据，朱元璋建立明朝并北伐，顺帝北遁上都，大元在中原统治终结。'
    }
  ],

  /* 模块 2：元朝正统 11 位皇帝完整档案 */
  emperors: [
    {
      id: 'kublai',
      order: 1,
      templeName: '元世祖',
      sealText: '世祖',
      name: '忽必烈',
      mongolName: 'Qubilai',
      eraNames: '中统（1260—1264）· 至元（1264—1294）',
      startYear: 1260,
      yuanStartYear: 1271,
      endYear: 1294,
      reignLabel: '1260/1271—1294',
      durationDisplay: '在位 35 年（建元后 24 年）',
      durationTotal: 34.0,
      durationKhanate: 11.0,
      durationYuan: 23.0,
      phase: 'founding',
      phaseLabel: '开国定鼎',
      lineage: '拖雷第四子 · 世祖系',
      tags: ['建国定鼎', '灭宋一统', '行省制度', '中统宝钞'],
      summary: '大元帝国实际缔造者。1260年即大汗位，1271年定国号“大元”，1279年灭南宋，实现唐末以来空前大一统。',
      policies: {
        politics: '采纳刘秉忠、许衡等汉儒建议，仿中原王朝建“中书省—枢密院—御史台”中央三权架构，地方首创“行中书省”制度，设宣政院统辖吐蕃宗教与军政，设澎湖巡检司管辖澎湖与琉球。',
        economy: '设大司农司推行重农劝桑，《农桑辑要》颁行全国；发行“中统元宝交钞”与“至元钞”，开凿会通河、通惠河贯通大运河并兴办江南漕粮海运。',
        military: '历经五年襄樊之战（1268—1273）攻破南宋防线，1276年占领临安，1279年崖山海战终结南宋；然两度东征日本与征讨安南、爪哇耗费巨靡。',
        culture: '颁布八思巴蒙古新字，礼敬汉地儒士却未行常科取士；支持郭守敬编订《授时历》（精度媲美现代公历）；中外使节与商旅（如马可·波罗）络绎不绝。'
      },
      relations: [
        { figureId: 'chabi', role: '正宫皇后 · 察必（贤内助，劝止屠城与毁宋室）' },
        { figureId: 'liu-bingzhong', role: '核心谋臣 · 刘秉忠（定国号“大元”、规划大都城）' },
        { figureId: 'bayan-song', role: '统军主帅 · 伯颜（率军渡江灭南宋）' },
        { figureId: 'ahmad', role: '理财重臣 · 阿合马（聚敛招怨，终被王著刺杀）' }
      ],
      evaluation: '政治魄力雄阔，成功将游牧帝国转型为兼具中原典章与草原法统的二元大帝国；但其晚年信任阿合马、卢世荣、桑哥聚敛理财，且确立“四等人”等级秩序与长期停废科举，为后世埋下阶级矛盾与皇位继承无序的隐患。'
    },
    {
      id: 'temur',
      order: 2,
      templeName: '元成宗',
      sealText: '成宗',
      name: '铁穆耳',
      mongolName: 'Temür',
      eraNames: '元贞（1295—1297）· 大德（1297—1307）',
      startYear: 1294,
      endYear: 1307,
      reignLabel: '1294—1307',
      durationDisplay: '在位 13 年',
      durationTotal: 13.0,
      phase: 'founding',
      phaseLabel: '守成稳定',
      lineage: '真金太子第三子 · 世祖皇孙',
      tags: ['大德之治', '停兵息民', '西北和约'],
      summary: '忽必烈指定皇孙继位。即位后停止对外用兵、减免田赋、整顿吏治，与察合台汗国、窝阔台汗国达成和解，使大元进入平稳守成期。',
      policies: {
        politics: '尊孔子为“大成至圣文宣王”，令各路肃政廉访司巡察地方，严惩贪墨官吏（“大德七年罢黜赃吏一万八千余人”）。',
        economy: '停止东征日本与征讨安南，多次诏免江南与北方部分田租，试图平抑至元末年以来的物价与钞币波动。',
        military: '妥善平定海都之乱与八百媳妇之役，促使蒙古四大汗国在1304年名义上重归约和，恢复丝绸之路畅通。',
        culture: '江南文人圈相对安定，赵孟頫等南宋宗室出身名士入仕或主持文坛，杂剧与书画艺术继续蓬勃发展。'
      },
      relations: [
        { figureId: 'buluhan', role: '皇后 · 卜鲁罕（成宗晚年多病时执掌朝政）' },
        { figureId: 'kublai', role: '祖父 · 元世祖忽必烈（遗诏付托）' },
        { figureId: 'dagi', role: '侄媳 · 答己（海山、仁宗之母，后来政变关键人物）' }
      ],
      evaluation: '“大德之治”是元朝守成最稳健的十三年，汉地社会得以喘息休养；但成宗独子早夭、未立储贰，加之晚年卧病、卜鲁罕皇后专断，致使其崩逝后立即爆发大都政变，开启武宗、仁宗之争。'
    },
    {
      id: 'khayishan',
      order: 3,
      templeName: '元武宗',
      sealText: '武宗',
      name: '海山',
      mongolName: 'Qayisan',
      eraNames: '至大（1308—1311）',
      startYear: 1307,
      endYear: 1311,
      reignLabel: '1307—1311',
      durationDisplay: '在位 4 年',
      durationTotal: 3.7,
      phase: 'turmoil',
      phaseLabel: '皇位频迭',
      lineage: '答剌麻八剌长子 · 武宗系始祖',
      tags: ['拥兵夺位', '尚书省变法', '滥赏透支'],
      summary: '1307年其弟爱育黎拔力八达先行发动政变诛杀卜鲁罕皇后与阿难答，海山自漠北率大军南下即位，确立“兄终弟及、叔侄相传”口头盟约。',
      policies: {
        politics: '封弟爱育黎拔力八达为皇太弟，约定“己传弟、弟传己子（和世㻋）”。在中央复设“尚书省”架空中书省，重用脱虎脱、三宝奴推行激进理财。',
        economy: '为酬谢拥戴功臣与诸王，赏赐毫无节制，发行贬值的“至大银钞”与铜钱（大元通宝），引发财政赤字激增与物价飞涨。',
        military: '长期镇守漠北和林，熟稔草原军事，曾击破察合台军，即位后封赏诸将却使宿卫军费膨胀。',
        culture: '汉文素养相对有限，政风偏重草原赏赐传统，但在即位初追封孔子（承成宗诏），未大幅压制儒学。'
      },
      relations: [
        { figureId: 'ayurbarwada', role: '胞弟兼皇太弟 · 元仁宗（联手政变夺位，后却违约改立己子）' },
        { figureId: 'dagi', role: '生母 · 答己太后（偏爱次子仁宗）' },
        { figureId: 'kusala', role: '长子 · 元明宗和世㻋（被仁宗排挤出走西北）' }
      ],
      evaluation: '武宗勇武慷慨却不谙民事财政，四年间国库空虚、币制紊乱；更深远的是“武宗系 vs 仁宗系”的传承约誓埋下了长达二十余年的宫廷血火。'
    },
    {
      id: 'ayurbarwada',
      order: 4,
      templeName: '元仁宗',
      sealText: '仁宗',
      name: '爱育黎拔力八达',
      mongolName: 'Ayurbarwada',
      eraNames: '皇庆（1312—1313）· 延祐（1314—1320）',
      startYear: 1311,
      endYear: 1320,
      reignLabel: '1311—1320',
      durationDisplay: '在位 9 年',
      durationTotal: 9.0,
      phase: 'turmoil',
      phaseLabel: '延祐文治',
      lineage: '答剌麻八剌次子 · 仁宗系',
      tags: ['延祐复科', '儒学亲政', '违约改储'],
      summary: '自幼受李孟等汉儒师长熏陶，汉文化修养居元代诸帝之冠。即位后罢尚书省、整顿财政，于1315年恢复中断近八十年的科举制度。',
      policies: {
        politics: '废止武宗“尚书省”与“至大银钞”，收归中书省理政；在太后答己与右丞相铁木迭儿支持下，违背武宗遗约，改立己子硕德八刺为太子，并迫使武宗长子和世㻋远走西北。',
        economy: '裁汰冗官冗员，实行“延祐经理”（清丈江南、江西、河南田亩以均赋税），但因执行严苛，激起赣南蔡五九起义，被迫中止。',
        military: '对外维持守势，注重内地治安与防备西北和世㻋旧部，未再发动大型远征。',
        culture: '1313年颁科举诏、1315年开“延祐首科”，以朱熹《四书章句集注》为标准教材，正式确立理学官学地位，对明清科举影响深远。'
      },
      relations: [
        { figureId: 'dagi', role: '生母 · 答己太后（幕后操纵废立与重用铁木迭儿）' },
        { figureId: 'temuder', role: '权相 · 铁木迭儿（敛财擅权、执行经理田粮）' },
        { figureId: 'shidebala', role: '皇子 · 元英宗硕德八刺' }
      ],
      evaluation: '仁宗被汉地士人赞为“最通汉学之元帝”，延祐复科重新打通了汉人、南人有限的仕进渠道；然其分榜定额（四等人各占25%）仍具严重民族倾斜，且其背约改储直接引爆了英宗朝与泰定朝的政变。'
    },
    {
      id: 'shidebala',
      order: 5,
      templeName: '元英宗',
      sealText: '英宗',
      name: '硕德八刺',
      mongolName: 'Suddhipala',
      eraNames: '至治（1321—1323）',
      startYear: 1320,
      endYear: 1323,
      reignLabel: '1320—1323',
      durationDisplay: '在位 3 年',
      durationTotal: 3.3,
      phase: 'turmoil',
      phaseLabel: '至治新政',
      lineage: '仁宗嫡长子 · 仁宗系',
      tags: ['南坡之变', '锐意革除', '拜住辅政'],
      summary: '年轻锐意改革的君主。待祖母答己太后与权臣铁木迭儿去世后，立即起用青年政治家拜住推行“至治新政”，清算贪腐，却在1323年南坡行宫惨遭刺杀。',
      policies: {
        politics: '颁布《大元通制》系统整理元代法律条格；追夺铁木迭儿官爵、清算其党羽，大力裁抑太后党羽与贪渎宗王。',
        economy: '推行“助役法”，令江南大地主出田助贫民应役，试图缓解普通百姓的差役重负，并节减宫廷佛事赏赐。',
        military: '加强宿卫纪律，整饬中枢军权，但未能彻底清除禁军内部铁失等铁木迭儿旧部势力。',
        culture: '深慕汉唐治道，崇尚儒术与法度，令臣工修撰经世典籍，在江南士大夫中声望颇高。'
      },
      relations: [
        { figureId: 'temuder', role: '死敌 · 铁木迭儿（前朝权相，死后遭英宗清算）' },
        { figureId: 'yesun-temur', role: '继任者 · 元泰定帝（晋王，铁失刺杀英宗后拥立）' },
        { figureId: 'dagi', role: '祖母 · 答己太后（生前处处掣肘英宗）' }
      ],
      evaluation: '英宗极具变革雄心，但步子过急、缺乏稳固护卫力量，“南坡之变”不仅断送了仁宗系的政治生命，也使元朝陷入皇帝随时可能被权臣弑立的恐怖循环。'
    },
    {
      id: 'yesun-temur',
      order: 6,
      templeName: '元泰定帝',
      sealText: '泰定',
      name: '也孙铁木儿',
      mongolName: 'Yesün Temür',
      eraNames: '泰定（1324—1328）· 致和（1328）',
      startYear: 1323,
      endYear: 1328,
      reignLabel: '1323—1328',
      durationDisplay: '在位 5 年',
      durationTotal: 4.9,
      phase: 'turmoil',
      phaseLabel: '皇位频迭',
      lineage: '真金长子甘麻剌之子 · 晋王系',
      tags: ['漠北入继', '清洗南坡凶手', '重用色目'],
      summary: '原镇守漠北的晋王，在“南坡之变”后被弑君集团铁失等拥立。即位后为洗脱弑逆恶名，迅速处决铁失等人，然主要倚重色目大臣倒剌沙，与大都武宗旧部矛盾日深。',
      policies: {
        politics: '诛杀铁失等“南坡之变”元凶并流放其党羽以定人心；但未能深入改革，朝政由倒剌沙、乌伯都剌把持，大都宿卫将领普遍不满。',
        economy: '连年对蒙古诸王大加赏赐以稳固草原支持，水旱灾害频发，政府频频赈济导致国库吃紧。',
        military: '依托漠北与上都草原势力，相对疏离大都核心禁卫军（为1328年燕铁木儿反叛留下漏洞）。',
        culture: '延请张珪、赵世延等汉儒与色目名臣开设“经筵”讲学，保持科举照常开考，但未见重大制度突破。'
      },
      relations: [
        { figureId: 'shidebala', role: '堂弟 · 元英宗（遇弑后由也孙铁木儿继位）' },
        { figureId: 'aragibag', role: '皇子 · 元天顺帝阿速吉八' },
        { figureId: 'el-temur', role: '政敌 · 燕铁木儿（泰定帝崩后立即在大都起兵推翻晋王系）' }
      ],
      evaluation: '五年泰定之政勉力维持表面平和，实则暗流涌动。1328年泰定帝驾崩于上都，立刻引爆了元代规模最大的内战——“两都之战”。'
    },
    {
      id: 'aragibag',
      order: 7,
      templeName: '（史称泰定太子）',
      sealText: '天顺',
      name: '阿速吉八',
      mongolName: 'Ragibagh',
      eraNames: '天顺（1328）',
      startYear: 1328,
      endYear: 1328,
      reignLabel: '1328.9—1328.10',
      durationDisplay: '在位约 1 个月',
      durationTotal: 0.15,
      phase: 'turmoil',
      phaseLabel: '两都战火',
      lineage: '泰定帝嫡长子 · 晋王系',
      tags: ['九岁登基', '两都之战', '兵败失踪'],
      summary: '泰定帝卒后，左丞相倒剌沙在上都拥立年仅九岁的阿速吉八即位，年号“天顺”。旋即在“两都之战”中败于大都燕铁木儿，上都陷落，阿速吉八失踪（多说遇害），未上庙号。',
      policies: {
        politics: '仅在上都行宫号令，未及行使中央治权，实质政务全由倒剌沙掌控。',
        economy: '战时征调岭北、陕西、辽东等地军粮，重创北方民生。',
        military: '上都诸王分兵南下叩居庸关、古北口与紫荆关，一度逼近大都，终因孤军深入与燕铁木儿精锐夹击而全面溃败。',
        culture: '无独立文化举措，“天顺”年号旋即被大都政权废除。'
      },
      relations: [
        { figureId: 'yesun-temur', role: '生父 · 元泰定帝' },
        { figureId: 'el-temur', role: '致命对手 · 燕铁木儿（大都政变主帅）' },
        { figureId: 'tugtemur', role: '对立皇叔 · 元文宗图帖睦尔' }
      ],
      evaluation: '年幼卷入残酷的“两都之战”，成为宗室与权臣角力中极其悲剧的傀儡幼主；晋王系至此彻底退出元代权力舞台。'
    },
    {
      id: 'tugtemur',
      order: 8,
      templeName: '元文宗',
      sealText: '文宗',
      name: '图帖睦尔',
      mongolName: 'Tugh Temür',
      eraNames: '天历（1328—1330）· 至顺（1330—1333）',
      startYear: 1328,
      endYear: 1332,
      reignLabel: '1328—1329 · 1329—1332',
      durationDisplay: '两度在位约 4 年',
      durationTotal: 3.8,
      phase: 'turmoil',
      phaseLabel: '权臣遮天',
      lineage: '武宗次子 · 武宗系',
      tags: ['两度登基', '奎章阁学士', '燕铁木儿专权'],
      summary: '由燕铁木儿在大都发动政变拥立，赢得“两都之战”。1329年初表面让位于远在漠北的兄长和世㻋（明宗），数月后明宗暴卒，图帖睦尔复位；晚年受制于燕铁木儿，并有弑兄之疑。',
      policies: {
        politics: '中枢大权几乎全归太师右丞相燕铁木儿所有，“生杀予夺悉出其口”；封燕铁木儿为太平王，连诏书都须权臣首肯。',
        economy: '经历两都内战与陕西、云南平叛（秃坚之乱），军费耗费巨万，又大力赏赐功臣及大修佛寺，朝廷财政渐趋枯竭。',
        military: '借助钦察卫、阿速卫等宿卫军赢得天历之变，又调兵镇压云南诸王反叛，军权实际掌握在燕铁木儿手中。',
        culture: '极具个人艺术才华！1329年创设“奎章阁学士院”，延揽虞集、柯九思等名士鉴藏书画、编纂大型政书《经世大典》，江南文风再兴。'
      },
      relations: [
        { figureId: 'el-temur', role: '拥立权相 · 燕铁木儿（实质掌控文宗朝政）' },
        { figureId: 'kusala', role: '长兄 · 元明宗（迎立后于旺忽察都暴卒，遗恨深重）' },
        { figureId: 'irinjibal', role: '侄子 · 元宁宗（文宗临终忏悔，遗诏传位明宗之子）' }
      ],
      evaluation: '文宗是位充满矛盾的君主：论艺术修养与《经世大典》编纂，堪称大雅文宗；论政治，他深陷燕铁木儿掌控与弑兄愧疚之中，临终拒绝立己子而遗命迎立明宗次子，再度扰动储位。'
    },
    {
      id: 'kusala',
      order: 9,
      templeName: '元明宗',
      sealText: '明宗',
      name: '和世㻋',
      mongolName: 'Kusala',
      eraNames: '天历（沿用，1329）',
      startYear: 1329,
      endYear: 1329,
      reignLabel: '1329.1—1329.8',
      durationDisplay: '在位约 7 个月',
      durationTotal: 0.6,
      phase: 'turmoil',
      phaseLabel: '暴卒疑云',
      lineage: '武宗长子 · 武宗系',
      tags: ['漠北归来', '旺忽察都之变', '顺帝之父'],
      summary: '仁宗违约改储后被排挤至西北察合台汗国境域十余年。1329年初得文宗让位、于和林北登基，南下至旺忽察都与文宗、燕铁木儿宴饮后数日突然暴卒，时年仅三十岁。',
      policies: {
        politics: '尚在南下大都途中即遭变故，仅册立图帖睦尔为皇太子并重用随从旧臣，未及在大都正式施政。',
        economy: '无大都时期独立经济政策记录。',
        military: '挟察合台汗国与漠北宗王兵力南归，正因这股势力威胁到了燕铁木儿与文宗君臣的既得利益，遂成杀身之祸。',
        culture: '其长子妥懽帖睦尔（日后元顺帝）、次子懿璘质班（宁宗）由此进入正统帝位序列。'
      },
      relations: [
        { figureId: 'tugtemur', role: '胞弟 · 元文宗（南归会宴后数日即暴卒）' },
        { figureId: 'el-temur', role: '疑案主谋 · 燕铁木儿（拒交传国玉玺后骤然进毒传说）' },
        { figureId: 'toghontemur', role: '长子 · 元顺帝妥懽帖睦尔' }
      ],
      evaluation: '历尽流亡却只坐了二百余天龙椅，“旺忽察都之变”赤裸裸暴露了元廷权臣凌驾皇权的残酷现实。'
    },
    {
      id: 'irinjibal',
      order: 10,
      templeName: '元宁宗',
      sealText: '宁宗',
      name: '懿璘质班',
      mongolName: 'Irinjibal',
      eraNames: '至顺（沿用，1332）',
      startYear: 1332,
      endYear: 1332,
      reignLabel: '1332.10—1332.11',
      durationDisplay: '在位仅 53 天',
      durationTotal: 0.15,
      phase: 'turmoil',
      phaseLabel: '皇位频迭',
      lineage: '明宗次子 · 武宗系',
      tags: ['七岁幼帝', '短命五十三天', '皇权空悬'],
      summary: '文宗崩逝后，文宗皇后卜答失里与燕铁木儿忌惮明宗长子妥懽帖睦尔（时已十三岁），遂改立在京年仅七岁的明宗次子懿璘质班。登基五十三天后骤逝。',
      policies: {
        politics: '七岁冲龄，大政全委太后与燕铁木儿代行，象征意义大于实际统治。',
        economy: '沿用至顺年号，无重大变更。',
        military: '全由燕铁木儿控驭京师宿卫。',
        culture: '在位过短，无特殊文教建树；其早夭使元廷不得不从广西静江迎回妥懽帖睦尔。'
      },
      relations: [
        { figureId: 'kusala', role: '生父 · 元明宗' },
        { figureId: 'toghontemur', role: '长兄 · 元顺帝妥懽帖睦尔' },
        { figureId: 'el-temur', role: '权相 · 燕铁木儿' }
      ],
      evaluation: '元代在位时间最短的正式庙号皇帝（五十三天）。至此，1307至1332年短短二十五年间，大元皇位竟八易其主。'
    },
    {
      id: 'toghontemur',
      order: 11,
      templeName: '元顺帝（元惠宗）',
      sealText: '惠宗',
      name: '妥懽帖睦尔',
      mongolName: 'Toghon Temür',
      eraNames: '元统（1333—1335）· 至元（1335—1340）· 至正（1341—1370）',
      startYear: 1333,
      endYear: 1368,
      reignLabel: '1333—1368（北元至1370）',
      durationDisplay: '中原在位 35 年',
      durationTotal: 35.0,
      phase: 'collapse',
      phaseLabel: '末世崩解',
      lineage: '明宗长子 · 武宗系终结者',
      tags: ['至正新政', '贾鲁治河', '红巾起义', '北遁应昌'],
      summary: '元朝在位最久的两位皇帝之一（与忽必烈并列）。早年受制于燕铁木儿家族与蔑儿乞权臣伯颜；1340年联手脱脱铲除伯颜推行“至正新政”；然至正中叶以后惰政荒嬉，治河与变钞激起红巾大起义，1368年退走漠北。',
      policies: {
        politics: '早期遭伯颜擅政并一度停废科举（1335）；1340年助脱脱“大义灭亲”罢黜伯颜，恢复科举、平反冤狱、下诏修《辽史》《金史》《宋史》；晚年则沉湎天魔舞与密教房中术，宠信哈麻与高丽奇皇后，引发皇太子党争与中枢瘫痪。',
        economy: '1350年脱脱发行贬值的“至正交钞”，引发恶性通货膨胀（“物价腾踊，价逾十倍”）；1351年征调十五万民夫开挖黄河故道（贾鲁治河），成为民变导火索。',
        military: '1354年脱脱率百万大军围攻张士诚于高邮，胜利在望之际却被顺帝猜忌罢相毒杀，致使元廷痛失最后平叛良机，地方只得依赖察罕帖木儿、扩廓帖木儿（王保保）与李思齐互相火并。',
        culture: '修成《辽》《金》《宋》正史二十四史之三；至正年间青花瓷工艺（如“大维德瓶”）与元末文人山水画（元四家）达到艺术高峰，但社会战乱频仍。'
      },
      relations: [
        { figureId: 'toghtogha', role: '中兴名相 · 脱脱（助帝除伯颜、主持至正新政，后遭谗杀）' },
        { figureId: 'bayan-merkit', role: '前期权臣 · 伯颜[蔑儿乞部]（停科举、险些排挤顺帝）' },
        { figureId: 'empress-qi', role: '第二皇后 · 奇皇后（高丽贡女出身，干涉储位与军政）' },
        { figureId: 'zhu-yuanzhang', role: '终结对手 · 朱元璋（1368年命徐达北伐攻入大都）' }
      ],
      evaluation: '顺帝并非全无才志——其精于机械巧思（曾亲造宫漏水钟），早年亦能隐忍除奸、重用脱脱振兴朝纲；然其猜忌心重、毅力薄弱，亲毁脱脱长城之后沉溺深宫，终使百年大元在天灾、通胀、内讧与起义浪潮中土崩瓦解。'
    }
  ],

  /* 模块 3：皇室世系与朝野核心人物关系网 */
  figures: [
    /* 皇帝节点 */
    { id: 'kublai', name: '忽必烈 (元世祖)', category: 'emperor', span: '1215—1294', tag: '大元开国', summary: '定国号“大元”，建大都与行省制度，灭南宋统一全国。', linksToEmperor: 'kublai' },
    { id: 'temur', name: '铁穆耳 (元成宗)', category: 'emperor', span: '1265—1307', tag: '大德守成', summary: '世祖皇孙，停兵息民、重用儒臣，成大德平稳之治。', linksToEmperor: 'temur' },
    { id: 'khayishan', name: '海山 (元武宗)', category: 'emperor', span: '1281—1311', tag: '武宗系始祖', summary: '拥兵南下夺位，约定兄终弟及，滥赏透支国库。', linksToEmperor: 'khayishan' },
    { id: 'ayurbarwada', name: '爱育黎拔力八达 (元仁宗)', category: 'emperor', span: '1285—1320', tag: '延祐复科', summary: '深通汉学，1315年恢复科举，却违约立己子为储。', linksToEmperor: 'ayurbarwada' },
    { id: 'shidebala', name: '硕德八刺 (元英宗)', category: 'emperor', span: '1303—1323', tag: '南坡遇弑', summary: '颁《大元通制》，清算铁木迭儿党羽，遇刺于南坡。', linksToEmperor: 'shidebala' },
    { id: 'yesun-temur', name: '也孙铁木儿 (元泰定帝)', category: 'emperor', span: '1293—1328', tag: '晋王入继', summary: '南坡之变后受拥立，处决铁失，卒后引发两都之战。', linksToEmperor: 'yesun-temur' },
    { id: 'aragibag', name: '阿速吉八 (元天顺帝)', category: 'emperor', span: '1320—1328', tag: '上都冲主', summary: '九岁即位于上都，两都战败后失踪，在位仅月余。', linksToEmperor: 'aragibag' },
    { id: 'tugtemur', name: '图帖睦尔 (元文宗)', category: 'emperor', span: '1304—1332', tag: '天历建阁', summary: '燕铁木儿拥立，创奎章阁修《经世大典》，两度在位。', linksToEmperor: 'tugtemur' },
    { id: 'kusala', name: '和世㻋 (元明宗)', category: 'emperor', span: '1300—1329', tag: '旺忽察都暴卒', summary: '武宗长子，南归受让即位后七个月骤然暴卒。', linksToEmperor: 'kusala' },
    { id: 'irinjibal', name: '懿璘质班 (元宁宗)', category: 'emperor', span: '1326—1332', tag: '冲龄五十三天', summary: '明宗次子，七岁被拥立，仅五十三天即夭折。', linksToEmperor: 'irinjibal' },
    { id: 'toghontemur', name: '妥懽帖睦尔 (元顺帝)', category: 'emperor', span: '1320—1370', tag: '至正北遁', summary: '在位35年，前期倚脱脱更化，终因治河变钞起义北遁。', linksToEmperor: 'toghontemur' },

    /* 后妃节点 */
    { id: 'chabi', name: '察必皇后', category: 'consort', span: '1227—1281', tag: '贤后辅政', summary: '弘吉剌氏，忽必烈正宫皇后。劝止焚毁南宋临安图籍与大都圈牧，深得汉地士人敬重。' },
    { id: 'buluhan', name: '卜鲁罕皇后', category: 'consort', span: '？—1307', tag: '大德监国', summary: '伯岳吾氏，成宗皇后。成宗病重时总揽朝政，谋立安西王阿难答，1307年政变中被仁宗、答己赐死。' },
    { id: 'dagi', name: '答己太后', category: 'consort', span: '1262—1322', tag: '两朝太后', summary: '弘吉剌氏，武宗、仁宗之母。偏爱次子仁宗，操纵改储与重用铁木迭儿，开启元朝后宫干政与权臣勾结之先河。' },
    { id: 'empress-qi', name: '奇皇后', category: 'consort', span: '1315—1369?', tag: '高丽权后', summary: '高丽出身贡女，元顺帝第二皇后（皇太子爱猷识理达腊生母）。晚年结交朴不花干涉中枢，力主太子内禅，激化军阀内讧。' },

    /* 文臣与科技文化名臣 */
    { id: 'yelv-chucai', name: '耶律楚材', category: 'minister', span: '1190—1244', tag: '汉法先驱', summary: '契丹名臣，太宗窝阔台朝中书令。立“以儒治国”之基，保全中原农桑免于游牧化，是蒙古向中原帝国转型的制度先驱。' },
    { id: 'liu-bingzhong', name: '刘秉忠', category: 'minister', span: '1216—1274', tag: '定鼎谋臣', summary: '忽必烈“潜邸”第一谋臣（原僧号子聪）。主持规划大都城与上都城，建言定国号“大元”，制定官制朝仪。' },
    { id: 'guo-shoujing', name: '郭守敬', category: 'minister', span: '1231—1316', tag: '授时大运', summary: '杰出天文学家与水利工程家。主持编成《授时历》（回归年365.2425日，早于格里高利历三百年），勘测开凿通惠河。' },
    { id: 'bayan-song', name: '伯颜 (灭宋名将)', category: 'minister', span: '1236—1295', tag: '淮安王 · 灭宋统帅', summary: '八邻部蒙古名将（勿与顺帝朝蔑儿乞部权臣伯颜混淆）。1274—1276年率元军破鄂州、入临安，秋毫无犯而得南宋和平归附。' },
    { id: 'guan-hanqing', name: '关汉卿', category: 'minister', span: '约1230—1300', tag: '元曲四大家之首', summary: '大都杂剧宗师，长期活动于太医院户与市井勾栏之间，代表作《窦娥冤》《救风尘》《单刀会》，以冷峻笔触写尽小民冤屈。' },
    { id: 'zhao-mengfu', name: '赵孟頫', category: 'minister', span: '1254—1322', tag: '松雪书画宗师', summary: '南宋宗室后裔，应召北上仕至翰林学士承旨，深受仁宗敬重；开创元代“复古”书画新风，促进南北士大夫文化融合。' },

    /* 权臣与理财将领 */
    { id: 'ahmad', name: '阿合马', category: 'power_broker', span: '？—1282', tag: '至元理财臣', summary: '中亚色目回回人，忽必烈朝理财重臣。扩充官营专卖、整顿钞法以充军费，但任人唯亲、搜刮江南，1282年被益都千户王著刺杀于大都。' },
    { id: 'temuder', name: '铁木迭儿', category: 'power_broker', span: '？—1322', tag: '仁宗朝权相', summary: '答己太后亲信，历仕武、仁、英三朝。卖官鬻爵、排斥异己并严苛推行经理田粮，死后遭英宗与拜住追夺官爵、夷灭家族。' },
    { id: 'el-temur', name: '燕铁木儿', category: 'power_broker', span: '1285—1333', tag: '天历头号权臣', summary: '钦察部将领，1328年发动大都政变赢取“两都之战”，扶立文宗、疑涉明宗暴卒、再立宁宗。总揽军政五年，权势熏天而终纵欲早死。' },
    { id: 'bayan-merkit', name: '伯颜 (蔑儿乞权臣)', category: 'power_broker', span: '1280—1340', tag: '至元专权 · 废科举', summary: '蔑儿乞部人（与灭宋伯颜非同一人）。协助燕铁木儿平定两都后独相元顺帝初年，1335年下令停罢科举、欲杀张王刘李赵五姓汉人，1340年被侄儿脱脱政变罢黜。' },
    { id: 'toghtogha', name: '脱脱', category: 'power_broker', span: '1314—1356', tag: '至正名相 · 大义灭亲', summary: '蔑儿乞部出身，伯颜之侄却深受汉儒吴直方熏陶。1340年联手顺帝倒伯颜、复科举、修三史；1350年行至正交钞与贾鲁治河引发争议；1354年征高邮临阵遭谗罢相并被毒杀。' },
    { id: 'jia-lu', name: '贾鲁', category: 'power_broker', span: '1297—1353', tag: '治河名臣', summary: '汉人水利专家与工部尚书。1351年力主“疏塞并举”堵复白茅堤决口，成功使黄河南归故道，但十五万征夫聚役触发了白莲教与红巾大起义。' },

    /* 反元起义领袖 */
    { id: 'han-shantong', name: '韩山童', category: 'rebel', span: '？—1351', tag: '红巾初祖', summary: '冀南白莲教主。借贾鲁治河散布“石人一只眼，挑动黄河天下反”民谣，1351年聚众颍州起义，旋即被捕就义。' },
    { id: 'liu-futong', name: '刘福通', category: 'rebel', span: '1321—1363', tag: '大宋龙凤主帅', summary: '韩山童战友，1351年率红巾军起义，1355年立韩林儿为“小明王”，建国号“宋”，三路北伐一度攻克汴梁与上都，重创元朝统治根基。' },
    { id: 'zhu-yuanzhang', name: '朱元璋', category: 'rebel', span: '1328—1398', tag: '定鼎大明 · 北伐逐元', summary: '淮西凤阳农家出身，投郭子兴红巾军起家，提出“高筑墙、广积粮、缓称王”灭陈友谅、张士诚。1368年称帝建明，派徐达北伐攻取大都。' }
  ],

  /* 人物关系边 */
  relations: [
    /* 家族与皇位传承 */
    { source: 'kublai', target: 'temur', label: '皇祖传孙', type: 'family' },
    { source: 'kublai', target: 'chabi', label: '夫妻助政', type: 'family' },
    { source: 'temur', target: 'buluhan', label: '夫妻 · 病重监国', type: 'family' },
    { source: 'buluhan', target: 'ayurbarwada', label: '1307政变赐死', type: 'conflict' },
    { source: 'dagi', target: 'khayishan', label: '母子', type: 'family' },
    { source: 'dagi', target: 'ayurbarwada', label: '偏爱次子', type: 'family' },
    { source: 'khayishan', target: 'ayurbarwada', label: '兄终弟及背约', type: 'conflict' },
    { source: 'khayishan', target: 'kusala', label: '父子 (武宗系)', type: 'family' },
    { source: 'khayishan', target: 'tugtemur', label: '父子 (武宗系)', type: 'family' },
    { source: 'ayurbarwada', target: 'shidebala', label: '父子 (仁宗系)', type: 'family' },
    { source: 'shidebala', target: 'yesun-temur', label: '南坡遇弑继统', type: 'conflict' },
    { source: 'yesun-temur', target: 'aragibag', label: '父子 (晋王系)', type: 'family' },
    { source: 'aragibag', target: 'tugtemur', label: '1328两都之战', type: 'conflict' },
    { source: 'kusala', target: 'tugtemur', label: '让位与暴卒疑云', type: 'conflict' },
    { source: 'kusala', target: 'toghontemur', label: '父子', type: 'family' },
    { source: 'kusala', target: 'irinjibal', label: '父子', type: 'family' },
    { source: 'tugtemur', target: 'irinjibal', label: '遗诏传位', type: 'family' },
    { source: 'toghontemur', target: 'empress-qi', label: '宠后干政', type: 'family' },

    /* 汉法辅政与文化科技 */
    { source: 'yelv-chucai', target: 'kublai', label: '汉法制度先声', type: 'alliance' },
    { source: 'kublai', target: 'liu-bingzhong', label: '建号大元·营建大都', type: 'alliance' },
    { source: 'kublai', target: 'guo-shoujing', label: '修授时历·开大运河', type: 'alliance' },
    { source: 'kublai', target: 'bayan-song', label: '命将灭宋一统', type: 'alliance' },
    { source: 'ayurbarwada', target: 'zhao-mengfu', label: '礼敬儒雅·复科兴文', type: 'alliance' },
    { source: 'liu-bingzhong', target: 'guo-shoujing', label: '紫金山同门师徒', type: 'alliance' },
    { source: 'guan-hanqing', target: 'zhao-mengfu', label: '大都南北士风映照', type: 'alliance' },

    /* 权臣专政链 */
    { source: 'kublai', target: 'ahmad', label: '倚重理财终遇刺', type: 'power' },
    { source: 'dagi', target: 'temuder', label: '太后庇护擅权', type: 'power' },
    { source: 'ayurbarwada', target: 'temuder', label: '重用行经理田法', type: 'power' },
    { source: 'shidebala', target: 'temuder', label: '死后追夺清算', type: 'conflict' },
    { source: 'el-temur', target: 'tugtemur', label: '拥立并架空朝政', type: 'power' },
    { source: 'el-temur', target: 'kusala', label: '旺忽察都毒谋嫌疑', type: 'conflict' },
    { source: 'el-temur', target: 'aragibag', label: '攻陷上都灭晋王系', type: 'conflict' },
    { source: 'el-temur', target: 'bayan-merkit', label: '天历政变同盟', type: 'power' },
    { source: 'bayan-merkit', target: 'toghontemur', label: '专权掣肘·停废科举', type: 'conflict' },
    { source: 'bayan-merkit', target: 'toghtogha', label: '伯侄反目·大义灭亲', type: 'conflict' },
    { source: 'toghontemur', target: 'toghtogha', label: '联手除奸终遭谗杀', type: 'power' },
    { source: 'toghtogha', target: 'jia-lu', label: '力主疏浚黄河故道', type: 'alliance' },

    /* 末世起义与北伐 */
    { source: 'jia-lu', target: 'han-shantong', label: '治河民夫触发起义', type: 'conflict' },
    { source: 'han-shantong', target: 'liu-futong', label: '共举白莲红巾大旗', type: 'alliance' },
    { source: 'liu-futong', target: 'zhu-yuanzhang', label: '共奉龙凤正朔', type: 'alliance' },
    { source: 'liu-futong', target: 'toghontemur', label: '北伐动摇元廷', type: 'conflict' },
    { source: 'zhu-yuanzhang', target: 'toghontemur', label: '1368北伐逐元北遁', type: 'conflict' }
  ],

  /* 关系网一键高亮预设 */
  relationPresets: [
    {
      id: 'all',
      label: '全部关系全景',
      desc: '展示元代开国、中期频迭、权臣专政与末世起义的完整人物网络。',
      nodeIds: null
    },
    {
      id: 'succession_war',
      label: '【武宗系 vs 仁宗系】皇位争夺脉络',
      desc: '聚焦 1307—1332 年间武宗（海山、明宗、文宗、宁宗）与仁宗（爱育黎拔力八达、英宗）及晋王系（泰定、天顺）的二十五年八帝博弈。',
      nodeIds: ['temur', 'buluhan', 'dagi', 'khayishan', 'ayurbarwada', 'shidebala', 'yesun-temur', 'aragibag', 'tugtemur', 'kusala', 'irinjibal', 'temuder', 'el-temur']
    },
    {
      id: 'power_brokers',
      label: '【权臣专政】关系链',
      desc: '梳理阿合马、铁木迭儿、燕铁木儿、伯颜（蔑儿乞）到脱脱，元代中枢相权与皇权的失衡与流血循环。',
      nodeIds: ['kublai', 'ahmad', 'dagi', 'ayurbarwada', 'shidebala', 'temuder', 'el-temur', 'tugtemur', 'kusala', 'bayan-merkit', 'toghtogha', 'toghontemur', 'empress-qi']
    },
    {
      id: 'han_governance',
      label: '【汉法辅政与文化】脉络',
      desc: '追踪耶律楚材、刘秉忠、郭守敬、赵孟頫、关汉卿等如何在游牧帝国中构建汉地典章与文化繁盛。',
      nodeIds: ['kublai', 'chabi', 'yelv-chucai', 'liu-bingzhong', 'guo-shoujing', 'bayan-song', 'ayurbarwada', 'zhao-mengfu', 'guan-hanqing']
    },
    {
      id: 'late_collapse',
      label: '【末世溃败与红巾北伐】',
      desc: '呈现贾鲁治河、韩山童、刘福通与朱元璋如何引爆大元统治危机并促成 1368 年北遁。',
      nodeIds: ['toghontemur', 'empress-qi', 'toghtogha', 'jia-lu', 'han-shantong', 'liu-futong', 'zhu-yuanzhang']
    }
  ],

  /* 模块 4：重大历史事件交互时间线 */
  events: [
    {
      id: 'evt-yuan-founding',
      year: '1271—1272',
      sortYear: 1271,
      title: '大元建国与定都大都',
      category: 'politics',
      categoryLabel: '政治与皇位更迭',
      impact: '定鼎立制',
      summary: '1271年十一月，忽必烈采纳刘秉忠建言颁《建国号诏》，取《易经》“大哉乾元”定国号为“大元”；次年改中都为大都，与上都并行“两都巡幸制”。',
      quote: '“诞膺景命，奄四海以宅尊；必有美名，绍百王而纪统……可建国号曰大元，盖取《易经》‘乾元’之义。”',
      quoteSource: '《元史·世祖本纪四》',
      detail: '定号“大元”是大蒙古国向中原正统王朝转型的分水岭。忽必烈一方面保留蒙古大汗法统与草原两都巡幸传统，另一方面依照汉地“中书省—枢密院—御史台”框架构建中央政权，正式将政治重心南移至华北平原的大都（今北京）。'
    },
    {
      id: 'evt-xiangfan-yashan',
      year: '1268—1279',
      sortYear: 1273,
      title: '襄樊之战与崖山海战',
      category: 'military',
      categoryLabel: '军事与统一',
      impact: '终结三百年分裂',
      summary: '历时五年攻克南宋战略门户襄阳、樊城后，伯颜率元军沿江东下。1276年临安降附，1279年张弘范于崖山破宋军，陆秀夫负帝投海，全国重归大一统。',
      quote: '“元世祖之统一中国，结束唐末五代以来三百余年多政权并立之局，实为中国历史疆域一体之大关键。”',
      quoteSource: '现代史学通论综述',
      detail: '襄樊之战打破了南宋坚守四十余年的长江中游防线（回回炮等西域工程技术发挥重要攻城作用）。崖山之后，南宋八千余万人口与富庶江南并入大元版图，然而元廷随即按地区划出“汉人（原金朝治下）”与“南人（原南宋治下）”的籍贯差异。'
    },
    {
      id: 'evt-province-system',
      year: '1271—1294',
      sortYear: 1276,
      title: '行省制度确立与边疆纳入',
      category: 'economy',
      categoryLabel: '经济与制度',
      impact: '奠定省制千秋基业',
      summary: '全国除中书省直辖“腹里”外，设岭北、辽阳、河南江北、陕西、四川、甘肃、云南、江浙、江西、湖广十大行中书省；另设宣政院辖吐蕃、澎湖巡检司辖澎湖台湾。',
      quote: '“立中书省一，行中书省十有一……掌国庶务，统郡县，镇边鄙，与都省为表里。”',
      quoteSource: '《元史·百官志七》',
      detail: '行省（全称行中书省）原为中央临时派出机构，至元间渐趋固定为地方最高军政层级，采取“犬牙交错”的划界原则以削弱割据地理基础（如河南江北跨淮河、陕西越秦岭兼汉中）。今日中国“省”的行政建制与多省名称（云南、四川、陕西、江西等）即直接源于元代。'
    },
    {
      id: 'evt-baochao-inflation',
      year: '1260—1350s',
      sortYear: 1287,
      title: '中统钞、至元钞与末期纸币通胀',
      category: 'economy',
      categoryLabel: '经济与制度',
      impact: '信用货币的巅峰与失控',
      summary: '1260年发行以丝银为准备金的中统元宝交钞，一度流通亚欧；1287年因超发改行至元钞（1:5贬值）；1350年至正交钞彻底脱离准备金约束，触发恶性通胀。',
      quote: '“凡民间所卖物价……物价腾踊，价逾十倍，又值海内大乱，军储供给，赏赐繁重，每日印造，不可数计。”',
      quoteSource: '《元史·食货志五》',
      detail: '元朝是人类历史上首个全面以纯纸币（禁用金银铜钱直接交易）作为全国法定通货的帝国，马可·波罗曾惊叹大汗“以树皮化纸为金”。早期中统钞有充足银两备兑而币值坚挺；后期由于宗室赏赐与镇压起义军费无底洞，滥发纸币彻底摧毁民间财富与社会信用。'
    },
    {
      id: 'evt-grand-canal',
      year: '1280—1293',
      sortYear: 1289,
      title: '开凿京杭大运河（会通河与通惠河）',
      category: 'economy',
      categoryLabel: '经济与制度',
      impact: '南北经济动脉重塑',
      summary: '因政治中心北移大都，而财赋仰仗江南，元廷先后开挖山东会通河与郭守敬主持的通惠河，截弯取直，首次实现江南漕粮经内河直抵大都积水潭。',
      quote: '“自临清至通州，舟楫之利直达京师，截隋唐洛阳之弯，成今日京杭大运河之直道。”',
      quoteSource: '水利史研究综合记述',
      detail: '隋唐大运河以洛阳为中心呈“之”字形走向；元朝直接打通山东丘陵段（会通河，后经永乐扩建）与大都城下通惠河，将全长缩短九百余公里，并辅以朱清、张瑄开拓的江南海运线，构建了元明清六百年北京建都的生命线。'
    },
    {
      id: 'evt-yuanqu-culture',
      year: '1270s—1330s',
      sortYear: 1295,
      title: '元曲兴盛与市井文化奇观',
      category: 'culture',
      categoryLabel: '文化与汉地社会',
      impact: '中国戏曲与文人画双峰',
      summary: '科举停废促使大量受过良好教育的汉族文人转入书会、勾栏撰写杂剧与散曲，涌现关汉卿、马致远、郑光祖、白朴“四大家”及王实甫，同时造就元四家山水画巅峰。',
      quote: '“地也，你不分好歹何为地！天也，你错勘贤愚枉做天！”',
      quoteSource: '关汉卿《感天动地窦娥冤》第三折',
      detail: '科举断绝虽阻塞了汉人儒士的传统仕进之路，却意外解放了士大夫的笔墨枷锁，使民间口语、戏曲音乐与士人深沉的身世悲慨融为一体；与此同时，不仕的江南士人在“元四家”（黄公望、吴镇、倪瓒、王蒙）与赵孟頫带领下，开创了寄情山水的写意文人画新纪元。'
    },
    {
      id: 'evt-yanyou-keju',
      year: '1313—1315',
      sortYear: 1315,
      title: '延祐复科（恢复科举）',
      category: 'culture',
      categoryLabel: '文化与汉地社会',
      impact: '中断近八十年后重开仕途',
      summary: '元仁宗于1313年颁布科举诏，1315年举行首科会试，以程朱理学注疏为标准答案。然而名额实行“四等人均分制”，汉人、南人与蒙古、色目录取比例极为悬殊。',
      quote: '“天下选士，乡试三百人，蒙古、色目、汉人、南人各七十五人；会试百人，各二十五人。”',
      quoteSource: '《元史·选举志一》',
      detail: '自窝阔台戊戌选试后科举中断近八十年，延祐复科对汉族士人意义重大，张起岩、欧阳玄等由此登第。但考试制度本身赤裸裸体现民族等级：蒙古、色目人只考两场且考题较浅，汉人、南人则需过三场经义策论难关，争夺同等25%的狭小名额。'
    },
    {
      id: 'evt-nanpo-coup',
      year: '1323',
      sortYear: 1323,
      title: '南坡之变',
      category: 'politics',
      categoryLabel: '政治与皇位更迭',
      impact: '仁宗系覆灭与弑君先例',
      summary: '锐意革新、追夺前相铁木迭儿官爵的元英宗，从上都南返大都途中驻跸南坡，铁木迭儿义子御史大夫铁失率阿速卫兵夜袭御幄，刺杀英宗与右丞相拜住。',
      quote: '“八月癸亥，车驾南还，驻跸南坡。是夕，御史大夫铁失等谋逆，以阿速卫兵为外应，弑帝于卧所。”',
      quoteSource: '《元史·英宗本纪》',
      detail: '“南坡之变”是元朝建国以来首次在任皇帝遭到宫廷政变刺杀。凶手铁失旋即迎立镇守漠北的晋王也孙铁木儿（泰定帝），彻底打断了至治年间的法制革新进程，朝廷威信急剧滑坡。'
    },
    {
      id: 'evt-two-capitals-war',
      year: '1328',
      sortYear: 1328,
      title: '两都之战（天历之变）',
      category: 'politics',
      categoryLabel: '政治与皇位更迭',
      impact: '大都权臣胜出 · 二十五年频迭',
      summary: '泰定帝驾崩上都，倒剌沙立九岁太子阿速吉八（天顺帝）；留守大都的燕铁木儿立即起兵拥立武宗次子图帖睦尔（元文宗），两都激战两月后大都获胜。',
      quote: '“自天历以来，权臣燕铁木儿握兵柄、擅威福，宗王诸臣莫敢仰视。”',
      quoteSource: '《元史·燕铁木儿传》评述语意',
      detail: '此役动用数十万大军厮杀于居庸关、通州与陕西等地，实质是草原色目派系（上都）与大都宿卫武宗旧部（大都）的总摊牌。战后文宗虽胜，实权却被燕铁木儿全面绑架，引发翌年明宗暴卒、宁宗五十三天早夭的连环动荡。'
    },
    {
      id: 'evt-jialu-river',
      year: '1351',
      sortYear: 1351,
      title: '贾鲁治河与“石人一只眼”',
      category: 'economy',
      categoryLabel: '经济与制度',
      impact: '水利工程奇功与王朝催命符',
      summary: '黄河连年决口泛滥，威胁大运河漕运与盐场。丞相脱脱力排众议任用工部尚书贾鲁，征发汴梁、大名等十三路民夫十五万、军士二万修治黄河故道。',
      quote: '“石人一只眼，挑动黄河天下反。”',
      quoteSource: '《元史·河渠志》及陶宗仪《南村辍耕录》载元末童谣',
      detail: '从工程学而言，贾鲁“疏塞并举”、半年内成功合龙白茅堤，堪称古代治黄杰作；然而元廷官吏克扣粮饷、严苛督工，加之至正变钞引发通胀，白莲教顺势预埋独眼石人激发民变，十五万疲惫不堪的河工成为红巾军的现成兵源。'
    },
    {
      id: 'evt-red-turban',
      year: '1351—1368',
      sortYear: 1352,
      title: '红巾军起义与天下割据',
      category: 'military',
      categoryLabel: '军事与统一',
      impact: '元朝在中原统治土崩瓦解',
      summary: '1351年五月刘福通、韩山童在颍州起义，头裹红巾为号；徐寿辉、郭子兴、张士诚、方国珍等蜂起江淮。1355年刘福通立韩林儿建“宋”政权并分兵北伐。',
      quote: '“贫极江南，富称塞北……今也民穷财尽，揭竿而起，皆以‘杀尽胡人’或‘兴复宋室’为号。”',
      quoteSource: '综合《元史·顺帝纪》与元末明初野史记述',
      detail: '起初元廷尚靠脱脱集结重兵节节克复，然而1354年高邮之战脱脱被顺帝猜忌赐死后，元朝中央军彻底失去统帅，地方政局沦为汉人地主团练与蒙元军阀（察罕帖木儿、扩廓帖木儿）互斗的局面，朱元璋得以在江南从容整合江山。'
    },
    {
      id: 'evt-ming-northward',
      year: '1368',
      sortYear: 1368,
      title: '明军北伐与退出大都',
      category: 'military',
      categoryLabel: '军事与统一',
      impact: '大元结束中原统治 · 北元开启',
      summary: '1368年正月朱元璋在应天府称帝建明；徐达、常遇春率二十五万北伐大军连克山东、河南，八月初攻入大都。元顺帝已于七月廿八日夜率太子宗室北遁上都。',
      quote: '“驱逐胡虏，恢复中华，立纲陈纪，救济斯民。”',
      quoteSource: '朱元璋《奉天讨元北伐檄文》',
      detail: '元顺帝并未像宋徽钦二帝那样被俘，而是保存黄金家族核心主力退回漠北草原（史称北元），继续使用“大元”国号与明朝对峙数十年。大元在中原九十八年（1271—1368）的统治宣告结束，但行省制与大一统疆域版图深刻塑形了明清中国。'
    }
  ],

  /* 模块 5：专题视角——「汉人眼中的大元：碰撞、压抑与融合」 */
  hanPerspective: {
    intro: '置身于元朝近百年历史现场，汉族士人与普通黎庶（尤其是曾长期处于南宋治下的“南人”）经历着身份落差、文化转向、赋役压迫，却也共同见证并参与了大一统格局与市井文明的重构。以下从四个核心维度客观剖析这段复杂张力：',
    pillars: [
      {
        id: 'status',
        tabTitle: '身份与阶层',
        subtitle: '四等人制实态与“九儒十丐”辨析',
        badge: '制度张力',
        summary: '元代官方虽未在单一成文法典中写明“四等人法”，但在科举、仕宦、司法量刑与兵权分配上，事实上形成了蒙古、色目、汉人（原金地汉族及契丹女真等）、南人（原南宋军民）的梯级差序。',
        points: [
          {
            title: '政权与司法的实际不平等',
            detail: '各级地方与机构长官“达鲁花赤”原则上由蒙古、色目人担任；《元典章》中屡见“蒙古人殴打汉人，不得还报，只许赴官陈诉”等量刑与保甲禁兵器（禁汉人南人私藏弓箭兵器）的差异规定。'
          },
          {
            title: '科举名额的极度倾斜',
            detail: '1315年延祐复科定额：乡试300人、会试100人，四等人各占25%。然而南人、汉人合计人口占全国八成以上，蒙古与色目仅占数个百分点；且蒙古、色目考两场，汉人、南人考三场，录取难度相差悬殊。'
          },
          {
            title: '“九儒十丐”的历史真实度辨析',
            detail: '民间常传“一官二吏……七匠八娼九儒十丐”，此语出自南宋遗民谢枋得《叠山集》与郑思肖《心史》，反映的是江南士大夫面对科举停废、沦为幕僚吏员的深切讽喻与失落感；事实上元代官定户籍把“儒户”单列，给予免除部分杂泛差役的优惠，并非真将儒生排在乞丐之上，不可将遗民抒愤直接等同于官方律令。'
          }
        ],
        quote: '“今世俗之言曰：一官、二吏、三僧、四道、五医、六工、七猎、八民、九儒、十丐。各有所执，以自衣食。”',
        quoteSource: '谢枋得《叠山集·送方伯载归三山序》（南宋遗民的心理写照）'
      },
      {
        id: 'literati',
        tabTitle: '文人的转向与文化奇观',
        subtitle: '科举断绝近八十年催生的元曲与文人画',
        badge: '文化突围',
        summary: '从1238年戊戌选试到1315年延祐复科，北方科举停罢长达七十七年（南宋灭亡后亦断绝三十六年）。士大夫失去了“学而优则仕”的唯一通路，被迫沉入市井与山林，反而造就中国文化史上罕见的市民文学与写意艺术爆发。',
        points: [
          {
            title: '入“书会”与勾栏：元杂剧与散曲的黄金时代',
            detail: '众多下层知识分子跻身大都、平阳、杭州“书会”为梨园写戏，用生动的北方民间白话替代典雅诗文。关汉卿在《窦娥冤》中借弱女子呼喊“天地错勘贤愚”，马致远在《秋思》中叹尽“枯藤老树昏鸦”的游子苍凉。'
          },
          {
            title: '“士气”转入笔墨：元四家与书画革新',
            detail: '在江南，“不仕异代”或仕途受抑的文人将全部精神孤寂寄托于水墨山林。赵孟頫倡“作画贵有古意”，黄公望《富春山居图》、倪瓒“逸笔草草”确立了后世六百年中国文人画的审美标杆。'
          },
          {
            title: '通俗小说与多语言融合',
            detail: '瓦舍勾栏中的讲史话本持续演进，施耐庵、罗贯中等元末明初文人在此基础上孕育出《水浒传》《三国演义》的叙事雏形；日常汉语亦吸收“胡同”“站”“蘑菇”等蒙元词汇。'
          }
        ],
        quote: '“我是个蒸不烂、煮不熟、捶不匾、炒不爆、响珰珰一粒铜豌豆！”',
        quoteSource: '关汉卿散曲《南吕·一枝花·不伏老》（知识分子转向市井后的傲骨自白）'
      },
      {
        id: 'livelihood',
        tabTitle: '民生与赋役',
        subtitle: '江南重税、宝钞贬值与黄河压垮骆驼',
        badge: '生计实录',
        summary: '元朝北方主要实行“税粮+科差（丝料、包银）”，江南则延续南宋公田重租，并承担全帝国最主要的财政输血；至正年间财政透支后的纸币崩盘与大规模河工征发，最终撕裂了社会承受底线。',
        points: [
          {
            title: '江南财赋重负与包税搜刮',
            detail: '平宋后元廷长期依靠江南粮赋经运河、海运北供大都。两浙、江东租税尤重，官僚与江南富豪兼并土地，中小自耕农纷纷沦为佃户甚至驱口（农奴），民间叹“富者连阡陌，贫者无立锥”。'
          },
          {
            title: '宝钞：从“以纸为金”到恶性通胀',
            detail: '中统元年（1260）起初备银发行，百姓极信中统钞；至元二十四年（1287）印量激增数十倍而行贬值后的至元钞；至正十年（1350）强发“至正交钞”，一日印造不可数计，民间“十贯钞不敌一斗粟”，直接剥夺小民储蓄。'
          },
          {
            title: '1351年黄河治役：最后一根稻草',
            detail: '黄河决口连年，至正十一年十五万民夫沿河苦役、口粮遭扣，白莲教顺势散布“石人一只眼”谶言，底层生存危机瞬间化为席卷全国的红巾军大起义。'
          }
        ],
        quote: '“堂堂大元，奸佞专权。开河变钞祸根源，惹红巾万千。”',
        quoteSource: '《草木子》引元末《醉太平》小令（时人对亡元根源的精准民间总结）'
      },
      {
        id: 'legacy',
        tabTitle: '客观的历史遗产',
        subtitle: '跳出悲情视角：大一统、行省与中西交融',
        badge: '历史定格',
        summary: '脱离单一悲情叙事，站在中华文明与欧亚世界史的宏阔尺度审视，大元王朝以其空前胸襟与制度建树，为近代中国的版图与治理奠定了不可磨灭的根基。',
        points: [
          {
            title: '大一统疆域与西藏、台湾入版图',
            detail: '彻底结束了唐安史之乱与五代十国以来辽、宋、夏、金、大理长期分裂对峙的局面；首次设“宣政院”将雪域西藏直接纳入中央政府行政管辖，设“澎湖巡检司”管辖澎湖与台湾地区，云南亦正式置省。'
          },
          {
            title: '“行省制”塑形现代中国省区',
            detail: '行中书省体制打破了山川形便的割据天然条件，兼顾中央集权与地方行政效率，直接成为明清“布政使司/省”及现代中国省级区划的原型。'
          },
          {
            title: '驿站交通与世界科学文化大交流',
            detail: '遍布亚欧的“站赤”（驿站）与“急递铺”体系极大加速了信息与商贸流通；阿拉伯天文学（扎马鲁丁万年历）、波斯医学、火炮技术与郭守敬《授时历》、黄道婆棉纺织革新共同书写了中西科技交汇的高峰。'
          }
        ],
        quote: '“元有天下，薄海内外，人迹所及，皆置驿传，使驿往来，如行国中。”',
        quoteSource: '《元史·地理志一》（大一统视野下的交通与边疆整合）'
      }
    ],
    /* 1315 延祐复科四等人名额分配（来源：《元史·选举志一》） */
    kejuQuota: [
      { group: '蒙古', xiangshi: 75, huishi: 25, exams: '两场（经问+策）', note: '人口占比极少，录取率最高' },
      { group: '色目', xiangshi: 75, huishi: 25, exams: '两场（经问+策）', note: '西域各族，试题较浅易' },
      { group: '汉人', xiangshi: 75, huishi: 25, exams: '三场（经义+古赋+策）', note: '包含原金治下汉族、契丹、女真等，竞争激烈' },
      { group: '南人', xiangshi: 75, huishi: 25, exams: '三场（经义+古赋+策）', note: '原南宋治下人口最稠密地区，录取难度最苛' }
    ],
    /* 元代纸币发行规模与购买力演化（来源：《元史·食货志五》重要历史节点） */
    currencyMilestones: [
      { year: '1260 中统元年', issueNote: '印造约7.3万锭（折钞）', purchasingIndex: 96, status: '丝银备兑 · 信用极高' },
      { year: '1276 灭宋前后', issueNote: '年印逾140万锭', purchasingIndex: 74, status: '疆域扩大 · 轻度增发' },
      { year: '1287 至元廿四年', issueNote: '颁“至元钞”1贯折中统5贯', purchasingIndex: 48, status: '官方贬值五倍' },
      { year: '1311 至大四年', issueNote: '仁宗废“至大银钞”止损', purchasingIndex: 55, status: '回归至元钞暂稳' },
      { year: '1350 至正十年', issueNote: '强发“至正交钞”每日滥印', purchasingIndex: 12, status: '物价逾十倍 · 钞法崩盘' }
    ]
  }
};
