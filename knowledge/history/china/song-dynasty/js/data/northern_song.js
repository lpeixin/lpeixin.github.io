(function (global) {
  'use strict';

  var SongData = (global.SongData = global.SongData || {});

  SongData.NORTHERN_EMPERORS = [
    {
      id: 'taizu',
      order: 1,
      dynasty: 'northern',
      dynastyLabel: '北宋',
      capital: '汴京（开封）',
      templeName: '宋太祖',
      personalName: '赵匡胤',
      pinyinHint: '',
      reignStart: 960,
      reignEnd: 976,
      reignYears: 16,
      birthYear: 927,
      deathYear: 976,
      lifespan: 49,
      eraNames: ['建隆 (960–963)', '乾德 (963–968)', '开宝 (968–976)'],
      successionMethod: '陈桥兵变，黄袍加身（代周建宋）',
      successionCategory: '开国建统',
      keywords: ['陈桥兵变', '杯酒释兵权', '先南后北', '重文抑武', '金匮之盟'],
      lineage: '太祖系始祖',
      achievements: [
        '通过「杯酒释兵权」和平收回禁军大权，设立枢密院掌调兵权、三衙掌统兵权，彻底终结唐末五代武将割据乱局。',
        '采纳赵普「先南后北、先易后难」方略，先后平定荆南、武平、后蜀、南汉、南唐，基本完成中原与江南统一。',
        '确立崇文抑武国策与殿试制度，科举取士直接向皇帝负责，推行「不杀士大夫」祖训。',
        '整顿地方财政与司法，设转运使收地方财赋归中央，实行「死刑复核」制度。'
      ],
      flaws: [
        '「强干弱枝」「兵将分离」体制过度防范武将，导致宋军战斗力与边防机动性长期受限。',
        '冗官、冗兵机制初现端倪；晚年「金匮之盟」与「烛影斧声」引发宋初皇位传承争议。'
      ],
      evaluation:
        '结束五代十国分裂割据的雄主，制度设计极具前瞻性——既消除了内乱篡弑之祸，又为两宋文治繁荣奠基；然抑武过甚亦成为两宋积弱的制度根源。',
      events: [
        {
          id: 'ev-960-chenqiao',
          year: 960,
          title: '陈桥兵变，黄袍加身',
          type: '王朝转折',
          isTurningPoint: true,
          summary: '殿前都点检赵匡胤率军北御契丹，于陈桥驿发动兵变受禅代周，建立宋朝，定都汴京。',
          detail: '960年正月，赵匡胤托词契丹入寇率大军北上，至陈桥驿由赵普、赵光义等策划「黄袍加身」，班师逼后周恭帝禅位，国号大宋，史称北宋。'
        },
        {
          id: 'ev-961-cupwine',
          year: 961,
          title: '杯酒释兵权',
          type: '政治变法',
          isTurningPoint: true,
          summary: '太祖设宴微醺间劝谕石守信、高怀德等禁军宿将交出兵权，换取高官厚禄与家族安荣。',
          detail: '吸取五代频繁兵变教训，以温和赎买取代流血清洗，随后改组禁军统领机构，实行「更戍法」与「将兵分离」，奠定宋代中央集权基石。'
        },
        {
          id: 'ev-963-unify',
          year: 963,
          title: '先南后北统一战争启幕',
          type: '军事外交',
          isTurningPoint: true,
          summary: '采纳「雪夜访普」之策，假道荆南，先后灭武平、后蜀、南汉，975年破金陵灭南唐。',
          detail: '曹彬、潘美等将领稳步推进南方统一，975年李煜降宋，南方割据政权悉数归一，为随后北伐创造经济后盾。'
        },
        {
          id: 'ev-973-kaibao',
          year: 973,
          title: '殿试制度定制与《开宝通礼》',
          type: '文化科技',
          isTurningPoint: false,
          summary: '开宝六年太祖亲临讲武殿复试贡士，自此「殿试」成为定制，士人皆成「天子门生」。',
          detail: '通过糊名等防弊雏形扩大寒门入仕路径，打破门阀与座主恩门垄断，宋代士大夫政治由此起航。'
        }
      ]
    },
    {
      id: 'taizong',
      order: 2,
      dynasty: 'northern',
      dynastyLabel: '北宋',
      capital: '汴京（开封）',
      templeName: '宋太宗',
      personalName: '赵光义',
      pinyinHint: '原名匡义，即位改名炅（jiǒng）',
      reignStart: 976,
      reignEnd: 997,
      reignYears: 21,
      birthYear: 939,
      deathYear: 997,
      lifespan: 58,
      eraNames: ['太平兴国 (976–984)', '雍熙 (984–987)', '端拱 (988–989)', '淳化 (990–994)', '至道 (995–997)'],
      successionMethod: '兄终弟及（金匮之盟 / 烛影斧声之谜）',
      successionCategory: '兄终弟及',
      keywords: ['烛影斧声', '灭北汉', '高梁河之战', '雍熙北伐', '科举扩招'],
      lineage: '太宗系始祖',
      achievements: [
        '太平兴国四年（979年）亲征太原灭北汉，彻底结束五代十国分裂局面；吴越、清源军亦纳土归宋。',
        '大幅扩大科举取士名额，设立崇文院，编纂《太平御览》《太平广记》《文苑英华》等宋初四大书。',
        '推行文官制度与差遣体系，完善「三司」理财与「政事堂—枢密院」二府对掌文武格局。'
      ],
      flaws: [
        '高梁河之战（979）与雍熙北伐（986）两度大举攻辽皆惨败，折损杨业等名将，宋朝从此转入战略守势。',
        '疑忌宗室与功臣，致使兄子赵德昭、弟赵廷美及宋皇后等先后忧愤而死，种下皇室深层裂痕。',
        '过度滥赏科举与增设官职，「冗官」「冗兵」问题自太宗朝迅速膨胀。'
      ],
      evaluation:
        '完成南北形式统一并奠定宋代「右文」文化高峰，但在燕云十六州收复战中指挥失当，且以非常手段巩固帝位，使太祖太宗两系关系长期微妙。',
      events: [
        {
          id: 'ev-976-axe',
          year: 976,
          title: '烛影斧声，兄终弟及',
          type: '王朝转折',
          isTurningPoint: true,
          summary: '开宝九年十月雪夜，太祖猝崩于万岁殿，晋王赵光义继位，史称「烛影斧声」。',
          detail: '据《湘山野录》载，当夜太祖召晋王饮酒，遥见烛影下晋王离席若有所避，随后太祖以柱斧戳地大声曰「好为之」，次日崩逝。此后赵普以「金匮之盟」为其继统背书。'
        },
        {
          id: 'ev-979-gaoliang',
          year: 979,
          title: '灭北汉与高梁河之战',
          type: '军事外交',
          isTurningPoint: true,
          summary: '宋军五月灭北汉后乘胜北伐幽州，辽将耶律休哥援至，宋军于高梁河大溃，太宗乘驴车南逃。',
          detail: '宋朝试图一举收复燕云十六州的首次大决战受挫，宋太宗股中箭伤，此后北伐军心大受打击。'
        },
        {
          id: 'ev-986-yongxi',
          year: 986,
          title: '雍熙北伐与杨业殉国',
          type: '军事外交',
          isTurningPoint: false,
          summary: '三路大军再次北伐幽蓟，因岐沟关主将曹彬战败与监军掣肘，西路潘美麾下老将杨业于陈家谷孤军战死。',
          detail: '雍熙北伐失败彻底终结了宋初主动北进的战略窗口，宋辽边境转入长达十余年的拉锯防御。'
        },
        {
          id: 'ev-993-wangxiaobo',
          year: 993,
          title: '王小波、李顺蜀中起义',
          type: '政治变法',
          isTurningPoint: false,
          summary: '四川因官府苛敛茶盐专卖爆发农民起义，提出「均贫富」口号，冲击宋廷财赋重地。',
          detail: '起义历时两年方被镇压，促使宋廷稍减巴蜀苛税，反映宋初土地兼并与赋役矛盾初露。'
        }
      ]
    },
    {
      id: 'zhenzong',
      order: 3,
      dynasty: 'northern',
      dynastyLabel: '北宋',
      capital: '汴京（开封）',
      templeName: '宋真宗',
      personalName: '赵恒',
      pinyinHint: '',
      reignStart: 997,
      reignEnd: 1022,
      reignYears: 25,
      birthYear: 968,
      deathYear: 1022,
      lifespan: 54,
      eraNames: ['咸平 (998–1003)', '景德 (1004–1007)', '大中祥符 (1008–1016)', '天禧 (1017–1021)', '乾兴 (1022)'],
      successionMethod: '父死子继（太宗第三子）',
      successionCategory: '父死子继',
      keywords: ['澶渊之盟', '咸平之治', '天书封禅', '景德镇名扬', '交子萌芽'],
      lineage: '太宗系第二代',
      achievements: [
        '即位初行「咸平之治」，减轻赋税、慎用刑罚，社会经济迅速恢复；景德年间设御窑厂，昌南镇改名「景德镇」。',
        '景德元年（1004年）在寇准力劝下亲征澶州，签「澶渊之盟」，换取宋辽边界百余年和平与榷场贸易繁荣。',
        '引进占城稻于江淮推广，人口与耕地大幅增长，四川民间兴起世界最早纸币「交子」。'
      ],
      flaws: [
        '澶渊之盟后深感屈辱，在王钦若、丁谓迎合下大搞「天书降世」与「泰山封禅」，大兴宫观耗空国库。',
        '晚年沉迷祥瑞道教且多病，宠信丁谓、贬逐寇准，朝政日渐保守冗费。'
      ],
      evaluation:
        '守成之君，前期勤政促成咸平景德繁华，澶渊之盟虽开岁币先例却换来百年和平红利；后期迷信封禅、大兴土木，耗损国库元气。',
      events: [
        {
          id: 'ev-1004-chanyuan',
          year: 1004,
          title: '澶渊之盟',
          type: '王朝转折',
          isTurningPoint: true,
          summary: '辽萧太后与辽圣宗南下直逼澶州，宰相寇准力排众议请真宗亲征，双方订立「兄弟之邦」和约。',
          detail: '宋每年输辽岁币银十万两、绢二十万匹。此盟既稳定了北方边境长达118年之久，使宋得以全力发展南方经济，也固化了宋朝「以财换和」的外交路径。'
        },
        {
          id: 'ev-1008-fengshan',
          year: 1008,
          title: '东封泰山与天书祥瑞',
          type: '政治变法',
          isTurningPoint: false,
          summary: '真宗伪造「天书」降于承天门，大举东封泰山、西祀汾阴，耗费巨万，大建玉清昭应宫。',
          detail: '真宗借神权洗刷澶渊盟约的心理阴影并震慑辽国，却导致国家财政迅速恶化与朝风趋媚。'
        },
        {
          id: 'ev-1012-rice',
          year: 1012,
          title: '推广占城稻与农耕革新',
          type: '文化科技',
          isTurningPoint: false,
          summary: '诏令江淮两浙推广耐旱早熟的占城稻种，极大提升南方粮食单产与人口承载力。',
          detail: '稻麦复种与高产稻种普及，推动北宋中期江南经济重心进一步稳固，商业市镇繁兴。'
        }
      ]
    },
    {
      id: 'renzong',
      order: 4,
      dynasty: 'northern',
      dynastyLabel: '北宋',
      capital: '汴京（开封）',
      templeName: '宋仁宗',
      personalName: '赵祯',
      pinyinHint: '',
      reignStart: 1022,
      reignEnd: 1063,
      reignYears: 41,
      birthYear: 1010,
      deathYear: 1063,
      lifespan: 53,
      eraNames: [
        '天圣 (1023–1032)', '明道 (1032–1033)', '景祐 (1034–1038)', '宝元 (1038–1040)',
        '康定 (1040–1041)', '庆历 (1041–1048)', '皇祐 (1049–1054)', '至和 (1054–1056)', '嘉祐 (1056–1063)'
      ],
      successionMethod: '父死子继、章献刘太后垂帘听政（1022–1033）',
      successionCategory: '父死子继·太后垂帘',
      keywords: ['仁宗盛治', '刘娥垂帘', '庆历新政', '宋夏战争', '嘉祐龙虎榜', '活字印刷'],
      lineage: '太宗系第三代',
      achievements: [
        '在位41年为两宋最长，宽厚纳谏，台谏制度独立成熟，造就「仁宗盛治」。',
        '支持范仲淹、富弼推行「庆历新政」，开启宋代士大夫改革先声；启用狄青平定侬智高之乱。',
        '文化与科技空前灿烂：毕昇发明泥活字印刷，曾公亮著《武经总要》，欧阳修、苏轼、王安石、司马光、包拯、周敦颐、张载等名臣巨儒并出。',
        '官办「交子务」发行世界首种法定纸币（1023），岁入突破一亿贯级经济高峰。'
      ],
      flaws: [
        '对西夏战事屡败（三川口、好水川、定川寨），终以「庆历和议」增岁赐换和，军事积弱暴露无遗。',
        '性格宽柔，对保守派阻挠改革妥协过快，「庆历新政」仅一年余即告夭折。',
        '「三冗」（冗官、冗兵、冗费）积弊深重，至仁宗末年国库首次出现财政赤字。'
      ],
      evaluation:
        '儒家理想的「仁君」典范，「为人君，止于仁」。其朝文化群体璀璨夺目，但面对冗积与边患缺乏铁腕决断，把深层改革难题留给了后继者。',
      events: [
        {
          id: 'ev-1022-liuhou',
          year: 1022,
          title: '章献刘太后垂帘听政',
          type: '政治变法',
          isTurningPoint: false,
          summary: '仁宗十二岁即位，嫡母刘娥（章献明肃皇后）垂帘听政十一年，平抑丁谓、整饬朝纲。',
          detail: '刘娥有「有吕武之才，无吕武之恶」之誉，天圣元年改官办四川交子，维持了政局平稳过渡。'
        },
        {
          id: 'ev-1043-qingli',
          year: 1043,
          title: '庆历新政与范仲淹改革',
          type: '政治变法',
          isTurningPoint: true,
          summary: '宋夏战争失利后，仁宗命范仲淹、欧阳修等上《答手诏条陈十事》，围绕明黜陟、抑侥幸、精贡举推行新政。',
          detail: '改革触动既得利益官僚集团强烈反对，至1045年初范仲淹、富弼遭排挤罢相，新政中止，史称「庆历党争」前奏。'
        },
        {
          id: 'ev-1044-xixia',
          year: 1044,
          title: '庆历和议（宋夏停战）',
          type: '军事外交',
          isTurningPoint: false,
          summary: '李元昊称帝建西夏并三败宋军后，因内部疲敝与宋妥协，去帝号受封「夏国王」，宋年赐银绢茶共25.5万。',
          detail: '宋夏边境暂时稳定，北宋同时面临辽（岁币增至50万）与西夏双重财政输血压力。'
        },
        {
          id: 'ev-1057-jiayou',
          year: 1057,
          title: '嘉祐二年龙虎榜与科技爆发',
          type: '文化科技',
          isTurningPoint: false,
          summary: '欧阳修主考礼部，录取苏轼、苏辙、曾巩、程颢、张载等唐宋八大家与理学奠基人；毕昇活字印刷亦成于仁宗庆历年间。',
          detail: '嘉祐二年进士榜被后世誉为中国科举史上含金量最高的「千年龙虎榜」。'
        }
      ]
    },
    {
      id: 'yingzong',
      order: 5,
      dynasty: 'northern',
      dynastyLabel: '北宋',
      capital: '汴京（开封）',
      templeName: '宋英宗',
      personalName: '赵曙',
      pinyinHint: '',
      reignStart: 1063,
      reignEnd: 1067,
      reignYears: 4,
      birthYear: 1032,
      deathYear: 1067,
      lifespan: 35,
      eraNames: ['治平 (1064–1067)'],
      successionMethod: '宗室过继（仁宗无子，以濮王赵允让之子入继）',
      successionCategory: '宗室过继',
      keywords: ['宗室入继', '曹太后听政', '濮议之争', '《资治通鉴》'],
      lineage: '太宗系第四代（太宗孙濮王允让子）',
      achievements: [
        '在位虽短，礼贤下士，全力支持司马光设立书局编纂编年体巨著《资治通鉴》（初名《通志》）。',
        '稳固宗室旁支入继后的皇权正统，平息与曹太后之间的母子猜忌。'
      ],
      flaws: [
        '即位即患重病并陷入「濮议」之争——围绕生父濮安懿王称「皇伯」还是「皇考」，欧阳修、韩琦与司马光等群臣激辩一年半，加剧朝堂派系分化。',
        '未能着手解决仁宗朝遗留的财政危机。'
      ],
      evaluation:
        '承前启后的过渡之君，体弱早逝而未能大展抱负，但敕修《资治通鉴》嘉惠千秋，亦暴露宋代礼制与党争日趋尖锐。',
      events: [
        {
          id: 'ev-1063-caohou',
          year: 1063,
          title: '英宗入继与曹太后权同听政',
          type: '政治变法',
          isTurningPoint: false,
          summary: '仁宗崩后，宗室赵曙继位并突发重疾，曹太后暂同听政，经韩琦调停于1064年顺利撤帘归政。',
          detail: '宋朝首次出现宗室旁支入继大统，和平过渡展现出北宋文官体制的稳定韧性。'
        },
        {
          id: 'ev-1065-puyi',
          year: 1065,
          title: '濮议之争与敕修《资治通鉴》',
          type: '文化科技',
          isTurningPoint: false,
          summary: '朝臣就英宗生父尊号爆发激烈礼法争论；治平三年诏司马光编修历代君臣事迹，宋神宗赐名《资治通鉴》。',
          detail: '濮议使部分台谏名臣遭贬，客观上削弱了旧官僚集团的团结，为神宗启用王安石变法铺平道路。'
        }
      ]
    },
    {
      id: 'shenzong',
      order: 6,
      dynasty: 'northern',
      dynastyLabel: '北宋',
      capital: '汴京（开封）',
      templeName: '宋神宗',
      personalName: '赵顼',
      pinyinHint: '',
      reignStart: 1067,
      reignEnd: 1085,
      reignYears: 18,
      birthYear: 1048,
      deathYear: 1085,
      lifespan: 37,
      eraNames: ['熙宁 (1068–1077)', '元丰 (1078–1085)'],
      successionMethod: '父死子继（英宗长子）',
      successionCategory: '父死子继',
      keywords: ['熙宁变法', '王安石', '元丰改制', '熙河开边', '永乐城之败'],
      lineage: '太宗系第五代',
      achievements: [
        '锐意富国强兵，全力支持王安石推行「熙宁变法」（青苗、募役、方田均税、农田水利、保甲、将兵法），使国库积蓄大增、缓解积贫。',
        '王韶主持「熙河开边」，收复熙、河、洮、岷等州两千余里地，拓土西北。',
        '亲自主持「元丰改制」，厘定三省六部职官体系，简化叠床架屋的唐宋过渡官制；重用沈括编著《梦溪笔谈》等科技成果涌现。'
      ],
      flaws: [
        '新法在地方执行中流于「与民争利」（如青苗法强制摊派），引发司马光、苏轼等元老保守派全面抵制，形成深刻「新旧党争」。',
        '对越交趾与对夏五路伐夏前期虽有胜绩，但1082年「永乐城之战」惨败，宋军损兵十余万，神宗痛哭早逝。'
      ],
      evaluation:
        '北宋最具革新锐气与进取精神的皇帝。虽富国颇有成效、拓土熙河，然变法操切撕裂士大夫共识，北宋政局从此陷入长期党争拉锯。',
      events: [
        {
          id: 'ev-1069-bianfa',
          year: 1069,
          title: '熙宁变法（王安石变法）',
          type: '王朝转折',
          isTurningPoint: true,
          summary: '神宗任王安石为参知政事设制置三司条例司，陆续颁行均输、青苗、农田水利、免役、保甲等新法。',
          detail: '变法在财政上大见成效，改变了国家入不敷出的局面；但也因触动豪强地主利益及用人不当（吕惠卿等），引发持续半个世纪的新旧党争。'
        },
        {
          id: 'ev-1072-xihe',
          year: 1072,
          title: '熙河开边',
          type: '军事外交',
          isTurningPoint: false,
          summary: '王韶率军平定吐蕃唃厮啰部族，辟地两千余里，形成对西夏侧翼包抄之势。',
          detail: '这是北宋立国以来少见的对外大规模开疆拓土胜利，极大地提振了熙宁君臣自信。'
        },
        {
          id: 'ev-1079-wutai',
          year: 1079,
          title: '乌台诗案',
          type: '政治变法',
          isTurningPoint: false,
          summary: '新派御史李定等弹劾苏轼作诗讥讽新法，苏轼下御史台狱百余日，终贬黄州团练副使。',
          detail: '虽经太皇太后与王安礼等力救未杀，但开启了宋代文字狱与党争人身打击的恶例，苏轼在黄州创作了《赤壁赋》等千古名篇。'
        },
        {
          id: 'ev-1082-yongle',
          year: 1082,
          title: '永乐城之战惨败与元丰改制',
          type: '军事外交',
          isTurningPoint: false,
          summary: '元丰五年徐禧筑永乐城被西夏倾国围攻，水源断绝致二十万军民覆没；同年宋廷推行元丰官制改革。',
          detail: '永乐城之败重创神宗身心，不久抑郁崩逝，享年仅37岁。'
        }
      ]
    },
    {
      id: 'zhezong',
      order: 7,
      dynasty: 'northern',
      dynastyLabel: '北宋',
      capital: '汴京（开封）',
      templeName: '宋哲宗',
      personalName: '赵煦',
      pinyinHint: '',
      reignStart: 1085,
      reignEnd: 1100,
      reignYears: 15,
      birthYear: 1077,
      deathYear: 1100,
      lifespan: 23,
      eraNames: ['元祐 (1086–1094)', '绍圣 (1094–1098)', '元符 (1098–1100)'],
      successionMethod: '父死子继、宣仁高太后垂帘听政（1085–1093）',
      successionCategory: '父死子继·太后垂帘',
      keywords: ['高太后垂帘', '元祐更化', '绍圣绍述', '洛蜀朔党争', '平夏城大捷'],
      lineage: '太宗系第六代',
      achievements: [
        '宣仁高太后听政期间（元祐年），政风清正，被誉为「女中尧舜」，短暂恢复朝廷元气。',
        '哲宗亲政后重振熙宁旧政并大举反击西夏，筑平夏城、取得平夏城大捷，西夏被迫遣使谢罪。'
      ],
      flaws: [
        '元祐更化时期司马光一概尽废新法（甚至连有益的免役法亦废），旧党内部又分裂为洛党（程颐）、蜀党（苏轼）、朔党（刘挚）内耗。',
        '哲宗亲政后对高太后及旧党积怨爆发，行「绍圣绍述」，由章惇主政狠厉清算元祐旧党，贬逐苏轼、黄庭坚远谪岭南，彻底摧毁宋代政治包容传统。'
      ],
      evaluation:
        '年少亲政而颇有英断，军事上一度扭转对夏劣势；然两度剧烈翻盘（元祐尽废、绍圣尽复）使「党争」蜕变为你死我活的政治清算。',
      events: [
        {
          id: 'ev-1085-yuanyou',
          year: 1085,
          title: '高太后垂帘与元祐更化',
          type: '政治变法',
          isTurningPoint: true,
          summary: '神宗崩，九岁哲宗立，祖母高滔滔垂帘听政，起用司马光尽废王安石新法，召回苏轼等旧臣。',
          detail: '「元祐更化」虽缓和了基层盘剥，却连带废除了募役法等有效制度，并埋下小皇帝对祖母压抑不满的隐患。'
        },
        {
          id: 'ev-1094-shaosheng',
          year: 1094,
          title: '哲宗亲政与绍圣绍述',
          type: '政治变法',
          isTurningPoint: false,
          summary: '高太后崩后哲宗亲政，改元「绍圣」，起用章惇、曾布恢复新法，并设「元祐奸党」追贬司马光、流放苏轼。',
          detail: '政治清算波及数百名士大夫，使北宋政坛忠直之士散落殆尽，为随后徽宗朝蔡京等奸佞乘虚而入留下权力真空。'
        },
        {
          id: 'ev-1098-pingxia',
          year: 1098,
          title: '平夏城大捷与进筑横山',
          type: '军事外交',
          isTurningPoint: false,
          summary: '章楶率西军大破西夏三十万众，擒西夏名将嵬名阿埋，宋军首次对西夏取得压倒性战略主动。',
          detail: '平夏城之捷后西夏元气大伤，国势由盛转衰，然而哲宗不久于1100年正月暴卒，年仅23岁。'
        }
      ]
    },
    {
      id: 'huizong',
      order: 8,
      dynasty: 'northern',
      dynastyLabel: '北宋',
      capital: '汴京（开封）',
      templeName: '宋徽宗',
      personalName: '赵佶',
      pinyinHint: '',
      reignStart: 1100,
      reignEnd: 1126,
      reignYears: 25,
      birthYear: 1082,
      deathYear: 1135,
      lifespan: 53,
      eraNames: [
        '建中靖国 (1101)', '崇宁 (1102–1106)', '大观 (1107–1110)',
        '政和 (1111–1118)', '重和 (1118–1119)', '宣和 (1119–1125)'
      ],
      successionMethod: '兄终弟及（向太后力主拥立神宗第十一子）',
      successionCategory: '兄终弟及·太后定策',
      keywords: ['瘦金体', '宣和画院', '花石纲', '六贼专权', '方腊起义', '海上之盟'],
      lineage: '太宗系第六代（神宗十一子）',
      achievements: [
        '艺术与美学造诣登峰造极：自创「瘦金体」书法，工花鸟山水，亲主「宣和画院」，促成《清明上河图》《千里江山图》等传世神品及汝窑天青瓷器巅峰。',
        '整理古籍文物，编成《宣和书谱》《宣和画谱》《宣和博古图》；兴办画学、算学、医学与「居养院」等社会救济机构。'
      ],
      flaws: [
        '宠信蔡京、童贯、高俅、朱勔、王黼、梁师成「北宋六贼」，立「元祐党人碑」彻底禁锢正派士大夫。',
        '大修艮岳、征发「花石纲」横征暴敛，激起宋江、方腊大规模民变，东南财赋重地残破。',
        '背弃澶渊百年盟约，与金签「海上之盟」攻辽反暴露宋军虚弱，最终引狼入室；金军南下时仓皇禅位避祸，终成亡国囚徒。'
      ],
      evaluation:
        '「诸事皆能，独不能为君耳」。在书画美学史上堪称宗师，在治国理政上则昏庸奢侈、失信招祸，亲手将繁华极盛的汴京推向靖康深渊。',
      events: [
        {
          id: 'ev-1102-caijing',
          year: 1102,
          title: '蔡京专权与立《元祐党人碑》',
          type: '政治变法',
          isTurningPoint: false,
          summary: '徽宗摒弃调和政策，重用蔡京为相，刻「元祐党籍碑」309人于天下，大兴花石纲与茶盐苛政。',
          detail: '蔡京打着「绍述」旗号行贪腐聚敛之实，朝堂充斥佞臣，「丰亨豫大」口号下隐藏着深重民怨。'
        },
        {
          id: 'ev-1113-art',
          year: 1113,
          title: '宣和画院与《千里江山图》问世',
          type: '文化科技',
          isTurningPoint: false,
          summary: '王希孟得徽宗亲授绘成《千里江山图》，张择端绘《清明上河图》，汝窑、官窑烧造达至宋代极境。',
          detail: '北宋末年呈现出极其奇特的「文化极盛与政治极腐并存」景观。'
        },
        {
          id: 'ev-1120-fangla',
          year: 1120,
          title: '海上之盟与方腊起义',
          type: '王朝转折',
          isTurningPoint: true,
          summary: '宋金约定「海上之盟」夹攻辽国；同年江南因花石纲爆发方腊起义，童贯率精锐西军南下平叛。',
          detail: '方腊起义震动东南六州五十二县，严重消耗了北宋精兵与东南经济，使北宋在随后金兵南下时失去战略后备。'
        },
        {
          id: 'ev-1125-abdicate',
          year: 1125,
          title: '金兵南下与徽宗内禅避祸',
          type: '王朝转折',
          isTurningPoint: false,
          summary: '金国灭辽后借口张觉事件分两路大举南侵，童贯逃回京师，徽宗急忙传位于长子赵桓自称太上皇南逃。',
          detail: '徽宗丢下烂摊子与混乱指挥权给钦宗，使宋廷在国难当头之际还陷入父子猜忌与战和摇摆。'
        }
      ]
    },
    {
      id: 'qinzong',
      order: 9,
      dynasty: 'northern',
      dynastyLabel: '北宋',
      capital: '汴京（开封）',
      templeName: '宋钦宗',
      personalName: '赵桓',
      pinyinHint: '',
      reignStart: 1126,
      reignEnd: 1127,
      reignYears: 1,
      birthYear: 1100,
      deathYear: 1156,
      lifespan: 56,
      eraNames: ['靖康 (1126–1127)'],
      successionMethod: '父禅子受（徽宗内禅长子）',
      successionCategory: '父禅子受',
      keywords: ['靖康之变', '汴京保卫战', '李纲主战', '郭京六甲神兵', '二帝北狩'],
      lineage: '太宗系第七代（徽宗长子）',
      achievements: [
        '靖康元年初期一度起用李纲、种师道组织汴京保卫战，诛杀蔡京、童贯等「六贼」部分元凶，击退金军首次围城。'
      ],
      flaws: [
        '刚愎多疑、首鼠两端，金军暂退即罢免主战派李纲、遣散各地勤王军，轻信投降派唐恪、耿南仲。',
        '第二次汴京围城期间竟迷信妖道郭京「六甲神兵」大开城门致汴京陷落，最终亲自赴金营乞降，与徽宗同被掳北上。'
      ],
      evaluation:
        '末世悲情之君，虽临危受命亦有整顿之心，但既缺胆略又乏主见，战和失据间葬送汴京百年基业，酿成汉民族史罕见的「靖康之耻」。',
      events: [
        {
          id: 'ev-1126-bianjing',
          year: 1126,
          title: '第一次汴京保卫战',
          type: '军事外交',
          isTurningPoint: false,
          summary: '李纲临危受命督师守汴京，陈东等太学生伏阙请愿，种师道率西北勤王军赶到，金将完颜宗望被迫暂退。',
          detail: '宋朝本有机会乘胜追击收复河北，却因钦宗畏战议和、割让太原中山河间三镇并罢免李纲而错失良机。'
        },
        {
          id: 'ev-1127-jingkang',
          year: 1127,
          title: '靖康之变 · 北宋灭亡',
          type: '王朝转折',
          isTurningPoint: true,
          summary: '金军再度围破汴京，掳掠徽、钦二帝及宗室后妃三千余人北去五国城，北宋灭亡（1127年）。',
          detail: '「靖康之变」成为两宋历史的分水岭：黄河流域与故都汴京沦于金手，中华政治经济文化中心彻底南移。'
        }
      ]
    }
  ];

  SongData.NORTHERN_PEOPLE = [
    { id: 'p-zhaokuangyin', name: '赵匡胤', title: '宋太祖', role: 'emperor', roleLabel: '皇帝', dynasty: 'northern', emperorIds: ['taizu', 'taizong'], emperorRef: 'taizu', years: '927–976', bio: '北宋开国皇帝，陈桥兵变建宋，杯酒释兵权，确立重文抑武与先南后北国策。' },
    { id: 'p-zhaoguangyi', name: '赵光义', title: '宋太宗', role: 'emperor', roleLabel: '皇帝', dynasty: 'northern', emperorIds: ['taizu', 'taizong'], emperorRef: 'taizong', years: '939–997', bio: '北宋第二帝，灭北汉完成统一，高梁河与雍熙北伐受挫，大幅扩张科举。' },
    { id: 'p-zhaoheng', name: '赵恒', title: '宋真宗', role: 'emperor', roleLabel: '皇帝', dynasty: 'northern', emperorIds: ['zhenzong'], emperorRef: 'zhenzong', years: '968–1022', bio: '北宋第三帝，御驾亲征签澶渊之盟，后期大搞东封泰山与天书祥瑞。' },
    { id: 'p-zhaozhen', name: '赵祯', title: '宋仁宗', role: 'emperor', roleLabel: '皇帝', dynasty: 'northern', emperorIds: ['renzong'], emperorRef: 'renzong', years: '1010–1063', bio: '两宋在位最久皇帝（41年），宽厚纳谏，造就名臣辈出的仁宗盛治。' },
    { id: 'p-zhaoshu', name: '赵曙', title: '宋英宗', role: 'emperor', roleLabel: '皇帝', dynasty: 'northern', emperorIds: ['yingzong'], emperorRef: 'yingzong', years: '1032–1067', bio: '宗室入继大统，经历濮议之争与曹太后暂权听政，支持司马光敕修《资治通鉴》。' },
    { id: 'p-zhaoxu', name: '赵顼', title: '宋神宗', role: 'emperor', roleLabel: '皇帝', dynasty: 'northern', emperorIds: ['shenzong'], emperorRef: 'shenzong', years: '1048–1085', bio: '支持王安石变法与元丰改制，开拓熙河，因永乐城惨败忧愤早逝。' },
    { id: 'p-zhaoxu2', name: '赵煦', title: '宋哲宗', role: 'emperor', roleLabel: '皇帝', dynasty: 'northern', emperorIds: ['zhezong'], emperorRef: 'zhezong', years: '1077–1100', bio: '幼年由高太后垂帘，亲政后推行绍圣绍述打击旧党，取得平夏城大捷。' },
    { id: 'p-zhaoji', name: '赵佶', title: '宋徽宗', role: 'emperor', roleLabel: '皇帝', dynasty: 'northern', emperorIds: ['huizong', 'qinzong'], emperorRef: 'huizong', years: '1082–1135', bio: '书画艺术宗师，却宠信六贼、联金灭辽，终酿靖康之祸被俘五国城。' },
    { id: 'p-zhaohuan', name: '赵桓', title: '宋钦宗', role: 'emperor', roleLabel: '皇帝', dynasty: 'northern', emperorIds: ['qinzong'], emperorRef: 'qinzong', years: '1100–1156', bio: '靖康元年内禅登基，战和摇摆致汴京陷落，北宋覆灭。' },

    // 后妃太后
    { id: 'p-liue', name: '刘娥', title: '章献明肃皇后', role: 'empress', roleLabel: '后妃/太后', dynasty: 'northern', emperorIds: ['zhenzong', 'renzong'], years: '969–1033', bio: '宋真宗皇后，仁宗朝垂帘听政十一年，掌政严明，“有吕武之才，无吕武之恶”。' },
    { id: 'p-caohou', name: '曹太后', title: '慈圣光献皇后', role: 'empress', roleLabel: '后妃/太后', dynasty: 'northern', emperorIds: ['renzong', 'yingzong', 'shenzong'], years: '1016–1079', bio: '宋仁宗皇后，英宗初病重时权同听政并在韩琦调停下顺利归政，后曾为苏轼乌台诗案求情。' },
    { id: 'p-gaotaotao', name: '高滔滔', title: '宣仁圣烈皇后', role: 'empress', roleLabel: '后妃/太后', dynasty: 'northern', emperorIds: ['yingzong', 'shenzong', 'zhezong'], years: '1032–1093', bio: '宋英宗皇后、哲宗祖母，哲宗朝垂帘听政推行元祐更化，被赞为「女中尧舜」。' },
    { id: 'p-xianghou', name: '向太后', title: '钦圣宪肃皇后', role: 'empress', roleLabel: '后妃/太后', dynasty: 'northern', emperorIds: ['shenzong', 'zhezong', 'huizong'], years: '1047–1102', bio: '神宗皇后，哲宗崩后力排章惇异议拥立端王赵佶（徽宗），短暂调和新旧党争。' },

    // 名臣/文臣
    { id: 'p-zhaopu', name: '赵普', title: '太祖朝宰相', role: 'civil', roleLabel: '名臣/文臣', dynasty: 'northern', emperorIds: ['taizu', 'taizong'], years: '922–992', bio: '「半部论语治天下」，策划陈桥兵变、杯酒释兵权与先南后北，晚年力保太宗继位。' },
    { id: 'p-kouzhun', name: '寇准', title: '北宋名相', role: 'civil', roleLabel: '名臣/文臣', dynasty: 'northern', emperorIds: ['taizong', 'zhenzong'], years: '961–1023', bio: '力主宋真宗澶州亲征促成澶渊之盟，后遭丁谓与王钦若排挤贬死雷州。' },
    { id: 'p-fanzhongyan', name: '范仲淹', title: '庆历新政主帅', role: 'civil', roleLabel: '名臣/文臣', dynasty: 'northern', emperorIds: ['renzong'], years: '989–1052', bio: '「先天下之忧而忧」，主持庆历新政并经略西北抵御西夏。' },
    { id: 'p-hanqi', name: '韩琦', title: '三朝宰相/定策元勋', role: 'civil', roleLabel: '名臣/文臣', dynasty: 'northern', emperorIds: ['renzong', 'yingzong'], years: '1008–1075', bio: '与范仲淹齐名「韩范」，嘉祐末力劝仁宗立嗣，治平初妥善调和曹太后与英宗撤帘归政。' },
    { id: 'p-ouyangxiu', name: '欧阳修', title: '文坛宗师/参知政事', role: 'civil', roleLabel: '名臣/文臣', dynasty: 'northern', emperorIds: ['renzong', 'yingzong'], years: '1007–1072', bio: '北宋诗文革新领袖，支持庆历新政，主考嘉祐龙虎榜提携苏轼等俊彦。' },
    { id: 'p-baozheng', name: '包拯', title: '龙图阁直学士', role: 'civil', roleLabel: '名臣/文臣', dynasty: 'northern', emperorIds: ['renzong'], years: '999–1062', bio: '刚正清廉、弹劾权贵，任开封府尹与三司使时整顿财政与司法，民间尊为「包青天」。' },
    { id: 'p-wanganshi', name: '王安石', title: '熙宁宰相', role: 'civil', roleLabel: '名臣/文臣', dynasty: 'northern', emperorIds: ['renzong', 'shenzong'], years: '1021–1086', bio: '「天变不足畏，祖宗不足法，人言不足恤」，主持熙宁变法以求富国强兵。' },
    { id: 'p-simaguang', name: '司马光', title: '保守派领袖/宰相', role: 'civil', roleLabel: '名臣/文臣', dynasty: 'northern', emperorIds: ['yingzong', 'shenzong', 'zhezong'], years: '1019–1086', bio: '编纂《资治通鉴》，强烈反对青苗等新法，元祐元年任相尽废新法。' },
    { id: 'p-sushi', name: '苏轼', title: '东坡居士/翰林学士', role: 'civil', roleLabel: '名臣/文臣', dynasty: 'northern', emperorIds: ['renzong', 'shenzong', 'zhezong'], years: '1037–1101', bio: '宋代文学巅峰代表，既批评新法操切亦不赞同尽废良法，历乌台诗案与海南流放。' },
    { id: 'p-ligang', name: '李纲', title: '靖康主战名臣', role: 'civil', roleLabel: '名臣/文臣', dynasty: 'northern', emperorIds: ['huizong', 'qinzong'], years: '1083–1140', bio: '汴京保卫战核心指挥，坚守京城击退金军，南宋初年任首任宰相亦遭罢黜。' },

    // 武将
    { id: 'p-caobin', name: '曹彬', title: '开国名将', role: 'general', roleLabel: '武将', dynasty: 'northern', emperorIds: ['taizu', 'taizong'], years: '931–999', bio: '平灭后蜀与南唐主帅，治军严整不妄杀，雍熙北伐任东路主将惜败于岐沟关。' },
    { id: 'p-yangye', name: '杨业', title: '杨无敌', role: 'general', roleLabel: '武将', dynasty: 'northern', emperorIds: ['taizong'], years: '？–986', bio: '原北汉名将归宋，守代州威震契丹，雍熙北伐陈家谷孤立无援绝食殉国。' },
    { id: 'p-diqing', name: '狄青', title: '枢密使/名将', role: 'general', roleLabel: '武将', dynasty: 'northern', emperorIds: ['renzong'], years: '1008–1057', bio: '面涅起家卒伍，抗西夏屡建奇功，夜袭昆仑关平侬智高，后受文臣猜忌罢枢密使。' },
    { id: 'p-zhongshidao', name: '种师道', title: '老种经略相公', role: 'general', roleLabel: '武将', dynasty: 'northern', emperorIds: ['huizong', 'qinzong'], years: '1051–1126', bio: '西军统帅，反对联金灭辽；靖康初率西军驰援汴京请夜劫金营，被罢兵权后病卒。' },

    // 权臣/奸臣
    { id: 'p-dingwei', name: '丁谓', title: '真宗朝权相', role: 'villain', roleLabel: '权臣/奸臣', dynasty: 'northern', emperorIds: ['zhenzong', 'renzong'], years: '966–1037', bio: '以天书祥瑞媚上，倾轧罢逐寇准，仁宗初企图独揽大权被刘娥贬崖州。' },
    { id: 'p-caijing', name: '蔡京', title: '六贼之首', role: 'villain', roleLabel: '权臣/奸臣', dynasty: 'northern', emperorIds: ['huizong', 'qinzong'], years: '1047–1126', bio: '四度为相把持徽宗朝政，刻元祐党籍碑、兴花石纲，靖康初被流放饿死途中。' },
    { id: 'p-tongguan', name: '童贯', title: '权阉太师', role: 'villain', roleLabel: '权臣/奸臣', dynasty: 'northern', emperorIds: ['huizong', 'qinzong'], years: '1054–1126', bio: '掌兵权二十年，主导海上之盟攻辽大败，金兵南下率先逃归，靖康元年伏诛。' }
  ];

  SongData.NORTHERN_RELATIONS = [
    { source: 'p-zhaokuangyin', target: 'p-zhaopu', label: '雪夜定策', emperorIds: ['taizu'], desc: '共谋陈桥兵变、杯酒释兵权与「先南后北」统一战略。' },
    { source: 'p-zhaokuangyin', target: 'p-caobin', label: '平灭南唐', emperorIds: ['taizu'], desc: '太祖赐剑命曹彬灭南唐，戒其勿妄杀一人。' },
    { source: 'p-zhaokuangyin', target: 'p-zhaoguangyi', label: '兄弟传位', emperorIds: ['taizu', 'taizong'], desc: '「金匮之盟」与「烛影斧声」千古之谜，太祖传弟太宗。' },
    { source: 'p-zhaoguangyi', target: 'p-zhaopu', label: '金匮背书', emperorIds: ['taizong'], desc: '赵普献「金匮之盟」助太宗压制朝野对继统合法性的质疑。' },
    { source: 'p-zhaoguangyi', target: 'p-yangye', label: '君臣北伐', emperorIds: ['taizong'], desc: '太宗重用杨业抗辽，惜雍熙北伐监军掣肘致杨业陈家谷殉国。' },
    { source: 'p-zhaoguangyi', target: 'p-caobin', label: '雍熙折戟', emperorIds: ['taizong'], desc: '太宗令曹彬出东路北伐，岐沟关溃败。' },
    { source: 'p-zhaoheng', target: 'p-kouzhun', label: '澶渊亲征', emperorIds: ['zhenzong'], desc: '寇准力劝真宗渡河督战，达成澶渊之盟；后因天书封禅失宠被贬。' },
    { source: 'p-zhaoheng', target: 'p-dingwei', label: '迎合封禅', emperorIds: ['zhenzong'], desc: '丁谓献天书迎合真宗虚荣，排挤寇准出局。' },
    { source: 'p-zhaoheng', target: 'p-liue', label: '帝后托孤', emperorIds: ['zhenzong', 'renzong'], desc: '真宗病重托政于皇后刘娥，为仁宗朝垂帘定下格局。' },
    { source: 'p-liue', target: 'p-zhaozhen', label: '垂帘听政', emperorIds: ['renzong'], desc: '刘太后摄政十一年抚育仁宗，维持天圣明道间政局平稳。' },
    { source: 'p-liue', target: 'p-dingwei', label: '除奸立威', emperorIds: ['renzong'], desc: '刘太后联合王曾扳倒企图专权的丁谓，将其贬逐海南。' },
    { source: 'p-zhaozhen', target: 'p-fanzhongyan', label: '庆历新政', emperorIds: ['renzong'], desc: '仁宗起用范仲淹推行庆历新政，后因保守派阻力中止。' },
    { source: 'p-fanzhongyan', target: 'p-ouyangxiu', label: '改革同盟', emperorIds: ['renzong'], desc: '欧阳修作《朋党论》声援范仲淹庆历新政。' },
    { source: 'p-zhaozhen', target: 'p-baozheng', label: '纳谏肃贪', emperorIds: ['renzong'], desc: '包拯屡次直言面折仁宗，仁宗容忍采纳，成就「仁宗盛治」美谈。' },
    { source: 'p-zhaozhen', target: 'p-diqing', label: '平叛猜忌', emperorIds: ['renzong'], desc: '仁宗破格提拔狄青平侬智高，终因文臣疑忌将其外放。' },
    { source: 'p-ouyangxiu', target: 'p-sushi', label: '师门提携', emperorIds: ['renzong'], desc: '嘉祐二年欧阳修主考礼部识拔苏轼，开启北宋文章盛世。' },
    { source: 'p-zhaoshu', target: 'p-caohou', label: '权同听政与撤帘', emperorIds: ['yingzong'], desc: '英宗即位患疾由曹太后暂同听政，经韩琦调停于1064年平和归政。' },
    { source: 'p-zhaoshu', target: 'p-hanqi', label: '定策辅政', emperorIds: ['yingzong'], desc: '韩琦力保英宗继统并调和两宫关系，稳住治平初年政局。' },
    { source: 'p-ouyangxiu', target: 'p-simaguang', label: '濮议之争', emperorIds: ['yingzong'], desc: '围绕英宗生父濮王尊号礼制，欧阳修主张称「考」，司马光坚持称「伯」，引发朝堂大辩。' },
    { source: 'p-zhaoshu', target: 'p-simaguang', label: '敕修资治通鉴', emperorIds: ['yingzong'], desc: '英宗全力支持司马光开设书局编纂《通志》（后神宗赐名《资治通鉴》）。' },
    { source: 'p-zhaoxu', target: 'p-wanganshi', label: '熙宁变法', emperorIds: ['shenzong'], desc: '神宗与王安石君臣契合，举倾朝之力推行全面变法。' },
    { source: 'p-wanganshi', target: 'p-simaguang', label: '变法派 vs 保守派', emperorIds: ['shenzong'], desc: '王安石主张开源强兵，司马光坚信祖宗成法不可变，新旧党争由此起。' },
    { source: 'p-wanganshi', target: 'p-sushi', label: '政见相左·晚年相惜', emperorIds: ['shenzong'], desc: '苏轼反对新法急进遭贬，然二人晚年于江宁相会仍深相敬重。' },
    { source: 'p-gaotaotao', target: 'p-simaguang', label: '元祐更化', emperorIds: ['zhezong'], desc: '高太后垂帘听政，起用司马光尽废熙宁新法，平反旧党。' },
    { source: 'p-gaotaotao', target: 'p-zhaoxu2', label: '祖孙政见分歧', emperorIds: ['zhezong'], desc: '高太后严厉管束哲宗，致哲宗亲政后尽翻元祐旧案。' },
    { source: 'p-zhaoxu2', target: 'p-sushi', label: '绍圣流放', emperorIds: ['zhezong'], desc: '哲宗亲政后将元祐名臣苏轼一再贬谪至惠州、儋州。' },
    { source: 'p-xianghou', target: 'p-zhaoji', label: '拥立端王', emperorIds: ['huizong'], desc: '哲宗无子驾崩，向太后力排众议推举端王赵佶继位。' },
    { source: 'p-zhaoji', target: 'p-caijing', label: '纵容聚敛', emperorIds: ['huizong'], desc: '徽宗倚重蔡京大兴花石纲与党禁，榨干北宋国力。' },
    { source: 'p-zhaoji', target: 'p-tongguan', label: '联金灭辽', emperorIds: ['huizong'], desc: '徽宗委童贯以兵权签海上之盟，最终引发金军南下灭宋。' },
    { source: 'p-zhaohuan', target: 'p-ligang', label: '战和摇摆', emperorIds: ['qinzong'], desc: '钦宗初倚李纲守住汴京，稍安即罢免李纲议和，自毁长城。' },
    { source: 'p-zhaohuan', target: 'p-zhongshidao', label: '忠言不用', emperorIds: ['qinzong'], desc: '种师道力主乘夜劫营击退金军，钦宗畏懦不纳。' }
  ];
})(window);
