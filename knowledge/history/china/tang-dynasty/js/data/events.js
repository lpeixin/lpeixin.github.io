(function (global) {
  'use strict';

  const TangData = (global.TangData = global.TangData || {});

  /**
   * 大唐国运曲线数据点（618–907年综合国力/政局稳定度指数 0-100）
   */
  TangData.FORTUNE_SERIES = [
    { year: 618, score: 42, emperorId: 'gaozu', emperorName: '唐高祖 李渊', eraName: '武德元年', event: '李渊受禅称帝建立唐朝，群雄尚待平定', isMilestone: true, milestoneLabel: '618 建唐' },
    { year: 621, score: 56, emperorId: 'gaozu', emperorName: '唐高祖 李渊', eraName: '武德四年', event: '虎牢之战擒窦建德、降王世充，中原大定' },
    { year: 624, score: 63, emperorId: 'gaozu', emperorName: '唐高祖 李渊', eraName: '武德七年', event: '平定江淮辅公祏，颁行均田与租庸调制' },
    { year: 626, score: 66, emperorId: 'taizong', emperorName: '唐太宗 李世民', eraName: '武德九年', event: '玄武门之变后太宗即位，渭水退突厥', isMilestone: true, milestoneLabel: '626 玄武门之变' },
    { year: 630, score: 79, emperorId: 'taizong', emperorName: '唐太宗 李世民', eraName: '贞观四年', event: '李靖灭东突厥，四夷共尊太宗为“天可汗”', isMilestone: true, milestoneLabel: '630 贞观崛起' },
    { year: 637, score: 85, emperorId: 'taizong', emperorName: '唐太宗 李世民', eraName: '贞观十一年', event: '颁行《贞观律》与《氏族志》，社会欣欣向荣' },
    { year: 641, score: 88, emperorId: 'taizong', emperorName: '唐太宗 李世民', eraName: '贞观十五年', event: '文成公主入藏，丝路畅通，贞观之治达鼎盛', isMilestone: true, milestoneLabel: '贞观之治' },
    { year: 649, score: 87, emperorId: 'gaozong', emperorName: '唐高宗 李治', eraName: '贞观廿三年', event: '太宗崩逝，高宗李治平稳继统开启永徽之治' },
    { year: 657, score: 89, emperorId: 'gaozong', emperorName: '唐高宗 李治', eraName: '显庆二年', event: '苏定方灭西突厥，安西四镇纳入版图' },
    { year: 668, score: 91, emperorId: 'gaozong', emperorName: '唐高宗 李治', eraName: '总章元年', event: '灭高句丽设安东都护府，大唐疆域达历史极盛' },
    { year: 676, score: 84, emperorId: 'gaozong', emperorName: '唐高宗 李治', eraName: '仪凤元年', event: '与吐蕃、新罗边境拉锯，二圣临朝政局稳固' },
    { year: 684, score: 74, emperorId: 'zhongzong', emperorName: '唐中宗/睿宗', eraName: '嗣圣/文明', event: '武则天废中宗立睿宗，平定徐敬业扬州叛乱' },
    { year: 690, score: 80, emperorId: 'wuzetian', emperorName: '武周 武则天', eraName: '天授元年', event: '武则天改唐为周称帝，广开殿试科举打破门阀', isMilestone: true, milestoneLabel: '690 武周代唐' },
    { year: 697, score: 84, emperorId: 'wuzetian', emperorName: '武周 武则天', eraName: '神功元年', event: '停用酷吏重用狄仁杰，平定契丹之乱，收复安西四镇' },
    { year: 705, score: 78, emperorId: 'zhongzong', emperorName: '唐中宗 李显', eraName: '神龙元年', event: '神龙政变复唐国号，韦后干政致景龙政局渐紊', isMilestone: true, milestoneLabel: '705 神龙复唐' },
    { year: 710, score: 70, emperorId: 'shangdi', emperorName: '殇帝/睿宗', eraName: '唐隆/景云', event: '韦后乱政毒杀中宗，李隆基发动唐隆政变扶立睿宗' },
    { year: 713, score: 86, emperorId: 'xuanzong', emperorName: '唐玄宗 李隆基', eraName: '开元元年', event: '先天政变诛太平公主，任姚崇宋璟开启开元盛世' },
    { year: 725, score: 93, emperorId: 'xuanzong', emperorName: '唐玄宗 李隆基', eraName: '开元十三年', event: '玄宗封禅泰山，天下大稔，米斗十三钱' },
    { year: 736, score: 98, emperorId: 'xuanzong', emperorName: '唐玄宗 李隆基', eraName: '开元廿四年', event: '开元盛世登顶：国库充盈、万国来朝、文治武功空前', isMilestone: true, milestoneLabel: '开元盛世登顶' },
    { year: 745, score: 91, emperorId: 'xuanzong', emperorName: '唐玄宗 李隆基', eraName: '天宝四载', event: '册封杨贵妃，李林甫专权，边镇兵权渐重' },
    { year: 751, score: 82, emperorId: 'xuanzong', emperorName: '唐玄宗 李隆基', eraName: '天宝十载', event: '怛罗斯与云南战事受挫，安禄山兼领三镇节度使' },
    { year: 755, score: 62, emperorId: 'xuanzong', emperorName: '唐玄宗 李隆基', eraName: '天宝十四载', event: '安史之乱爆发，范阳铁骑南下席卷黄河流域', isMilestone: true, milestoneLabel: '755 安史之乱' },
    { year: 756, score: 34, emperorId: 'suzong', emperorName: '唐肃宗 李亨', eraName: '至德元载', event: '长安陷落，马嵬坡赐死杨贵妃，肃宗灵武仓促即位', isMilestone: true, milestoneLabel: '国运断崖' },
    { year: 760, score: 39, emperorId: 'suzong', emperorName: '唐肃宗 李亨', eraName: '上元元年', event: '两京虽复但战火未熄，第五琦推行榷盐法支撑军费' },
    { year: 763, score: 42, emperorId: 'daizong', emperorName: '唐代宗 李豫', eraName: '广德元年', event: '平定安史之乱，然吐蕃趁虚陷长安，河朔三镇割据形成' },
    { year: 770, score: 48, emperorId: 'daizong', emperorName: '唐代宗 李豫', eraName: '大历五年', event: '诛杀鱼朝恩，刘晏改革漕运盐法缓解中央财政危机' },
    { year: 780, score: 54, emperorId: 'dezong', emperorName: '唐德宗 李适', eraName: '建中元年', event: '杨炎推行两税法，重塑中晚唐国家财政根基' },
    { year: 784, score: 38, emperorId: 'dezong', emperorName: '唐德宗 李适', eraName: '兴元元年', event: '建中削藩引发四镇之乱与泾原兵变，德宗出奔奉天颁罪己诏' },
    { year: 795, score: 52, emperorId: 'dezong', emperorName: '唐德宗 李适', eraName: '贞元十一年', event: '贞元小康，北和回纥、南结南诏，关中渐复安宁' },
    { year: 805, score: 50, emperorId: 'shunzong', emperorName: '唐顺宗 李诵', eraName: '永贞元年', event: '永贞革新击退宫市弊政，仅八月即遭宦官逼宫内禅' },
    { year: 810, score: 57, emperorId: 'xianzong', emperorName: '唐宪宗 李纯', eraName: '元和五年', event: '平定西川、夏绥、镇海叛藩，中央军威重振' },
    { year: 817, score: 66, emperorId: 'xianzong', emperorName: '唐宪宗 李纯', eraName: '元和十二年', event: '裴度、李愬雪夜入蔡州平淮西，天下归统成就元和中兴', isMilestone: true, milestoneLabel: '元和中兴' },
    { year: 820, score: 59, emperorId: 'xianzong', emperorName: '唐宪宗 李纯', eraName: '元和十五年', event: '宪宗中和殿遇弑，宦官弑君立穆宗，盛局陡转' },
    { year: 822, score: 45, emperorId: 'muzong', emperorName: '唐穆宗 李恒', eraName: '长庆二年', event: '销兵失策致河朔三镇再失；与吐蕃立长庆会盟碑' },
    { year: 827, score: 40, emperorId: 'wenzong', emperorName: '唐文宗 李昂', eraName: '大和元年', event: '敬宗遇弑，文宗继位面临“去朝中朋党难”困局' },
    { year: 835, score: 32, emperorId: 'wenzong', emperorName: '唐文宗 李昂', eraName: '大和九年', event: '甘露之变诛宦官惨败，仇士良血洗朝堂软禁皇帝', isMilestone: true, milestoneLabel: '835 甘露之变' },
    { year: 844, score: 50, emperorId: 'wuzong', emperorName: '唐武宗 李炎', eraName: '会昌四年', event: '李德裕运筹平定泽潞、击破回鹘，再现“会昌中兴”' },
    { year: 845, score: 52, emperorId: 'wuzong', emperorName: '唐武宗 李炎', eraName: '会昌五年', event: '会昌灭佛充实国库税源，次年武宗服丹骤崩' },
    { year: 851, score: 58, emperorId: 'xuanzong_late', emperorName: '唐宣宗 李忱', eraName: '大中五年', event: '大中之治小康，张议潮献河西十一州，故土归唐', isMilestone: true, milestoneLabel: '大中之治' },
    { year: 859, score: 48, emperorId: 'xuanzong_late', emperorName: '唐宣宗 李忱', eraName: '大中十三年', event: '宣宗崩逝，浙东裘甫起义揭开唐末民变序幕' },
    { year: 868, score: 35, emperorId: 'yizong', emperorName: '唐懿宗 李漼', eraName: '咸通九年', event: '懿宗奢靡激化矛盾，庞勋桂林戍卒起义震撼江淮' },
    { year: 875, score: 26, emperorId: 'xizong', emperorName: '唐僖宗 李儇', eraName: '乾符二年', event: '王仙芝、黄巢大起义爆发，关东各地糜烂' },
    { year: 881, score: 12, emperorId: 'xizong', emperorName: '唐僖宗 李儇', eraName: '广明/中和', event: '黄巢破潼关称帝建大齐，僖宗奔蜀，中央威严彻底崩盘', isMilestone: true, milestoneLabel: '880 黄巢入京' },
    { year: 888, score: 16, emperorId: 'zhaozong', emperorName: '唐昭宗 李晔', eraName: '文德元年', event: '黄巢虽平然军阀遍地，李克用、朱温、李茂贞三方争霸' },
    { year: 896, score: 11, emperorId: 'zhaozong', emperorName: '唐昭宗 李晔', eraName: '乾宁三年', event: '李茂贞焚长安，昭宗播迁华州，天子亲军覆没' },
    { year: 903, score: 8, emperorId: 'zhaozong', emperorName: '唐昭宗 李晔', eraName: '天复三年', event: '朱温入京尽屠宦官，昭宗彻底沦为朱氏掌中傀儡' },
    { year: 905, score: 5, emperorId: 'aidi', emperorName: '唐哀帝 李柷', eraName: '天祐二年', event: '昭宗遇弑后朱温制造白马驿之祸，清流朝臣屠戮殆尽' },
    { year: 907, score: 4, emperorId: 'aidi', emperorName: '唐哀帝 李柷', eraName: '天祐四年', event: '哀帝被迫禅位于朱温，大唐二百八十九年国祚终结', isMilestone: true, milestoneLabel: '907 唐亡' }
  ];

  /**
   * 视图五：重大历史事件与专题时间轴
   * 类别：建国与盛世 | 政变与党争 | 战争与边疆 | 制度与文化 | 叛乱与衰亡
   */
  TangData.MAJOR_EVENTS = [
    {
      id: 'ev_taiyuan',
      year: 617,
      yearLabel: '617–618年',
      title: '太原起兵与受禅建唐',
      category: '建国与盛世',
      period: 'early',
      emperorId: 'gaozu',
      emperorLabel: '唐高祖 李渊',
      summary: '隋末天下大乱，太原留守李渊与子李世民、李建成于晋阳起兵，五月入关中克长安，618年五月受隋恭帝禅让，建立大唐王朝，定元武德。',
      impact: '结束了隋末割据战乱，拉开了中国古代最辉煌开放的盛世王朝序幕。'
    },
    {
      id: 'ev_xuanwumen',
      year: 626,
      yearLabel: '626年',
      title: '玄武门之变',
      category: '政变与党争',
      period: 'early',
      emperorId: 'taizong',
      emperorLabel: '唐太宗 李世民',
      summary: '秦王李世民因战功赫赫与太子李建成储位冲突白热化，于六月初四率长孙无忌、尉迟恭等在皇宫北门玄武门设伏，射杀李建成、李元吉，随即被立为皇太子并受禅登基。',
      impact: '以非正常宫廷流血政变完成权力交接，虽有骨肉相残之憾，却将极具治国雄才的李世民推上最高权力巅峰。'
    },
    {
      id: 'ev_zhenguan',
      year: 627,
      yearLabel: '627–649年',
      title: '贞观之治与《唐律疏议》体系',
      category: '制度与文化',
      period: 'early',
      emperorId: 'taizong',
      emperorLabel: '唐太宗 李世民',
      summary: '太宗任用房玄龄、杜如晦、魏征等贤臣，完善三省六部与政事堂制度，轻徭薄赋、慎用刑罚，并在高宗永徽年间正式编纂完成集大成的法典《唐律疏议》。',
      impact: '奠定唐朝三百年政治体制、经济秩序与东亚中华法系典范。'
    },
    {
      id: 'ev_eastern_turks',
      year: 630,
      yearLabel: '630年',
      title: '灭东突厥 · 四夷共尊“天可汗”',
      category: '战争与边疆',
      period: 'early',
      emperorId: 'taizong',
      emperorLabel: '唐太宗 李世民',
      summary: '李靖、李勣分道出塞，夜袭阴山生擒东突厥颉利可汗，一雪武德以来突厥南侵及渭水之盟旧耻；西北各族首领赴长安尊唐太宗为“天可汗”。',
      impact: '唐朝由关中防御彻底转向东亚草原与西域的霸主地位，“华夷一家”气象初成。'
    },
    {
      id: 'ev_wencheng_koguryo',
      year: 641,
      yearLabel: '641–668年',
      title: '文成公主入藏与灭西突厥、高句丽',
      category: '战争与边疆',
      period: 'early',
      emperorId: 'gaozong',
      emperorLabel: '太宗 · 高宗',
      summary: '641年文成公主携谷物典籍入藏嫁与松赞干布；高宗时期苏定方西灭西突厥（657年），刘仁轨白江口破倭军（663年），李勣、薛仁贵东灭高句丽（668年）。',
      impact: '大唐极盛版图东起朝鲜半岛、西临咸海波斯、北逾贝加尔湖、南抵越南中部。'
    },
    {
      id: 'ev_wuzhou',
      year: 690,
      yearLabel: '690年',
      title: '武周代唐与殿试武举创立',
      category: '政变与党争',
      period: 'early',
      emperorId: 'wuzetian',
      emperorLabel: '武周 武则天',
      summary: '武则天历经“二圣临朝”、平定徐敬业叛乱后，于690年受百官劝进正式登基称帝，改国号为“周”，定都洛阳；同时首创皇帝亲策之“殿试”与选拔将才之“武举”。',
      impact: '打破李唐单一皇族与关陇门阀垄断，大批庶族寒门才俊（如狄仁杰、姚崇、宋璟）进入中枢，承前启后“政启开元”。'
    },
    {
      id: 'ev_shenlong_tanglong',
      year: 705,
      yearLabel: '705–713年',
      title: '神龙、唐隆与先天三连政变',
      category: '政变与党争',
      period: 'early',
      emperorId: 'zhongzong',
      emperorLabel: '中宗 · 睿宗 · 玄宗',
      summary: '705年张柬之五王发动神龙政变逼武则天还政李唐；710年韦后疑毒杀中宗立少帝，李隆基与太平公主联手发动唐隆政变诛韦后；713年玄宗先天政变除太平公主。',
      impact: '终结了自高宗末年以来长达半个世纪的后妃公主干政与宫廷政变循环，开启稳定盛世。'
    },
    {
      id: 'ev_kaiyuan',
      year: 713,
      yearLabel: '713–741年',
      title: '开元盛世与盛唐文艺巅峰',
      category: '建国与盛世',
      period: 'high',
      emperorId: 'xuanzong',
      emperorLabel: '唐玄宗 李隆基',
      summary: '玄宗任用姚崇、宋璟、张九龄等贤相，整顿吏治、括户清田、疏浚漕运；同时扩充翰林院与科举诗赋取士，孕育出李白、杜甫、王维、颜真卿、吴道子等不朽大师。',
      impact: '“忆昔开元全盛日，小邑犹藏万家室”，物质富足与文化包容达到中国古典社会最高峰。'
    },
    {
      id: 'ev_mubingzhi',
      year: 723,
      yearLabel: '723–742年',
      title: '府兵制瓦解与节度使募兵制确立',
      category: '制度与文化',
      period: 'high',
      emperorId: 'xuanzong',
      emperorLabel: '唐玄宗 李隆基',
      summary: '均田制破坏导致兵农合一的府兵制无以为继，玄宗改宿卫为职业募兵（彍骑），并在沿边设立十大节度使总揽军政财大权。',
      impact: '造就强悍职业边军的同时，形成内轻外重、边将拥兵自重的结构性危机，直接为安史之乱提供军力温床。'
    },
    {
      id: 'ev_anshi',
      year: 755,
      yearLabel: '755–763年',
      title: '安史之乱：大唐盛衰分水岭',
      category: '叛乱与衰亡',
      period: 'high',
      emperorId: 'xuanzong',
      emperorLabel: '玄宗 · 肃宗 · 代宗',
      summary: '天宝十四载十一月，身兼三镇节度使的安禄山与史思明于范阳起兵反唐，攻陷洛阳与长安；玄宗西逃马嵬坡赐死杨贵妃，肃宗灵武即位，郭子仪、李光弼苦战七年半方于763年平定。',
      impact: '北方人口锐减、经济重心不可逆转地南移江南；吐蕃乘虚夺占河西陇右，唐朝自此告别盛唐步入漫长中晚唐。'
    },
    {
      id: 'ev_fanzhen',
      year: 763,
      yearLabel: '763年起',
      title: '河朔三镇与藩镇割据常态化',
      category: '制度与文化',
      period: 'mid',
      emperorId: 'daizong',
      emperorLabel: '唐代宗 李豫',
      summary: '平定安史之乱后，唐廷因国力枯竭对田承嗣、李怀仙等安史降将采取姑息政策，授以魏博、成德、范阳（卢龙）节度使，形成“父死子继、不输王赋”的河朔割据格局。',
      impact: '虽东南藩镇仍输财税支撑唐廷百余年，但地方强藩与中央的博弈贯穿整个中晚唐。'
    },
    {
      id: 'ev_liangshuifa',
      year: 780,
      yearLabel: '780年',
      title: '杨炎变法推行“两税法”',
      category: '制度与文化',
      period: 'mid',
      emperorId: 'dezong',
      emperorLabel: '唐德宗 李适',
      summary: '针对均田制与租庸调崩坏，宰相杨炎奏行两税法：“户无主客，以现居为簿；人无丁中，以贫富为差”，分夏秋两季按资产和田亩征税。',
      impact: '完成了中国赋税史从“按人丁征税”向“按财产土地征税”的千年转折，延缓了中晚唐财政崩溃。'
    },
    {
      id: 'ev_yongzhen',
      year: 805,
      yearLabel: '805年',
      title: '永贞革新（二王八司马）',
      category: '政变与党争',
      period: 'mid',
      emperorId: 'shunzong',
      emperorLabel: '唐顺宗 李诵',
      summary: '顺宗即位后不顾中风失语，任用王叔文、王伾及柳宗元、刘禹锡等改革派，废除宫市与五坊小儿，图谋夺回宦官掌握的神策军兵权。仅八个月遭俱文珍联合藩镇逼退。',
      impact: '革新虽败，“二王八司马”被贬，但柳宗元、刘禹锡在贬所铸就了不朽的文学与思想遗产。'
    },
    {
      id: 'ev_yuanhe',
      year: 817,
      yearLabel: '806–819年',
      title: '雪夜入蔡州与“元和中兴”',
      category: '建国与盛世',
      period: 'mid',
      emperorId: 'xianzong',
      emperorLabel: '唐宪宗 李纯',
      summary: '宪宗打破姑息藩镇惯例，先后平定西川、镇海，817年任裴度督战、李愬奇袭生擒淮西吴元济，随后迫使河北诸镇献地朝贡，至819年天下实现名义统一。',
      impact: '中唐国运最为强劲的反弹高峰，然而宪宗于820年遭宦官弑杀，中兴大业戛然而止。'
    },
    {
      id: 'ev_niuli_ganlu',
      year: 835,
      yearLabel: '808–846年 / 835年',
      title: '牛李党争与“甘露之变”',
      category: '政变与党争',
      period: 'late',
      emperorId: 'wenzong',
      emperorLabel: '文宗 · 武宗',
      summary: '以牛僧孺、李宗闵（重科举进士）与李德裕（重门第实务）为首的“牛李党争”缠斗近四十年；835年唐文宗联手李训、郑注欲诱杀仇士良等神策宦官失败，酿成“甘露之变”，千余朝官惨死。',
      impact: '朝臣内耗与神策军暴力镇压彻底粉碎了皇权复兴希望，此后皇帝废立尽出内侍之手。'
    },
    {
      id: 'ev_huichang_dazhong',
      year: 845,
      yearLabel: '845–859年',
      title: '会昌灭佛与大中之治（河湟归唐）',
      category: '制度与文化',
      period: 'late',
      emperorId: 'wuzong',
      emperorLabel: '武宗 · 宣宗',
      summary: '845年唐武宗听从李德裕拆寺庙四千六百所、勒令二十六万僧尼还俗纳税（会昌法难）；继任的宣宗李忱整顿吏治创“大中之治”，并趁吐蕃内乱支持张议潮归义军收复河西十一州。',
      impact: '晚唐最后一轮回光返照，使陷入内忧外患的帝国一度恢复财政与西北故土。'
    },
    {
      id: 'ev_huangchao',
      year: 875,
      yearLabel: '875–884年',
      title: '黄巢大起义：帝国秩序彻底崩盘',
      category: '叛乱与衰亡',
      period: 'late',
      emperorId: 'xizong',
      emperorLabel: '唐僖宗 李儇',
      summary: '懿宗奢靡与连年饥荒激发王仙芝、黄巢长垣起义，转战南北破广州、洛阳，880年底攻入长安建“大齐”政权，僖宗逃蜀；后虽被李克用与降唐之朱温剿灭，但唐室威权尽失。',
      impact: '摧毁了江南财税枢纽与关中门阀残余，唐朝彻底演变为军阀割据的空壳。'
    },
    {
      id: 'ev_baima_fall',
      year: 905,
      yearLabel: '905–907年',
      title: '白马驿之祸与朱温篡唐',
      category: '叛乱与衰亡',
      period: 'late',
      emperorId: 'aidi',
      emperorLabel: '昭宗 · 哀帝',
      summary: '903年朱温入京杀尽百年宦官后独揽大权，904年迁都洛阳并弑昭宗立十三岁哀帝；905年朱温于滑州白马驿一夜屠杀裴枢等三十余名清流朝臣投尸黄河；907年四月逼哀帝禅位建后梁。',
      impact: '门阀士族与大唐正统双双落幕，历时二百八十九年的大唐王朝正式灭亡，中国步入五代十国分裂时期。'
    }
  ];
})(window);
