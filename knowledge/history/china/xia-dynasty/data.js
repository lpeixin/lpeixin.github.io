/**
 * 夏朝历史脉络与政权演变 · 结构化历史数据集
 * 依据：《史记·夏本纪》《竹书纪年》《尚书》《左传》《国语》及夏商周断代工程、二里头遗址考古研究成果整理。
 * 注：夏代尚未发现可与殷墟甲骨文比肩的自证文字，文中纪年与国运指数均标注为基于传世史料与断代研究的定性参考。
 */
(function (global) {
  'use strict';

  const XIA_DATA = {
    meta: {
      title: '夏 · 华夏第一王朝',
      period: '约公元前2070年 — 约公元前1600年',
      durationYears: 471,
      generations: 14,
      kingsCount: 17,
      stagesCount: 5,
      capitalsCount: 7
    },

    heroStats: [
      {
        id: 'stat-years',
        target: 471,
        prefix: '约 ',
        suffix: ' 年',
        label: '传统纪年跨度',
        sub: '约前2070—前1600年（断代工程）'
      },
      {
        id: 'stat-kings',
        target: 17,
        prefix: '14代 ',
        suffix: ' 王',
        label: '世系传代规模',
        sub: '含父死子继、兄终弟及与无王中断期'
      },
      {
        id: 'stat-stages',
        target: 5,
        prefix: '',
        suffix: ' 大阶段',
        label: '政权兴衰脉络',
        sub: '奠基 → 失国 → 中兴 → 转衰 → 覆灭'
      },
      {
        id: 'stat-capitals',
        target: 7,
        prefix: '',
        suffix: ' 次迁徙',
        label: '主要都邑变迁',
        sub: '阳城至斟鄩的伊洛—豫东迁徙轴线'
      }
    ],

    stages: [
      {
        id: 'all',
        label: '全部时期',
        shortLabel: '全朝总览',
        period: '约前2070—前1600年',
        tone: 'neutral',
        note: '纵览夏朝自大禹治水立国、太康失国与羿浞代夏、少康中兴至履癸亡国约471年兴衰起伏。'
      },
      {
        id: 'founding',
        label: '奠基与建立',
        shortLabel: '奠基立朝',
        period: '禹 · 启（约前2070—前2018年）',
        tone: 'bronze',
        note: '大禹疏导洪水、涂山会诸侯而定九州；启破禅让、战有扈氏于甘，确立“家天下”王位世袭制。'
      },
      {
        id: 'crisis',
        label: '太康失国与羿浞代夏',
        shortLabel: '失国代夏',
        period: '太康至无王四十载（约前2017—前1915年）',
        tone: 'cinnabar',
        note: '太康游畋失政，有穷氏后羿乘虚距河；寒浞继杀后羿并杀夏王相，夏室一度断绝约四十年。'
      },
      {
        id: 'revival',
        label: '少康中兴与鼎盛扩展',
        shortLabel: '中兴鼎盛',
        period: '少康至不降（约前1914—前1732年）',
        tone: 'bronze',
        note: '少康历练有仍、有虞，联合伯靡灭寒浞复国；帝予作甲东征灭豷，经槐、芒、泄至不降国力臻于全盛。'
      },
      {
        id: 'decline',
        label: '宗支交替与乱政衰落',
        shortLabel: '转衰动荡',
        period: '扃至发（约前1731—前1633年）',
        tone: 'gold',
        note: '不降内禅其弟扃，王位再历堂支回传至孔甲；孔甲好鬼神、乱政德，诸侯渐畔，夏室步入下行。'
      },
      {
        id: 'fall',
        label: '末世暴政与亡国',
        shortLabel: '夏桀亡国',
        period: '履癸 / 夏桀（约前1632—前1600年）',
        tone: 'cinnabar',
        note: '履癸穷奢极欲、诛杀关龙逢、囚汤夏台；商汤合伊尹与诸侯起兵，鸣条之战大败夏师，夏朝覆灭。'
      }
    ],

    // 14代17王 + [后羿/寒浞代夏]无王时期（严格按时间序排列）
    monarchs: [
      {
        id: 'yu',
        order: 1,
        generation: 1,
        name: '禹',
        otherNames: '大禹 · 姒文命',
        isInterregnum: false,
        reignApprox: '约前2070—前2026年（在位约45年说，含摄政期）',
        durationYears: 45,
        capital: '阳城（今河南登封） / 阳翟（今河南禹州）',
        relationPrev: '受舜禅让，华夏首王',
        relationNext: '传位伯益不成，子启继立',
        parentId: null,
        prevId: null,
        successionType: 'opening',
        stage: 'founding',
        sealTag: '建国',
        featured: true,
        stabilityScore: 86,
        metrics: { authority: 85, legitimacy: 92, territory: 82, stability: 86 },
        summary: '夏后氏奠基者，平治水土、大会涂山诸侯，划定九州并铸九鼎，开启夏朝王统。',
        achievementsAndEvents: [
          '继承父鲧遗业，改堵为疏，历时十三载平定黄河与江淮水患，奠定农耕定居秩序。',
          '大会诸侯于涂山，“执玉帛者万国”，确立天下共主威权；诛杀迟到的防风氏。',
          '划定九州贡赋，收九牧之金铸九鼎以象征王权与天下秩序；晚年东巡至会稽病卒。'
        ],
        relatedCharacterIds: ['yu', 'gun', 'tushanshi', 'gaoyao', 'boyi', 'qi'],
        sources: ['《史记·夏本纪》', '《尚书·禹贡》', '《左传·哀公七年》', '《竹书纪年》']
      },
      {
        id: 'qi',
        order: 2,
        generation: 2,
        name: '启',
        otherNames: '夏后启 · 帝启',
        isInterregnum: false,
        reignApprox: '约前2025—前2018年（在位约9—10年）',
        durationYears: 10,
        capital: '阳翟（今河南禹州） / 安邑说',
        relationPrev: '禹之子 · 破禅让而自立',
        relationNext: '子太康继位（父死子继）',
        parentId: 'yu',
        prevId: 'yu',
        successionType: 'filial',
        stage: 'founding',
        sealTag: '世袭',
        featured: true,
        stabilityScore: 82,
        metrics: { authority: 84, legitimacy: 78, territory: 82, stability: 82 },
        summary: '取代伯益确立“家天下”王位世袭制，在甘之战平定有扈氏反抗，奠定世袭王朝法统。',
        achievementsAndEvents: [
          '禹崩后，诸侯朝觐启而不朝益（《竹书纪年》则直载“益干启位，启杀之”），禅让制正式转为世袭制。',
          '有扈氏以“不服启违禅让古制”起兵抗命，启率六卿大战于甘并作《甘誓》严明军法，遂灭有扈氏。',
          '钧台大享诸侯，巩固王权；晚年曾因耽乐《九辩》《九歌》并引发庶子武观西河之乱。'
        ],
        relatedCharacterIds: ['qi', 'yu', 'tushanshi', 'boyi', 'youhushi', 'wuguan', 'xizhong'],
        sources: ['《史记·夏本纪》', '《尚书·甘誓》', '《竹书纪年》', '《左传·昭公四年》']
      },
      {
        id: 'taikang',
        order: 3,
        generation: 3,
        name: '太康',
        otherNames: '帝太康',
        isInterregnum: false,
        reignApprox: '约前2017—前1999年（传统约19—29年，在位多游畋）',
        durationYears: 19,
        capital: '斟鄩（今河南洛阳偃师一带）',
        relationPrev: '启之长子 · 父死子继',
        relationNext: '弟仲康继位（兄终弟及）',
        parentId: 'qi',
        prevId: 'qi',
        successionType: 'filial',
        stage: 'crisis',
        sealTag: '失国',
        featured: true,
        stabilityScore: 42,
        metrics: { authority: 36, legitimacy: 48, territory: 40, stability: 38 },
        summary: '沉湎田猎、荒废政务，游于洛表十旬弗返，遭有穷氏后羿拒于黄河之北而失国。',
        achievementsAndEvents: [
          '迁居斟鄩后盘游无度，越黄河渡洛水久猎不归，导致朝纲松弛、万民怨望。',
          '东夷有穷氏首领后羿因民弗忍，率部乘虚陈兵于黄河渡口（“因夏民以代夏政”），阻截太康归路。',
          '太康被迫流寓阳夏等地至死；其五位兄弟随母奉养于洛水之滨，怨慕而作《五子之歌》警示失政之痛。'
        ],
        relatedCharacterIds: ['taikang', 'qi', 'houyi', 'five-brothers', 'zhongkang'],
        sources: ['《史记·夏本纪》', '《尚书·五子之歌》', '《左传·襄公四年》', '《竹书纪年》']
      },
      {
        id: 'zhongkang',
        order: 4,
        generation: 3,
        name: '仲康',
        otherNames: '帝仲康',
        isInterregnum: false,
        reignApprox: '约前1998—前1986年（在位约13年）',
        durationYears: 13,
        capital: '斟鄩（实受制于后羿）',
        relationPrev: '启之子，太康弟 · 兄终弟及',
        relationNext: '子相继位（父死子继）',
        parentId: 'qi',
        prevId: 'taikang',
        successionType: 'fraternal',
        stage: 'crisis',
        sealTag: '傀儡',
        featured: false,
        stabilityScore: 46,
        metrics: { authority: 40, legitimacy: 55, territory: 45, stability: 44 },
        summary: '太康失国后被立为傀儡君主，虽受制于后羿，仍试图整饬朝纲、命胤侯征伐废时乱日的羲和。',
        achievementsAndEvents: [
          '太康客死后，夏王室大权已落入后羿之手，仲康虽承王号而实难自专。',
          '命胤侯统帅六师征讨沉溺酒色、废弛历法日食警报的羲氏与和氏（《尚书·胤征》），借以申明王法与军权。',
          '在位十余年忧愤而终，未能彻底摆脱有穷氏挟制。'
        ],
        relatedCharacterIds: ['zhongkang', 'taikang', 'houyi', 'yinhou', 'xiang'],
        sources: ['《史记·夏本纪》', '《尚书·胤征》', '《左传·昭公十七年》']
      },
      {
        id: 'xiang',
        order: 5,
        generation: 4,
        name: '相',
        otherNames: '帝相',
        isInterregnum: false,
        reignApprox: '约前1985—前1958年（在位约28年）',
        durationYears: 28,
        capital: '帝丘 / 商丘（今河南濮阳西南）',
        relationPrev: '仲康之子 · 父死子继',
        relationNext: '被寒浞子浇所杀，夏室一度断绝',
        parentId: 'zhongkang',
        prevId: 'zhongkang',
        successionType: 'filial',
        stage: 'crisis',
        sealTag: '流亡',
        featured: true,
        stabilityScore: 34,
        metrics: { authority: 30, legitimacy: 46, territory: 32, stability: 28 },
        summary: '被后羿逼离斟鄩、东依同姓二斟而居帝丘，最终在寒浞父子合围中被杀，孕妻后缗逃出。',
        achievementsAndEvents: [
          '即位后受有穷氏逼迫，退居帝丘，依附夏同姓诸侯斟灌氏、斟寻氏维持残余夏统。',
          '一度征伐淮夷、风夷、黄夷等东夷部族以图自强。',
          '寒浞杀后羿篡夺政权后，命其子浇率军先破二斟，继而攻灭帝丘杀相；相妃后缗有孕自墙窦逃归有仍氏。'
        ],
        relatedCharacterIds: ['xiang', 'zhongkang', 'houyi', 'hanzhuo', 'jiao', 'houmin', 'erzhen'],
        sources: ['《左传·哀公元年》', '《竹书纪年》', '《史记·夏本纪》']
      },
      {
        id: 'interregnum-yi-zhuo',
        order: null,
        generation: null,
        name: '后羿 · 寒浞代夏',
        otherNames: '无王时期 · 有穷氏与伯明氏篡政',
        isInterregnum: true,
        reignApprox: '约前1957—前1915年（文献称“无王四十年”左右）',
        durationYears: 42,
        capital: '穷石 / 斟鄩 / 过、戈分封',
        relationPrev: '后羿距太康，寒浞弑羿杀相',
        relationNext: '伯靡联合少康灭寒浞父子复夏',
        parentId: 'xiang',
        prevId: 'xiang',
        successionType: 'interregnum',
        stage: 'crisis',
        sealTag: '无王',
        featured: true,
        stabilityScore: 18,
        metrics: { authority: 25, legitimacy: 8, territory: 30, stability: 15 },
        summary: '夏朝正统中断的“无王时期”：后羿夺夏政而迷恋田猎，反被其相寒浞谋杀；寒浞自立并分封二子浇、豷，施行高压统治约四十年。',
        achievementsAndEvents: [
          '后羿取代夏王操纵大权，既而效仿太康沉溺于田猎，不恤民事，重用被逐伯明氏出身的寒浞为相。',
          '寒浞外施小惠、内结羿之家众，待羿打猎归来时杀而烹之，占夺其妻室与夏室权位。',
          '寒浞遣子浇（封于过）与豷（封于戈）攻灭斟灌、斟寻并杀夏王相，追捕遗腹子少康，夏统中绝约四十年。'
        ],
        relatedCharacterIds: ['houyi', 'hanzhuo', 'jiao', 'yi-son', 'xiang', 'shaokang', 'bomi'],
        sources: ['《左传·襄公四年》', '《左传·哀公元年》', '《竹书纪年》', '《楚辞·天问》']
      },
      {
        id: 'shaokang',
        order: 6,
        generation: 5,
        name: '少康',
        otherNames: '帝少康 · 中兴之主',
        isInterregnum: false,
        reignApprox: '约前1914—前1893年（在位约21—22年）',
        durationYears: 22,
        capital: '夏邑 / 斟鄩（复归夏都）',
        relationPrev: '相之遗腹子 · 复国中兴',
        relationNext: '子予（季杼）继位（父死子继）',
        parentId: 'xiang',
        prevId: 'interregnum-yi-zhuo',
        successionType: 'filial',
        stage: 'revival',
        sealTag: '中兴',
        featured: true,
        stabilityScore: 84,
        metrics: { authority: 84, legitimacy: 90, territory: 78, stability: 85 },
        summary: '生于母家有仍氏，历牧正、庖正磨砺，得有虞氏“一成一旅”之基，会合忠臣伯靡诛灭寒浞复夏。',
        achievementsAndEvents: [
          '少康自幼在外祖母家有仍氏长大，任牧正；遭寒浞子浇追杀后奔赴有虞氏（今河南虞城）任庖正。',
          '虞君虞思赏识其才，妻以二姚并封以纶邑，“有田一成，有众一旅”，逐步聚拢夏室旧部、布施德政。',
          '联合逃奔有鬲氏的夏遗臣伯靡集结二斟遗民攻入夏都灭寒浞；少康亲自设计诱杀寒浇，终结近四十年篡乱，史称“少康中兴”。'
        ],
        relatedCharacterIds: ['shaokang', 'houmin', 'eryao', 'bomi', 'erzhen', 'hanzhuo', 'jiao', 'zhu'],
        sources: ['《左传·哀公元年》', '《史记·夏本纪》', '《竹书纪年》', '《国语·吴语》']
      },
      {
        id: 'zhu',
        order: 7,
        generation: 6,
        name: '予',
        otherNames: '帝予 · 帝杼 · 季杼',
        isInterregnum: false,
        reignApprox: '约前1892—前1876年（在位约17年）',
        durationYears: 17,
        capital: '原（今河南济源）→ 老丘（今河南开封陈留）',
        relationPrev: '少康之子 · 父死子继',
        relationNext: '子槐继位（父死子继）',
        parentId: 'shaokang',
        prevId: 'shaokang',
        successionType: 'filial',
        stage: 'revival',
        sealTag: '鼎盛',
        featured: true,
        stabilityScore: 91,
        metrics: { authority: 92, legitimacy: 90, territory: 93, stability: 90 },
        summary: '少康之子，继位前亲灭寒豷，继位后迁都老丘、革新甲兵、东征东夷，使夏朝国势跃居极盛。',
        achievementsAndEvents: [
          '少康复国战役中，予（季杼）奉命东出诱灭寒浞次子豷于戈，彻底肃清寒氏余党。',
          '继位后先居原，旋即东迁都邑至老丘（今开封东南），将夏王朝战略重心东推以经略东夷。',
          '《世本》《竹书纪年》载“杼作甲”（改良皮甲与矛戈兵器），率军东征东夷直至东海，九夷宾服，夏道大盛。'
        ],
        relatedCharacterIds: ['zhu', 'shaokang', 'yi-son', 'huai'],
        sources: ['《史记·夏本纪》', '《竹书纪年》', '《左传·哀公元年》', '《世本》']
      },
      {
        id: 'huai',
        order: 8,
        generation: 7,
        name: '槐',
        otherNames: '帝槐 · 帝芬',
        isInterregnum: false,
        reignApprox: '约前1875—前1850年（在位约26—44年说）',
        durationYears: 26,
        capital: '老丘（今河南开封一带）',
        relationPrev: '予之子 · 父死子继',
        relationNext: '子芒继位（父死子继）',
        parentId: 'zhu',
        prevId: 'zhu',
        successionType: 'filial',
        stage: 'revival',
        sealTag: '承平',
        featured: false,
        stabilityScore: 89,
        metrics: { authority: 88, legitimacy: 90, territory: 90, stability: 89 },
        summary: '承继予之强盛基业，九夷（畎夷、于夷、方夷等）纷纷来朝献贡，夏朝秩序高度稳定。',
        achievementsAndEvents: [
          '稳固老丘都畿与豫东、淮泗控制，将帝予东征成果转化为长期藩属朝贡关系。',
          '《竹书纪年》记“九夷来御”（畎、于、方、黄、白、赤、玄、风、阳九夷归附），外部边患大幅缓和。',
          '在位二十余年间少有大规模战事，政局平稳。'
        ],
        relatedCharacterIds: ['huai', 'zhu', 'mang'],
        sources: ['《史记·夏本纪》', '《竹书纪年》']
      },
      {
        id: 'mang',
        order: 9,
        generation: 8,
        name: '芒',
        otherNames: '帝芒 · 帝荒',
        isInterregnum: false,
        reignApprox: '约前1849—前1832年（在位约18—58年说）',
        durationYears: 18,
        capital: '老丘 / 东巡临海',
        relationPrev: '槐之子 · 父死子继',
        relationNext: '子泄继位（父死子继）',
        parentId: 'huai',
        prevId: 'huai',
        successionType: 'filial',
        stage: 'revival',
        sealTag: '东巡',
        featured: false,
        stabilityScore: 87,
        metrics: { authority: 86, legitimacy: 88, territory: 88, stability: 86 },
        summary: '继续经略东方沿海，施行玄圭沉河礼祭，巡狩东海并曾捕大鱼，彰显夏廷对东方海域之威望。',
        achievementsAndEvents: [
          '即位初行“以玄圭宾于河”大礼，祭祀河神以宣示统治正统与水土安澜。',
          '东巡狩至于海滨，巩固对东夷及沿海诸部族的巡视震慑。',
          '政治沿袭槐代礼制，保持盛夏稳固态势。'
        ],
        relatedCharacterIds: ['mang', 'huai', 'xie'],
        sources: ['《史记·夏本纪》', '《竹书纪年》']
      },
      {
        id: 'xie',
        order: 10,
        generation: 9,
        name: '泄',
        otherNames: '帝泄',
        isInterregnum: false,
        reignApprox: '约前1831—前1816年（在位约16—25年说）',
        durationYears: 16,
        capital: '老丘',
        relationPrev: '芒之子 · 父死子继',
        relationNext: '子不降继位（父死子继）',
        parentId: 'mang',
        prevId: 'mang',
        successionType: 'filial',
        stage: 'revival',
        sealTag: '怀远',
        featured: false,
        stabilityScore: 86,
        metrics: { authority: 85, legitimacy: 87, territory: 86, stability: 85 },
        summary: '重加锡命封赏东夷诸部（畎夷、白夷等六夷），令方国君长正式纳入夏廷爵命体系。',
        achievementsAndEvents: [
          '《竹书纪年》载泄二十一年“命畎夷、白夷、赤夷、玄夷、风夷、阳夷”，正式颁授爵命并确立纳贡与朝会义务。',
          '将武力征伐转向礼制册封，使夏朝周边方国形成较为有序的拱卫圈。'
        ],
        relatedCharacterIds: ['xie', 'mang', 'bujiang', 'jiong'],
        sources: ['《史记·夏本纪》', '《竹书纪年》']
      },
      {
        id: 'bujiang',
        order: 11,
        generation: 10,
        name: '不降',
        otherNames: '帝不降',
        isInterregnum: false,
        reignApprox: '约前1815—前1732年（文献记在位长达59年）',
        durationYears: 59,
        capital: '老丘 / 斟鄩',
        relationPrev: '泄之子 · 父死子继',
        relationNext: '内禅其弟扃（兄终弟及）',
        parentId: 'xie',
        prevId: 'xie',
        successionType: 'filial',
        stage: 'revival',
        sealTag: '圣主',
        featured: true,
        stabilityScore: 90,
        metrics: { authority: 90, legitimacy: 92, territory: 88, stability: 90 },
        summary: '夏代后期极具声望的贤明君主，曾伐九苑；晚年为避继嗣纷争或鉴弟贤能，主动内禅王位于弟扃。',
        achievementsAndEvents: [
          '在位时间颇长（《竹书纪年》称五十九年），初期曾征伐西北部族九苑，拓展与巩固西部屏障。',
          '统治期间夏朝政权稳固、礼制清明，被后世史家视为夏室盛世余晖。',
          '晚年主动将王位内禅于弟扃（一说重演禅让遗风），十年后方逝，由此却也埋下日后宗支回传之伏笔。'
        ],
        relatedCharacterIds: ['bujiang', 'xie', 'jiong', 'kongjia'],
        sources: ['《史记·夏本纪》', '《竹书纪年》']
      },
      {
        id: 'jiong',
        order: 12,
        generation: 10,
        name: '扃',
        otherNames: '帝扃',
        isInterregnum: false,
        reignApprox: '约前1731—前1711年（在位约18—21年）',
        durationYears: 21,
        capital: '老丘 / 西河一带',
        relationPrev: '泄之子，不降弟 · 兄终弟及',
        relationNext: '子廑继位（父死子继）',
        parentId: 'xie',
        prevId: 'bujiang',
        successionType: 'fraternal',
        stage: 'decline',
        sealTag: '兄终',
        featured: false,
        stabilityScore: 76,
        metrics: { authority: 75, legitimacy: 76, territory: 78, stability: 76 },
        summary: '受兄不降内禅即位，在位期间勉力维持旧业，然兄子孔甲一系与弟系之间的潜流暗涌已现。',
        achievementsAndEvents: [
          '承兄不降内禅登基，开启夏朝王统由长房转向次房（扃—廑）的短暂支系转移。',
          '在位约二十一年，政局表面平稳，但未有重大开拓之功，晚年传位其子廑。'
        ],
        relatedCharacterIds: ['jiong', 'bujiang', 'jin', 'kongjia'],
        sources: ['《史记·夏本纪》', '《竹书纪年》']
      },
      {
        id: 'jin',
        order: 13,
        generation: 11,
        name: '廑',
        otherNames: '帝廑 · 胤甲',
        isInterregnum: false,
        reignApprox: '约前1710—前1690年（在位约20—21年）',
        durationYears: 21,
        capital: '西河（今豫北晋南一带）',
        relationPrev: '扃之子 · 父死子继',
        relationNext: '从兄孔甲继位（宗支回传）',
        parentId: 'jiong',
        prevId: 'jiong',
        successionType: 'filial',
        stage: 'decline',
        sealTag: '西河',
        featured: false,
        stabilityScore: 68,
        metrics: { authority: 66, legitimacy: 68, territory: 70, stability: 66 },
        summary: '迁居西河，统治期间气候异常与方国摩擦渐增，无子或宗室逼促，王位复归不降之子孔甲。',
        achievementsAndEvents: [
          '即位后移居西河，《竹书纪年》记其在位时有大旱、十日并出等灾异传闻，暗示农事与民生受挫。',
          '曾封昆吾迁于许，诸侯势力开始各自经略；死后未由本支子嗣承统，而是回传给伯父不降之子孔甲。'
        ],
        relatedCharacterIds: ['jin', 'jiong', 'kongjia', 'bujiang'],
        sources: ['《史记·夏本纪》', '《竹书纪年》']
      },
      {
        id: 'kongjia',
        order: 14,
        generation: 11,
        name: '孔甲',
        otherNames: '帝孔甲',
        isInterregnum: false,
        reignApprox: '约前1689—前1659年（在位约31年）',
        durationYears: 31,
        capital: '西河 / 斟鄩',
        relationPrev: '不降之子，廑从兄 · 宗支回传',
        relationNext: '子皋继位（父死子继）',
        parentId: 'bujiang',
        prevId: 'jin',
        successionType: 'cousin',
        stage: 'decline',
        sealTag: '乱政',
        featured: true,
        stabilityScore: 52,
        metrics: { authority: 54, legitimacy: 48, territory: 55, stability: 49 },
        summary: '《史记》明确指出“孔甲立，好方鬼神，事淫乱，夏后氏德衰，诸侯畔之”，为夏衰关键转折点。',
        achievementsAndEvents: [
          '伯父不降之子，自廑手中重掌大权；因迷信鬼神巫祝、荒怠礼法政事，造成王室威信急剧滑坡。',
          '史载“天降二龙，刘累学扰龙以事孔甲”，实反映其耽于奇技淫巧与奢靡祭祀。',
          '诸侯纷纷离叛，东方的商族（成汤先世）与西方的方国在此时期借机坐大，夏室失去号令天下之力。'
        ],
        relatedCharacterIds: ['kongjia', 'bujiang', 'jin', 'gao'],
        sources: ['《史记·夏本纪》', '《左传·昭公二十九年》', '《国语·周语》']
      },
      {
        id: 'gao',
        order: 15,
        generation: 12,
        name: '皋',
        otherNames: '帝皋 · 昊',
        isInterregnum: false,
        reignApprox: '约前1658—前1648年（在位约11年）',
        durationYears: 11,
        capital: '斟鄩',
        relationPrev: '孔甲之子 · 父死子继',
        relationNext: '子发继位（父死子继）',
        parentId: 'kongjia',
        prevId: 'kongjia',
        successionType: 'filial',
        stage: 'decline',
        sealTag: '颓势',
        featured: false,
        stabilityScore: 48,
        metrics: { authority: 48, legitimacy: 50, territory: 50, stability: 47 },
        summary: '承孔甲衰败之局，未能挽回诸侯叛离趋势，试图恢复对豕韦等旧藩之羁縻而成效有限。',
        achievementsAndEvents: [
          '面对诸侯离析局面，一度命豕韦氏复国以修补伊洛外围同盟，然大势难挽。',
          '在位约十一年卒，葬于殽山南陵，传位于子发。'
        ],
        relatedCharacterIds: ['gao', 'kongjia', 'fa'],
        sources: ['《史记·夏本纪》', '《左传·僖公三十二年》', '《竹书纪年》']
      },
      {
        id: 'fa',
        order: 16,
        generation: 13,
        name: '发',
        otherNames: '帝发 · 惠',
        isInterregnum: false,
        reignApprox: '约前1647—前1633年（在位约15—19年）',
        durationYears: 15,
        capital: '斟鄩',
        relationPrev: '皋之子 · 父死子继',
        relationNext: '子履癸（夏桀）继位',
        parentId: 'gao',
        prevId: 'gao',
        successionType: 'filial',
        stage: 'decline',
        sealTag: '末晖',
        featured: false,
        stabilityScore: 44,
        metrics: { authority: 44, legitimacy: 46, territory: 46, stability: 42 },
        summary: '夏桀之父，即位时诸夷犹有宾礼于门，然实质控制力已局限于伊洛核心地带，东夷渐为商所融。',
        achievementsAndEvents: [
          '即位初年尚有部分东夷使者朝觐（“诸夷宾于王门，再保庸会于上池”），展现王朝最后的体面。',
          '同期东方的商汤势力已兴，逐步蚕食夏朝外围与国。发卒后，其子履癸即位。'
        ],
        relatedCharacterIds: ['fa', 'gao', 'jie', 'chengtang'],
        sources: ['《史记·夏本纪》', '《竹书纪年》']
      },
      {
        id: 'jie',
        order: 17,
        generation: 14,
        name: '履癸（夏桀）',
        otherNames: '帝癸 · 桀（后世谥以贼人多杀曰桀）',
        isInterregnum: false,
        reignApprox: '约前1632—前1600年（在位约31—52年说）',
        durationYears: 32,
        capital: '斟鄩（二里头） / 安邑说',
        relationPrev: '发之子 · 父死子继',
        relationNext: '鸣条兵败放南巢，夏朝覆灭',
        parentId: 'fa',
        prevId: 'fa',
        successionType: 'filial',
        stage: 'fall',
        sealTag: '亡国',
        featured: true,
        stabilityScore: 22,
        metrics: { authority: 34, legitimacy: 12, territory: 24, stability: 16 },
        summary: '夏朝末代君主。自诩“天之有日，犹吾之有民”，大兴瑶台倾宫、诛杀关龙逢、囚汤夏台，终败于鸣条之战，夏亡。',
        achievementsAndEvents: [
          '前期犹有征伐有施氏之武力（得妺喜而归），然随后穷奢极欲，大修倾宫瑶台，重赋苛役致使“时日曷丧，予及汝偕亡”。',
          '亲信赵梁等佞臣，囚商汤于夏台后受贿释放；杀直谏忠臣关龙逢，逼走太史令终古，彻底众叛亲离。',
          '约公元前1600年，商汤与伊尹剪除夏羽翼韦、顾、昆吾，会师鸣条之战大败夏军；桀携妺喜奔南巢而死，夏朝历十四代十七王而终。'
        ],
        relatedCharacterIds: ['jie', 'fa', 'moxi', 'guanlongfeng', 'zhonggu', 'zhaoliang', 'chengtang', 'yiyin'],
        sources: ['《史记·夏本纪》', '《尚书·汤誓》', '《竹书纪年》', '《吕氏春秋》']
      }
    ],

    // 7次主要都城迁徙
    capitals: [
      {
        id: 'cap-yangcheng',
        order: 1,
        name: '阳城',
        modernLoc: '今河南登封告成镇（王城岗遗址）',
        kings: '禹（早期活动中心）',
        period: '约前2070年前后',
        reason: '大禹避舜之子商均于阳城，处于嵩山南麓颍河上游，兼具山川阻固与中原腹地交通枢纽之利。',
        archaeology: '登封王城岗遗址发现龙山文化晚期大型夯土城址及祭祀坑，年代与文献“禹居阳城”高度契合。'
      },
      {
        id: 'cap-yangdi',
        order: 2,
        name: '阳翟',
        modernLoc: '今河南禹州市一带（瓦店遗址）',
        kings: '禹 · 启',
        period: '约前2050—前2018年',
        reason: '随禹、启整合中原万国与颍河流域部族，政治重心沿颍水下移至更开阔的豫中平原。',
        archaeology: '禹州瓦店龙山晚期大型聚落遗址出土精美玉鸟、礼器陶觚与祭祀遗迹，显示高等级中心聚落规格。'
      },
      {
        id: 'cap-zhenxun',
        order: 3,
        name: '斟鄩（伊洛）',
        modernLoc: '今河南洛阳偃师二里头（及巩义一带）',
        kings: '太康 · 仲康（后孔甲、桀亦居）',
        period: '约前2017—前1986年及晚夏',
        reason: '控制伊洛盆地“天下之中”，东扼虎牢、西屏函谷，宜于统筹四方贡赋与青铜冶铸手工业。',
        archaeology: '偃师二里头遗址发现中国最早的宫城、井字形主干道与青铜爵礼器群，是夏中晚期核心都邑实证。'
      },
      {
        id: 'cap-diqiu',
        order: 4,
        name: '帝丘（商丘）',
        modernLoc: '今河南濮阳西南一带',
        kings: '相',
        period: '约前1985—前1958年',
        reason: '后羿据斟鄩代夏政，夏王相被迫向东北方向退避，就近依附同姓方国斟灌氏、斟寻氏图存。',
        archaeology: '豫北冀南交界一带处于夏商文化边缘拉锯区，反映“失国时期”夏王室流亡东徙的被动格局。'
      },
      {
        id: 'cap-yuan',
        order: 5,
        name: '原（济源）',
        modernLoc: '今河南济源市西北（原城）',
        kings: '少康（复国后） → 予（初都）',
        period: '约前1900—前1890年',
        reason: '少康经纶邑复归夏邑后，其子予初建都于豫西北太行南麓之原，背山面河，蓄力整军。',
        archaeology: '豫西北沁济走廊连通晋南与伊洛河谷，是夏族兼控晋南盐池与豫西腹地的关键跳板。'
      },
      {
        id: 'cap-laoqiu',
        order: 6,
        name: '老丘',
        modernLoc: '今河南开封市祥符区陈留东北',
        kings: '予 · 槐 · 芒 · 泄 · 不降',
        period: '约前1885—前1732年',
        reason: '为彻底肃清寒氏余党并大规模经略东夷、淮夷，帝予由原大幅东迁至豫东大平原老丘，夏朝迎向鼎盛。',
        archaeology: '豫东地区岳石文化与二里头文化交流遗存丰富，印证盛夏时期王权向东夷腹地的强力延伸。'
      },
      {
        id: 'cap-xihe',
        order: 7,
        name: '西河 → 复归斟鄩',
        modernLoc: '豫北沁阳/安阳西河至洛阳偃师二里头',
        kings: '扃 · 廑（西河） → 孔甲 · 皋 · 发 · 桀（斟鄩）',
        period: '约前1731—前1600年',
        reason: '夏晚期东方商族兴起，夏室逐步收缩豫东防线，先移西河，继而重返伊洛斟鄩固守腹地直至亡国。',
        archaeology: '二里头遗址三、四期宫殿规模宏大而晚期出现军事防御与动荡迹象，与夏晚期收缩及商汤灭夏时段吻合。'
      }
    ],

    // 核心人物（覆盖5类节点：monarch/royal/consort/minister/rival）
    characters: [
      // 1. 夏朝君主 (monarch)
      {
        id: 'yu',
        name: '大禹',
        role: 'monarch',
        roleLabel: '夏朝君主',
        era: '奠基立朝 · 第1代第1王',
        title: '夏后氏开国之祖（姒姓，名文命）',
        bio: '平治洪水十三载，疏通九川、划定九州贡赋，在涂山大会天下诸侯并铸九鼎象征共主权威。传位初期曾举皋陶、伯益，然客观上为夏朝国家制度奠基。',
        sources: '《史记·夏本纪》《尚书·禹贡》《左传》'
      },
      {
        id: 'qi',
        name: '夏启',
        role: 'monarch',
        roleLabel: '夏朝君主',
        era: '奠基立朝 · 第2代第2王',
        title: '确立“家天下”世袭制度之王',
        bio: '大禹之子。在禹逝后取代原本推举的继承人伯益即位，并在甘之战击败不服世袭制的有扈氏，由此终结部落联盟禅让制，开启父死子继（与兄终弟及并行）的夏朝世袭王权。',
        sources: '《史记·夏本纪》《尚书·甘誓》《竹书纪年》'
      },
      {
        id: 'taikang',
        name: '太康',
        role: 'monarch',
        roleLabel: '夏朝君主',
        era: '危机失国 · 第3代第3王',
        title: '耽乐游畋失国之君',
        bio: '夏启长子。即位后不理政务，往洛水之南长期游猎逾百日不归，引发民怨。东夷有穷氏首领后羿乘虚阻截黄河渡口，太康遂失国客死阳夏。',
        sources: '《尚书·五子之歌》《左传·襄公四年》'
      },
      {
        id: 'zhongkang',
        name: '仲康',
        role: 'monarch',
        roleLabel: '夏朝君主',
        era: '危机失国 · 第3代第4王',
        title: '兄终弟及 · 傀儡中守礼之王',
        bio: '太康之弟。在后羿掌控朝政局面下被立为王，成为夏朝“兄终弟及”首例。虽大权旁落，仍命胤侯讨伐失职的羲和，以振作王室仪威。',
        sources: '《尚书·胤征》《史记·夏本纪》'
      },
      {
        id: 'xiang',
        name: '夏王相',
        role: 'monarch',
        roleLabel: '夏朝君主',
        era: '危机失国 · 第4代第5王',
        title: '流亡帝丘而遭寒浞杀害之王',
        bio: '仲康之子。被后羿排挤出斟鄩后逃往帝丘依附斟灌、斟寻氏。后寒浞弑羿掌权，遣子浇攻破二斟并杀害相，其妻后缗逃归有仍氏孕育少康。',
        sources: '《左传·哀公元年》《竹书纪年》'
      },
      {
        id: 'shaokang',
        name: '少康',
        role: 'monarch',
        roleLabel: '夏朝君主',
        era: '中兴复国 · 第5代第6王',
        title: '忍辱聚众、诛浞复夏的中兴之主',
        bio: '相之遗腹子。出生并长于有仍氏，逃亡有虞氏后娶二姚、居纶邑，凭借“一成一旅”聚众施仁，联合旧臣伯靡消灭寒浞父子，重振夏室，史称“少康中兴”。',
        sources: '《左传·哀公元年》《国语》《竹书纪年》'
      },
      {
        id: 'zhu',
        name: '帝予（季杼）',
        role: 'monarch',
        roleLabel: '夏朝君主',
        era: '鼎盛扩展 · 第6代第7王',
        title: '作甲东征、奠定盛夏霸业之主',
        bio: '少康之子，名予（《左传》称季杼，《国语》称杼）。少康复国时灭寒豷，即位后迁都老丘、革新甲兵并东征至东海，使九夷归顺，将夏朝国力推向巅峰。',
        sources: '《左传·哀公元年》《竹书纪年》《世本》'
      },
      {
        id: 'huai',
        name: '槐（帝芬）',
        role: 'monarch',
        roleLabel: '夏朝君主',
        era: '盛世承平 · 第7代第8王',
        title: '九夷来御的盛夏守成之君',
        bio: '帝予之子，一作帝芬。承继父亲东征余威，稳定豫东老丘都畿与淮泗地区，据载九夷诸部皆遣使朝御，政局颇为宁靖。',
        sources: '《史记·夏本纪》《竹书纪年》'
      },
      {
        id: 'mang',
        name: '芒',
        role: 'monarch',
        roleLabel: '夏朝君主',
        era: '盛世东巡 · 第8代第9王',
        title: '以玄圭沉河、东狩临海之君',
        bio: '帝槐之子。即位后举行玄圭祭河大礼以示正统，并曾率师东巡至于海滨，维系夏朝对东方沿海方国的影响力。',
        sources: '《史记·夏本纪》《竹书纪年》'
      },
      {
        id: 'xie',
        name: '泄',
        role: 'monarch',
        roleLabel: '夏朝君主',
        era: '礼制怀远 · 第9代第10王',
        title: '颁授六夷爵命之王',
        bio: '帝芒之子。将对东夷的武力威慑制度化，正式向畎夷、白夷等六夷颁授爵命并确立贡赋朝会规程。',
        sources: '《史记·夏本纪》《竹书纪年》'
      },
      {
        id: 'bujiang',
        name: '不降',
        role: 'monarch',
        roleLabel: '夏朝君主',
        era: '盛世余晖 · 第10代第11王',
        title: '伐九苑而晚年让位其弟的贤王',
        bio: '泄之子。在位近花甲，曾征伐九苑，维系盛夏法度。晚年主动将王位禅让其弟扃，在夏代宗法未固的时代留下“兄终弟及”且禅让弟室的罕见记载。',
        sources: '《史记·夏本纪》《竹书纪年》'
      },
      {
        id: 'jiong',
        name: '扃',
        role: 'monarch',
        roleLabel: '夏朝君主',
        era: '兄终弟及 · 第10代第12王',
        title: '受兄不降内禅即位之王',
        bio: '泄之子、不降之弟。受兄内禅继位后勉力守成，然次房承统后与长兄一系（孔甲）之间逐步酝酿宗支转换张力。',
        sources: '《史记·夏本纪》《竹书纪年》'
      },
      {
        id: 'jin',
        name: '廑（胤甲）',
        role: 'monarch',
        roleLabel: '夏朝君主',
        era: '西河迁驻 · 第11代第13王',
        title: '居于西河的过渡之君',
        bio: '帝扃之子，又称胤甲。即位后迁居西河，文献记其在位时频现大旱灾异、诸侯渐各行其是，卒后王位回传从兄孔甲。',
        sources: '《史记·夏本纪》《竹书纪年》'
      },
      {
        id: 'kongjia',
        name: '孔甲',
        role: 'monarch',
        roleLabel: '夏朝君主',
        era: '转衰动荡 · 第11代第14王',
        title: '好方鬼神致使诸侯畔之的转折之君',
        bio: '不降之子，自堂弟廑手中承回王位。即位后沉湎鬼神巫祝、荒怠王政礼法，史称“夏后氏德衰，诸侯畔之”，从此夏室由盛转衰，再难中兴。',
        sources: '《史记·夏本纪》《左传·昭公二十九年》'
      },
      {
        id: 'gao',
        name: '皋',
        role: 'monarch',
        roleLabel: '夏朝君主',
        era: '颓势难挽 · 第12代第15王',
        title: '孔甲之子 · 勉力维系旧盟之王',
        bio: '孔甲之子。面对诸侯叛离大势，曾复封豕韦氏以期修补伊洛外围屏藩，然夏室衰势已不可逆。',
        sources: '《史记·夏本纪》《左传·僖公三十二年》'
      },
      {
        id: 'fa',
        name: '发',
        role: 'monarch',
        roleLabel: '夏朝君主',
        era: '末世前夕 · 第13代第16王',
        title: '夏桀之父 · 晚夏过渡之君',
        bio: '帝皋之子，履癸（夏桀）之父。即位初虽尚有东夷使节朝礼于王门，然实质已呈强弩之末，同期东方商族已迅速崛起。',
        sources: '《史记·夏本纪》《竹书纪年》'
      },
      {
        id: 'jie',
        name: '履癸（夏桀）',
        role: 'monarch',
        roleLabel: '夏朝君主',
        era: '末世亡国 · 第14代第17王',
        title: '夏朝末代暴君',
        bio: '发之子，名履癸。在位期间大兴土木、重敛民财，宠信赵梁与妺喜，诛杀忠臣关龙逢，囚禁商汤于夏台而又纵之。终在鸣条之战被商汤击败，放逐南巢而死。',
        sources: '《史记·夏本纪》《尚书·汤誓》《吕氏春秋》'
      },

      // 2. 皇家子女与宗室 (royal)
      {
        id: 'gun',
        name: '鲧',
        role: 'royal',
        roleLabel: '皇家宗室 / 先祖',
        era: '禹前时期',
        title: '夏后氏先祖 · 崇伯',
        bio: '大禹之父，受尧命主持治水九年，采用筑堤壅堵之法未成，后被舜流放殛死于羽山。其治水教训直接促使大禹改行疏导之策。',
        sources: '《尚书·尧典》《史记·夏本纪》'
      },
      {
        id: 'wuguan',
        name: '武观',
        role: 'royal',
        roleLabel: '皇家子女与宗室',
        era: '启之晚期',
        title: '启之庶子 · 西河叛乱宗室',
        bio: '夏启之子（一说即太康五弟之乱所涉宗支，俗称“五观”）。《竹书纪年》载启三十五年放季子武观于西河，武观遂以西河叛，后由彭伯寿率师征平。',
        sources: '《竹书纪年》《左传·昭公元年》《国语·楚语》'
      },
      {
        id: 'five-brothers',
        name: '太康五弟',
        role: 'royal',
        roleLabel: '皇家子女与宗室',
        era: '太康失国时期',
        title: '《五子之歌》述戒宗室兄弟',
        bio: '太康被后羿阻于河北时，其五位兄弟侍奉母亲追随至洛水北岸，追述大禹“皇祖有训，民可近，不可下”之戒，合声作歌讽谏政荒失邦之痛。',
        sources: '《尚书·五子之歌》《史记·夏本纪》'
      },
      {
        id: 'erzhen',
        name: '二斟氏',
        role: 'royal',
        roleLabel: '皇家子女与宗室',
        era: '相至少康时期',
        title: '斟灌氏 · 斟寻氏（夏同姓宗室方国）',
        bio: '与夏王室同为姒姓的东方近支诸侯。夏王相失国后曾长期庇护相；后被寒浞子浇攻灭，然其残余遗民随即与伯靡会师，成为少康复国的中坚力量。',
        sources: '《左传·哀公元年》《竹书纪年》'
      },

      // 3. 妻妾与母系 (consort)
      {
        id: 'tushanshi',
        name: '涂山氏（女娇）',
        role: 'consort',
        roleLabel: '妻妾与母系',
        era: '禹、启时期',
        title: '大禹正妃 · 夏启生母',
        bio: '淮河流域涂山氏部族女子，据载禹于涂山会诸侯时娶之，婚后四日即再度奔波治水，留“三过家门而不入”之典；其子启的诞生与教育奠定夏代首代世袭王基。',
        sources: '《史记·夏本纪》《吕氏春秋》《吴越春秋》'
      },
      {
        id: 'houmin',
        name: '有仍氏（后缗）',
        role: 'consort',
        roleLabel: '妻妾与母系',
        era: '相至少康时期',
        title: '夏王相之妃 · 少康生母',
        bio: '东方有仍氏（今山东济宁微山一带）之女。寒浇灭相并屠戮王室时，怀有身孕的后缗自城墙狗窦逃出奔回母家，产下少康并悉心抚养，使夏朝血脉免于绝嗣。',
        sources: '《左传·哀公元年》'
      },
      {
        id: 'eryao',
        name: '有虞氏二姚',
        role: 'consort',
        roleLabel: '妻妾与母系',
        era: '少康中兴前夜',
        title: '虞君虞思二女 · 少康妻室',
        bio: '少康遭寒浇追捕避难有虞氏（虞国）时，虞思重其王室遗孤之志，将二姚嫁与少康，并赐予纶邑田产与兵众，促成少康“有田一成，有众一旅”的中兴起点。',
        sources: '《左传·哀公元年》'
      },
      {
        id: 'moxi',
        name: '妺喜',
        role: 'consort',
        roleLabel: '妻妾与母系',
        era: '夏桀晚期',
        title: '有施氏献女 · 夏桀宠妃',
        bio: '夏桀攻伐有施氏时所获献女。文献载桀宠爱妺喜而广修倾宫、置酒池肉林；《竹书纪年》《国语》记妺喜因失宠或怨桀，暗通商汤使者伊尹泄夏虚实，加速夏亡。',
        sources: '《国语·晋语一》《竹书纪年》《列女传》'
      },

      // 4. 重要大臣与忠臣 (minister)
      {
        id: 'gaoyao',
        name: '皋陶',
        role: 'minister',
        roleLabel: '重要大臣与忠臣',
        era: '舜禹时期',
        title: '夏初司法始祖 · 禹初拟继承人',
        bio: '东夷部族首领，掌管天下刑狱法度，创“五刑”与士师制度。大禹执政后本欲禅位于皋陶，然皋陶先禹而逝，禹方改举伯益。',
        sources: '《史记·夏本纪》《尚书·皋陶谟》'
      },
      {
        id: 'boyi',
        name: '伯益',
        role: 'minister',
        roleLabel: '重要大臣与忠臣',
        era: '禹、启交接时期',
        title: '治水功臣 · 禅让制末位推举者',
        bio: '秦、赵先祖，佐禹掌火焚山驱兽、治水有功，获禹正式举荐摄行天下政事。禹卒后，在继承权竞逐中败于启（《史记》载其让位于箕山，《竹书纪年》载为启所杀）。',
        sources: '《史记·夏本纪》《竹书纪年》《孟子》'
      },
      {
        id: 'xizhong',
        name: '奚仲',
        role: 'minister',
        roleLabel: '重要大臣与忠臣',
        era: '夏初（禹启之际）',
        title: '夏车正 · 造车工程始祖',
        bio: '任姓，封于薛，任夏朝“车正”（掌管造车与车马军备之官），相传改良双轮马车以利远征与朝贡运输，其功劳为《左传》所颂。',
        sources: '《左传·定公元年》《世本》《管子》'
      },
      {
        id: 'yinhou',
        name: '胤侯',
        role: 'minister',
        roleLabel: '重要大臣与忠臣',
        era: '仲康时期',
        title: '仲康重臣 · 胤征统帅',
        bio: '奉夏王仲康命执掌六师的诸侯重臣。在后羿专权之际，率军讨伐荒废天象观测、沉湎醉酒的羲氏、和氏，留下《尚书·胤征》军政文献。',
        sources: '《尚书·胤征》'
      },
      {
        id: 'bomi',
        name: '伯靡',
        role: 'minister',
        roleLabel: '重要大臣与忠臣',
        era: '相至少康时期',
        title: '夏遗臣 · 少康中兴核心柱石',
        bio: '曾仕后羿而心系夏室。见寒浞杀后羿、灭夏王相后，逃奔有鬲氏（今山东德州一带），隐忍四十载收拢斟灌、斟寻氏散亡余众，与少康合兵击灭寒浞复夏。',
        sources: '《左传·襄公四年》《竹书纪年》'
      },
      {
        id: 'guanlongfeng',
        name: '关龙逢',
        role: 'minister',
        roleLabel: '重要大臣与忠臣',
        era: '夏桀时期',
        title: '直谏忠臣 · 因切谏桀暴被杀',
        bio: '夏桀贤臣。见夏桀耽于长夜酒池、民心怨叛，进言“人君谦信节俭则天助之，荒淫无道必亡”，夏桀反斥其妖言惑众，将关龙逢囚杀。',
        sources: '《庄子》《韩诗外传》《竹书纪年》'
      },
      {
        id: 'zhonggu',
        name: '终古',
        role: 'minister',
        roleLabel: '重要大臣与忠臣',
        era: '夏桀晚期',
        title: '夏太史令 · 怀法奔商',
        bio: '职掌夏王室图籍历法之太史令。见夏桀暴虐无道、谏而不听，怀抱夏朝珍藏图法文书泣辞而出，南奔归附商汤，使夏代部分典制流入商廷。',
        sources: '《吕氏春秋·先识》《淮南子》'
      },
      {
        id: 'zhaoliang',
        name: '赵梁',
        role: 'minister',
        roleLabel: '重要大臣与忠臣',
        era: '夏桀时期',
        title: '夏桀佞臣 · 助桀为虐之亲信',
        bio: '夏桀晚期所亲信宠任的权臣，《墨子》《吕氏春秋》记桀“内有赵梁”而行残暴之事，排斥关龙逢等忠良，致使夏朝朝堂彻底倾覆。',
        sources: '《墨子·所染》《吕氏春秋·当染》'
      },

      // 5. 敌对势力与方国首领 (rival)
      {
        id: 'youhushi',
        name: '有扈氏',
        role: 'rival',
        roleLabel: '敌对势力与方国',
        era: '启之初年',
        title: '反对启行世袭制的同姓方国',
        bio: '姒姓西方方国（今陕西户县一带）。因不满启以“父死子继”替代禅让旧制，起兵声讨，在甘之战中败于启军而遭灭亡，标志部落民主制余波结束。',
        sources: '《史记·夏本纪》《尚书·甘誓》'
      },
      {
        id: 'houyi',
        name: '后羿',
        role: 'rival',
        roleLabel: '敌对势力与方国',
        era: '太康至相时期',
        title: '有穷氏首领 · 距太康代夏政',
        bio: '东夷有穷氏善于射箭之枭雄。乘太康久猎不归而阻断黄河夺权，后立仲康、逐相以自大；却重蹈太康覆辙，沉迷射猎、委政于寒浞，终在打猎归途遭寒浞伏杀。',
        sources: '《左传·襄公四年》《竹书纪年》'
      },
      {
        id: 'hanzhuo',
        name: '寒浞',
        role: 'rival',
        roleLabel: '敌对势力与方国',
        era: '无王代夏时期',
        title: '伯明氏篡逆枭雄 · 代夏近四十年',
        bio: '原为伯明氏之谗弟，遭逐后投靠后羿并获重用为相。暗中笼络家众弑杀后羿，夺其妻室与王权，并派二子浇、豷攻杀夏王相，僭居夏位近四十年，终败亡于伯靡与少康。',
        sources: '《左传·襄公四年》《左传·哀公元年》'
      },
      {
        id: 'jiao',
        name: '浇',
        role: 'rival',
        roleLabel: '敌对势力与方国',
        era: '无王代夏时期',
        title: '寒浞长子 · 过国之君',
        bio: '寒浞篡夏后所生强悍猛将，受封于过（今山东莱州一带）。率军覆灭二斟氏并杀夏王相，多次遣椒追捕少康；后被少康设计遣女艾刺探虚实，亲自击灭。',
        sources: '《左传·哀公元年》《楚辞·天问》'
      },
      {
        id: 'yi-son',
        name: '豷',
        role: 'rival',
        roleLabel: '敌对势力与方国',
        era: '无王至中兴之际',
        title: '寒浞次子 · 戈国之君',
        bio: '寒浞所封于戈（今河南宋郑之间）的猛将，寒氏最后一道外围屏障。少康复国之时，遣其子季杼（帝予）巧施离间与突袭将其剿灭，彻底清除了寒浞势力。',
        sources: '《左传·哀公元年》《竹书纪年》'
      },
      {
        id: 'chengtang',
        name: '商汤（子履）',
        role: 'rival',
        roleLabel: '敌对势力与方国',
        era: '夏末商初（约前1600年）',
        title: '商族首领 · 伐桀灭夏建商者',
        bio: '契十四世孙，据亳邑广施仁德、招揽诸侯。曾遭夏桀猜忌囚于夏台，贿赂获释后联合伊尹，先灭葛、韦、顾、昆吾，再作《汤誓》决战鸣条，终结夏朝统治。',
        sources: '《史记·殷本纪》《尚书·汤誓》《孟子》'
      },
      {
        id: 'yiyin',
        name: '伊尹',
        role: 'rival',
        roleLabel: '敌对势力与方国',
        era: '夏末商初',
        title: '商汤贤相 · 深入夏廷侦察之谋主',
        bio: '佐成汤经国理政的杰出政治家。相传“五就汤，五就桀”，曾亲自入夏都斟鄩洞察桀政腐朽与妺喜动向，回亳坚定汤之伐夏决心，成为鸣条灭夏核心谋划者。',
        sources: '《史记·殷本纪》《吕氏春秋》《竹书纪年》'
      }
    ],

    // 人物关系网络连线
    characterLinks: [
      { source: 'gun', target: 'yu', relation: '父子', category: 'kinship' },
      { source: 'yu', target: 'tushanshi', relation: '夫妻', category: 'kinship' },
      { source: 'yu', target: 'qi', relation: '父子·开启世袭', category: 'kinship' },
      { source: 'tushanshi', target: 'qi', relation: '母子', category: 'kinship' },
      { source: 'yu', target: 'gaoyao', relation: '君臣·初拟禅让', category: 'politics' },
      { source: 'yu', target: 'boyi', relation: '举荐禅让', category: 'politics' },
      { source: 'yu', target: 'xizhong', relation: '任命车正', category: 'politics' },
      { source: 'qi', target: 'boyi', relation: '夺位·杀益（竹书说）', category: 'conflict' },
      { source: 'qi', target: 'youhushi', relation: '甘之战灭之', category: 'conflict' },
      { source: 'qi', target: 'wuguan', relation: '父子·放逐平叛', category: 'conflict' },
      { source: 'qi', target: 'taikang', relation: '父子', category: 'kinship' },
      { source: 'qi', target: 'zhongkang', relation: '父子', category: 'kinship' },
      { source: 'taikang', target: 'zhongkang', relation: '兄弟·兄终弟及', category: 'kinship' },
      { source: 'taikang', target: 'five-brothers', relation: '兄弟·作歌讽谏', category: 'kinship' },
      { source: 'houyi', target: 'taikang', relation: '距河夺国', category: 'conflict' },
      { source: 'houyi', target: 'zhongkang', relation: '挟制傀儡', category: 'conflict' },
      { source: 'zhongkang', target: 'yinhou', relation: '君臣·命征羲和', category: 'politics' },
      { source: 'zhongkang', target: 'xiang', relation: '父子', category: 'kinship' },
      { source: 'houyi', target: 'xiang', relation: '逼迫东迁', category: 'conflict' },
      { source: 'xiang', target: 'erzhen', relation: '宗室庇护', category: 'politics' },
      { source: 'xiang', target: 'houmin', relation: '夫妻', category: 'kinship' },
      { source: 'hanzhuo', target: 'houyi', relation: '弑主篡权', category: 'conflict' },
      { source: 'hanzhuo', target: 'jiao', relation: '父子', category: 'kinship' },
      { source: 'hanzhuo', target: 'yi-son', relation: '父子', category: 'kinship' },
      { source: 'jiao', target: 'erzhen', relation: '攻灭二斟', category: 'conflict' },
      { source: 'jiao', target: 'xiang', relation: '弑杀夏王', category: 'conflict' },
      { source: 'houmin', target: 'shaokang', relation: '母子·携孕逃生', category: 'kinship' },
      { source: 'xiang', target: 'shaokang', relation: '遗腹父子', category: 'kinship' },
      { source: 'shaokang', target: 'eryao', relation: '夫妻·得纶邑兵', category: 'kinship' },
      { source: 'bomi', target: 'shaokang', relation: '辅佐中兴', category: 'politics' },
      { source: 'bomi', target: 'erzhen', relation: '集结遗民', category: 'politics' },
      { source: 'bomi', target: 'hanzhuo', relation: '合围诛杀', category: 'conflict' },
      { source: 'shaokang', target: 'jiao', relation: '设计诛灭', category: 'conflict' },
      { source: 'shaokang', target: 'zhu', relation: '父子', category: 'kinship' },
      { source: 'zhu', target: 'yi-son', relation: '东征剿灭', category: 'conflict' },
      { source: 'zhu', target: 'huai', relation: '父子', category: 'kinship' },
      { source: 'huai', target: 'mang', relation: '父子', category: 'kinship' },
      { source: 'mang', target: 'xie', relation: '父子', category: 'kinship' },
      { source: 'xie', target: 'bujiang', relation: '父子', category: 'kinship' },
      { source: 'xie', target: 'jiong', relation: '父子', category: 'kinship' },
      { source: 'bujiang', target: 'jiong', relation: '兄弟·内禅让位', category: 'kinship' },
      { source: 'jiong', target: 'jin', relation: '父子', category: 'kinship' },
      { source: 'jin', target: 'kongjia', relation: '从兄弟·宗支回传', category: 'kinship' },
      { source: 'bujiang', target: 'kongjia', relation: '父子', category: 'kinship' },
      { source: 'kongjia', target: 'gao', relation: '父子', category: 'kinship' },
      { source: 'gao', target: 'fa', relation: '父子', category: 'kinship' },
      { source: 'fa', target: 'jie', relation: '父子', category: 'kinship' },
      { source: 'fa', target: 'chengtang', relation: '晚夏商兴并立', category: 'politics' },
      { source: 'jie', target: 'moxi', relation: '宠妃', category: 'kinship' },
      { source: 'jie', target: 'zhaoliang', relation: '君臣·亲信佞臣', category: 'politics' },
      { source: 'jie', target: 'guanlongfeng', relation: '死谏被杀', category: 'conflict' },
      { source: 'jie', target: 'zhonggu', relation: '泣谏奔商', category: 'conflict' },
      { source: 'chengtang', target: 'jie', relation: '鸣条伐夏灭国', category: 'conflict' },
      { source: 'yiyin', target: 'chengtang', relation: '辅佐灭夏', category: 'politics' },
      { source: 'yiyin', target: 'jie', relation: '入夏察政', category: 'conflict' },
      { source: 'yiyin', target: 'moxi', relation: '传讯间夏（竹书说）', category: 'conflict' },
      { source: 'zhonggu', target: 'chengtang', relation: '携图法投奔', category: 'politics' }
    ],

    // 8大重大历史事件（含全部筛选类别）
    events: [
      {
        id: 'evt-yuzhishui',
        order: 1,
        title: '大禹治水与涂山之会',
        period: '约公元前2070年前后',
        location: '中原九州 · 涂山（今安徽怀远或豫西嵩山说）',
        category: 'founding',
        categoryLabel: '政权建立',
        seal: '立基',
        coreFigures: ['大禹', '鲧', '皋陶', '伯益', '涂山氏'],
        summary: '治水功业凝聚跨流域联盟权威，涂山会盟确立共主礼仪，夏后氏自部落联盟跃升为早期王权核心。',
        background: '尧舜时期黄河及淮济流域洪水频仍，禹父鲧筑堤堵水九载无功而被殛死于羽山。大禹吸取教训，改行“疏导分流、随山刊木”之策，协调多部族联合兴修水土工程。',
        process: '大禹历时十余年疏通河道、修筑沟洫，同时整顿农时与贡赋秩序；随后在涂山大会天下诸侯，“执玉帛者万国”，当众诛杀迟到的防风氏以立威，又聚九牧之铜铸造九鼎、划定九州。',
        impact: '治水组织力直接转化为公共行政权力与军事统帅权，涂山盟会与九鼎制度将夏后氏确立为华夏天下共主，为随后建立夏朝铺平道路。',
        sources: '《尚书·禹贡》《史记·夏本纪》《左传·哀公七年》'
      },
      {
        id: 'evt-qidayi',
        order: 2,
        title: '启代益立与甘之战',
        period: '约公元前2025—前2018年',
        location: '阳翟 · 甘（今陕西鄠邑区一带）',
        category: 'founding',
        categoryLabel: '政权建立',
        seal: '世袭',
        coreFigures: ['夏启', '伯益', '有扈氏', '大禹'],
        summary: '破除传统禅让旧规，以武力镇压有扈氏反抗，正式奠定“家天下”王位世袭制。',
        background: '禹生前曾依部落联盟推举旧制举荐伯益摄政。然禹长期执掌中枢，其子启在诸侯与夏后氏内部已积累雄厚声望与实力。',
        process: '禹崩后，伯益虽名义继统，诸侯却纷纷离开伯益而朝觐启（《竹书纪年》更明言“益干启位，启杀之”）。随后有扈氏公开反对启破坏禅让古制，启遂征调六卿率军讨伐，战前发布《甘誓》严明赏罚，大破并灭有扈氏。',
        impact: '“公天下”禅让制彻底让位于“家天下”宗族世袭制；国家暴力机器（常备六军、刑罚誓令）与父死子继（兼行兄终弟及）王位传承原则由此成型。',
        sources: '《史记·夏本纪》《尚书·甘誓》《竹书纪年》'
      },
      {
        id: 'evt-taikangshiguo',
        order: 3,
        title: '太康失国与五子之歌',
        period: '约公元前2000年前后',
        location: '斟鄩 · 洛水之汭 · 黄河渡口',
        category: 'crisis',
        categoryLabel: '危机与篡位',
        seal: '失国',
        coreFigures: ['太康', '后羿', '太康五弟', '仲康'],
        summary: '夏启长子太康荒政游猎而遭东夷有穷氏阻截于黄河之北，夏王朝遭遇建国以来第一次政权危机。',
        background: '夏启晚年已显耽乐苗头并酿成武观西河之乱；其长子太康继位后未能整肃纪纲，反而变本加厉沉迷畋猎与声色。',
        process: '太康率从属渡过黄河、游猎于洛水以南逾百日不归，都城斟鄩防务空虚且百姓怨声载道。东夷有穷氏首领后羿抓住时机率军北扼黄河津渡，“因夏民以代夏政”，不准太康回都；太康被迫流寓外地直至客死，其五位兄弟侍母哭于洛水并作《五子之歌》追悔祖训。',
        impact: '夏王室丧失都城实际控制权，迫使后继的仲康沦为后羿挟持之王，夏朝进入持续约半个多世纪的外部篡政与流亡动荡期。',
        sources: '《尚书·五子之歌》《左传·襄公四年》《史记·夏本纪》'
      },
      {
        id: 'evt-yizhuodaixia',
        order: 4,
        title: '后羿代夏与寒浞篡位',
        period: '约前1957—前1915年（无王约四十年）',
        location: '穷石 · 斟鄩 · 帝丘 · 过与戈',
        category: 'crisis',
        categoryLabel: '危机与篡位',
        seal: '无王',
        coreFigures: ['后羿', '寒浞', '夏王相', '浇', '豷', '二斟氏'],
        summary: '后羿夺夏后反被寒浞弑杀；寒浞联合二子灭二斟、杀夏王相，导致夏朝王统中断近四十年。',
        background: '后羿既距太康并挟制仲康、逼走夏王相（相东奔帝丘依附斟灌、斟寻氏），却因自恃善射而重蹈荒政游猎旧辙，将国政全权委于伯明氏出身的寒浞。',
        process: '寒浞内收人心、外贿边部，终趁后羿打猎归来发动兵变弑羿并烹之，霸占后羿妻室而自立。继而寒浞命二子浇（封于过）、豷（封于戈）帅师破灭斟灌、斟寻，攻陷帝丘杀死夏王相。夏室近乎绝灭，惟王后后缗自墙窦脱逃。',
        impact: '构成夏史著名的“无王时期”，客观上也促使夏朝遗臣与同姓方国经历长期流亡重构，积累了少康中兴的政治凝聚力。',
        sources: '《左传·襄公四年》《左传·哀公元年》《竹书纪年》'
      },
      {
        id: 'evt-shaokangzhongxing',
        order: 5,
        title: '少康中兴与伯靡复国',
        period: '约公元前1914年',
        location: '有仍 · 有虞（纶邑） · 有鬲 · 斟鄩',
        category: 'revival',
        categoryLabel: '中兴与扩张',
        seal: '中兴',
        coreFigures: ['少康', '伯靡', '有仍氏（后缗）', '有虞氏二姚', '二斟氏', '寒浞', '浇'],
        summary: '夏王室遗孤少康卧薪尝胆聚力于纶邑，联合流亡老臣伯靡内外夹攻，一举灭寒浞复夏。',
        background: '相死后，后缗逃归有仍氏生下少康。少康长成任牧正期间遭寒浇追捕，乃南逃有虞氏任庖正，获虞君虞思信任，妻以二姚并封于纶邑。',
        process: '少康在纶邑以“有田一成（方十里），有众一旅（五百人）”为基，抚慰夏民、任用谍臣女艾深入过国侦察；同时原夏臣伯靡在有鬲氏暗中整编斟灌、斟寻氏溃散民众。时机成熟后，伯靡率遗民大军攻入夏都生擒并诛杀寒浞，少康率部趁猎击杀寒浇，重登王位。',
        impact: '终结近四十年“无王时期”，是先秦史上最早也是最典范的“亡国复辟、少康中兴”范例，大幅增强了夏王室在诸侯中的合法性威望。',
        sources: '《左传·哀公元年》《竹书纪年》《史记·夏本纪》'
      },
      {
        id: 'evt-zuzuojiadongzheng',
        order: 6,
        title: '予（杼）作甲与东征',
        period: '约前1892—前1876年',
        location: '原 · 老丘（开封） · 东夷至东海',
        category: 'revival',
        categoryLabel: '中兴与扩张',
        seal: '鼎盛',
        coreFigures: ['帝予（季杼）', '少康', '豷', '帝槐'],
        summary: '帝予彻底肃清寒氏余党豷，迁都老丘、革新甲胄兵器并大举东征东夷，使夏朝国势达到极盛。',
        background: '少康复国虽诛寒浞与浇，然寒浞次子豷仍盘踞戈地（豫东要冲），东夷诸族也对夏廷心怀观望。',
        process: '予（季杼）在协助父王阶段即用奇谋扑灭戈地寒豷；即位后不久将王都从豫西北之原大幅东迁至豫东枢纽老丘，改良皮甲与攻防器械（“杼作甲”），继而挥师东征，击败并招抚九夷诸部直抵东海。',
        impact: '夏王朝彻底解除了东夷侧翼威胁，此后经槐、芒、泄、不降四代百余年“九夷来御”，建立起纵贯伊洛、豫东至海滨的广域贡赋体系。',
        sources: '《竹书纪年》《左传·哀公元年》《世本》《国语·鲁语》'
      },
      {
        id: 'evt-kongjialuanzheng',
        order: 7,
        title: '孔甲乱政',
        period: '约前1689—前1659年',
        location: '西河 · 斟鄩',
        category: 'decline',
        categoryLabel: '衰落与灭亡',
        seal: '乱政',
        coreFigures: ['孔甲', '不降', '廑', '帝皋'],
        summary: '不降内禅其弟引发宗支交替，回传至孔甲后沉迷鬼神、废弛礼法，诸侯渐次背叛，夏朝步入不可逆衰退。',
        background: '第11王不降晚年打破子承父位常例，将王位禅让其弟扃；扃传子廑后宗室支系出现微妙张力，廑卒后王位又回传于不降之子孔甲。',
        process: '孔甲即位后未思励精图治，反而“好方鬼神，事淫乱”（《史记》），征募刘累等方士驯养传说中之龙、大肆祭祀巫祝，却轻慢朝会礼法与诸侯盟约，甚至与属国结怨。',
        impact: '夏王室丧失道德号召与政治威信，“夏后氏德衰，诸侯畔之”。关东与黄河下游诸侯（尤其是商族）趁势独立发展，夏朝疆域控制实质萎缩。',
        sources: '《史记·夏本纪》《左传·昭公二十九年》《国语·周语》'
      },
      {
        id: 'evt-mingtiaozhizhan',
        order: 8,
        title: '夏桀暴政与鸣条之战',
        period: '约公元前1600年',
        location: '斟鄩 · 夏台 · 鸣条（今晋南运城/豫东封丘说） · 南巢',
        category: 'decline',
        categoryLabel: '衰落与灭亡',
        seal: '亡国',
        coreFigures: ['履癸（夏桀）', '商汤（子履）', '伊尹', '妺喜', '关龙逢', '终古', '赵梁'],
        summary: '夏桀荒淫残暴导致众叛亲离，商汤在伊尹谋划下剪除夏之羽翼，终在鸣条之战覆灭夏朝。',
        background: '经历皋、发两代勉强维系，传至履癸（夏桀）时内部矛盾与外部强邻危机同时爆发。商族在成汤、伊尹领导下已成“修德行仁、诸侯归心”之东方强邦。',
        process: '夏桀宠信赵梁与妺喜，大建瑶台倾宫、横征暴敛，先囚商汤于夏台后受贿释放，继而杀害直谏重臣关龙逢、逼得太史令终古携典籍奔商，民怨沸腾至“时日曷丧，予及汝偕亡”。商汤趁势先伐灭夏之盟友葛、韦、顾及强藩昆吾，随后在鸣条之战与夏军正面对决，一举击溃夏师。',
        impact: '夏桀败走南巢（今安徽巢湖一带）而终，历时约四百七十一年的夏朝至此灭亡，历史步入以商汤建亳为开端的商王朝纪元。',
        sources: '《史记·夏本纪》《史记·殷本纪》《尚书·汤誓》《竹书纪年》'
      }
    ],

    // 客观性与学术视角专栏：传世文献对比 + 二里头考古实证与争议
    academicSection: {
      literatureComparisons: [
        {
          topic: '政权交接：启代益的两种叙事',
          tags: ['《史记》《孟子》', 'vs', '《竹书纪年》'],
          recordA: {
            source: '《史记·夏本纪》《孟子》',
            content: '记“禹荐益于天，七年，禹崩…益让帝禹之子启，而辟居箕山之阳”。呈现较为温和的“诸侯归启、伯益主动避让”的儒家理想化叙述。'
          },
          recordB: {
            source: '《竹书纪年》（古本）',
            content: '直言“益干启位，启杀之”（《晋书·束皙传》引）。揭示从禅让向“家天下”世袭转型的真实过程极可能伴随着激烈的流血政变与权力搏杀。'
          },
          synthesis: '两说并存正反映先秦史官与战国游士对“禅让改世袭”合法性的不同书写，启平定有扈氏的《甘誓》亦旁证世袭制确立并非一蹴而就。'
        },
        {
          topic: '乱世细节：太康失国与“无王四十年”',
          tags: ['《尚书·五子之歌》', 'vs', '《左传》《竹书纪年》'],
          recordA: {
            source: '《尚书·五子之歌》（东晋古文）',
            content: '以诗体劝诫侧重道德批判（“皇祖有训，民可近，不可下”），着重描写太康十旬弗返与五弟泣诉，对后羿、寒浞的权力链条着墨较略。'
          },
          recordB: {
            source: '《左传·襄公四年》《哀公元年》及《竹书纪年》',
            content: '详实保存了“后羿距河—立仲康—逐相至帝丘—寒浞弑羿—灭二斟杀相—后缗逃有仍—少康一成一旅复国”的完整地缘政治链条，并明确载“无王”间断期。'
          },
          synthesis: '学界普遍认为《左传》所引夏史出自春秋以前古史系统，地名与方国交互印证度极高，是复原夏初“代夏危机”与“少康中兴”的骨干史料。'
        },
        {
          topic: '王朝终结：夏桀宠妃与鸣条之战',
          tags: ['《史记·夏本纪》', 'vs', '《竹书纪年》《吕氏春秋》'],
          recordA: {
            source: '《史记·夏本纪》《尚书·汤誓》',
            content: '聚焦汤誓动员、夏桀“吾有天下，如天之有日”的傲慢与鸣条决战后“奔于鸣条”放死于南巢，确立“有德易代、天命靡常”的汤武革命观。'
          },
          recordB: {
            source: '《国语》《竹书纪年》《吕氏春秋》',
            content: '补充了伊尹“五就桀”、妺喜怨桀暗通伊尹、终古携图法奔商及韦顾昆吾先灭于鸣条之前的情报战与外围剪除战略。'
          },
          synthesis: '晚商至汉代文献在桀亡时间线及伊尹谋夏细节上或有后世伦理加工，但商族自东向西逐步剪除夏藩属并最终决战伊洛—晋南的军事脉络高度一致。'
        }
      ],
      archaeologyCards: [
        {
          id: 'arch-erlitou',
          badge: '核心都邑遗址',
          title: '河南偃师二里头遗址：夏中晚期都城之有力候选',
          period: '碳十四测年约为公元前1750—前1520年（一至四期）',
          points: [
            '中国最早的“井”字形城市主干道网与中轴线布局宫城（面积逾10万平方米），1号、2号大型夯土宫殿基址规制严整。',
            '中国最早的青铜礼器群（网格纹铜鼎、爵、斝）与大型绿松石龙形器、嵌绿松石兽面铜牌饰，标志青铜时代广域王权国家成型。',
            '手工业作坊区集中于宫城南侧（铸铜、绿松石器制作），体现高度集权的王室资源垄断与国家治理能力。'
          ]
        },
        {
          id: 'arch-early',
          badge: '早期文化序列',
          title: '王城岗、瓦店与新砦：寻找早期夏文化',
          period: '约公元前2100—前1750年（龙山晚期至二里头早期）',
          points: [
            '登封王城岗龙山晚期小城与大城并存，地望与《世本》《竹书纪年》所载“禹都阳城”高度重合。',
            '禹州瓦店大型聚落与新密新砦遗址（“新砦期”）填补了河南龙山文化与二里头文化一期之间的演化缺环。',
            '晋南东下冯遗址则展现了夏文化向晋南盆地与河东盐池辐射的地方类型。'
          ]
        },
        {
          id: 'arch-caution',
          badge: '客观学术审慎',
          title: '“无文字自证”现状与学术界持续讨论',
          period: '当代历史学与考古学前沿共识与分歧',
          points: [
            '【尚未发现同期自证文字】：至今未在二里头或龙山晚期遗址发现类似殷墟甲骨文那样可直接确认夏王名号（如“禹”“启”“少康”“桀”）的成熟文字系统，二里头陶器刻划符号仍属零星记号。',
            '【夏商分界讨论】：学术界对于二里头文化一期至四期的朝代归属仍有不同观点（如“一至四期皆夏”“一至三期为夏、四期已入早商”或“郑州商城始建即为汤都亳”等）。',
            '【研究态度】：在“二重证据法”视野下，传世文献与二里头高级都邑文明之间存在着显著的时空吻合，但将二里头文化完全等同于文献“夏朝”仍需更多文字与多学科测年实证的继续推进。'
          ]
        }
      ]
    }
  };

  global.XIA_DATA = XIA_DATA;
})(window);
