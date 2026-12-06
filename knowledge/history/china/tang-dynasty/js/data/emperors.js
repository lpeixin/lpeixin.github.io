(function (global) {
  'use strict';

  const TangData = (global.TangData = global.TangData || {});

  /**
   * 时期元数据
   */
  TangData.PERIODS = {
    all: { id: 'all', label: '全部 (618-907)', start: 618, end: 907, color: '#B91C1C' },
    early: { id: 'early', label: '初唐与武周 (618-712)', start: 618, end: 712, color: '#C88A2E' },
    high: { id: 'high', label: '盛唐 (712-755)', start: 712, end: 756, color: '#B91C1C' },
    mid: { id: 'mid', label: '中唐 (755-820)', start: 755, end: 820, color: '#1E3A5F' },
    late: { id: 'late', label: '晚唐 (820-907)', start: 820, end: 907, color: '#0F766E' }
  };

  /**
   * 大唐暨武周二十二位帝王全量档案
   */
  TangData.EMPERORS = [
    {
      id: 'gaozu',
      order: 1,
      templeName: '唐高祖',
      personalName: '李渊',
      dynastyTag: '唐',
      period: 'early',
      periodLabel: '初唐',
      reignText: '618–626',
      reignStart: 618,
      reignEnd: 626,
      reignDuration: '约 8 年',
      lifespan: '566–635（享年69岁）',
      eraNames: ['武德 (618–626)'],
      specialTag: '开国高祖',
      isWuZhou: false,
      isDoubleReign: false,
      reignSegments: [{ start: 618, end: 626, label: '618–626' }],
      achievements: [
        '晋阳起兵入长安，于公元618年建唐称帝，终结隋末群雄割据，重归大一统。',
        '颁行《武德律》，确立三省六部制、均田制与租庸调制、府兵制等唐初立国三大制度基石。',
        '铸行“开元通宝”，废五铢旧钱，确立此后中国千余年圆形方孔钱制范式。',
        '重兴太学与科举取士，设弘文馆、国子监，为贞观文治奠基。'
      ],
      majorEvents: [
        { year: 617, title: '太原起兵', detail: '任太原留守时与李世民、李建成起兵反隋，克取长安立杨侑为傀儡帝。' },
        { year: 618, title: '受禅称帝建唐', detail: '隋炀帝江都遇弑后，李渊受隋恭帝禅让，改国号为唐，建元武德。' },
        { year: 621, title: '虎牢之战定中原', detail: '李世民一举擒窦建德、降王世充，洛阳平定，江南与河北渐次归附。' },
        { year: 626, title: '玄武门之变与禅位', detail: '次子李世民伏杀太子李建成与齐王李元吉，李渊随即禅位为太上皇。' }
      ],
      keyFigures: [
        { role: '皇后/妃嫔', name: '太穆皇后窦氏', nodeId: 'dou_huanghou' },
        { role: '重要子女', name: '李世民（次子）', nodeId: 'taizong' },
        { role: '重要子女', name: '李建成（长子）', nodeId: 'li_jiancheng' },
        { role: '重要子女', name: '平阳昭公主', nodeId: 'pingyang' },
        { role: '名相名将', name: '裴寂', nodeId: 'pei_ji' },
        { role: '名相名将', name: '李靖', nodeId: 'li_jing' }
      ],
      assessment: '于隋末焦土上重建统一帝国与唐初典章制度的开国雄主，功业在太宗耀眼锋芒下常被低估。'
    },
    {
      id: 'taizong',
      order: 2,
      templeName: '唐太宗',
      personalName: '李世民',
      dynastyTag: '唐',
      period: 'early',
      periodLabel: '初唐',
      reignText: '626–649',
      reignStart: 626,
      reignEnd: 649,
      reignDuration: '23 年',
      lifespan: '598–649（享年51岁）',
      eraNames: ['贞观 (627–649)'],
      specialTag: '天可汗 · 贞观之治',
      isWuZhou: false,
      isDoubleReign: false,
      reignSegments: [{ start: 626, end: 649, label: '626–649' }],
      achievements: [
        '开创“贞观之治”：虚怀纳谏、轻徭薄赋、慎刑修律（《贞观律》），人口户籍与粮食储备大幅复苏。',
        '完善三省六部政事堂议政机制，推行精兵简政，关中府兵与中央军制达到鼎盛。',
        '践行“华夷一家”民族政策，灭东突厥、薛延陀，置安西都护府，受尊西北诸族“天可汗”。',
        '文治昌明，编修前代正史八部（占二十四史三分之一），崇儒重道兼容佛道与景教。'
      ],
      majorEvents: [
        { year: 626, title: '玄武门之变与渭水之盟', detail: '政变夺嫡继位，随后亲率轻骑于渭水便桥与突厥颉利可汗定盟退兵。' },
        { year: 630, title: '灭东突厥', detail: '李靖、李勣夜袭阴山擒颉利可汗，北方草原归附，太宗被尊为“天可汗”。' },
        { year: 640, title: '平高昌置安西都护府', detail: '侯君集平定高昌，唐朝势力稳固立足西域丝路要冲。' },
        { year: 641, title: '文成公主入藏', detail: '以宗室女文成公主和亲吐蕃松赞干布，奠定唐蕃甥舅和好百年基业。' },
        { year: 645, title: '亲征高句丽', detail: '夺取辽东十余城，虽因寒冬粮尽未能攻克安市城，但极大震慑东北亚。' }
      ],
      keyFigures: [
        { role: '皇后/妃嫔', name: '长孙皇后', nodeId: 'zhangsun_huanghou' },
        { role: '皇后/妃嫔', name: '武才人（武则天）', nodeId: 'wuzetian' },
        { role: '重要子女', name: '李治（第九子）', nodeId: 'gaozong' },
        { role: '重要子女', name: '李承乾（废太子）', nodeId: 'li_chengqian' },
        { role: '名相名将', name: '房玄龄', nodeId: 'fang_xuanling' },
        { role: '名相名将', name: '魏征', nodeId: 'wei_zheng' },
        { role: '名相名将', name: '李靖', nodeId: 'li_jing' },
        { role: '名相名将', name: '长孙无忌', nodeId: 'zhangsun_wuji' }
      ],
      assessment: '集开国军功与守成文治于一身的千古一帝，贞观风范成为后世中国政治与开放气象的永恒标杆。'
    },
    {
      id: 'gaozong',
      order: 3,
      templeName: '唐高宗',
      personalName: '李治',
      dynastyTag: '唐',
      period: 'early',
      periodLabel: '初唐',
      reignText: '649–683',
      reignStart: 649,
      reignEnd: 683,
      reignDuration: '34 年',
      lifespan: '628–683（享年55岁）',
      eraNames: [
        '永徽 (650–655)', '显庆 (656–661)', '龙朔 (661–663)', '麟德 (664–665)',
        '乾封 (666–668)', '总章 (668–670)', '咸亨 (670–674)', '上元 (674–676)',
        '仪凤 (676–679)', '永隆 (680–681)', '弘道 (683)'
      ],
      specialTag: '永徽之治 · 版图极盛',
      isWuZhou: false,
      isDoubleReign: false,
      reignSegments: [{ start: 649, end: 683, label: '649–683' }],
      achievements: [
        '初政“永徽之治”沿袭贞观遗风，颁行我国现存最早最完整的法典《唐律疏议》（永徽律疏）。',
        '打击关陇门阀集团（长孙无忌等），广开科举进士科，推动寒门士族进入中枢。',
        '在位期间唐朝疆域达到史上最大：西灭西突厥，东灭百济、高句丽，北平薛延陀余部，东起朝鲜半岛、西抵咸海。',
        '后期因风眩眼疾委托皇后武则天共理朝政，史称“二圣临朝”。'
      ],
      majorEvents: [
        { year: 653, title: '颁行《唐律疏议》', detail: '长孙无忌等奉敕撰成律疏三十卷，礼法合一，影响整个东亚法系。' },
        { year: 655, title: '废王立武风波', detail: '高宗顶住关陇元老反对，废王皇后立武昭仪为后，皇权逐步脱离门阀掣肘。' },
        { year: 657, title: '灭西突厥', detail: '苏定方大破阿史那贺鲁，唐朝设立昆陵、濛池二都护府，疆域直达中亚。' },
        { year: 663, title: '白江口之战', detail: '刘仁轨率唐水军大破倭国与百济联军，稳固东亚海上秩序。' },
        { year: 668, title: '平定高句丽', detail: '李勣、薛仁贵攻克平壤，设安东都护府，终结高句丽政权。' }
      ],
      keyFigures: [
        { role: '皇后/妃嫔', name: '武则天（皇后）', nodeId: 'wuzetian' },
        { role: '重要子女', name: '李显（中宗）', nodeId: 'zhongzong' },
        { role: '重要子女', name: '李旦（睿宗）', nodeId: 'ruizong' },
        { role: '重要子女', name: '太平公主', nodeId: 'taiping_princess' },
        { role: '名相名将', name: '长孙无忌', nodeId: 'zhangsun_wuji' },
        { role: '名相名将', name: '薛仁贵', nodeId: 'xue_rengui' },
        { role: '名相名将', name: '狄仁杰', nodeId: 'di_renjie' }
      ],
      assessment: '绝非史书所贬之庸懦守成者，他在任内将大唐疆域推至巅峰，亦借“废王立武”完成皇权对关陇贵族的洗牌。'
    },
    {
      id: 'zhongzong',
      order: 4,
      templeName: '唐中宗',
      personalName: '李显',
      dynastyTag: '唐',
      period: 'early',
      periodLabel: '初唐与武周过渡',
      reignText: '684 首次；705–710 复位',
      reignStart: 684,
      reignEnd: 710,
      reignDuration: '合计约 5 年半（两度即位）',
      lifespan: '656–710（享年54岁）',
      eraNames: ['嗣圣 (684)', '神龙 (705–707)', '景龙 (707–710)'],
      specialTag: '二次即位 · 神龙复辟',
      isWuZhou: false,
      isDoubleReign: true,
      reignSegments: [
        { start: 684, end: 684.3, label: '684 首次' },
        { start: 705, end: 710, label: '705–710 复位' }
      ],
      achievements: [
        '684年首登大位仅五十余日，因欲重用韦后父族韦玄贞，被母后武则天废为庐陵王幽禁房州十四年。',
        '705年“神龙政变”后二次登基复唐国号，恢复唐朝宗庙社稷与官制旧规。',
        '与吐蕃复续姻好，710年遣金城公主入藏和亲。',
        '复位后纵容韦皇后、安乐公主干政，大行“斜封墨敕”卖官鬻爵，导致景龙政局糜烂。'
      ],
      majorEvents: [
        { year: 684, title: '嗣圣废立', detail: '即位不满两月即与武则天产生权争，被废黜流放房州，弟李旦代立。' },
        { year: 705, title: '神龙政变复位', detail: '张柬之等五王发动政变诛杀张易之兄弟，逼武则天退位，李显复辟称帝。' },
        { year: 707, title: '景龙太子之乱', detail: '太子李重俊起兵诛杀武三思父子，兵败被杀，韦后集团益发专横。' },
        { year: 710, title: '暴崩宫廷', detail: '在神龙殿骤崩（史传疑为韦皇后与安乐公主合谋毒杀），引发唐隆政变。' }
      ],
      keyFigures: [
        { role: '皇后/妃嫔', name: '韦皇后', nodeId: 'wei_huanghou' },
        { role: '重要子女', name: '安乐公主', nodeId: 'anle_princess' },
        { role: '重要子女', name: '李重茂（少帝）', nodeId: 'shangdi' },
        { role: '名相名将', name: '张柬之', nodeId: 'zhang_jianzhi' },
        { role: '皇后/妃嫔', name: '上官婉儿', nodeId: 'shangguan_waner' }
      ],
      assessment: '两度坐上龙椅却始终处于强母与悍妻夹缝中的软弱天子，其复唐功名亦在景龙乱政中消磨殆尽。'
    },
    {
      id: 'ruizong',
      order: 5,
      templeName: '唐睿宗',
      personalName: '李旦',
      dynastyTag: '唐',
      period: 'early',
      periodLabel: '初唐与武周过渡',
      reignText: '684–690 首次；710–712 复位',
      reignStart: 684,
      reignEnd: 712,
      reignDuration: '合计约 8 年（两度即位）',
      lifespan: '662–716（享年54岁）',
      eraNames: ['文明 (684)', '景云 (710–711)', '太极 / 延和 (712)'],
      specialTag: '二次即位 · 两让天下',
      isWuZhou: false,
      isDoubleReign: true,
      reignSegments: [
        { start: 684, end: 690, label: '684–690 首次' },
        { start: 710, end: 712, label: '710–712 复位' }
      ],
      achievements: [
        '684年中宗被废后首次即位，居别殿“垂拱而治”，实权悉归武后，690年顺应局势上表让位于母，自降皇嗣。',
        '710年唐隆政变后第二次即位，年号景云，起用姚崇、宋璟整顿景龙积弊，罢除斜封官数千人。',
        '协调三子李隆基（太子）与胞妹太平公主的权争平衡，并明智于712年主动内禅于李隆基，促成盛唐平滑开启。'
      ],
      majorEvents: [
        { year: 684, title: '文明初立', detail: '武则天废中宗而立第四子李旦，改元文明，政事悉决于太后。' },
        { year: 690, title: '让位武周', detail: '顺应改朝换代大势，上表请赐武姓并奉表退位，保全李唐血脉。' },
        { year: 710, title: '唐隆政变再登极', detail: '临淄王李隆基与太平公主联手诛灭韦后，拥戴睿宗复位。' },
        { year: 712, title: '内禅太子李隆基', detail: '见太平公主与太子冲突日炽，遂传位李隆基，自称太上皇（仍暂掌三品以上任免）。' }
      ],
      keyFigures: [
        { role: '皇后/妃嫔', name: '武则天（母后）', nodeId: 'wuzetian' },
        { role: '重要子女', name: '李隆基（玄宗）', nodeId: 'xuanzong' },
        { role: '重要子女', name: '李成器（让皇帝）', nodeId: 'li_chengqi' },
        { role: '重要子女', name: '太平公主（胞妹）', nodeId: 'taiping_princess' },
        { role: '名相名将', name: '姚崇', nodeId: 'yao_chong' },
        { role: '名相名将', name: '宋璟', nodeId: 'song_jing' }
      ],
      assessment: '谦退自守、两让天下的政治智慧型君主，以隐忍保全李唐宗嗣，最终亲手将权杖交予开元明主。'
    },
    {
      id: 'wuzetian',
      order: 6,
      templeName: '武周圣神皇帝',
      personalName: '武则天（武曌）',
      dynastyTag: '周',
      period: 'early',
      periodLabel: '武周时期（改唐为周）',
      reignText: '690–705（含临朝 684–690）',
      reignStart: 690,
      reignEnd: 705,
      reignDuration: '正式称帝 15 年（掌权 40 余年）',
      lifespan: '624–705（享年81岁）',
      eraNames: [
        '天授 (690–692)', '长寿 (692–694)', '延载 / 证圣 (694–695)', '万岁通天 (696–697)',
        '神功 / 圣历 (697–700)', '久视 / 大足 (700–701)', '长安 (701–705)'
      ],
      specialTag: '改唐为周 · 唯一女皇',
      isWuZhou: true,
      isDoubleReign: false,
      reignSegments: [{ start: 690, end: 705, label: '690–705 武周' }],
      achievements: [
        '690年正式登基称帝，改国号“周”（史称武周），定都神都洛阳，成为中国历史上唯一正统女皇帝。',
        '广开科举，首创“殿试”与“武举”，破格选拔狄仁杰、姚崇、宋璟、张柬之等寒门与干练名臣，彻底打破门阀垄断。',
        '重农桑、薄赋敛，推行《建言十二事》，史称“政启开元，治宏贞观”，人口由380万户增至615万户。',
        '设置“北门学士”参政分相权，收复安西四镇，有效抵御后突厥与契丹叛乱。'
      ],
      majorEvents: [
        { year: 684, title: '平定徐敬业扬州叛乱', detail: '遣李孝逸迅速平叛，由此大兴告密酷吏制度，压制李唐宗室反抗。' },
        { year: 690, title: '改唐为周登基大典', detail: '于洛阳则天门受百官万民劝进，改元天授，加尊号“圣神皇帝”。' },
        { year: 696, title: '平定营州契丹之乱', detail: '挫败李尽忠、孙万荣进犯，稳固东北边防，并逐步停用酷吏、重用狄仁杰。' },
        { year: 702, title: '首创武举与北庭都护府', detail: '制度化选拔军事人才，设立北庭都护府巩固天山北路统治。' },
        { year: 705, title: '神龙政变退位', detail: '病重卧榻之际遭张柬之等逼宫，传位太子李显复唐国号，同年十一月崩于上阳宫，立无字碑。' }
      ],
      keyFigures: [
        { role: '皇后/妃嫔', name: '唐高宗李治（夫君）', nodeId: 'gaozong' },
        { role: '重要子女', name: '唐中宗李显', nodeId: 'zhongzong' },
        { role: '重要子女', name: '唐睿宗李旦', nodeId: 'ruizong' },
        { role: '重要子女', name: '太平公主', nodeId: 'taiping_princess' },
        { role: '名相名将', name: '狄仁杰', nodeId: 'di_renjie' },
        { role: '名相名将', name: '张柬之', nodeId: 'zhang_jianzhi' },
        { role: '皇后/妃嫔', name: '上官婉儿', nodeId: 'shangguan_waner' },
        { role: '权宦/宠臣', name: '武三思', nodeId: 'wu_sansi' }
      ],
      assessment: '千古独步的政治奇才与铁腕女皇，虽改唐为周并曾任用酷吏，但其殿试选贤与庶族崛起之功“政启开元，治宏贞观”。'
    },
    {
      id: 'shangdi',
      order: 7,
      templeName: '唐殇帝（少帝）',
      personalName: '李重茂',
      dynastyTag: '唐',
      period: 'early',
      periodLabel: '初唐政局动荡期',
      reignText: '710（6月–7月 · 仅17天）',
      reignStart: 710,
      reignEnd: 710.2,
      reignDuration: '仅 17 天（短期过渡）',
      lifespan: '695–714（享年19岁）',
      eraNames: ['唐隆 (710)'],
      specialTag: '短期过渡 · 少帝被废',
      isWuZhou: false,
      isDoubleReign: false,
      reignSegments: [{ start: 710.1, end: 710.6, label: '710 过渡' }],
      achievements: [
        '中宗幼子，710年中宗暴崩后，被韦皇后拥立为傀儡少帝，年仅十六岁，改元唐隆。',
        '在位仅十七日即遇“唐隆政变”，韦皇后与安乐公主被诛，随即让位于叔父李旦（睿宗）。',
        '退位后复封温王，714年卒于房州刺史任上，睿宗子玄宗追谥曰“殇皇帝”。'
      ],
      majorEvents: [
        { year: 710, title: '被立为傀儡少帝', detail: '中宗死后韦后欲仿武则天临朝称制，立庶子李重茂为帝以掩耳目。' },
        { year: 710, title: '唐隆政变逊位', detail: '李隆基率万骑兵入宫斩韦后与上官婉儿，太平公主亲手扶李重茂下御榻让位睿宗。' }
      ],
      keyFigures: [
        { role: '皇后/妃嫔', name: '韦皇后（嫡母）', nodeId: 'wei_huanghou' },
        { role: '重要子女', name: '唐中宗李显（父）', nodeId: 'zhongzong' },
        { role: '重要子女', name: '李隆基（堂兄）', nodeId: 'xuanzong' },
        { role: '重要子女', name: '太平公主（姑母）', nodeId: 'taiping_princess' }
      ],
      assessment: '宫廷政变漩涡中的短暂过渡少年天子，十七日帝王梦碎后以恭顺避祸，成为玄宗崛起前最后的序章。'
    },
    {
      id: 'xuanzong',
      order: 8,
      templeName: '唐玄宗',
      personalName: '李隆基',
      dynastyTag: '唐',
      period: 'high',
      periodLabel: '盛唐',
      reignText: '712–756',
      reignStart: 712,
      reignEnd: 756,
      reignDuration: '44 年（唐朝在位最长）',
      lifespan: '685–762（享年76岁）',
      eraNames: ['先天 (712–713)', '开元 (713–741)', '天宝 (742–756)'],
      specialTag: '开元盛世 · 安史转折',
      isWuZhou: false,
      isDoubleReign: false,
      reignSegments: [{ start: 712, end: 756, label: '712–756' }],
      achievements: [
        '平定韦后、诛杀太平公主，消除长达半世纪的宫廷内乱；前期任姚崇、宋璟、张九龄等名相，缔造“开元盛世”巅峰。',
        '推行括户检田、整顿漕运、废除酷刑，人口攀升至五千余万，出现“稻米流脂粟米白”的极盛景象。',
        '将府兵制彻底改革为募兵制（长从宿卫），并在边境遍设十大节度使，外重内轻格局由此埋下隐患。',
        '设翰林院与梨园，本人精擅音律（创《霓裳羽衣曲》），催生李白、杜甫、王维等盛唐文艺群星。'
      ],
      majorEvents: [
        { year: 713, title: '先天政变除太平公主', detail: '果断诛杀姑母太平公主党羽，真正揽权施政，次年改元开元。' },
        { year: 723, title: '改府兵为长从宿卫', detail: '由张说主导改征兵为募兵（后称彍骑），军制由兵农合一转为职业兵制。' },
        { year: 745, title: '册封杨玉环为贵妃', detail: '天宝年间怠政奢靡，李林甫、杨国忠专权，边将安禄山身兼三镇节度使。' },
        { year: 755, title: '安史之乱爆发', detail: '安禄山、史思明于范阳起兵二十万南下，洛阳、长安相继陷落，盛唐骤坠。' },
        { year: 756, title: '马嵬坡兵变与退位', detail: '逃亡蜀中途中禁军哗变，被迫赐死杨贵妃，太子李亨于灵武自即帝位，玄宗遥尊为太上皇。' }
      ],
      keyFigures: [
        { role: '皇后/妃嫔', name: '杨贵妃（杨玉环）', nodeId: 'yang_guifei' },
        { role: '重要子女', name: '唐肃宗李亨', nodeId: 'suzong' },
        { role: '名相名将', name: '姚崇', nodeId: 'yao_chong' },
        { role: '名相名将', name: '宋璟', nodeId: 'song_jing' },
        { role: '名相名将', name: '张九龄', nodeId: 'zhang_jiuling' },
        { role: '权宦/叛将', name: '高力士', nodeId: 'gao_lishi' },
        { role: '权宦/叛将', name: '安禄山', nodeId: 'an_lushan' },
        { role: '文人代表', name: '李白', nodeId: 'li_bai' }
      ],
      assessment: '前明后暗的戏剧性君主：开元之治将中华古代文明托举至顶峰，天宝倦勤却亲手点燃安史之乱的盛世终曲。'
    },
    {
      id: 'suzong',
      order: 9,
      templeName: '唐肃宗',
      personalName: '李亨',
      dynastyTag: '唐',
      period: 'mid',
      periodLabel: '中唐（平叛时期）',
      reignText: '756–762',
      reignStart: 756,
      reignEnd: 762,
      reignDuration: '6 年',
      lifespan: '711–762（享年51岁）',
      eraNames: ['至德 (756–758)', '乾元 (758–760)', '上元 (760–761)', '宝应 (762)'],
      specialTag: '灵武即位 · 收复两京',
      isWuZhou: false,
      isDoubleReign: false,
      reignSegments: [{ start: 756, end: 762, label: '756–762' }],
      achievements: [
        '安史之乱逃亡途中于马嵬坡北上朔方，756年七月在灵武仓促即位，凝结北方平叛力量使唐室免于倾覆。',
        '重用郭子仪、李光弼并借回纥兵助战，于757年相继收复长安与洛阳两京。',
        '任命第五琦推行盐铁专卖法（榷盐法），开启中晚唐依靠东南财税维系中央财政的新格局。',
        '首开重用宦官监军及掌控神策军禁军之先河（李辅国、鱼朝恩），埋下中晚唐宦官专权祸根。'
      ],
      majorEvents: [
        { year: 756, title: '灵武即位', detail: '未经玄宗正式诏书而于灵武自行登极，遥尊玄宗为太上皇，随即组织反攻。' },
        { year: 757, title: '香积寺大捷收复两京', detail: '广平王李俶（代宗）、郭子仪统率唐回联军收复长安与洛阳。' },
        { year: 759, title: '邺城之战溃败', detail: '九节度使围攻安庆绪，因任宦官鱼朝恩为观军容使无统帅，六十万大军溃散。' },
        { year: 762, title: '李辅国弑张皇后惊崩', detail: '肃宗病危之际李辅国与张皇后火拼，肃宗受惊而崩，开宦官立君先例。' }
      ],
      keyFigures: [
        { role: '皇后/妃嫔', name: '张皇后', nodeId: 'zhang_huanghou_su' },
        { role: '重要子女', name: '唐代宗李豫', nodeId: 'daizong' },
        { role: '名相名将', name: '郭子仪', nodeId: 'guo_ziyi' },
        { role: '名相名将', name: '李泌', nodeId: 'li_mi' },
        { role: '权宦/叛将', name: '李辅国', nodeId: 'li_fuguo' },
        { role: '权宦/叛将', name: '鱼朝恩', nodeId: 'yu_chaoen' }
      ],
      assessment: '于社稷将倾之际灵武登基、中兴抗敌的危局之主，然战时倚重宦官监军与藩镇妥协，亦塑造了中晚唐的双重痼疾。'
    },
    {
      id: 'daizong',
      order: 10,
      templeName: '唐代宗',
      personalName: '李豫',
      dynastyTag: '唐',
      period: 'mid',
      periodLabel: '中唐',
      reignText: '762–779',
      reignStart: 762,
      reignEnd: 779,
      reignDuration: '17 年',
      lifespan: '727–779（享年52岁）',
      eraNames: ['宝应 (762–763)', '广德 (763–764)', '永泰 (765–766)', '大历 (766–779)'],
      specialTag: '平定安史 · 藩镇始立',
      isWuZhou: false,
      isDoubleReign: false,
      reignSegments: [{ start: 762, end: 779, label: '762–779' }],
      achievements: [
        '763年彻底平定历时七年有余的安史之乱，并果断诛杀跋扈宦官李辅国、鱼朝恩与程元振，夺回部分禁军控制权。',
        '以“大历十才子”与刘晏理财为代表，刘晏整顿盐法与漕运，使江淮财源滚滚入京，暂缓中央经济危机。',
        '因兵力疲弊，对安史降将采取姑息安抚，封立河朔三镇（范阳、成德、魏博）节度使，形成藩镇割据常态。',
        '击退吐蕃、回纥与仆固怀恩叛乱（“单骑退回纥”），保住关中与长安根本。'
      ],
      majorEvents: [
        { year: 763, title: '平定安史之乱与吐蕃陷长安', detail: '史朝义自缢标志着安史之乱结束；同年秋吐蕃趁虚攻入长安十五日，郭子仪复克京师。' },
        { year: 765, title: '郭子仪单骑退回纥', detail: '仆固怀恩引吐蕃、回纥数十万南下，郭子仪免胄见回纥主将药葛罗，结盟击破吐蕃。' },
        { year: 770, title: '诛杀权宦鱼朝恩', detail: '与宰相元载密谋缢杀专横跋扈的神策军观军容使鱼朝恩。' },
        { year: 777, title: '伏诛元载', detail: '因元载贪腐专权而果断除之，改任杨绾、常衮以清朝政。' }
      ],
      keyFigures: [
        { role: '皇后/妃嫔', name: '沈皇后（失踪）', nodeId: 'shen_huanghou' },
        { role: '重要子女', name: '唐德宗李适', nodeId: 'dezong' },
        { role: '名相名将', name: '郭子仪', nodeId: 'guo_ziyi' },
        { role: '名相名将', name: '刘晏', nodeId: 'liu_yan' },
        { role: '权宦/叛将', name: '鱼朝恩', nodeId: 'yu_chaoen' }
      ],
      assessment: '在废墟上平定安史并力挽狂澜的宽厚君主，却因无力彻底削藩而不得不承认河朔割据之既成事实。'
    },
    {
      id: 'dezong',
      order: 11,
      templeName: '唐德宗',
      personalName: '李适',
      dynastyTag: '唐',
      period: 'mid',
      periodLabel: '中唐',
      reignText: '779–805',
      reignStart: 779,
      reignEnd: 805,
      reignDuration: '26 年',
      lifespan: '742–805（享年62岁）',
      eraNames: ['建中 (780–783)', '兴元 (784)', '贞元 (785–805)'],
      specialTag: '两税法 · 泾原兵变',
      isWuZhou: false,
      isDoubleReign: false,
      reignSegments: [{ start: 779, end: 805, label: '779–805' }],
      achievements: [
        '780年采纳宰相杨炎建议，颁行“两税法”，废除崩坏已久的租庸调制，确立以资产与田亩按夏秋两季征税的千年税制转型。',
        '即位初锐意削藩（建中削藩），虽一度引发“四镇之乱”与泾原兵变出奔奉天，但后期通过陆贽、李泌辅佐与藩镇平衡重稳关中。',
        '确立“贞元小康”局面，与回纥和亲结盟（咸安公主入嫁），联合南诏夹击吐蕃，缓解西北边境压力。',
        '因猜忌武将而重用窦文场等宦官统领左右神策军，使宦官正式掌握中央兵权。'
      ],
      majorEvents: [
        { year: 780, title: '推行两税法', detail: '杨炎变法“惟以资产为宗，不以丁身为本”，大大增加国家财政收入。' },
        { year: 781, title: '建中削藩与四镇称王', detail: '拒绝成德李惟岳世袭，引发魏博、成德、淄青、山南四镇联兵反唐。' },
        { year: 783, title: '泾原兵变与奉天之难', detail: '泾原兵过长安因犒赏微薄哗变，拥朱泚称帝，德宗逃往奉天，颁《罪己诏》始定乱局。' },
        { year: 787, title: '贞元平凉劫盟与西结南诏', detail: '虽遭吐蕃背盟劫持唐使，但此后李泌推行“北和回纥、南通云南、西结大食”外交方略遏制吐蕃。' }
      ],
      keyFigures: [
        { role: '重要子女', name: '唐顺宗李诵', nodeId: 'shunzong' },
        { role: '名相名将', name: '杨炎', nodeId: 'yang_yan' },
        { role: '名相名将', name: '陆贽', nodeId: 'lu_zhi' },
        { role: '名相名将', name: '李泌', nodeId: 'li_mi' },
        { role: '名相名将', name: '李晟', nodeId: 'li_sheng' },
        { role: '文人代表', name: '白居易', nodeId: 'bai_juyi' }
      ],
      assessment: '初政锐意改革、推行划时代两税法，遭逢奉天之变后却转向猜忌猜防、专任神策宦官与姑息强藩的复杂君主。'
    },
    {
      id: 'shunzong',
      order: 12,
      templeName: '唐顺宗',
      personalName: '李诵',
      dynastyTag: '唐',
      period: 'mid',
      periodLabel: '中唐（永贞革新）',
      reignText: '805（1月–8月 · 约8个月）',
      reignStart: 805,
      reignEnd: 805.7,
      reignDuration: '约 8 个月',
      lifespan: '761–806（享年45岁）',
      eraNames: ['永贞 (805)'],
      specialTag: '永贞革新 · 内禅退位',
      isWuZhou: false,
      isDoubleReign: false,
      reignSegments: [{ start: 805, end: 805.8, label: '805 永贞' }],
      achievements: [
        '做太子二十六年深知民间疾苦与宦官积弊，即位前夕突患中风失语，仍坚持重用王叔文、王伾与柳宗元、刘禹锡推行“永贞革新”。',
        '革新举措包括：废除虐民的“宫市”与“五坊小儿”，释放宫女，停止盐铁进奉，并企图从宦官俱文珍手中夺回神策军兵权。',
        '因病重不能视朝且触动宦官与藩镇既得利益，八个月后被迫内禅皇位于长子李纯（宪宗），革新派遭“二王八司马”贬谪。'
      ],
      majorEvents: [
        { year: 805, title: '带病登基推行永贞革新', detail: '正月中风失语仍力排众议任用王叔文集团，大刀阔斧革除贞元积弊。' },
        { year: 805, title: '永贞内禅', detail: '宦官俱文珍联合剑南节度使韦皋逼宫，八月下诏传位太子李纯，自号太上皇。' }
      ],
      keyFigures: [
        { role: '重要子女', name: '唐宪宗李纯', nodeId: 'xianzong' },
        { role: '名相名将', name: '王叔文', nodeId: 'wang_shuwen' },
        { role: '文人代表', name: '柳宗元', nodeId: 'liu_zongyuan' },
        { role: '文人代表', name: '刘禹锡', nodeId: 'liu_yuxi' }
      ],
      assessment: '虽在位仅两百余日且卧病失语，却倾力托举起唐代最激昂的反宦官与民生改革浪潮——永贞革新。'
    },
    {
      id: 'xianzong',
      order: 13,
      templeName: '唐宪宗',
      personalName: '李纯',
      dynastyTag: '唐',
      period: 'mid',
      periodLabel: '中唐（元和中兴）',
      reignText: '805–820',
      reignStart: 805,
      reignEnd: 820,
      reignDuration: '15 年',
      lifespan: '778–820（享年42岁）',
      eraNames: ['元和 (806–820)'],
      specialTag: '元和中兴 · 武力削藩',
      isWuZhou: false,
      isDoubleReign: false,
      reignSegments: [{ start: 805, end: 820, label: '805–820' }],
      achievements: [
        '安史之乱后最具魄力的中兴英主，相继平定西川刘辟、夏绥杨惠琳、镇海李锜，打破“姑息藩镇”惯例。',
        '力排众议任用宰相裴度与名将李愬，在817年“雪夜入蔡州”生擒吴元济，随之迫降成德、平灭淄青李师道。',
        '至元和十四年（819年），天下藩镇尽数奉诏朝贡，唐朝实现安史乱后唯一一次形式上的全境统一，史称“元和中兴”。',
        '晚年却惑于长生丹药，性情暴躁，于820年被宦官陈弘志等弑杀于中和殿，开启晚唐宦官弑君恶例。'
      ],
      majorEvents: [
        { year: 806, title: '平定西川刘辟', detail: '用杜黄裳计遣高崇文入蜀擒刘辟，打响元和削藩第一枪。' },
        { year: 808, title: '牛李党争发端', detail: '牛僧孺、李宗闵等贤良方正制科策对直陈朝政，遭宰相李吉甫报复，绵延四十年的党争由此埋线。' },
        { year: 817, title: '雪夜入蔡州平淮西', detail: '裴度督战、李愬奇袭蔡州擒吴元济，震动天下强藩。' },
        { year: 819, title: '迎佛骨风波与元和归统', detail: '韩愈上《论佛骨表》被贬潮州；同年平淄青李师道，四海重归一统。' },
        { year: 820, title: '中和殿遇弑', detail: '服金丹性燥诛杀内侍，突遭宦官陈弘志、王守澄弑害，对外宣称暴崩。' }
      ],
      keyFigures: [
        { role: '皇后/妃嫔', name: '懿安皇后郭氏', nodeId: 'guo_huanghou' },
        { role: '重要子女', name: '唐穆宗李恒', nodeId: 'muzong' },
        { role: '重要子女', name: '唐宣宗李忱', nodeId: 'xuanzong_late' },
        { role: '名相名将', name: '裴度', nodeId: 'pei_du' },
        { role: '名相名将', name: '李愬', nodeId: 'li_su' },
        { role: '文人代表', name: '韩愈', nodeId: 'han_yu' }
      ],
      assessment: '“中唐英主”以十年血火铸就元和中兴、再造天下归统，却因误服仙丹与禁军失控惨死内侍之手，功亏一篑。'
    },
    {
      id: 'muzong',
      order: 14,
      templeName: '唐穆宗',
      personalName: '李恒',
      dynastyTag: '唐',
      period: 'late',
      periodLabel: '晚唐',
      reignText: '820–824',
      reignStart: 820,
      reignEnd: 824,
      reignDuration: '4 年',
      lifespan: '795–824（享年29岁）',
      eraNames: ['长庆 (821–824)'],
      specialTag: '销兵失策 · 长庆会盟',
      isWuZhou: false,
      isDoubleReign: false,
      reignSegments: [{ start: 820, end: 824, label: '820–824' }],
      achievements: [
        '在宦官王守澄等人拥立下登基，纵情声色游猎，不恤政事。',
        '听信宰相萧俛、段文昌之议推行“销兵策”（每年裁撤天下兵员百分之八），致使失散悍卒涌入河朔三镇，再燃割据烽火，元和统一成果旋即丧失。',
        '821–822年与吐蕃达成“长庆会盟”，立“唐蕃会盟碑”于拉萨大昭寺前，换取西南数十年和平。',
        '晚年沉迷击鞠与丹药，中风瘫痪，年仅二十九岁而崩。'
      ],
      majorEvents: [
        { year: 821, title: '长庆会盟与科场党争公开化', detail: '遣刘元鼎赴吐蕃会盟立碑；同年钱徽科举案爆发，李德裕与李宗闵正式交锋。' },
        { year: 821, title: '河朔再失', detail: '卢龙朱克融、成德王庭凑兵变，朝廷讨伐无功，只得承认河朔三镇再次半独立。' },
        { year: 824, title: '饵丹骤崩', detail: '连年服食方士丹药且击鞠跌伤，二十九岁病亡。' }
      ],
      keyFigures: [
        { role: '重要子女', name: '唐敬宗李湛', nodeId: 'jingzong' },
        { role: '重要子女', name: '唐文宗李昂', nodeId: 'wenzong' },
        { role: '重要子女', name: '唐武宗李炎', nodeId: 'wuzong' },
        { role: '名相名将', name: '李德裕', nodeId: 'li_deyu' },
        { role: '名相名将', name: '牛僧孺', nodeId: 'niu_sengru' },
        { role: '权宦/叛将', name: '王守澄', nodeId: 'wang_shoucheng' }
      ],
      assessment: '坐享父皇中兴厚业却因昏惰与“销兵”愚策将河朔拱手让人，成为晚唐下坠的急转折点。'
    },
    {
      id: 'jingzong',
      order: 15,
      templeName: '唐敬宗',
      personalName: '李湛',
      dynastyTag: '唐',
      period: 'late',
      periodLabel: '晚唐',
      reignText: '824–827',
      reignStart: 824,
      reignEnd: 827,
      reignDuration: '约 3 年',
      lifespan: '809–827（享年18岁）',
      eraNames: ['宝历 (825–827)'],
      specialTag: '童昏游猎 · 宫廷遇弑',
      isWuZhou: false,
      isDoubleReign: false,
      reignSegments: [{ start: 824, end: 827, label: '824–827' }],
      achievements: [
        '十六岁即位，荒耽游乐，昼夜击鞠、捕狐、大兴土木，无视宰相裴度、李德裕谏诤。',
        '宫廷内发生张韶染坊工人奇袭宣政殿的闹剧，暴露出皇宫禁卫废弛。',
        '因喜怒无常、肆意鞭挞近侍，于827年初夜猎返宫饮酒时，被宦官刘克明与击鞠将领合谋杀害于寝殿，年仅十八岁。'
      ],
      majorEvents: [
        { year: 824, title: '染坊工人闯大明宫', detail: '卜者苏玄明与染工张韶等百余人攻入清思殿食御膳，神策兵久乃平之。' },
        { year: 826, title: '宝历遇弑', detail: '腊月夜猎归来更衣之际熄烛遇刺，随后王守澄又诛刘克明另立江王李昂。' }
      ],
      keyFigures: [
        { role: '重要子女', name: '唐穆宗李恒（父）', nodeId: 'muzong' },
        { role: '名相名将', name: '裴度', nodeId: 'pei_du' },
        { role: '权宦/叛将', name: '王守澄', nodeId: 'wang_shoucheng' }
      ],
      assessment: '沉溺球猎、毫无政治担当的少年顽主，既害己命，亦使废立天子彻底沦为神策军中尉的家常便饭。'
    },
    {
      id: 'wenzong',
      order: 16,
      templeName: '唐文宗',
      personalName: '李昂',
      dynastyTag: '唐',
      period: 'late',
      periodLabel: '晚唐（甘露之变）',
      reignText: '827–840',
      reignStart: 827,
      reignEnd: 840,
      reignDuration: '13 年',
      lifespan: '809–840（享年30岁）',
      eraNames: ['大和 (827–835)', '开成 (836–840)'],
      specialTag: '甘露之变 · 家奴自叹',
      isWuZhou: false,
      isDoubleReign: false,
      reignSegments: [{ start: 827, end: 840, label: '827–840' }],
      achievements: [
        '即位后厉行节俭、放归宫女、听政勤勉，感叹“去河北贼易，去朝中朋党难”，却深陷牛李党争泥淖。',
        '先委宋申锡诛宦官泄密被贬；835年再联手李训、郑注发动“甘露之变”试图一网打尽仇士良等宦官，却惨遭失败。',
        '甘露之变后彻底沦为宦官软禁囚徒，曾对周墀悲叹“朕受制于家奴，乃不如周赧王、汉献帝”，忧愤病逝。',
        '开成年间刊刻《开成石经》（十二经），保存了珍贵的唐代儒家经书文本。'
      ],
      majorEvents: [
        { year: 831, title: '宋申锡谋诛宦官败露', detail: '王守澄先发制人诬陷宋申锡谋反，文宗首轮反抗折戟。' },
        { year: 835, title: '甘露之变', detail: '李训诈称左金吾厅石榴树降甘露诱杀宦官，因风吹幕露兵刃败露，仇士良发神策兵屠杀朝官千余人，三宰相腰斩。' },
        { year: 837, title: '镌刻《开成石经》', detail: '文宗诏郑覃等校定儒家十二经刻石太学，至今仍存西安碑林。' }
      ],
      keyFigures: [
        { role: '名相名将', name: '李德裕', nodeId: 'li_deyu' },
        { role: '名相名将', name: '牛僧孺', nodeId: 'niu_sengru' },
        { role: '权宦/叛将', name: '仇士良', nodeId: 'qiu_shiliang' },
        { role: '权宦/叛将', name: '王守澄', nodeId: 'wang_shoucheng' },
        { role: '文人代表', name: '李商隐', nodeId: 'li_shangyin' }
      ],
      assessment: '有志重振皇权而才具与谋划不足的悲情天子，甘露之变的惨败标志着唐室彻底丧失收回皇权的最后契机。'
    },
    {
      id: 'wuzong',
      order: 17,
      templeName: '唐武宗',
      personalName: '李炎',
      dynastyTag: '唐',
      period: 'late',
      periodLabel: '晚唐（会昌中兴）',
      reignText: '840–846',
      reignStart: 840,
      reignEnd: 846,
      reignDuration: '6 年',
      lifespan: '814–846（享年32岁）',
      eraNames: ['会昌 (841–846)'],
      specialTag: '会昌中兴 · 会昌灭佛',
      isWuZhou: false,
      isDoubleReign: false,
      reignSegments: [{ start: 840, end: 846, label: '840–846' }],
      achievements: [
        '果断信任李党领袖李德裕为相，君臣相得，一扫牛李长期内耗，创“会昌中兴”气象。',
        '内削宦官权柄，逼退权宦仇士良，重振朝廷政令权威。',
        '外破南下侵扰的回鹘汗国残部，并坚决出兵平定泽潞刘稹叛乱，重树中央兵威。',
        '845年推行大规模“会昌灭佛”，拆毁寺庙四千六百余所，勒令二十六万僧尼还俗纳税，极大充实国库与劳力。'
      ],
      majorEvents: [
        { year: 840, title: '仇士良矫诏拥立', detail: '文宗死后仇士良废太子李成美而立颍王李炎，但武宗继位后反制并架空仇士良。' },
        { year: 843, title: '杀胡山大破回鹘·讨伐泽潞', detail: '石雄奇袭大破回鹘迎回太和公主；同年起兵攻讨抗命的昭义刘稹，次年平定。' },
        { year: 845, title: '会昌法难（灭佛）', detail: '全国毁佛寺、收良田数千万顷、铜像铸钱，唐武宗为“三武一宗”灭佛之末。' },
        { year: 846, title: '服丹暴卒', detail: '晚年迷信长生方士服金丹中毒，年仅三十二岁病死。' }
      ],
      keyFigures: [
        { role: '名相名将', name: '李德裕', nodeId: 'li_deyu' },
        { role: '权宦/叛将', name: '仇士良', nodeId: 'qiu_shiliang' },
        { role: '重要子女', name: '唐宣宗李忱（叔父）', nodeId: 'xuanzong_late' },
        { role: '文人代表', name: '杜牧', nodeId: 'du_mu' }
      ],
      assessment: '英武果决、知人善任的晚唐强主，六年之间平泽潞、破回鹘、抑内侍、充国库，惜寿不永而重蹈金丹之覆辙。'
    },
    {
      id: 'xuanzong_late',
      order: 18,
      templeName: '唐宣宗',
      personalName: '李忱',
      dynastyTag: '唐',
      period: 'late',
      periodLabel: '晚唐（大中之治）',
      reignText: '846–859',
      reignStart: 846,
      reignEnd: 859,
      reignDuration: '13 年',
      lifespan: '810–859（享年49岁）',
      eraNames: ['大中 (847–859)'],
      specialTag: '大中之治 · 小太宗',
      isWuZhou: false,
      isDoubleReign: false,
      reignSegments: [{ start: 846, end: 859, label: '846–859' }],
      achievements: [
        '宪宗第十三子，长年装痴韬晦三十年避祸，846年被马元贽等宦官误认蠢钝而拥立为“皇太叔”，继位后骤展雄才。',
        '罢黜专政的李德裕（牛李党争由此终结），整顿吏治、纳谏勤政，史赞“小太宗”，开创晚唐最后的小康“大中之治”。',
        '趁吐蕃内乱，联合沙州张议潮（归义军）收复河湟三州七关（安史乱后百年失地重归版图）。',
        '严厉裁抑外戚与藩镇，然对浙东裘甫起义前夜的底层赋役危机与宦官根本制度未能革除。'
      ],
      majorEvents: [
        { year: 846, title: '皇太叔即位', detail: '宣宗以三十六岁之龄登基，当日即撤换李德裕，展现深不可测的驭臣手腕。' },
        { year: 848, title: '张议潮收复河湟', detail: '吐蕃衰落，敦煌豪族张议潮起义驱逐吐蕃守军献河西十一州归唐，封归义军节度使。' },
        { year: 859, title: '大中之治落幕与服丹崩', detail: '因晚年同求长生服食李玄伯金丹，背生恶疽崩逝，同年浙东裘甫起义爆发。' }
      ],
      keyFigures: [
        { role: '重要子女', name: '唐宪宗李纯（父）', nodeId: 'xianzong' },
        { role: '重要子女', name: '唐懿宗李漼', nodeId: 'yizong' },
        { role: '名相名将', name: '李德裕（贬逐）', nodeId: 'li_deyu' },
        { role: '名相名将', name: '张议潮', nodeId: 'zhang_yichao' },
        { role: '名相名将', name: '令狐绹', nodeId: 'linghu_tao' }
      ],
      assessment: '隐忍半生一朝惊世的晚唐“小太宗”，以精密驭术赢得大中小康与河湟归土，却已是夕阳西下前最后一抹余晖。'
    },
    {
      id: 'yizong',
      order: 19,
      templeName: '唐懿宗',
      personalName: '李漼',
      dynastyTag: '唐',
      period: 'late',
      periodLabel: '晚唐（危机全面爆发）',
      reignText: '859–873',
      reignStart: 859,
      reignEnd: 873,
      reignDuration: '14 年',
      lifespan: '833–873（享年39岁）',
      eraNames: ['大中 (859–860)', '咸通 (860–874)'],
      specialTag: '奢靡佞佛 · 庞勋起义',
      isWuZhou: false,
      isDoubleReign: false,
      reignSegments: [{ start: 859, end: 873, label: '859–873' }],
      achievements: [
        '尽毁宣宗大中之治积蓄，骄奢淫逸、崇佛耗财（873年迎法门寺佛骨耗费倾国），苛捐重税激化社会矛盾。',
        '面对南诏攻陷交趾、成都之边患，长期强征北方戍卒赴桂林防戍，酿成868年“庞勋桂林戍卒起义”，动摇江淮财税生命线。',
        '在位期间民变四起、旱蝗频仍却视而不见，最终留给十二岁幼子一个千疮百孔的崩坏烂摊。'
      ],
      majorEvents: [
        { year: 860, title: '裘甫浙东起义', detail: '江淮民间反抗暴政之先声，虽被王式镇压，却揭开唐末农民战争序幕。' },
        { year: 868, title: '庞勋起义', detail: '桂林徐州戍卒久不得代，推庞勋为首北归反唐，攻陷徐淮十余州，唐廷借沙陀朱邪赤心兵始平。' },
        { year: 873, title: '咸通迎佛骨', detail: '置江淮饥荒于不顾，大张旗鼓迎奉法门寺佛骨入宫（现今法门寺地宫珍宝即其封存），数月后即病卒。' }
      ],
      keyFigures: [
        { role: '重要子女', name: '唐宣宗李忱（父）', nodeId: 'xuanzong_late' },
        { role: '重要子女', name: '唐僖宗李儇', nodeId: 'xizong' },
        { role: '重要子女', name: '唐昭宗李晔', nodeId: 'zhaozong' },
        { role: '名相名将', name: '路岩', nodeId: 'lu_yan_prime' }
      ],
      assessment: '亲手挥霍尽大中小康家底的昏庸骄主，其奢靡榨取与庞勋之乱直接将大唐推入不可逆转的溃败深渊。'
    },
    {
      id: 'xizong',
      order: 20,
      templeName: '唐僖宗',
      personalName: '李儇',
      dynastyTag: '唐',
      period: 'late',
      periodLabel: '晚唐（黄巢起义）',
      reignText: '873–888',
      reignStart: 873,
      reignEnd: 888,
      reignDuration: '15 年',
      lifespan: '862–888（享年26岁）',
      eraNames: [
        '乾符 (874–879)', '广明 (880–881)', '中和 (881–885)',
        '光启 (885–888)', '文德 (888)'
      ],
      specialTag: '黄巢陷京 · 两度播迁',
      isWuZhou: false,
      isDoubleReign: false,
      reignSegments: [{ start: 873, end: 888, label: '873–888' }],
      achievements: [
        '十二岁由宦官刘行深等拥立，专好击鞠、斗鹅、骑射，尊十军阿父田令孜总揽大政。',
        '875年王仙芝、黄巢起义爆发并横扫南北，880年底黄巢攻入长安建“大齐”政权，僖宗仓皇西逃成都。',
        '借朱温（原黄巢降将）与沙陀李克用之兵于884年剿灭黄巢，但中央彻底丧失威望，天下彻底滑向军阀混战格局。'
      ],
      majorEvents: [
        { year: 875, title: '王仙芝黄巢大起义', detail: '关东连年旱灾饥民遍野，私盐贩王仙芝、黄巢起兵长垣，流动作战席卷大半个中国。' },
        { year: 880, title: '黄巢破潼关入长安', detail: '齐军冲破潼关，田令孜挟僖宗出金光门奔蜀，黄巢于含元殿称帝建大齐。' },
        { year: 884, title: '狼虎谷平定黄巢', detail: '李克用沙陀骑兵与朱温联手击溃齐军，黄巢兵败自杀于泰山狼虎谷，但唐廷已名存实亡。' },
        { year: 885, title: '田令孜劫帝再奔兴元', detail: '因与河中王重荣争盐池引发李克用入京火烧宫阙，僖宗再度逃往宝鸡兴元，888年返京即亡。' }
      ],
      keyFigures: [
        { role: '重要子女', name: '唐昭宗李晔（七弟）', nodeId: 'zhaozong' },
        { role: '权宦/叛将', name: '田令孜', nodeId: 'tian_lingzi' },
        { role: '权宦/叛将', name: '黄巢', nodeId: 'huang_chao' },
        { role: '权宦/叛将', name: '朱温', nodeId: 'zhu_wen' },
        { role: '名相名将', name: '李克用', nodeId: 'li_keyong' }
      ],
      assessment: '生于深宫荒政之际、两度仓皇西逃的少年天子，其十五载“中兴”假象背后，是帝国骨架被黄巢彻底砸碎与藩镇割据的全面军阀化。'
    },
    {
      id: 'zhaozong',
      order: 21,
      templeName: '唐昭宗',
      personalName: '李晔',
      dynastyTag: '唐',
      period: 'late',
      periodLabel: '唐末衰亡',
      reignText: '888–904',
      reignStart: 888,
      reignEnd: 904,
      reignDuration: '16 年',
      lifespan: '867–904（享年37岁）',
      eraNames: [
        '龙纪 (889)', '大顺 (890–891)', '景福 (892–893)', '乾宁 (894–898)',
        '光化 (898–901)', '天复 (901–904)', '天祐 (904)'
      ],
      specialTag: '强藩挟持 · 遇弑洛阳',
      isWuZhou: false,
      isDoubleReign: false,
      reignSegments: [{ start: 888, end: 904, label: '888–904' }],
      achievements: [
        '具中兴志气与文学才情之末世悲剧君主，初年欲借讨伐李克用、招练禁军恢复皇权，却因兵败反受李茂贞、王行瑜等藩镇挟持。',
        '900年遭宦官刘季述幽禁废立（短暂幽闭两月），901年复位后与宰相崔胤密谋引朱温入关诛杀全部宦官。',
        '虽然彻底终结了绵延一百五十年的中晚唐宦官之祸（903年尽杀内侍数百人），却“前门拒狼、后门进虎”，全面沦为朱温掌中傀儡。',
        '904年被朱温强逼毁长安宫室、迁都洛阳，同年八月于洛阳椒殿被朱温遣人刺杀。'
      ],
      majorEvents: [
        { year: 896, title: '李茂贞逼帝出奔华州', detail: '凤翔李茂贞兵犯京师焚毁长安宫阙，昭宗逃往华州依附韩建，亲军被韩建杀尽。' },
        { year: 900, title: '刘季述废立风波', detail: '中尉刘季述幽禁昭宗于少阳院立太子李裕，次年神策军将领孙德昭反正迎昭宗复位。' },
        { year: 903, title: '朱温入京尽诛宦官', detail: '崔胤召朱温击溃李茂贞夺回昭宗，随即大肆屠戮神策军与内侍省宦官，宦官专权自此根绝。' },
        { year: 904, title: '强迁洛阳与椒殿遇弑', detail: '朱温拆毁长安百万木石顺流东下逼帝迁都洛阳，旋即怕昭宗年长难制而遣蒋玄晖入宫弑君。' }
      ],
      keyFigures: [
        { role: '皇后/妃嫔', name: '积善皇后何氏', nodeId: 'he_huanghou' },
        { role: '重要子女', name: '唐哀帝李柷', nodeId: 'aidi' },
        { role: '名相名将', name: '崔胤', nodeId: 'cui_yin' },
        { role: '名相名将', name: '李克用', nodeId: 'li_keyong' },
        { role: '权宦/叛将', name: '朱温', nodeId: 'zhu_wen' }
      ],
      assessment: '不甘坐以待毙却无兵无财可恃的唐末悲壮君主，借朱温之刀斩断百年宦官毒瘤，却反将李唐江山送入枭雄虎口。'
    },
    {
      id: 'aidi',
      order: 22,
      templeName: '唐哀帝（昭宣帝）',
      personalName: '李柷',
      dynastyTag: '唐',
      period: 'late',
      periodLabel: '唐末衰亡',
      reignText: '904–907',
      reignStart: 904,
      reignEnd: 907,
      reignDuration: '3 年',
      lifespan: '892–908（享年15岁）',
      eraNames: ['天祐 (904–907)'],
      specialTag: '白马之祸 · 禅位唐亡',
      isWuZhou: false,
      isDoubleReign: false,
      reignSegments: [{ start: 904, end: 907, label: '904–907' }],
      achievements: [
        '昭宗第九子，904年父皇遇弑后以十三岁稚龄被朱温拥立，一切政令皆出梁王朱温幕府。',
        '905年朱温听从李振之言，于白马驿一夜屠杀裴枢、独孤损等清流朝臣三十余人投尸黄河，唐代士族官僚集团彻底灰飞烟灭。',
        '907年四月被迫行“禅让”之礼，传位于朱温（后梁太祖），立国二百八十九年的大唐王朝正式灭亡，五代十国乱世拉开序幕。',
        '次年（908年）十六岁的李柷被朱温鸩杀于曹州，唐室正统落幕。'
      ],
      majorEvents: [
        { year: 904, title: '洛阳傀儡登基', detail: '昭宗遇害次日，朱温矫诏立辉王李柷为帝，沿用“天祐”年号。' },
        { year: 905, title: '白马驿之祸', detail: '朱温集中处决唐室三十余位名望重臣抛入黄河，“清流”士大夫阶层殆尽。' },
        { year: 907, title: '禅位朱温 · 大唐灭亡', detail: '李柷被迫禅位于梁王朱温，改国号大梁，唐亡进入五代十国分裂时代。' }
      ],
      keyFigures: [
        { role: '皇后/妃嫔', name: '何太后（遇害）', nodeId: 'he_huanghou' },
        { role: '重要子女', name: '唐昭宗李晔（父）', nodeId: 'zhaozong' },
        { role: '权宦/叛将', name: '朱温', nodeId: 'zhu_wen' },
        { role: '名相名将', name: '裴枢（白马驿遇害）', nodeId: 'pei_shu' }
      ],
      assessment: '生逢大唐倾覆之秋的十五岁傀儡幼帝，于白马驿血雨与洛阳禅位诏中，独自见证盛世王朝的最后一声叹息。'
    }
  ];
})(window);
