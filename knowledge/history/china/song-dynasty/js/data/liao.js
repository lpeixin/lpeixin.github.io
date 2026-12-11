(function (global) {
  'use strict';

  var SongData = (global.SongData = global.SongData || {});

  SongData.LIAO_EMPERORS = [
    {
      id: 'liao-taizu',
      order: 1,
      regime: 'liao',
      dynasty: 'liao',
      dynastyLabel: '辽（契丹）',
      ethnicity: '契丹族（耶律氏）',
      capital: '上京临潢府（今内蒙古巴林左旗）',
      templeName: '辽太祖',
      personalName: '耶律阿保机',
      pinyinHint: '契丹名 亿',
      reignStart: 916,
      reignEnd: 926,
      reignYears: 10,
      birthYear: 872,
      deathYear: 926,
      lifespan: 54,
      eraNames: ['神册 (916–922)', '天赞 (922–926)', '天显 (926)'],
      successionMethod: '统一契丹八部，突破三年一选部落联盟制而称帝建国',
      successionCategory: '开国建统',
      systemTags: ['创制契丹大字', '建上京城池', '汉化农耕与游牧并行', '废除八部轮选'],
      songRelationSummary: '建国于五代后梁时期（早于北宋44年），南下幽蓟、西征室韦突厥、东灭渤海国，奠定辽朝横跨草原与农耕边缘的帝国格局。',
      keywords: ['契丹建国', '创制契丹字', '东灭渤海', '述律平辅政', '奠基五京'],
      lineage: '契丹迭剌部世里氏，辽朝开国太祖',
      achievements: [
        '907年统一契丹八部任可汗，916年仿中原帝制称「大圣大明天皇帝」，建元神册，国号契丹。',
        '重用汉族士人韩延徽、康默记等，修筑上京临潢府与汉城，安抚流亡汉民开垦农田、发展铁冶织造。',
        '920年命人参照汉字创制契丹大字，926年东征一举灭亡海东盛国渤海国，改置东丹国。'
      ],
      flaws: [
        '推行世袭帝制引发诸弟刺葛等多次「诸弟之乱」，耗费大量内战精力；临终未能妥善化解述律太后与长子耶律倍（东丹王）的储位矛盾。'
      ],
      evaluation:
        '比肩成吉思汗之前的草原雄主，成功将松散游牧联盟转型为制度化二元帝国，为契丹入主幽云与北宋长期对峙奠定根基。',
      events: [
        {
          id: 'ev-916-liao-found',
          year: 916,
          title: '耶律阿保机称帝，建立契丹国',
          type: '王朝转折',
          isTurningPoint: true,
          regimePair: ['辽'],
          summary: '耶律阿保机正式建元「神册」，设立百官、筑城郭，确立父死子继皇权制度。',
          detail: '契丹从此脱离传统部落联盟的松散结构，开启长达209年的北方强盛王朝。'
        },
        {
          id: 'ev-926-bohai',
          year: 926,
          title: '东灭渤海国',
          type: '军事外交',
          isTurningPoint: false,
          regimePair: ['辽'],
          summary: '太祖亲征破忽汗城灭渤海国，改设东丹国以长子耶律倍为「人皇王」，旋即病逝扶余府。',
          detail: '灭渤海使辽朝彻底消除东翼威胁，并吸纳大量渤海手工业与文教人口。'
        }
      ]
    },
    {
      id: 'liao-taizong',
      order: 2,
      regime: 'liao',
      dynasty: 'liao',
      dynastyLabel: '辽（契丹）',
      ethnicity: '契丹族（耶律氏）',
      capital: '上京临潢府 · 兼设南京析津府（幽州）',
      templeName: '辽太宗',
      personalName: '耶律德光',
      pinyinHint: '',
      reignStart: 927,
      reignEnd: 947,
      reignYears: 20,
      birthYear: 902,
      deathYear: 947,
      lifespan: 45,
      eraNames: ['天显 (927–938)', '会同 (938–947)', '大同 (947)'],
      successionMethod: '母后述律平力主舍长立次（太祖次子继位）',
      successionCategory: '太后定策·兄让弟及',
      systemTags: ['南北面官制', '幽云十六州', '五京制雏形', '改国号大辽'],
      songRelationSummary: '先于北宋立国时期夺取「幽云十六州」，直接使后来北宋失去长城天险与养马地，成为宋辽百年争端的核心地理症结。',
      keywords: ['幽云十六州', '南北面官制', '灭后晋入汴京', '改国号大辽', '杀胡林病逝'],
      lineage: '太祖次子，述律太后拥立',
      achievements: [
        '936年扶持石敬瑭反后唐建后晋，藉此割得「幽云十六州」（今北京、大同等地），首次将契丹势力推过长城防线。',
        '正式确立「以国制治契丹，以汉制待汉人」的南北面官制，兼顾草原骑兵传统与农耕官僚治理，938年升幽州为南京、改元会同。',
        '947年亲率大军灭亡后晋并一度进入中原汴京，改国号为「大辽」。'
      ],
      flaws: [
        '入主中原后放纵契丹骑兵在河北、河南「打草谷」大肆掠夺，激起中原军民激烈反抗，被迫北撤并在河北栾城杀胡林病逝。'
      ],
      evaluation:
        '辽朝真正的制度定型者与战略开拓者。「南北面官制」堪称游牧征服农耕区的治理典范，而夺取幽云十六州更重塑了此后三百余年东亚地缘格局。',
      events: [
        {
          id: 'ev-936-yanyun',
          year: 936,
          title: '契丹得幽云十六州',
          type: '王朝转折',
          isTurningPoint: true,
          regimePair: ['辽'],
          summary: '石敬瑭认耶律德光为父皇帝，割让燕云十六州换取契丹兵力灭后唐。',
          detail: '燕云十六州拥有长城关隘与广袤农牧交错带，日后成为北宋太宗、徽宗两度倾国北伐而难偿的执念。'
        },
        {
          id: 'ev-947-daliao',
          year: 947,
          title: '灭后晋入汴京，改国号「大辽」',
          type: '军事外交',
          isTurningPoint: false,
          regimePair: ['辽'],
          summary: '辽太宗灭后晋，于开封登基改国号大辽；因打草谷激变撤军北归，病逝途中。',
          detail: '太宗死后契丹皇室旋即爆发「横帐内乱」，但南北面官制度已被牢固确立。'
        }
      ]
    },
    {
      id: 'liao-shizong',
      order: 3,
      regime: 'liao',
      dynasty: 'liao',
      dynastyLabel: '辽（契丹）',
      ethnicity: '契丹族（耶律氏）',
      capital: '上京临潢府',
      templeName: '辽世宗',
      personalName: '耶律阮',
      pinyinHint: '',
      reignStart: 947,
      reignEnd: 951,
      reignYears: 4,
      birthYear: 919,
      deathYear: 951,
      lifespan: 32,
      eraNames: ['天禄 (947–951)'],
      successionMethod: '军中诸将拥立（东丹王耶律倍长子，横渡潢河战胜祖母述律太后军）',
      successionCategory: '军将拥立·宗室复位',
      systemTags: ['推行汉制改革', '设南面枢密院', '任用汉臣', '火神淀之变'],
      songRelationSummary: '在位于后汉至后周交替之际（宋建国前），积极吸收汉族礼仪法度并多次南下牵制中原政权。',
      keywords: ['横渡潢河争位', '重用汉臣', '火神淀遇弑'],
      lineage: '太祖长子耶律倍之子，回归太祖长房',
      achievements: [
        '在军中果断登基并挫败述律太后与叔父耶律李胡的武装反对，巩固了「父死子继」倾向与长房正统。',
        '大力推进中央机构汉化，正式设立南面三省与政事省机构，起用高勋、张砺等汉官参与机要。'
      ],
      flaws: [
        '嗜酒好猎且改革步伐过快触怒守旧契丹贵族，951年亲征南伐驻跸火神淀时被耶律察割发动兵变杀害。'
      ],
      evaluation:
        '锐意推进汉化的少年英主，惜乎操之过急且疏于防卫，年仅三十二岁死于宗室叛乱，中断了辽朝第一次系统化汉制改革。',
      events: [
        {
          id: 'ev-947-huanghe',
          year: 947,
          title: '潢河之约与确立南面枢密院',
          type: '政治变法',
          isTurningPoint: false,
          regimePair: ['辽'],
          summary: '世宗与祖母述律太后于潢河对峙后议和，将述律平软禁于祖州并推进南面汉官体制。',
          detail: '标志着辽朝最高权力从部落母系强权进一步向皇权与文武官僚过渡。'
        },
        {
          id: 'ev-951-huoshendian',
          year: 951,
          title: '火神淀之变遇弑',
          type: '王朝转折',
          isTurningPoint: false,
          regimePair: ['辽'],
          summary: '天禄五年九月，耶律察割趁世宗醉卧帐中发动弑君兵变，后被太宗子耶律璟平定。',
          detail: '世宗遇害后皇位再度转回太宗一系（辽穆宗）。'
        }
      ]
    },
    {
      id: 'liao-muzong',
      order: 4,
      regime: 'liao',
      dynasty: 'liao',
      dynastyLabel: '辽（契丹）',
      ethnicity: '契丹族（耶律氏）',
      capital: '上京临潢府',
      templeName: '辽穆宗',
      personalName: '耶律璟',
      pinyinHint: '璟 jǐng（契丹名 述律）',
      reignStart: 951,
      reignEnd: 969,
      reignYears: 18,
      birthYear: 931,
      deathYear: 969,
      lifespan: 38,
      eraNames: ['应历 (951–969)'],
      successionMethod: '平叛称帝（太宗长子，诛杀耶律察割后即位）',
      successionCategory: '平叛继统',
      systemTags: ['睡王政局', '扶植北汉对抗后周与北宋', '严刑苛虐'],
      songRelationSummary: '在位后期与北宋太祖赵匡胤同期（960–969），采取「休兵养民、扶北汉拒宋」的守势策略，未与宋初发生大规模正面决战，为北宋「先南后北」创造了北部缓冲。',
      keywords: ['睡王', '扶助北汉', '黑山遇弑'],
      lineage: '辽太宗耶律德光长子',
      achievements: [
        '对中原采取稳健休兵策略，着力恢复契丹社会生产并派兵援助北汉牵制后周与北宋南下步伐。'
      ],
      flaws: [
        '常年昼寝夜饮（「睡王」），喜怒无常、嗜杀近侍与猎人，皇室内部频繁爆发谋反，969年终在黑山醉酒后被近侍小哥等六人刺杀。'
      ],
      evaluation:
        '残暴怠政之君，然其对外暂息兵戈的保守外交客观上给予宋太祖专力平定江南十余年的历史窗口。',
      events: [
        {
          id: 'ev-960-beihan',
          year: 960,
          title: '北宋建立与辽援北汉拒宋',
          type: '军事外交',
          isTurningPoint: false,
          regimePair: ['宋', '辽'],
          summary: '赵匡胤代周建宋后，辽穆宗继续册封并派兵策应太原北汉政权，牵制宋军北进。',
          detail: '宋太祖审时度势避开正面与辽冲突，先平定南方诸国以蓄积国力。'
        },
        {
          id: 'ev-969-heishan',
          year: 969,
          title: '黑山之变，穆宗遇弑',
          type: '王朝转折',
          isTurningPoint: false,
          regimePair: ['辽'],
          summary: '应历十九年二月穆宗出猎怀州黑山，夜饮后遭近侍刺死，世宗次子耶律贤即位。',
          detail: '朝政迎来务实中兴的景宗与萧绰时代。'
        }
      ]
    },
    {
      id: 'liao-jingzong',
      order: 5,
      regime: 'liao',
      dynasty: 'liao',
      dynastyLabel: '辽（契丹）',
      ethnicity: '契丹族（耶律氏）',
      capital: '上京临潢府',
      templeName: '辽景宗',
      personalName: '耶律贤',
      pinyinHint: '',
      reignStart: 969,
      reignEnd: 982,
      reignYears: 13,
      birthYear: 948,
      deathYear: 982,
      lifespan: 34,
      eraNames: ['保宁 (969–979)', '乾亨 (979–982)'],
      successionMethod: '群臣拥立（世宗次子，穆宗遇弑后乘隙入主上京）',
      successionCategory: '宗室拥立',
      systemTags: ['皇后萧绰摄政雏形', '任用耶律休哥与韩德让', '高梁河大败宋军'],
      songRelationSummary: '979年宋太宗灭北汉后乘胜围攻幽州，景宗虽体弱多病，仍遣耶律休哥、耶律斜轸于高梁河大破宋军，保住幽云防线。',
      keywords: ['任用贤能', '高梁河之捷', '托政萧绰'],
      lineage: '辽世宗次子，回归世宗一系',
      achievements: [
        '一改穆宗朝滥杀积弊，慎刑纳谏、整顿吏治、重用汉官韩德让与宗室名将耶律休哥。',
        '充分信任并授权才智过人的皇后萧绰（萧燕燕）共同决断军国大事，实现政权平稳。',
        '979年成功击退宋太宗第一次大规模北伐（高梁河之战），稳定了辽朝南疆。'
      ],
      flaws: [
        '自幼患风疾体弱，晚期无法亲理繁务；979年未能阻止北宋灭亡藩属北汉。'
      ],
      evaluation:
        '知人善任的辽代中兴先驱，能以病弱之躯驾驭豪强贵族并委托军国于萧绰与韩德让，为辽圣宗黄金时代铺平道路。',
      events: [
        {
          id: 'ev-979-liao-gaoliang',
          year: 979,
          title: '高梁河大败宋太宗',
          type: '军事外交',
          isTurningPoint: true,
          regimePair: ['宋', '辽'],
          summary: '宋军攻围南京幽州，景宗命耶律休哥、耶律沙率精骑疾驰援救，于高梁河大破宋军，太宗中箭乘驴车南遁。',
          detail: '宋辽围绕幽云十六州的首场大决战以辽军完胜告终。'
        }
      ]
    },
    {
      id: 'liao-shengzong',
      order: 6,
      regime: 'liao',
      dynasty: 'liao',
      dynastyLabel: '辽（契丹）',
      ethnicity: '契丹族（耶律氏）',
      capital: '上京临潢府 · 增设中京大定府',
      templeName: '辽圣宗',
      personalName: '耶律隆绪',
      pinyinHint: '',
      reignStart: 982,
      reignEnd: 1031,
      reignYears: 49,
      birthYear: 972,
      deathYear: 1031,
      lifespan: 59,
      eraNames: ['乾亨 (982–983)', '统和 (983–1012)', '开泰 (1012–1021)', '太平 (1021–1031)'],
      successionMethod: '父死子继、承天太后萧绰摄政（982–1009）',
      successionCategory: '父死子继·太后垂帘',
      systemTags: ['萧太后摄政', '全面开科取士', '契丹汉人同法', '五京确立'],
      songRelationSummary: '辽朝与北宋博弈的巅峰期：先于986年岐沟关大败宋雍熙北伐；1004年与萧太后亲率大军南征至澶州，与宋真宗签「澶渊之盟」，结为兄弟之邦。',
      keywords: ['萧太后摄政', '雍熙大捷', '澶渊之盟', '辽朝全盛', '五京制成熟'],
      lineage: '辽景宗长子（在位49年，辽朝最长）',
      achievements: [
        '早年由母后萧绰与韩德让辅政推行「统和改革」：统一契丹与汉人刑法、实行赋税均平、正式开设进士科选拔汉人官吏。',
        '军事上先后大破宋朝雍熙北伐（986）、平定东女真与高丽战事、确立中京大定府（完整五京制）。',
        '1004年南下达成「澶渊之盟」，每年坐收宋朝岁币银十万两、绢二十万匹，实现边界百余年和平与互市繁盛。'
      ],
      flaws: [
        '1010–1019年三次亲征高丽受挫，折损萧排押等将领；晚年宠信贪佞大臣，且赐姓耶律与贵族赏赐渐滥，埋下辽朝中期财政隐忧。'
      ],
      evaluation:
        '「辽之诸帝，在位长久，令名无穷，其惟圣宗乎。」母子与韩德让共治成就了辽朝政治、军事、文化的全面极盛。',
      events: [
        {
          id: 'ev-986-liao-yongxi',
          year: 986,
          title: '岐沟关大捷（挫败宋雍熙北伐）',
          type: '军事外交',
          isTurningPoint: false,
          regimePair: ['宋', '辽'],
          summary: '萧太后携少年圣宗亲督前线，耶律休哥于岐沟关破曹彬主力，耶律斜轸于陈家谷擒杨业。',
          detail: '彻底打掉北宋主动进攻幽云的军事锐气，攻守态势全面逆转。'
        },
        {
          id: 'ev-1004-liao-chanyuan',
          year: 1004,
          title: '亲征澶州，订立「澶渊之盟」',
          type: '王朝转折',
          isTurningPoint: true,
          regimePair: ['宋', '辽'],
          summary: '辽大军南下虽主帅萧挞凛中伏弩阵亡，仍成功迫使北宋每年输纳岁币三十万，结成「兄弟之邦」。',
          detail: '辽宋进入长达百余年的和平共存与榷场商贸时代，辽国国力达到最巅峰。'
        }
      ]
    },
    {
      id: 'liao-xingzong',
      order: 7,
      regime: 'liao',
      dynasty: 'liao',
      dynastyLabel: '辽（契丹）',
      ethnicity: '契丹族（耶律氏）',
      capital: '上京临潢府 · 中京大定府',
      templeName: '辽兴宗',
      personalName: '耶律宗真',
      pinyinHint: '',
      reignStart: 1031,
      reignEnd: 1055,
      reignYears: 24,
      birthYear: 1016,
      deathYear: 1055,
      lifespan: 39,
      eraNames: ['景福 (1031–1032)', '重熙 (1032–1055)'],
      successionMethod: '父死子继（圣宗长子，历经生母法天太后专权与反制）',
      successionCategory: '父死子继',
      systemTags: ['重熙增币', '辽夏河曲之战', '《契丹藏》雕印', '母党干政'],
      songRelationSummary: '趁北宋与西夏陷入「宋夏战争」焦灼之际，1042年陈兵幽州索要关南十县，逼宋仁宗达成「重熙增币」（增岁币至银二十万两、绢三十万匹）；后又因西夏反叛两征河曲。',
      keywords: ['重熙增币', '母后干政', '河曲征夏', '高丽来朝'],
      lineage: '辽圣宗长子',
      achievements: [
        '1034年果断平定生母法天太后（萧耨斤）与重熙初政变，收回皇权；亲手推进重熙年间法律修订与《契丹藏》刊刻。',
        '1042年不战而屈宋朝增纳岁币二十万，外交获利甚丰。'
      ],
      flaws: [
        '1044年与1049年两次亲征西夏皆未克（第一次河曲惨败于李元昊），威望受损；好游猎崇佛，僧侣与外戚势力日益坐大。'
      ],
      evaluation:
        '守成而略显浮躁之君，外迫北宋增币、内崇佛教文化，但对西夏用兵失利及贵族贪腐已显盛极转衰之兆。',
      events: [
        {
          id: 'ev-1042-zengbi',
          year: 1042,
          title: '重熙增币（逼宋加岁币）',
          type: '军事外交',
          isTurningPoint: true,
          regimePair: ['宋', '辽'],
          summary: '辽兴宗遣萧英、刘六符使宋索要周世宗夺去的关南十县，富弼出使斡旋，宋每年增岁币银绢各十万。',
          detail: '北宋「以财换安」应对辽、夏双重压力，辽则维持战略威慑优势。'
        },
        {
          id: 'ev-1044-hequ',
          year: 1044,
          title: '辽夏第一次河曲之战',
          type: '军事外交',
          isTurningPoint: false,
          regimePair: ['辽', '西夏'],
          summary: '因党项部族归附纠纷，兴宗率十万骑兵渡黄河征西夏，遭李元昊诱敌深入断粮大败而还。',
          detail: '确立了宋、辽、夏三足鼎立的西北均势，辽再未能完全臣服西夏。'
        }
      ]
    },
    {
      id: 'liao-daozong',
      order: 8,
      regime: 'liao',
      dynasty: 'liao',
      dynastyLabel: '辽（契丹）',
      ethnicity: '契丹族（耶律氏）',
      capital: '上京临潢府 · 中京大定府',
      templeName: '辽道宗',
      personalName: '耶律洪基',
      pinyinHint: '',
      reignStart: 1055,
      reignEnd: 1101,
      reignYears: 46,
      birthYear: 1032,
      deathYear: 1101,
      lifespan: 69,
      eraNames: ['清宁 (1055–1064)', '咸雍 (1065–1074)', '大康 (1075–1084)', '大安 (1085–1094)', '寿昌 (1095–1101)'],
      successionMethod: '父死子继（兴宗长子）',
      successionCategory: '父死子继',
      systemTags: ['咸雍崇佛修塔', '重用奸臣耶律乙辛', '生女真生变前夜', '汉文化倾慕'],
      songRelationSummary: '在位46年横跨宋仁宗至宋徽宗初年，始终维持澶渊盟约和平；1074–1075年曾以河东界地交涉迫宋神宗让步，换取宋割让代北七百里。',
      keywords: ['十香词冤案', '耶律乙辛专权', '应县木塔', '重元之乱'],
      lineage: '辽兴宗长子',
      achievements: [
        '1063年平定皇太叔耶律重元叛乱，稳定朝局；汉学修养极深，曾言「吾修文物，彬彬不异于中华」，在位期间建成应县木塔与大批佛寺石经。'
      ],
      flaws: [
        '极度昏庸偏信奸臣耶律乙辛，听信「十香词」冤狱赐死皇后萧观音、杀害贤明太子耶律浚，自毁皇室接班根基。',
        '晚年沉迷佛教，一岁饭僧三十六万、滥封官爵、赋役苛重，对东北生女真（完颜部）压迫剥削日甚，埋下亡国祸胎。'
      ],
      evaluation:
        '「以好名之心行昏聩之政」，虽仰慕中原礼乐、维持宋辽百年和平，却因亲信奸佞、冤杀太子与盘剥东北诸部，将强盛辽帝国彻底掏空。',
      events: [
        {
          id: 'ev-1075-shixiang',
          year: 1075,
          title: '河东划界与「十香词」冤案',
          type: '政治变法',
          isTurningPoint: false,
          regimePair: ['宋', '辽'],
          summary: '同年辽以军事施压迫宋神宗让出代北七百里界地；国内则因耶律乙辛诬陷，皇后萧观音与太子耶律浚先后被害。',
          detail: '太子耶律浚之死使皇孙耶律延禧日后匆忙继位，直接加速了辽末衰败。'
        }
      ]
    },
    {
      id: 'liao-tianzuo',
      order: 9,
      regime: 'liao',
      dynasty: 'liao',
      dynastyLabel: '辽（契丹）',
      ethnicity: '契丹族（耶律氏）',
      capital: '上京临潢府（后奔逃夹山）',
      templeName: '辽天祚帝',
      personalName: '耶律延禧',
      pinyinHint: '',
      reignStart: 1101,
      reignEnd: 1125,
      reignYears: 24,
      birthYear: 1075,
      deathYear: 1128,
      lifespan: 53,
      eraNames: ['乾统 (1101–1110)', '天庆 (1111–1120)', '保大 (1121–1125)'],
      successionMethod: '祖死孙继（道宗之孙，太子耶律浚独子）',
      successionCategory: '隔代继统',
      systemTags: ['春水头鱼宴索贡', '护步达冈惨败', '五京相继陷落', '耶律大石西建西辽'],
      songRelationSummary: '在位后期遭宋徽宗背弃澶渊之盟与金订立「海上之盟」南北夹击；虽宋军攻燕京屡败，但辽军主力已崩溃于金，1125年天祚帝被金军俘获，辽朝灭亡，临灭前耶律大石率部西迁创立西辽（1124–1218）。',
      keywords: ['女真叛辽', '护步达冈惨败', '海上之盟夹击', '耶律大石建西辽', '大辽覆亡'],
      lineage: '道宗长孙（末代皇帝）',
      achievements: [
        '即位初年一度平反祖父朝「十香词」冤案，诛戮耶律乙辛党羽以正国法。'
      ],
      flaws: [
        '荒嬉无度、专事游猎，在松花江「头鱼宴」羞辱完颜阿骨打并索求海东青，直接逼反女真。',
        '1115年亲率号称七十万大军征讨金朝，竟在护步达冈被完颜阿骨打二万精骑击溃，自此弃军逃窜、诛杀忠良（如萧奉先诬杀皇子晋王与大将耶律余睹叛逃），致五京尽失，1125年被金将完颜娄室俘虏。'
      ],
      evaluation:
        '典型末代昏君，荒嬉失政、临敌先逃，使契丹二百余年基业一朝崩塌；唯有宗室耶律大石不甘屈服西迁中亚建立西辽，延续契丹正统近百年。',
      events: [
        {
          id: 'ev-1115-hubudagang',
          year: 1115,
          title: '护步达冈之战（辽军主力崩溃）',
          type: '王朝转折',
          isTurningPoint: true,
          regimePair: ['辽', '金'],
          summary: '金太祖完颜阿骨打建国称帝，亲率两万金军于护步达冈击溃天祚帝数十万大军，辽朝军事威慑彻底破产。',
          detail: '此役令北宋君臣误判可轻松夺回燕云，促成日后宋金「海上之盟」。'
        },
        {
          id: 'ev-1125-liao-fall',
          year: 1125,
          title: '天祚帝被俘 · 辽朝灭亡（西辽续统）',
          type: '王朝转折',
          isTurningPoint: true,
          regimePair: ['辽', '金', '宋'],
          summary: '金军连陷辽上京、中京、南京，1125年二月在应州余睹谷俘获天祚帝，辽亡；此前一年耶律大石已率铁骑西走漠北，建西辽。',
          detail: '辽亡后金国立即失去战略制约，数月后即分兵大举南下攻宋，引发1127年靖康之变。'
        }
      ]
    }
  ];

  SongData.LIAO_PEOPLE = [
    { id: 'pl-yelvabaoji', name: '耶律阿保机', title: '辽太祖', role: 'emperor', roleLabel: '皇帝', regime: 'liao', emperorIds: ['liao-taizu'], emperorRef: 'liao-taizu', years: '872–926', bio: '统一契丹八部称帝建辽，创契丹大字、灭渤海国，奠定二元帝国雏形。' },
    { id: 'pl-shulvping', name: '述律平', title: '应天太后', role: 'empress', roleLabel: '后妃/太后', regime: 'liao', emperorIds: ['liao-taizu', 'liao-taizong', 'liao-shizong'], years: '879–953', bio: '辽太祖皇后，果决干练「断腕守墓」，助太祖建国并扶立次子太宗耶律德光，辽初实际掌权者。' },
    { id: 'pl-yelvdeguang', name: '耶律德光', title: '辽太宗', role: 'emperor', roleLabel: '皇帝', regime: 'liao', emperorIds: ['liao-taizong'], emperorRef: 'liao-taizong', years: '902–947', bio: '夺取幽云十六州、确立南北面官制，灭后晋入汴京改国号为大辽。' },
    { id: 'pl-yelvruan', name: '耶律阮', title: '辽世宗', role: 'emperor', roleLabel: '皇帝', regime: 'liao', emperorIds: ['liao-shizong', 'liao-muzong'], emperorRef: 'liao-shizong', years: '919–951', bio: '东丹王之子，横渡潢河议和述律太后并推行南面汉官制，火神淀遇弑。' },
    { id: 'pl-yelvjing', name: '耶律璟', title: '辽穆宗', role: 'emperor', roleLabel: '皇帝', regime: 'liao', emperorIds: ['liao-shizong', 'liao-muzong'], emperorRef: 'liao-muzong', years: '931–969', bio: '诛杀叛臣耶律察割即位，对外援北汉拒宋，因嗜酒滥杀在黑山遇弑。' },
    { id: 'pl-yelvxian', name: '耶律贤', title: '辽景宗', role: 'emperor', roleLabel: '皇帝', regime: 'liao', emperorIds: ['liao-muzong', 'liao-jingzong'], emperorRef: 'liao-jingzong', years: '948–982', bio: '止穆宗乱政、委任贤相萧绰与韩德让，高梁河大败宋太宗。' },
    { id: 'pl-xiaochuo', name: '萧绰', title: '承天太后（萧太后）', role: 'empress', roleLabel: '后妃/太后', regime: 'liao', emperorIds: ['liao-jingzong', 'liao-shengzong'], years: '953–1009', bio: '契丹历史上最杰出的女政治家与军事统帅，摄政二十七年推动统和改革，挫败宋雍熙北伐并亲征达成澶渊之盟。' },
    { id: 'pl-handerang', name: '韩德让', title: '辽朝大丞相（耶律隆运）', role: 'civil', roleLabel: '名臣/文臣', regime: 'liao', emperorIds: ['liao-jingzong', 'liao-shengzong'], years: '941–1011', bio: '汉族重臣出身，辅佐萧太后与辽圣宗三十余年，总掌南北面枢密与军政改革，赐国姓耶律。' },
    { id: 'pl-yelvlongxu', name: '耶律隆绪', title: '辽圣宗', role: 'emperor', roleLabel: '皇帝', regime: 'liao', emperorIds: ['liao-shengzong', 'liao-xingzong'], emperorRef: 'liao-shengzong', years: '972–1031', bio: '辽代在位最长、文治武功最盛之君，订立澶渊之盟、开科取士。' },
    { id: 'pl-yelvzongzhen', name: '耶律宗真', title: '辽兴宗', role: 'emperor', roleLabel: '皇帝', regime: 'liao', emperorIds: ['liao-xingzong'], emperorRef: 'liao-xingzong', years: '1016–1055', bio: '重熙增币迫宋仁宗加岁币二十万，然两征西夏河曲失利。' },
    { id: 'pl-xiaonoujin', name: '萧耨斤', title: '法天太后', role: 'empress', roleLabel: '后妃/太后', regime: 'liao', emperorIds: ['liao-xingzong'], years: '？–1057', bio: '兴宗生母，重熙初年企图废兴宗立次子重元，被兴宗先发制人迁居庆州。' },
    { id: 'pl-yelvxiuge', name: '耶律休哥', title: '宋王/于越', role: 'general', roleLabel: '武将', regime: 'liao', emperorIds: ['liao-jingzong', 'liao-shengzong'], years: '？–998', bio: '辽代第一名将，高梁河、瓦桥关、岐沟关三度大破宋太宗北伐大军，镇守燕京令宋军不敢南犯。' },
    { id: 'pl-yelvxiezhen', name: '耶律斜轸', title: '北院枢密使/名将', role: 'general', roleLabel: '武将', regime: 'liao', emperorIds: ['liao-jingzong', 'liao-shengzong'], years: '？–999', bio: '与耶律休哥并称辽朝双璧，雍熙北伐于山西一路克敌并俘杀宋将杨业，军纪严明。' },
    { id: 'pl-yelvhongji', name: '耶律洪基', title: '辽道宗', role: 'emperor', roleLabel: '皇帝', regime: 'liao', emperorIds: ['liao-daozong'], emperorRef: 'liao-daozong', years: '1032–1101', bio: '汉化好佛却宠信耶律乙辛冤杀太子与皇后，致使辽朝由盛转衰。' },
    { id: 'pl-yelvyixin', name: '耶律乙辛', title: '道宗朝奸相', role: 'villain', roleLabel: '权臣/奸臣', regime: 'liao', emperorIds: ['liao-daozong'], years: '？–1083', bio: '以「十香词」诬害宣懿皇后与太子耶律浚，专擅朝政贪墨聚敛，终败露伏诛。' },
    { id: 'pl-yelvyanxi', name: '耶律延禧', title: '辽天祚帝', role: 'emperor', roleLabel: '皇帝', regime: 'liao', emperorIds: ['liao-tianzuo'], emperorRef: 'liao-tianzuo', years: '1075–1128', bio: '辽末帝，护步达冈惨败于金军，1125年被俘亡国。' },
    { id: 'pl-yelvdashi', name: '耶律大石', title: '西辽德宗', role: 'general', roleLabel: '武将', regime: 'liao', emperorIds: ['liao-tianzuo'], years: '1087–1143', bio: '辽太祖八世孙、天祚朝进士与名将，力挽无门后率众西迁中亚，于虎思斡耳朵建西辽（喀喇契丹）延续近百年。' }
  ];

  SongData.LIAO_RELATIONS = [
    { source: 'pl-yelvabaoji', target: 'pl-shulvping', label: '建国伉俪', emperorIds: ['liao-taizu'], desc: '述律平协助阿保机平定诸弟之乱与征服草原部族，奠定辽朝帝国基础。' },
    { source: 'pl-shulvping', target: 'pl-yelvdeguang', label: '母后定策', emperorIds: ['liao-taizong'], desc: '太祖崩后述律平舍长子耶律倍而立次子耶律德光为太宗。' },
    { source: 'pl-shulvping', target: 'pl-yelvruan', label: '潢河对峙议和', emperorIds: ['liao-shizong'], desc: '辽世宗军中自立并横渡潢河击退叔父李胡，与祖母述律平达成议和掌控政权。' },
    { source: 'pl-yelvruan', target: 'pl-yelvjing', label: '火神淀平叛继统', emperorIds: ['liao-shizong', 'liao-muzong'], desc: '世宗在火神淀遇弑后，太宗长子耶律璟诛杀耶律察割平叛继位为穆宗。' },
    { source: 'pl-yelvjing', target: 'pl-yelvxian', label: '黑山之变后继统', emperorIds: ['liao-muzong', 'liao-jingzong'], desc: '穆宗在黑山被近侍刺杀后，世宗次子耶律贤在群臣拥立下登基平息乱政。' },
    { source: 'pl-yelvxian', target: 'pl-xiaochuo', label: '托付国政', emperorIds: ['liao-jingzong'], desc: '景宗自知体弱，令萧绰参与一切军国机务，临终托孤扶立圣宗。' },
    { source: 'pl-xiaochuo', target: 'pl-yelvlongxu', label: '母子共治', emperorIds: ['liao-shengzong'], desc: '萧太后摄政二十七年，抚育圣宗并主导澶渊之盟与统和改革。' },
    { source: 'pl-xiaochuo', target: 'pl-handerang', label: '君臣契合', emperorIds: ['liao-jingzong', 'liao-shengzong'], desc: '萧太后与韩德让并肩主持朝政改革、安定契丹与汉人矛盾，赐姓耶律。' },
    { source: 'pl-handerang', target: 'pl-yelvlongxu', label: '辅佐圣宗', emperorIds: ['liao-shengzong'], desc: '韩德让总领南北面枢密，教导圣宗政务并促成辽朝最盛之世。' },
    { source: 'pl-yelvzongzhen', target: 'pl-xiaonoujin', label: '母子夺权交锋', emperorIds: ['liao-xingzong'], desc: '法天太后专政并谋废立，兴宗果断收其印玺将其迁居庆州，亲政推行重熙增币。' },
    { source: 'pl-yelvlongxu', target: 'pl-yelvzongzhen', label: '父子传承', emperorIds: ['liao-xingzong'], desc: '圣宗长子兴宗继位后延续宋辽和平并迫使北宋增纳岁币。' },
    { source: 'pl-xiaochuo', target: 'pl-yelvxiuge', label: '御宋柱石', emperorIds: ['liao-shengzong'], desc: '萧太后重用耶律休哥镇守南京幽州，高梁河与岐沟关两度击溃宋军主力。' },
    { source: 'pl-yelvxiuge', target: 'pl-yelvxiezhen', label: '并肩双璧', emperorIds: ['liao-shengzong'], desc: '东西两路迎击宋雍熙北伐，休哥破曹彬、斜轸擒杨业。' },
    { source: 'pl-yelvhongji', target: 'pl-yelvyixin', label: '误信奸佞', emperorIds: ['liao-daozong'], desc: '道宗轻信耶律乙辛诬陷制造十香词冤案，自毁储君。' },
    { source: 'pl-yelvyanxi', target: 'pl-yelvdashi', label: '君臣分道', emperorIds: ['liao-tianzuo'], desc: '天祚帝不听耶律大石劝谏执意决战金军，大石乃自立西迁中亚创建西辽。' }
  ];
})(window);
