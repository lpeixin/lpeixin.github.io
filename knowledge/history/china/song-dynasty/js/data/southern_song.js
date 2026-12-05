(function (global) {
  'use strict';

  var SongData = (global.SongData = global.SongData || {});

  SongData.SOUTHERN_EMPERORS = [
    {
      id: 'gaozong',
      order: 10,
      dynasty: 'southern',
      dynastyLabel: '南宋',
      capital: '临安（杭州）',
      templeName: '宋高宗',
      personalName: '赵构',
      pinyinHint: '',
      reignStart: 1127,
      reignEnd: 1162,
      reignYears: 35,
      birthYear: 1107,
      deathYear: 1187,
      lifespan: 80,
      eraNames: ['建炎 (1127–1130)', '绍兴 (1131–1162)'],
      successionMethod: '临危受命，应天府登基（徽宗第九子，得孟太后诏书承统）',
      successionCategory: '宗室承统·南渡中兴',
      keywords: ['建炎南渡', '苗刘兵变', '中兴四将', '岳飞北伐', '绍兴和议', '禅位归太祖系'],
      lineage: '太宗系末位皇帝（后禅位太祖系）',
      achievements: [
        '在靖康宗室几乎悉数被掳的绝境下于南京应天府即位，延续赵宋国祚一百五十余年。',
        '重用宗泽、李纲、赵鼎及岳飞、韩世忠、张俊、刘光世（中兴四将）等军民力量，顶住金军「搜山检海」式南侵，稳定江淮防线。',
        '定都临安（杭州），安抚流民、兴修水利、鼓励市舶外贸，使江南经济文化迅速恢复并迎来新繁荣。',
        '因苗刘兵变惊吓失去生育能力后，深明大义从太祖后裔中选养赵昚（孝宗），最终主动禅位实现皇位和平回归太祖系。'
      ],
      flaws: [
        '恐金心理极重，「搜山检海」后一味南逃避战；为维持偏安和局与防止武将坐大，任由秦桧专权十九年。',
        '绍兴十一年（1141）下十二道金牌召回北伐连胜的岳飞，并以「莫须有」罪名杀害岳飞父子，签订屈辱的「绍兴和议」（向金称臣纳贡）。'
      ],
      evaluation:
        '「再造宋室」却「自毁长城」的复杂帝王：既保全了汉文明在江南的赓续，又因偏安私心与猜忌武将铸成岳飞冤案，为南宋奠定了重文轻武与忍辱求存的基调。',
      events: [
        {
          id: 'ev-1127-nandu',
          year: 1127,
          title: '应天府登基与建炎南渡',
          type: '王朝转折',
          isTurningPoint: true,
          summary: '康王赵构借元祐孟太后遗诏于应天府（今商丘）登基，改元建炎，拉开南宋序幕。',
          detail: '初期金军分道渡江南侵，高宗一路南奔扬州、镇江、杭州直至海上飘泊（明州、温州），直至1130年韩世忠黄天荡阻击金兀术与岳飞收复建康后方渐稳。'
        },
        {
          id: 'ev-1140-yanzheng',
          year: 1140,
          title: '岳飞北伐与郾城、朱仙镇大捷',
          type: '军事外交',
          isTurningPoint: true,
          summary: '岳家军大破金兀术「铁浮屠」「拐子马」，连克郑州、洛阳，兵临开封朱仙镇，直呼「直捣黄龙府」。',
          detail: '正当河北义军纷起响应之际，高宗与秦桧急欲议和且忧武人难制，连发十二道金字牌急诏岳飞班师。'
        },
        {
          id: 'ev-1141-shaoxing',
          year: 1141,
          title: '岳飞遇害与绍兴和议',
          type: '王朝转折',
          isTurningPoint: true,
          summary: '宋廷解除韩世忠、岳飞、张俊兵权，十二月杀害岳飞；同年与金订立「绍兴和议」，划淮水为界，宋向金称臣。',
          detail: '和议规定宋每年向金献银二十五万两、绢二十五万匹，换回徽宗梓宫与韦太后，确立宋金长期南北对峙格局。'
        },
        {
          id: 'ev-1161-caishi',
          year: 1161,
          title: '采石矶之战',
          type: '军事外交',
          isTurningPoint: true,
          summary: '金海陵王完颜亮撕毁和约率六十万大军南侵，文臣虞允文在采石矶临危督师大败金军水师，阻止金人渡江。',
          detail: '采石之捷粉碎了金朝灭亡南宋的企图，完颜亮随后在瓜洲兵变被杀；战后不久高宗即决定禅位给孝宗。'
        }
      ]
    },
    {
      id: 'xiaozong',
      order: 11,
      dynasty: 'southern',
      dynastyLabel: '南宋',
      capital: '临安（杭州）',
      templeName: '宋孝宗',
      personalName: '赵昚',
      pinyinHint: '昚 shèn（原名伯琮）',
      reignStart: 1162,
      reignEnd: 1189,
      reignYears: 27,
      birthYear: 1127,
      deathYear: 1194,
      lifespan: 67,
      eraNames: ['隆兴 (1163–1164)', '乾道 (1165–1173)', '淳熙 (1174–1189)'],
      successionMethod: '内禅受让、宗室过继（太祖七世孙，皇位重归太祖系）',
      successionCategory: '宗室过继·内禅受让',
      keywords: ['皇位重归太祖系', '平反岳飞', '隆兴北伐', '乾淳之治', '隆兴和议'],
      lineage: '太祖系回归第一代（太祖七世孙，秦王德芳六世孙）',
      achievements: [
        '即位伊始即为岳飞平反昭雪、追复原官、以礼改葬，并重用张浚、虞允文等主战名臣，振奋朝野士气。',
        '开创「乾淳之治」：整顿吏治、裁汰冗兵、减免赋税、推广会子，南宋国力与民生达到顶峰。',
        '文化繁荣：陆游、辛弃疾、朱熹、张栻、陈亮、叶适等爱国诗人及理学名家均活跃于乾道、淳熙年间。',
        '以「隆兴和议」将宋金君臣之礼改为叔侄之礼，减少岁币，争取到相对体面的外交地位。'
      ],
      flaws: [
        '「隆兴北伐」前期锐进，因老将张浚与李显忠、邵宏渊将帅不和致符离溃败，未能收复中原故土。',
        '受太上皇赵构长寿牵制及对北伐受挫的失望，后期亦转趋保守，未再大举北伐；晚年主动内禅却传位给身心失调的光宗。'
      ],
      evaluation:
        '南宋最有作为的英明君主，史称「卓然为南渡诸帝之称首」。既平反忠良、锐意北伐，又促成「乾淳之治」的经济文化盛世，并开启太祖系百年延续。',
      events: [
        {
          id: 'ev-1162-return',
          year: 1162,
          title: '高宗禅位，皇位重归太祖系',
          type: '王朝转折',
          isTurningPoint: true,
          summary: '高宗内禅于养子赵昚（太祖赵匡胤七世孙），太祖一脉阔别一百八十六年后重掌大宋皇位。',
          detail: '孝宗即位后立即下诏为岳飞平反追谥「武穆」，将秦桧党羽削职贬逐，南宋政治气象一新。'
        },
        {
          id: 'ev-1163-longxing',
          year: 1163,
          title: '隆兴北伐与隆兴和议',
          type: '军事外交',
          isTurningPoint: true,
          summary: '孝宗锐意收复中原，命张浚出兵北伐，初克灵璧、宿州，却因符离大败受挫，1164年与金金世宗订立「隆兴和议」。',
          detail: '和议虽未收回失地，但改宋金「君臣」为「叔侄」，岁币减银绢各五万，使南宋赢得近四十年和平建设期。'
        },
        {
          id: 'ev-1174-qianchun',
          year: 1174,
          title: '乾淳之治与鹅湖之会',
          type: '文化科技',
          isTurningPoint: false,
          summary: '乾道、淳熙年间政治清明、江南经济繁荣；1175年朱熹与陆九渊「鹅湖之会」辩论理学与心学，开启宋代哲学高峰。',
          detail: '此时期辛弃疾、陆游诗词雄浑悲壮，江南印刷、制瓷、造船与海外贸易领跑世界。'
        }
      ]
    },
    {
      id: 'guangzong',
      order: 12,
      dynasty: 'southern',
      dynastyLabel: '南宋',
      capital: '临安（杭州）',
      templeName: '宋光宗',
      personalName: '赵惇',
      pinyinHint: '',
      reignStart: 1189,
      reignEnd: 1194,
      reignYears: 5,
      birthYear: 1147,
      deathYear: 1200,
      lifespan: 53,
      eraNames: ['绍熙 (1190–1194)'],
      successionMethod: '父禅子受（孝宗第三子内禅继位）',
      successionCategory: '父禅子受',
      keywords: ['李凤娘干政', '不过重华宫', '绍熙内禅'],
      lineage: '太祖系第八代（孝宗三子）',
      achievements: [
        '在位初期一度延续乾淳旧政，减免部分江浙赋役，并未发动对外冒险战争。'
      ],
      flaws: [
        '极度畏惧悍妒的皇后李凤娘，在皇后挑唆下疑心太上皇孝宗欲废己，长期拒不朝见重华宫。',
        '患严重精神狂躁症（惊悸失常），1194年孝宗崩逝竟拒不主持丧礼，引发朝野激愤，终被赵汝愚、韩侂胄联合吴太后发动「绍熙内禅」逼退。'
      ],
      evaluation:
        '孝宗之子却无孝宗之志，受制于后宫与疾病导致父子失和、朝纲废弛，其被迫内禅标志着南宋中兴气象的终结与外戚权臣专政的开端。',
      events: [
        {
          id: 'ev-1191-lihou',
          year: 1191,
          title: '李凤娘专横与父子失和',
          type: '政治变法',
          isTurningPoint: false,
          summary: '李皇后毒杀光宗宠妃黄贵妃并构陷太上皇孝宗，光宗受刺激患心疾，常年「不过重华宫」探望父亲。',
          detail: '大臣留正、朱熹、叶适等反复苦谏无效，宗室与士大夫对光宗彻底失望。'
        },
        {
          id: 'ev-1194-shaoxi',
          year: 1194,
          title: '绍熙内禅',
          type: '王朝转折',
          isTurningPoint: false,
          summary: '孝宗驾崩后光宗拒不主丧，宗室宰相赵汝愚联手外戚韩侂胄请太皇太后吴氏垂帘主事，迫使光宗内禅嘉王赵扩。',
          detail: '此变虽和平收场，却令外戚韩侂胄自居「定策首功」，开启南宋长达七十余年的权臣时代。'
        }
      ]
    },
    {
      id: 'ningzong',
      order: 13,
      dynasty: 'southern',
      dynastyLabel: '南宋',
      capital: '临安（杭州）',
      templeName: '宋宁宗',
      personalName: '赵扩',
      pinyinHint: '',
      reignStart: 1194,
      reignEnd: 1224,
      reignYears: 30,
      birthYear: 1168,
      deathYear: 1224,
      lifespan: 56,
      eraNames: ['庆元 (1195–1200)', '嘉泰 (1201–1204)', '开禧 (1205–1207)', '嘉定 (1208–1224)'],
      successionMethod: '太皇太后主立内禅（吴太后与赵汝愚拥立光宗次子）',
      successionCategory: '内禅拥立·太后定策',
      keywords: ['庆元党禁', '韩侂胄专权', '开禧北伐', '嘉定和议', '史弥远专权'],
      lineage: '太祖系第九代（光宗次子）',
      achievements: [
        '早年曾短期召朱熹入讲筵，后期又为朱熹平反赐谥「文」，承认道学地位。',
        '开禧年间准许韩侂胄追封岳飞为「鄂王」、削去秦桧王爵，大快人心。'
      ],
      flaws: [
        '性格懦弱缺乏决断，在位三十年朝政先后完全落入韩侂胄（14年）与史弥远（17年）两大权臣之手。',
        '纵容「庆元党禁」打击朱熹、赵汝愚等理学清流；「开禧北伐」准备不足惨败后，竟杀韩侂胄函首送金换取「嘉定和议」，国格受损。',
        '嘉定年间拒绝金国南迁联手抗蒙，反助后期蒙古坐大；八子皆夭折，身后皇位更迭权柄旁落史弥远。'
      ],
      evaluation:
        '「中人以下之主」，善良恭俭却庸懦无主，使南宋政治由盛转衰——先有庆元党禁摧残士气，后有开禧惨败与史弥远专权，国势自此江河日下。',
      events: [
        {
          id: 'ev-1195-qingyuan',
          year: 1195,
          title: '庆元党禁',
          type: '政治变法',
          isTurningPoint: false,
          summary: '韩侂胄排挤定策功臣赵汝愚并定程朱理学为「伪学」，将朱熹、叶适、陆游等五十九人列入伪学逆党禁锢。',
          detail: '庆元党禁压制了南宋学术与舆论自由，直至开禧北伐前夕韩侂胄为笼络士心才弛禁。'
        },
        {
          id: 'ev-1206-kaixi',
          year: 1206,
          title: '开禧北伐与嘉定和议',
          type: '军事外交',
          isTurningPoint: true,
          summary: '韩侂胄启用辛弃疾、陆游造势并草率北伐，因四川吴曦叛降、淮西失利大败。1207年史弥远联合杨皇后刺杀韩侂胄。',
          detail: '1208年宋廷将韩侂胄首级送金求和，订「嘉定和议」：宋金改为「伯侄之国」，岁币增至银绢各三十万，并赔款三百万贯。'
        },
        {
          id: 'ev-1221-mengsong',
          year: 1221,
          title: '史弥远专权与宋蒙初通',
          type: '军事外交',
          isTurningPoint: false,
          summary: '史弥远长期独相，废黜敢于直言的皇侄济王赵竑布局；同时南宋与大漠兴起的蒙古开始遣使接触。',
          detail: '宁宗晚年全无实权，皇位继承彻底被史弥远与杨皇后操控。'
        }
      ]
    },
    {
      id: 'lizong',
      order: 14,
      dynasty: 'southern',
      dynastyLabel: '南宋',
      capital: '临安（杭州）',
      templeName: '宋理宗',
      personalName: '赵昀',
      pinyinHint: '',
      reignStart: 1224,
      reignEnd: 1264,
      reignYears: 40,
      birthYear: 1205,
      deathYear: 1264,
      lifespan: 59,
      eraNames: [
        '宝庆 (1225–1227)', '绍定 (1228–1233)', '端平 (1234–1236)', '嘉熙 (1237–1240)',
        '淳祐 (1241–1252)', '宝祐 (1253–1258)', '开庆 (1259)', '景定 (1260–1264)'
      ],
      successionMethod: '权臣矫诏、宗室入继（史弥远联合杨皇后废济王立太祖十世孙）',
      successionCategory: '宗室过继·权臣拥立',
      keywords: ['史弥远专权', '联蒙灭金', '端平入洛', '端平更化', '理学官学化', '贾似道崛起'],
      lineage: '太祖系十世孙（赵德昭一脉后裔）',
      achievements: [
        '1233年史弥远死后亲政，行「端平更化」，召用真德秀、魏了翁等清流，尊崇周敦颐、二程、朱熹，将程朱理学正式确立为官方正统哲学。',
        '重用名将孟珙，联蒙灭金（1234）雪百年靖康之耻，并在随后长达二十年的宋蒙战争中依托孟珙、余玠「山城防御体系」稳住川陕荆湖防线。',
        '开庆元年（1259）蒙古忽必烈渡江围鄂州之际，果断起用力量抵御并暂时稳住长江防线。'
      ],
      flaws: [
        '1234年轻率发动「端平入洛」，招致宋蒙彻底决裂，开启长达四十五年的灭国血战。',
        '晚年沉湎声色怠政，信任奸相丁大全与贾似道，贾似道行「公田法」扰民并谎报「鄂州大捷」欺君。'
      ],
      evaluation:
        '在位40年仅次于仁宗，文化上确立理学官学化，军事上有「端平入洛」失策但赖孟珙、余玠苦撑半壁；晚年怠政纵容贾似道，使南宋错失最后中兴良机。',
      events: [
        {
          id: 'ev-1234-mieJin',
          year: 1234,
          title: '联蒙灭金与端平入洛',
          type: '王朝转折',
          isTurningPoint: true,
          summary: '孟珙率宋军联合蒙军攻破蔡州，金哀宗自缢，金朝灭亡；理宗旋即下令「端平入洛」抢占三京，遭蒙军反击大败。',
          detail: '灭金雪耻虽令南宋举国欢庆，却失去了金国作为北方战略缓冲，宋军精锐在入洛战役损折殆尽，直接引爆宋蒙全面战争。'
        },
        {
          id: 'ev-1241-lixue',
          year: 1241,
          title: '淳祐尊崇理学与余玠守蜀',
          type: '文化科技',
          isTurningPoint: false,
          summary: '理宗诏以周敦颐、张载、程颢、程颐、朱熹五子从祀孔庙；同期孟珙守荆襄、余玠于四川筑钓鱼城等山城防御链。',
          detail: '钓鱼城等山城体系在后来1259年甚至毙伤蒙古大汗蒙哥，奇迹般延缓南宋灭亡二十年。'
        },
        {
          id: 'ev-1259-ezhou',
          year: 1259,
          title: '蒙哥死于钓鱼城与鄂州之战',
          type: '军事外交',
          isTurningPoint: false,
          summary: '蒙古大汗蒙哥久攻合州钓鱼城不下逝世，忽必烈在鄂州急欲北归夺汗位，贾似道暗中称臣纳币求和却向朝廷报「大捷」。',
          detail: '贾似道凭此「再造之功」攫取相权独裁十五年，南宋政风急转直下。'
        }
      ]
    },
    {
      id: 'duzong',
      order: 15,
      dynasty: 'southern',
      dynastyLabel: '南宋',
      capital: '临安（杭州）',
      templeName: '宋度宗',
      personalName: '赵禥',
      pinyinHint: '禥 qí',
      reignStart: 1264,
      reignEnd: 1274,
      reignYears: 10,
      birthYear: 1240,
      deathYear: 1274,
      lifespan: 34,
      eraNames: ['咸淳 (1265–1274)'],
      successionMethod: '叔死侄继（理宗无子，以弟荣王赵与芮之子过继继位）',
      successionCategory: '宗室过继',
      keywords: ['贾似道专权', '襄樊之战', '公田法', '十日一朝', '国势倾颓'],
      lineage: '太祖系十一代（理宗胞弟之子过继）',
      achievements: [
        '在位初年仍维持京师临安表面繁华与科举取士（如咸淳年间文天祥等活跃政坛），曾下令稍宽部分盐税。'
      ],
      flaws: [
        '先天体质孱弱、沉溺后宫酒色（「十日一朝」或一夕召幸三十余嫔妃），完全将国政军权委托给权相贾似道。',
        '对贾似道在江浙强行推行「公田法」盘剥地主民户、排除异己不闻不问，尽失江南士大夫与民心。',
        '1267–1273年战略咽喉「襄阳—樊城」被元军围困六年，贾似道欺瞒不救、援军屡败，1273年襄樊陷落，南宋长江门户洞开。'
      ],
      evaluation:
        '荒淫昏弱的亡国前夜之君。襄阳六年血战未得朝廷全力驰援，度宗听任贾似道误国，终使南宋失去最后一道战略屏障，忧惊而死。',
      events: [
        {
          id: 'ev-1267-xiangyang',
          year: 1267,
          title: '襄樊之战爆发（1267–1273）',
          type: '王朝转折',
          isTurningPoint: true,
          summary: '元将阿术、刘整与伯颜等率军筑围城长墙围攻襄阳、樊城，吕文焕苦守六年待援。',
          detail: '张顺、张贵等敢死水军多次突破重围送粮入城，然贾似道欺瞒前线军情并打压抗元将领，致援军久不能集。'
        },
        {
          id: 'ev-1273-fall',
          year: 1273,
          title: '襄阳陷落 · 南宋门户洞开',
          type: '王朝转折',
          isTurningPoint: true,
          summary: '元军以回回炮攻破樊城，襄阳孤城绝援，吕文焕开城降元；次年度宗崩逝，元军顺汉水直下长江。',
          detail: '襄阳失守直接决定了南宋灭亡的倒计时：蒙古水师自此畅通无阻进入长江中下游。'
        }
      ]
    },
    {
      id: 'gongdi',
      order: 16,
      dynasty: 'southern',
      dynastyLabel: '南宋',
      capital: '临安（杭州）',
      templeName: '宋恭帝',
      personalName: '赵㬎',
      pinyinHint: '㬎 xiǎn',
      reignStart: 1274,
      reignEnd: 1276,
      reignYears: 2,
      birthYear: 1271,
      deathYear: 1323,
      lifespan: 52,
      eraNames: ['德祐 (1275–1276)'],
      successionMethod: '父死子继、太皇太后垂帘（四岁登基，祖母谢道清垂帘听政）',
      successionCategory: '父死子继·太后垂帘',
      keywords: ['谢太后垂帘', '丁家洲溃败', '文天祥勤王', '临安献降', '入藏译经'],
      lineage: '太祖系十二代（度宗次子）',
      achievements: [
        '德祐元年谢太后发「勤王诏」，激发文天祥、张世杰等散尽家财起兵护国，展现华夏忠义气节。',
        '被俘北迁后潜心佛学，入萨迦寺成为高僧「合尊法师」，汉译《百法明门论》《因明入正理论》等佛典，至1323年方被元英宗赐死。'
      ],
      flaws: [
        '四岁冲龄即位，朝廷大权先由贾似道把持，1275年贾似道「丁家洲之战」十三万大军不战而溃后被杀，朝廷彻底丧失军事支撑，最终由谢太后奉表降元。'
      ],
      evaluation:
        '生于末世的幼主，国亡非其罪；虽随母奉表降元结束临安正统朝廷，然其后入藏译经、终因诗句文字遭忌遇害的传奇人生令人扼腕。',
      events: [
        {
          id: 'ev-1275-dingjia',
          year: 1275,
          title: '丁家洲溃败与文天祥勤王',
          type: '军事外交',
          isTurningPoint: false,
          summary: '贾似道率十三万精锐于芜湖丁家洲迎战元将伯颜水陆大军，临阵逃遁致全军崩溃；不久文天祥于赣州募兵勤王。',
          detail: '贾似道兵败后被贬循州，途中被监押官郑虎臣杀于木绵庵，南宋政局由陈宜中、文天祥等分庭应对。'
        },
        {
          id: 'ev-1276-linan',
          year: 1276,
          title: '元军入临安，宋恭帝出降',
          type: '王朝转折',
          isTurningPoint: true,
          summary: '元军兵临临安皋亭山，谢太后携五岁恭帝奉表献传国玉玺降元；陆秀夫、张世杰等奉益王赵昰、卫王赵昺南逃。',
          detail: '临安陷落标志着南宋正统中央政权瓦解，但东南沿海的流亡小朝廷抗元斗争仍坚持了三年。'
        }
      ]
    },
    {
      id: 'duanzong',
      order: 17,
      dynasty: 'southern',
      dynastyLabel: '南宋',
      capital: '福州（行在，海上流亡）',
      templeName: '宋端宗',
      personalName: '赵昰',
      pinyinHint: '昰 shì',
      reignStart: 1276,
      reignEnd: 1278,
      reignYears: 2,
      birthYear: 1269,
      deathYear: 1278,
      lifespan: 9,
      eraNames: ['景炎 (1276–1278)'],
      successionMethod: '海上流亡拥立（恭帝长兄，由陆秀夫、张世杰、陈宜中等拥立于福州）',
      successionCategory: '流亡拥立',
      keywords: ['福州登基', '景炎小朝廷', '泉州航海', '井澳飓风惊崩'],
      lineage: '太祖系十二代（度宗长子）',
      achievements: [
        '在临安沦陷后以八岁之龄作为民族抗元旗帜于福州即位，团结文天祥、张世杰、陆秀夫与两广义军坚持海上抗战两年。'
      ],
      flaws: [
        '流亡政权内部陈宜中与张世杰、文天祥政见不合，泉州又遭蒲寿庚降元闭城叛变，只得不断向广东海上撤退；景炎二年井澳遇飓风落水惊悸染病，翌年崩于碙洲，年仅九岁。'
      ],
      evaluation:
        '风雨飘摇中的流亡童帝，身不由己随忠臣辗转闽粤海域，用稚嫩之躯维系着南宋不降的最后一缕火种。',
      events: [
        {
          id: 'ev-1276-fuzhou',
          year: 1276,
          title: '福州即位与泉州之变',
          type: '王朝转折',
          isTurningPoint: false,
          summary: '五月赵昰于福州即位改元景炎；南撤泉州时提举市舶蒲寿庚叛降元军并屠杀南宋宗室，宋廷被迫转赴潮州、广东海上。',
          detail: '蒲寿庚倒戈使流亡朝廷失去重要海港补给基地，抗元局势愈发艰难。'
        },
        {
          id: 'ev-1278-gangzhou',
          year: 1278,
          title: '井澳飓风与端宗崩于碙洲',
          type: '王朝转折',
          isTurningPoint: false,
          summary: '景炎二年十二月舟师在香山井澳遭飓风袭击，端宗落水获救后惊悸成疾，1278年四月崩于碙洲（今湛江硇洲岛）。',
          detail: '端宗病崩一度动摇流亡军心，危急关头陆秀夫力排撤退提议，拥立七岁的卫王赵昺继位。'
        }
      ]
    },
    {
      id: 'modi',
      order: 18,
      dynasty: 'southern',
      dynastyLabel: '南宋',
      capital: '崖山（广东新会海上行宫）',
      templeName: '宋末帝（怀宗/卫王）',
      personalName: '赵昺',
      pinyinHint: '昺 bǐng',
      reignStart: 1278,
      reignEnd: 1279,
      reignYears: 1,
      birthYear: 1272,
      deathYear: 1279,
      lifespan: 7,
      eraNames: ['祥兴 (1278–1279)'],
      successionMethod: '兄终弟及、流亡继位（端宗崩后，陆秀夫、张世杰拥立于碙洲）',
      successionCategory: '兄终弟及·流亡继位',
      keywords: ['崖山海战', '陆秀夫负帝投海', '张世杰抗元', '十万军民殉国', '大宋终结'],
      lineage: '太祖系十二代（度宗少子）',
      achievements: [
        '祥兴小朝廷进驻新会崖山，建行宫、造战船千余艘，凝聚二十万军民与元军进行大宋最后一搏，写就悲壮的崖山绝唱。'
      ],
      flaws: [
        '张世杰将战船结为「一字长蛇阵」固守海湾反失机动性，且未能封锁淡水补给；1279年三月在元将张弘范南北夹击下惨败，七岁幼帝由陆秀夫背负投海殉国。'
      ],
      evaluation:
        '大宋最后一位皇帝，七岁殉国，未曾降敌。随其一同赴海的十万军民与文天祥《正气歌》，将宋代士大夫「宁死不辱」的忠义风骨定格于青史。',
      events: [
        {
          id: 'ev-1278-xiangxing',
          year: 1278,
          title: '碙洲即位与驻守崖山',
          type: '王朝转折',
          isTurningPoint: false,
          summary: '七岁卫王赵昺继位改元祥兴，六月迁驻广东新会崖门（崖山），筑军屋千间、仍设科考讲学以振军心。',
          detail: '同年十二月，文天祥于广东五坡岭兵败被俘，留下「人生自古谁无死，留取丹心照汗青」绝响。'
        },
        {
          id: 'ev-1279-yashan',
          year: 1279,
          title: '崖山海战 · 大宋覆亡',
          type: '王朝转折',
          isTurningPoint: true,
          summary: '元将张弘范率水陆大军合围崖山，宋军断水苦战不敌，左丞相陆秀夫背负八岁赵昺投海殉国，杨太后与十万军民相继赴海。',
          detail: '张世杰率余部突围后仍图再举，终遇飓风舟覆溺亡。大宋三百一十九年国祚至此终结，史称「崖山之后，天下易代」。'
        }
      ]
    }
  ];

  SongData.SOUTHERN_PEOPLE = [
    { id: 'p-zhaogou', name: '赵构', title: '宋高宗', role: 'emperor', roleLabel: '皇帝', dynasty: 'southern', emperorIds: ['gaozong', 'xiaozong'], emperorRef: 'gaozong', years: '1107–1187', bio: '南宋开国皇帝，应天府登基延宋祚152年，重用秦桧杀岳飞订绍兴和议，晚年禅位太祖系孝宗。' },
    { id: 'p-zhaoshen', name: '赵昚', title: '宋孝宗', role: 'emperor', roleLabel: '皇帝', dynasty: 'southern', emperorIds: ['xiaozong'], emperorRef: 'xiaozong', years: '1127–1194', bio: '太祖七世孙，使皇位重归太祖系，平反岳飞，开创「乾淳之治」。' },
    { id: 'p-zhaodun', name: '赵惇', title: '宋光宗', role: 'emperor', roleLabel: '皇帝', dynasty: 'southern', emperorIds: ['guangzong'], emperorRef: 'guangzong', years: '1147–1200', bio: '孝宗子，受制于皇后李凤娘且患心疾，不过重华宫终致绍熙内禅。' },
    { id: 'p-zhaokuo', name: '赵扩', title: '宋宁宗', role: 'emperor', roleLabel: '皇帝', dynasty: 'southern', emperorIds: ['ningzong'], emperorRef: 'ningzong', years: '1168–1224', bio: '在位三十年，政权先后受韩侂胄与史弥远把持，经历庆元党禁与开禧北伐。' },
    { id: 'p-zhaoyun', name: '赵昀', title: '宋理宗', role: 'emperor', roleLabel: '皇帝', dynasty: 'southern', emperorIds: ['lizong'], emperorRef: 'lizong', years: '1205–1264', bio: '太祖十世孙，推崇程朱理学，联蒙灭金却因端平入洛开启宋蒙血战。' },
    { id: 'p-zhaoqi', name: '赵禥', title: '宋度宗', role: 'emperor', roleLabel: '皇帝', dynasty: 'southern', emperorIds: ['duzong'], emperorRef: 'duzong', years: '1240–1274', bio: '沉湎酒色委政贾似道，襄樊六年失守后忧惊而亡。' },
    { id: 'p-zhaoxian', name: '赵㬎', title: '宋恭帝', role: 'emperor', roleLabel: '皇帝', dynasty: 'southern', emperorIds: ['gongdi'], emperorRef: 'gongdi', years: '1271–1323', bio: '四岁即位，1276年随谢太后奉表降元，后入吐蕃出家译经，被元廷赐死。' },
    { id: 'p-zhaoshi', name: '赵昰', title: '宋端宗', role: 'emperor', roleLabel: '皇帝', dynasty: 'southern', emperorIds: ['duanzong'], emperorRef: 'duanzong', years: '1269–1278', bio: '福州即位的流亡小皇帝，辗转海上抗元，井澳遇飓惊崩。' },
    { id: 'p-zhaobing', name: '赵昺', title: '宋末帝', role: 'emperor', roleLabel: '皇帝', dynasty: 'southern', emperorIds: ['modi'], emperorRef: 'modi', years: '1272–1279', bio: '大宋末帝，1279年崖山海战败后由陆秀夫背负投海殉国。' },

    // 后妃太后
    { id: 'p-menghou', name: '孟太后', title: '元祐皇后', role: 'empress', roleLabel: '后妃/太后', dynasty: 'southern', emperorIds: ['gaozong'], years: '1073–1131', bio: '哲宗废后，因被废居瑶华宫免于靖康北掳，颁诏拥立康王赵构并助平苗刘兵变。' },
    { id: 'p-wuhou', name: '吴太后', title: '宪圣慈烈皇后', role: 'empress', roleLabel: '后妃/太后', dynasty: 'southern', emperorIds: ['gaozong', 'guangzong', 'ningzong'], years: '1115–1197', bio: '高宗皇后，辅育孝宗有功，1194年主持绍熙内禅立宁宗，稳定南宋政局。' },
    { id: 'p-lifengniang', name: '李凤娘', title: '慈懿李皇后', role: 'empress', roleLabel: '后妃/太后', dynasty: 'southern', emperorIds: ['guangzong'], years: '1144–1200', bio: '宋光宗皇后，性格悍妒干政，挑唆光宗不过重华宫，激起朝野公愤导致绍熙内禅。' },
    { id: 'p-yangguizhi', name: '杨桂枝', title: '恭圣仁烈杨皇后', role: 'empress', roleLabel: '后妃/太后', dynasty: 'southern', emperorIds: ['ningzong', 'lizong'], years: '1162–1233', bio: '宁宗皇后，擅诗画书法，与史弥远合谋诛韩侂胄、废济王拥立理宗。' },
    { id: 'p-xiedaoqing', name: '谢道清', title: '寿和圣福太皇太后', role: 'empress', roleLabel: '后妃/太后', dynasty: 'southern', emperorIds: ['lizong', 'duzong', 'gongdi'], years: '1210–1283', bio: '理宗皇后，恭帝朝垂帘听政发诏勤王，元兵压境力竭后奉表降元。' },

    // 名臣/文臣
    { id: 'p-zhaoding', name: '赵鼎', title: '建炎绍兴名相', role: 'civil', roleLabel: '名臣/文臣', dynasty: 'southern', emperorIds: ['gaozong'], years: '1085–1147', bio: '南宋中兴贤相，支持岳飞抗金与举荐人才，反对秦桧专权终绝食死于吉阳军。' },
    { id: 'p-yuyunwen', name: '虞允文', title: '采石大捷儒帅', role: 'civil', roleLabel: '名臣/文臣', dynasty: 'southern', emperorIds: ['gaozong', 'xiaozong'], years: '1110–1174', bio: '以文臣督师于采石矶大败完颜亮六十万大军，孝宗朝拜相经略巴蜀。' },
    { id: 'p-zhuxi', name: '朱熹', title: '理学集大成者', role: 'civil', roleLabel: '名臣/文臣', dynasty: 'southern', emperorIds: ['xiaozong', 'guangzong', 'ningzong'], years: '1130–1200', bio: '构建程朱理学体系，庆元党禁遭排挤，后世尊为「朱子」。' },
    { id: 'p-zhaoruyu', name: '赵汝愚', title: '绍熙定策宗室宰相', role: 'civil', roleLabel: '名臣/文臣', dynasty: 'southern', emperorIds: ['guangzong', 'ningzong'], years: '1140–1196', bio: '宋太宗八世孙、状元出身，绍熙五年联手吴太后与韩侂胄完成内禅拥立宁宗，旋遭韩侂胄排挤贬死。' },
    { id: 'p-xinqiji', name: '辛弃疾', title: '词中之龙/抗金名臣', role: 'civil', roleLabel: '名臣/文臣', dynasty: 'southern', emperorIds: ['xiaozong', 'ningzong'], years: '1140–1207', bio: '少年率义军归宋，献《美芹十论》力主北伐收复中原，壮志难酬抒为豪放宋词。' },
    { id: 'p-wentianxiang', name: '文天祥', title: '南宋右丞相/民族英雄', role: 'civil', roleLabel: '名臣/文臣', dynasty: 'southern', emperorIds: ['gongdi', 'duanzong', 'modi'], years: '1236–1283', bio: '起兵勤王抗元，兵败被俘坚贞不屈，著《正气歌》，就义大都。' },
    { id: 'p-luxiufu', name: '陆秀夫', title: '祥兴左丞相', role: 'civil', roleLabel: '名臣/文臣', dynasty: 'southern', emperorIds: ['duanzong', 'modi'], years: '1236–1279', bio: '流亡海上力撑残局，崖山海战败后背负八岁末帝赵昺投海殉国。' },

    // 武将
    { id: 'p-zongze', name: '宗泽', title: '东京留守', role: 'general', roleLabel: '武将', dynasty: 'southern', emperorIds: ['gaozong'], years: '1060–1128', bio: '连结河北义军坚守开封二十余战皆胜，临终三呼「过河！」而逝。' },
    { id: 'p-yuefei', name: '岳飞', title: '精忠武穆/鄂王', role: 'general', roleLabel: '武将', dynasty: 'southern', emperorIds: ['gaozong'], years: '1103–1142', bio: '统率岳家军「冻死不拆屋，饿死不掳掠」，郾城大捷直逼朱仙镇，冤死风波亭。' },
    { id: 'p-hanshizhong', name: '韩世忠', title: '中兴名将/蕲王', role: 'general', roleLabel: '武将', dynasty: 'southern', emperorIds: ['gaozong'], years: '1089–1151', bio: '与妻梁红玉黄天荡阻击金兀术四十八日，抗议岳飞冤狱后携酒骑驴游西湖。' },
    { id: 'p-wujie', name: '吴玠', title: '川陕屏障名将', role: 'general', roleLabel: '武将', dynasty: 'southern', emperorIds: ['gaozong'], years: '1093–1139', bio: '和尚原、仙人关大败金军，独自保全巴蜀半壁，使金人不敢南窥川陕。' },
    { id: 'p-menggong', name: '孟珙', title: '宋末军事支柱', role: 'general', roleLabel: '武将', dynasty: 'southern', emperorIds: ['lizong'], years: '1195–1246', bio: '联蒙灭金手刃金国，独创机动防御体系在荆襄川蜀屡败蒙古大军。' },
    { id: 'p-zhangshijie', name: '张世杰', title: '抗元统帅', role: 'general', roleLabel: '武将', dynasty: 'southern', emperorIds: ['gongdi', 'duanzong', 'modi'], years: '？–1279', bio: '奉二王航海抗元，崖山海战统领水师血战到底，突围后遇风舟沉殉国。' },

    // 权臣/奸臣
    { id: 'p-qinhui', name: '秦桧', title: '绍兴奸相', role: 'villain', roleLabel: '权臣/奸臣', dynasty: 'southern', emperorIds: ['gaozong'], years: '1090–1155', bio: '主和专权十九年，主导绍兴和议，构陷杀害岳飞、打压主战忠良。' },
    { id: 'p-hantuozhou', name: '韩侂胄', title: '开禧权臣', role: 'villain', roleLabel: '权臣/奸臣', dynasty: 'southern', emperorIds: ['guangzong', 'ningzong'], years: '1152–1207', bio: '发起庆元党禁排斥异己，后草率发动开禧北伐兵败，被史弥远刺杀函首送金。' },
    { id: 'p-shimiyuan', name: '史弥远', title: '独相二十六年', role: 'villain', roleLabel: '权臣/奸臣', dynasty: 'southern', emperorIds: ['ningzong', 'lizong'], years: '1164–1233', bio: '刺杀韩侂胄掌权，废济王赵竑拥立理宗，任内冗腐严重。' },
    { id: 'p-jiasidao', name: '贾似道', title: '亡宋权相', role: 'villain', roleLabel: '权臣/奸臣', dynasty: 'southern', emperorIds: ['lizong', 'duzong', 'gongdi'], years: '1213–1275', bio: '谎报鄂州大捷专权十五年，行公田法失民心、延误襄樊救援，丁家洲一战溃逃。' }
  ];

  SongData.SOUTHERN_RELATIONS = [
    { source: 'p-menghou', target: 'p-zhaogou', label: '颁诏扶立', emperorIds: ['gaozong'], desc: '元祐孟太后颁布手书赋予赵构皇位合法性，并在苗刘兵变中稳住局势。' },
    { source: 'p-zhaogou', target: 'p-zongze', label: '留守托京', emperorIds: ['gaozong'], desc: '宗泽孤军坚守开封连表请高宗回銮还都，终抑郁三呼「过河」而死。' },
    { source: 'p-zhaogou', target: 'p-yuefei', label: '从倚重到赐死', emperorIds: ['gaozong'], desc: '高宗曾手书「精忠岳飞」旗帜，终因畏战与忌武连发十二金牌将其杀害。' },
    { source: 'p-zhaogou', target: 'p-qinhui', label: '主和共谋', emperorIds: ['gaozong'], desc: '高宗纵容秦桧打击主战派、构陷岳飞并达成绍兴和议。' },
    { source: 'p-qinhui', target: 'p-yuefei', label: '主战派 vs 主和派', emperorIds: ['gaozong'], desc: '岳飞力主直捣黄龙迎二圣，秦桧以「莫须有」制造千古冤狱。' },
    { source: 'p-qinhui', target: 'p-zhaoding', label: '政敌构陷', emperorIds: ['gaozong'], desc: '赵鼎坚决抗金并推荐岳飞等人才，遭秦桧屡次迫害终绝食自尽。' },
    { source: 'p-hanshizhong', target: 'p-qinhui', label: '当面质问', emperorIds: ['gaozong'], desc: '韩世忠质问岳飞罪名，秦桧答「莫须有」，世忠怒斥「何以服天下」。' },
    { source: 'p-zhaogou', target: 'p-wujie', label: '保全巴蜀', emperorIds: ['gaozong'], desc: '吴玠大败金兵于和尚原、仙人关，为南宋稳住西南大后方。' },
    { source: 'p-zhaogou', target: 'p-yuyunwen', label: '采石退敌', emperorIds: ['gaozong'], desc: '完颜亮南侵危局，虞允文于采石矶大败金军，促成高宗禅位。' },
    { source: 'p-zhaogou', target: 'p-zhaoshen', label: '禅位归太祖系', emperorIds: ['gaozong', 'xiaozong'], desc: '高宗无子选立太祖七世孙赵昚，终结太宗系近二百年传位，皇位归宗。' },
    { source: 'p-zhaoshen', target: 'p-yuefei', label: '平反昭雪', emperorIds: ['xiaozong'], desc: '孝宗即位立即平反岳飞冤狱，追复少保并礼葬栖霞岭。' },
    { source: 'p-zhaoshen', target: 'p-yuyunwen', label: '隆兴辅政', emperorIds: ['xiaozong'], desc: '孝宗倚重虞允文出相入将，经略川陕，开创乾淳之治。' },
    { source: 'p-zhaoshen', target: 'p-zhuxi', label: '理学对话', emperorIds: ['xiaozong'], desc: '朱熹多次上疏论政，虽直言获忌仍奠定理学正统根基。' },
    { source: 'p-zhaoshen', target: 'p-xinqiji', label: '志士难伸', emperorIds: ['xiaozong'], desc: '辛弃疾呈《美芹十论》请北伐，因孝宗符离败后趋稳未能大用。' },
    { source: 'p-wuhou', target: 'p-zhaokuo', label: '绍熙内禅', emperorIds: ['guangzong', 'ningzong'], desc: '光宗不过重华宫失人心，吴太后主持内禅拥立宁宗赵扩。' },
    { source: 'p-zhaodun', target: 'p-lifengniang', label: '后宫干政', emperorIds: ['guangzong'], desc: '光宗畏惧且受制于李凤娘，致父子失和引发政局危机。' },
    { source: 'p-zhaoruyu', target: 'p-zhaodun', label: '逼禅定策', emperorIds: ['guangzong'], desc: '光宗拒不主持孝宗丧礼，宰相赵汝愚主导迫使光宗内禅退位。' },
    { source: 'p-zhaoruyu', target: 'p-hantuozhou', label: '联手反目', emperorIds: ['guangzong', 'ningzong'], desc: '二人共谋绍熙内禅后，韩侂胄独揽大权并制造庆元党禁迫害赵汝愚。' },
    { source: 'p-zhaokuo', target: 'p-hantuozhou', label: '外戚专政', emperorIds: ['ningzong'], desc: '韩侂胄凭定策之功掌权十四年，行庆元党禁并发动开禧北伐。' },
    { source: 'p-hantuozhou', target: 'p-zhuxi', label: '庆元伪学禁', emperorIds: ['ningzong'], desc: '韩侂胄打压道学群体，将朱熹等人打为「伪学逆党」。' },
    { source: 'p-hantuozhou', target: 'p-xinqiji', label: '北伐召用', emperorIds: ['ningzong'], desc: '韩侂胄为北伐造势起用老将辛弃疾知镇江，不久弃疾病逝。' },
    { source: 'p-yangguizhi', target: 'p-shimiyuan', label: '诛韩立理宗', emperorIds: ['ningzong', 'lizong'], desc: '杨皇后与史弥远合谋刺杀韩侂胄求和，宁宗崩后共同拥立理宗赵昀。' },
    { source: 'p-shimiyuan', target: 'p-zhaoyun', label: '权臣拥立', emperorIds: ['lizong'], desc: '史弥远矫诏废济王立宗室赵昀，把持理宗朝前期近十年政局。' },
    { source: 'p-zhaoyun', target: 'p-menggong', label: '抗蒙柱石', emperorIds: ['lizong'], desc: '理宗倚重孟珙灭金并稳守荆襄二十载，撑起南宋半壁河山。' },
    { source: 'p-zhaoyun', target: 'p-jiasidao', label: '晚年托相', emperorIds: ['lizong', 'duzong'], desc: '理宗晚年信任贾似道致权柄旁落，延续至度宗朝彻底失控。' },
    { source: 'p-zhaoqi', target: 'p-jiasidao', label: '委政误国', emperorIds: ['duzong'], desc: '度宗深居后宫，任由贾似道行公田法与隐瞒襄樊军情。' },
    { source: 'p-xiedaoqing', target: 'p-zhaoxian', label: '垂帘与降元', emperorIds: ['gongdi'], desc: '谢太后辅幼主发诏勤王，元军逼临安后被迫携恭帝出降。' },
    { source: 'p-wentianxiang', target: 'p-zhaoxian', label: '勤王护驾', emperorIds: ['gongdi'], desc: '文天祥散尽家财应诏勤王，誓死不降。' },
    { source: 'p-luxiufu', target: 'p-zhaobing', label: '负帝投海', emperorIds: ['duanzong', 'modi'], desc: '陆秀夫立端宗、末帝坚持抗元，崖山海战败后背负赵昺投海殉国。' },
    { source: 'p-zhangshijie', target: 'p-luxiufu', label: '并肩绝唱', emperorIds: ['duanzong', 'modi'], desc: '与陆秀夫、文天祥并称「宋末三杰」，共同支撑景炎祥兴海上流亡朝廷。' }
  ];
})(window);
