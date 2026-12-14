/**
 * 南北朝（420–589）核心人物关系网络数据
 * 包含 48 位核心历史人物（君主、皇室宗亲、权臣名将、关键后妃）与 72 条关系连线
 * 覆盖：南朝宋齐梁陈、北魏太武至孝武时期、东魏北齐高氏集团、西魏北周宇文与独孤关陇集团
 */
window.NSDData = window.NSDData || {};

window.NSDData.persons = [
  /* ========================================================================
     一、南朝阵营（刘宋 · 南齐 · 南梁 · 南陈）
     ======================================================================== */
  {
    id: 'p-liu-yu',
    name: '刘裕',
    courtesyName: '德舆（寄奴）',
    role: 'monarch',
    roleLabel: '君主',
    camp: 'south',
    campLabel: '南朝',
    dynastyId: 'liu-song',
    monarchId: 'liu-yu',
    lifespan: '363–422',
    title: '宋武帝 · 南朝开启者',
    bio: '彭城寒门出身，领北府军平定孙恩、桓玄并灭南燕、后秦，420年受东晋禅位建刘宋，开启南朝历史。',
    significance: '终结东晋门阀专政格局，奠定南朝寒人掌机要与皇权复兴基石。'
  },
  {
    id: 'p-tan-daoji',
    name: '檀道济',
    courtesyName: '—',
    role: 'minister',
    roleLabel: '权臣名将',
    camp: 'south',
    campLabel: '南朝',
    dynastyId: 'liu-song',
    lifespan: '？–436',
    title: '刘宋征南大将军 · “万里长城”',
    bio: '高平金乡人，随刘裕南征北战立下赫赫战功；元嘉七年北伐时“唱筹量沙”全军而退，令北魏畏惮。',
    significance: '436年遭宋文帝猜忌诛杀，临刑怒斥“乃坏汝万里长城”，此后刘宋再无北伐良将。'
  },
  {
    id: 'p-liu-yilong',
    name: '刘义隆',
    courtesyName: '车儿',
    role: 'monarch',
    roleLabel: '君主',
    camp: 'south',
    campLabel: '南朝',
    dynastyId: 'liu-song',
    monarchId: 'liu-yilong',
    lifespan: '407–453',
    title: '宋文帝 · 元嘉之治缔造者',
    bio: '刘裕第三子，424年即位后诛杀徐羡之等权臣，励精图治开创“元嘉之治”，然三次北伐均惨败于北魏。',
    significance: '江南经济与文化在元嘉年间臻于鼎盛，但错杀檀道济与北伐挫败导致南北实力逆转。'
  },
  {
    id: 'p-xu-xianzhi',
    name: '徐羡之',
    courtesyName: '宗文',
    role: 'minister',
    roleLabel: '权臣名将',
    camp: 'south',
    campLabel: '南朝',
    dynastyId: 'liu-song',
    lifespan: '364–426',
    title: '刘宋司徒 · 托孤辅政大臣',
    bio: '受宋武帝遗诏与傅亮、谢晦、檀道济同辅少帝，424年联合废杀少帝刘义符并迎立宋文帝。',
    significance: '426年被宋文帝以弑君之罪清算赐死，开启刘宋君臣猜忌与废立循环。'
  },
  {
    id: 'p-xiao-daocheng',
    name: '萧道成',
    courtesyName: '绍伯',
    role: 'monarch',
    roleLabel: '君主',
    camp: 'south',
    campLabel: '南朝',
    dynastyId: 'southern-qi',
    monarchId: 'xiao-daocheng',
    lifespan: '427–482',
    title: '齐高帝 · 南齐开国之君',
    bio: '兰陵萧氏出身，平定刘宋宗室叛乱及袁粲、沈攸之反抗后掌握建康军政，479年受禅建齐。',
    significance: '结束刘宋末年屠戮宗室的乱局，以宽简节俭开启南齐“永明之治”前奏。'
  },
  {
    id: 'p-xiao-ze',
    name: '萧赜',
    courtesyName: '宣远',
    role: 'monarch',
    roleLabel: '君主',
    camp: 'south',
    campLabel: '南朝',
    dynastyId: 'southern-qi',
    monarchId: 'xiao-ze',
    lifespan: '440–493',
    title: '齐武帝 · 永明之治君主',
    bio: '萧道成长子，在位十一年与北魏通好休兵、休养生息，江南政通人和，文风极盛。',
    significance: '开创南齐鼎盛时代，“永明体”声律诗歌变革中国文学格律。'
  },
  {
    id: 'p-xiao-ziliang',
    name: '萧子良',
    courtesyName: '云英',
    role: 'royal',
    roleLabel: '皇室宗亲',
    camp: 'south',
    campLabel: '南朝',
    dynastyId: 'southern-qi',
    lifespan: '460–494',
    title: '竟陵王 · 永明文学盟主',
    bio: '齐武帝次子，好学礼贤，西邸门下汇聚沈约、谢朓、王融、范缜、萧衍等“竟陵八友”。',
    significance: '推动永明声律论与佛教辩论，门客萧衍后来成为南梁开国皇帝。'
  },
  {
    id: 'p-xiao-yan',
    name: '萧衍',
    courtesyName: '叔达',
    role: 'monarch',
    roleLabel: '君主',
    camp: 'south',
    campLabel: '南朝',
    dynastyId: 'southern-liang',
    monarchId: 'xiao-yan',
    lifespan: '464–549',
    title: '梁武帝 · 天监之治与台城之悲',
    bio: '兰陵萧氏，早年列“竟陵八友”；因东昏侯杀其兄萧懿，自襄阳起兵建梁，在位四十八年。',
    significance: '前期文化极盛、官制清朗；晚年崇佛与纳降侯景招致548年侯景之乱，江左百年繁华毁于一旦。'
  },
  {
    id: 'p-xiao-tong',
    name: '萧统',
    courtesyName: '德施',
    role: 'royal',
    roleLabel: '皇室宗亲',
    camp: 'south',
    campLabel: '南朝',
    dynastyId: 'southern-liang',
    lifespan: '501–531',
    title: '昭明太子 · 《文选》编纂者',
    bio: '梁武帝长子，宽厚仁慈、学识渊博，与文士刘孝绰等编成中国最早诗文总集《昭明文选》。',
    significance: '531年三十一岁早逝，未能继位，导致梁室此后储位与宗室权力平衡被打破。'
  },
  {
    id: 'p-chen-qingzhi',
    name: '陈庆之',
    courtesyName: '子云',
    role: 'minister',
    roleLabel: '权臣名将',
    camp: 'south',
    campLabel: '南朝',
    dynastyId: 'southern-liang',
    lifespan: '484–539',
    title: '南梁名将 · “白袍将军”',
    bio: '梁武帝侍从出身，529年受命率七千白袍骑兵护送北海王元颢北伐，连破北魏四十七城直入洛阳。',
    significance: '创造了“名师大将莫自牢，千兵万马避白袍”的传奇战例，后因孤军无援败归。'
  },
  {
    id: 'p-hou-jing',
    name: '侯景',
    courtesyName: '万景',
    role: 'minister',
    roleLabel: '权臣名将',
    camp: 'south',
    campLabel: '南朝',
    dynastyId: 'southern-liang',
    lifespan: '503–552',
    title: '羯人枭雄 · 侯景之乱元凶',
    bio: '怀朔镇出身，原为尔朱荣、高欢部将；547年高欢死后降梁，次年反梁攻陷台城饿死梁武帝并篡立称“汉”。',
    significance: '“侯景之乱”使江南千里白骨、南朝门阀士族彻底衰落，南北实力自此彻底失衡。'
  },
  {
    id: 'p-wang-sengbian',
    name: '王僧辩',
    courtesyName: '君才',
    role: 'minister',
    roleLabel: '权臣名将',
    camp: 'south',
    campLabel: '南朝',
    dynastyId: 'southern-liang',
    lifespan: '？–555',
    title: '南梁太尉 · 平侯景主帅',
    bio: '太原王氏，受梁元帝命与陈霸先会师收复建康、平定侯景之乱。555年迫于北齐压力迎立萧渊明为帝。',
    significance: '因妥协迎立北齐傀儡萧渊明，于同年十月被陈霸先夜袭杀害，南梁大权彻底归陈氏。'
  },
  {
    id: 'p-chen-baxian',
    name: '陈霸先',
    courtesyName: '兴国',
    role: 'monarch',
    roleLabel: '君主',
    camp: 'south',
    campLabel: '南朝',
    dynastyId: 'southern-chen',
    monarchId: 'chen-baxian',
    lifespan: '503–559',
    title: '陈武帝 · 南陈开国太祖',
    bio: '吴兴长城寒门武人，率岭南兵北上与王僧辩共平侯景；555年杀王僧辩、破北齐军，557年建陈。',
    significance: '江南土著豪族首次建立正统王朝，在废墟上挽救并延续了汉族南朝文明三十二年。'
  },
  {
    id: 'p-chen-qian',
    name: '陈蒨',
    courtesyName: '子华',
    role: 'monarch',
    roleLabel: '君主',
    camp: 'south',
    campLabel: '南朝',
    dynastyId: 'southern-chen',
    monarchId: 'chen-qian',
    lifespan: '522–566',
    title: '陈文帝 · 天嘉之治缔造者',
    bio: '陈霸先之侄，559年继位后扫平王琳等各地割据，勤政爱民、休养生息。',
    significance: '稳固南陈疆域并恢复江南秩序，是南陈最清明有为的皇帝。'
  },
  {
    id: 'p-chen-shubao',
    name: '陈叔宝',
    courtesyName: '元秀',
    role: 'monarch',
    roleLabel: '君主',
    camp: 'south',
    campLabel: '南朝',
    dynastyId: 'southern-chen',
    monarchId: 'chen-shubao',
    lifespan: '553–604',
    title: '陈后主 · 末代风流天子',
    bio: '陈宣帝长子，582年即位，纵情诗酒、建临春三阁、疏忽江防，589年隋军攻入建康时被俘。',
    significance: '其亡国标志着自公元420年起百六十九年的南朝历史正式画上句号。'
  },
  {
    id: 'p-zhang-lihua',
    name: '张丽华',
    courtesyName: '—',
    role: 'consort',
    roleLabel: '关键后妃',
    camp: 'south',
    campLabel: '南朝',
    dynastyId: 'southern-chen',
    lifespan: '559–589',
    title: '南陈贵妃 · 结绮阁专宠',
    bio: '兵家出身，才貌兼备且机敏善记，获陈后主极度宠爱，常于膝上共决朝政百官奏章。',
    significance: '589年随陈叔宝匿入枯井被俘，旋即被隋将高颎斩于青溪以绝“尤物”之患。'
  },

  /* ========================================================================
     二、北魏时期（420–534）
     ======================================================================== */
  {
    id: 'p-tuoba-tao',
    name: '拓跋焘',
    courtesyName: '佛狸',
    role: 'monarch',
    roleLabel: '君主',
    camp: 'north-wei',
    campLabel: '北魏',
    dynastyId: 'northern-wei',
    monarchId: 'tuoba-tao',
    lifespan: '408–452',
    title: '魏太武帝 · 统一北方之主',
    bio: '北魏第三帝，439年攻灭北凉完成北方统一，450年南征直抵长江瓜步，后期行太武灭佛与国史狱。',
    significance: '终结五胡十六国百余年分裂，确立南北朝长期南北对峙的地缘格局。'
  },
  {
    id: 'p-cui-hao',
    name: '崔浩',
    courtesyName: '伯渊',
    role: 'minister',
    roleLabel: '权臣名将',
    camp: 'north-wei',
    campLabel: '北魏',
    dynastyId: 'northern-wei',
    lifespan: '381–450',
    title: '北魏司徒 · 清河崔氏领袖',
    bio: '北方汉族一流高门代表，历仕道武、明元、太武三朝，力主灭夏、北凉并协助整顿礼制与道教改制。',
    significance: '450年因编修直书北魏先世的“国史狱”遭灭族，反映拓跋鲜卑与汉族士族在文化整合早期的剧烈冲突。'
  },
  {
    id: 'p-feng-taihou',
    name: '冯太后（文明太后）',
    courtesyName: '—',
    role: 'consort',
    roleLabel: '关键后妃',
    camp: 'north-wei',
    campLabel: '北魏',
    dynastyId: 'northern-wei',
    lifespan: '442–490',
    title: '北魏文明太皇太后 · 改革总设计师',
    bio: '长乐冯氏（北燕皇族后裔），文成帝皇后；466年诛丞相乙浑称制，先后辅佐献文、孝文二帝达廿余年。',
    significance: '亲手推行俸禄制、均田制与三长制，并培养出孝文帝元宏，是北魏汉化变革的真正奠基人。'
  },
  {
    id: 'p-tuoba-hong-xw',
    name: '拓跋弘',
    courtesyName: '万民',
    role: 'monarch',
    roleLabel: '君主',
    camp: 'north-wei',
    campLabel: '北魏',
    dynastyId: 'northern-wei',
    monarchId: 'tuoba-hong-xianwen',
    lifespan: '454–476',
    title: '魏献文帝 · 夺淮北与内禅之主',
    bio: '文成帝长子，攻取刘宋青冀徐兖四州，471年因与冯太后政见及宠臣冲突被迫禅位年幼的孝文帝。',
    significance: '十八岁退为太上皇，476年暴崩，冯太后从此完全掌控北魏改革步伐。'
  },
  {
    id: 'p-yuan-hong',
    name: '元宏（拓跋宏）',
    courtesyName: '—',
    role: 'monarch',
    roleLabel: '君主',
    camp: 'north-wei',
    campLabel: '北魏',
    dynastyId: 'northern-wei',
    monarchId: 'yuan-hong',
    lifespan: '467–499',
    title: '魏孝文帝 · 汉化改革巨擘',
    bio: '献文帝长子，冯太后抚育培养；490年亲政后以“南伐”迁都洛阳，改汉姓、禁胡语、通汉婚、兴礼乐。',
    significance: '推动中华民族史上最深远的民族大融合，深刻影响隋唐帝国多元一体格局。'
  },
  {
    id: 'p-hu-taihou',
    name: '胡太后（灵太后）',
    courtesyName: '—',
    role: 'consort',
    roleLabel: '关键后妃',
    camp: 'north-wei',
    campLabel: '北魏',
    dynastyId: 'northern-wei',
    lifespan: '？–528',
    title: '北魏灵太后 · 洛阳崇佛专权',
    bio: '安定胡氏，宣武帝充华、孝明帝生母；515年临朝称制，大修永宁寺并宠信元义、郑俨等，政治腐败。',
    significance: '528年因权位矛盾鸩杀亲生子孝明帝，直接引爆尔朱荣“河阴之变”，自己被沉入黄河。'
  },
  {
    id: 'p-yuan-xu',
    name: '元诩',
    courtesyName: '—',
    role: 'monarch',
    roleLabel: '君主',
    camp: 'north-wei',
    campLabel: '北魏',
    dynastyId: 'northern-wei',
    monarchId: 'yuan-xu',
    lifespan: '510–528',
    title: '魏孝明帝 · 六镇烽火之困',
    bio: '宣武帝之子，六岁即位受母后胡太后控制；在位期间爆发523年六镇起义。',
    significance: '528年密召尔朱荣入洛阳除太后宠臣，事泄被生母毒杀，终引发河阴大屠杀。'
  },
  {
    id: 'p-erzhu-rong',
    name: '尔朱荣',
    courtesyName: '天宝',
    role: 'minister',
    roleLabel: '权臣名将',
    camp: 'north-wei',
    campLabel: '北魏',
    dynastyId: 'northern-wei',
    lifespan: '493–530',
    title: '太原王 · 契胡军阀枭雄',
    bio: '秀容川契胡部落酋帅，镇压六镇起义及葛荣起义；528年入洛阳发动“河阴之变”屠杀朝臣立孝庄帝。',
    significance: '虽军事极强却滥杀洛阳士族，530年被孝庄帝诱杀于宫中，其部将高欢与贺拔岳、宇文泰旋即分立北方。'
  },
  {
    id: 'p-yuan-ziyou',
    name: '元子攸',
    courtesyName: '彦达',
    role: 'monarch',
    roleLabel: '君主',
    camp: 'north-wei',
    campLabel: '北魏',
    dynastyId: 'northern-wei',
    monarchId: 'yuan-ziyou',
    lifespan: '507–531',
    title: '魏孝庄帝 · 手刃权臣之悲',
    bio: '献文帝之孙，河阴之变后被尔朱荣拥立；530年设伏亲手刺杀尔朱荣，旋遭尔朱兆攻破洛阳擒杀。',
    significance: '以皇帝之身手刃权臣的孤勇壮举，虽失败却彻底打碎尔朱家族霸权，引发高欢起兵。'
  },
  {
    id: 'p-yuan-xiu',
    name: '元修',
    courtesyName: '孝则',
    role: 'monarch',
    roleLabel: '君主',
    camp: 'north-wei',
    campLabel: '北魏',
    dynastyId: 'northern-wei',
    monarchId: 'yuan-xiu',
    lifespan: '510–535',
    title: '魏孝武帝 · 西奔分魏之人',
    bio: '532年由高欢拥立并娶高欢女；534年因反抗高欢控制仓皇西奔长安依附宇文泰，不久被宇文泰鸩杀。',
    significance: '他的西奔成为北魏正式分裂为东魏与西魏的直接历史导火索。'
  },

  /* ========================================================================
     三、东魏 · 北齐集团（534–577）
     ======================================================================== */
  {
    id: 'p-gao-huan',
    name: '高欢',
    courtesyName: '贺六浑',
    role: 'minister',
    roleLabel: '权臣名将',
    camp: 'east-qi',
    campLabel: '东魏·北齐',
    dynastyId: 'eastern-wei',
    lifespan: '496–547',
    title: '东魏大丞相 · 齐神武帝（追尊）',
    bio: '怀朔镇鲜卑化汉人，曾参加杜洛周、葛荣起义后归附尔朱荣；531年起兵灭尔朱氏，拥立东魏孝静帝迁都邺城，镇晋阳。',
    significance: '建立东魏霸府体制，巧妙平衡六镇鲜卑武人与山东汉族门阀，为北齐真正奠基人。'
  },
  {
    id: 'p-lou-zhaojun',
    name: '娄昭君',
    courtesyName: '—',
    role: 'consort',
    roleLabel: '关键后妃',
    camp: 'east-qi',
    campLabel: '东魏·北齐',
    dynastyId: 'northern-qi',
    lifespan: '501–562',
    title: '北齐武明皇太后 · 慧眼助高欢',
    bio: '鲜卑匹娄氏豪门女，慧眼倾资资助寒微时的高欢，随夫创业并生育高澄、高洋、高演、高湛四位霸主/皇帝及二皇后。',
    significance: '在北齐皇室内部动荡中屡次以老太后威望维系大局，是北朝最具政治手腕的女性之一。'
  },
  {
    id: 'p-gao-cheng',
    name: '高澄',
    courtesyName: '子惠',
    role: 'royal',
    roleLabel: '皇室宗亲',
    camp: 'east-qi',
    campLabel: '东魏·北齐',
    dynastyId: 'eastern-wei',
    lifespan: '521–549',
    title: '齐文襄帝（追尊） · 东魏大将军',
    bio: '高欢长子，才干敏锐、整顿东魏吏治并重用崔暹、崔季舒抑制勋贵贪暴；屡次侮辱东魏孝静帝。',
    significance: '549年正筹备受禅建齐之际，被梁降将兰京等厨人刺杀于晋阳，年仅二十九，权归弟高洋。'
  },
  {
    id: 'p-yuan-shanjian',
    name: '元善见',
    courtesyName: '—',
    role: 'monarch',
    roleLabel: '君主',
    camp: 'east-qi',
    campLabel: '东魏·北齐',
    dynastyId: 'eastern-wei',
    monarchId: 'yuan-shanjian',
    lifespan: '524–552',
    title: '东魏孝静帝 · 傀儡文雅主',
    bio: '高欢534年所立十一岁小皇帝，迁都邺城受高氏父子十六年控制，550年被迫禅位于高洋旋被鸩杀。',
    significance: '身具才貌气度却生于霸府时代，其禅位标志东魏结束与北齐开始。'
  },
  {
    id: 'p-gao-yang',
    name: '高洋',
    courtesyName: '子进',
    role: 'monarch',
    roleLabel: '君主',
    camp: 'east-qi',
    campLabel: '东魏·北齐',
    dynastyId: 'northern-qi',
    monarchId: 'gao-yang',
    lifespan: '526–559',
    title: '齐文宣帝 · 北齐开国之君',
    bio: '高欢次子，549年高澄遇刺后以大智若愚之姿迅速掌权，550年建北齐；初期励精图治、北破柔然南略江淮，后期暴虐疯癫。',
    significance: '北齐武功极盛的开创者，然其晚年嗜杀狂暴深深毒害了北齐政治生态。'
  },
  {
    id: 'p-gao-wei',
    name: '高纬',
    courtesyName: '仁纲',
    role: 'monarch',
    roleLabel: '君主',
    camp: 'east-qi',
    campLabel: '东魏·北齐',
    dynastyId: 'northern-qi',
    monarchId: 'gao-wei',
    lifespan: '556–577',
    title: '齐后主 · 无愁天子',
    bio: '武成帝高湛长子，亲政后任用陆令萱、和士开等奸佞，相继冤杀名将斛律光、高长恭，577年北齐亡国被俘杀。',
    significance: '昏暴猜忌自毁长城，将原本强于北周的北齐彻底拖向覆灭。'
  },
  {
    id: 'p-hulv-guang',
    name: '斛律光',
    courtesyName: '明月',
    role: 'minister',
    roleLabel: '权臣名将',
    camp: 'east-qi',
    campLabel: '东魏·北齐',
    dynastyId: 'northern-qi',
    lifespan: '515–572',
    title: '北齐左丞相 · 落雕都督',
    bio: '敕勒部名将斛律金之子，善骑射，一生对北周作战未尝败绩，韦孝宽忌其威名乃行反间计。',
    significance: '572年被高纬冤杀，周武帝闻讯大喜大赦天下，北齐失去最大军事支柱。'
  },
  {
    id: 'p-gao-changgong',
    name: '高长恭',
    courtesyName: '孝瓘（名肃）',
    role: 'royal',
    roleLabel: '皇室宗亲',
    camp: 'east-qi',
    campLabel: '东魏·北齐',
    dynastyId: 'northern-qi',
    lifespan: '541–573',
    title: '兰陵忠武王 · 戴面具名将',
    bio: '高澄第四子，貌美勇武，564年邙山之战率五百骑冲破北周重围解洛阳之围，军中作《兰陵王入阵曲》。',
    significance: '因功高震主遭高纬猜忌，虽故意装病贪财自污仍于573年被赐鸩酒而死。'
  },
  {
    id: 'p-lu-lingxuan',
    name: '陆令萱',
    courtesyName: '—',
    role: 'consort',
    roleLabel: '关键后妃',
    camp: 'east-qi',
    campLabel: '东魏·北齐',
    dynastyId: 'northern-qi',
    lifespan: '504–577',
    title: '北齐女侍中 · 高纬乳母权臣',
    bio: '鲜卑贵族骆超之妻，入宫抚养幼年高纬为乳母，其子穆提婆为权臣，母子把持北齐中枢卖官鬻爵并陷害斛律光。',
    significance: '577年北齐灭亡前夕自杀，是北齐末年宫廷腐败的典型代表。'
  },

  /* ========================================================================
     四、西魏 · 北周集团（535–581）
     ======================================================================== */
  {
    id: 'p-yuwen-tai',
    name: '宇文泰',
    courtesyName: '黑獭',
    role: 'minister',
    roleLabel: '权臣名将',
    camp: 'west-zhou',
    campLabel: '西魏·北周',
    dynastyId: 'western-wei',
    lifespan: '507–556',
    title: '西魏大丞相 · 周太祖（追尊）',
    bio: '武川镇鲜卑人，贺拔岳遇害后接统关中诸军；535年立西魏文帝，以弱胜强击败高欢，创立府兵制与六官制。',
    significance: '打造胡汉融合的“关陇军事贵族集团”，不仅奠基北周灭齐，更为隋唐帝国塑造了核心制度原型。'
  },
  {
    id: 'p-su-chuo',
    name: '苏绰',
    courtesyName: '令绰',
    role: 'minister',
    roleLabel: '权臣名将',
    camp: 'west-zhou',
    campLabel: '西魏·北周',
    dynastyId: 'western-wei',
    lifespan: '498–546',
    title: '西魏度支尚书 · 制度枢臣',
    bio: '武功汉族士人，深得宇文泰信任，制定《六条诏书》、计帐户籍法及《大诰》文体，协助整饬关中财政与吏治。',
    significance: '是宇文泰最得力的汉族智囊，使西魏以关中狭地爆发远超国力的动员效率。'
  },
  {
    id: 'p-dugu-xin',
    name: '独孤信',
    courtesyName: '如愿',
    role: 'minister',
    roleLabel: '权臣名将',
    camp: 'west-zhou',
    campLabel: '西魏·北周',
    dynastyId: 'western-wei',
    lifespan: '503–557',
    title: '西魏八柱国 · “天下第一岳父”',
    bio: '云中鲜卑贵族，仪容伟岸；西魏八柱国之一。长女为周明帝后，四女为唐国公李昞妻（唐高祖生母），七女为隋文帝后。',
    significance: '一门连出周、隋、唐三朝皇后（母仪三代）；557年因反宇文护专权被迫自尽。'
  },
  {
    id: 'p-yuwen-hu',
    name: '宇文护',
    courtesyName: '萨保',
    role: 'royal',
    roleLabel: '皇室宗亲',
    camp: 'west-zhou',
    campLabel: '西魏·北周',
    dynastyId: 'northern-zhou',
    lifespan: '513–572',
    title: '晋荡公 · 北周大冢宰',
    bio: '宇文泰之侄，556年临终受托辅政，557年促成北周代西魏；专权十五年间连续废杀孝闵帝、明帝。',
    significance: '虽有开周及破江陵之功，但专权跋扈，572年被隐忍十二年的周武帝宇文邕亲手诛杀。'
  },
  {
    id: 'p-yuwen-jue',
    name: '宇文觉',
    courtesyName: '陀罗尼',
    role: 'monarch',
    roleLabel: '君主',
    camp: 'west-zhou',
    campLabel: '西魏·北周',
    dynastyId: 'northern-zhou',
    monarchId: 'yuwen-jue',
    lifespan: '542–557',
    title: '周孝闵帝 · 北周建国天王',
    bio: '宇文泰嫡长子，557年受西魏禅位建北周，同年因密谋诛除宇文护失败被废杀。',
    significance: '北周名义开国之君，死后宇文护益发专横。'
  },
  {
    id: 'p-yuwen-yu',
    name: '宇文毓',
    courtesyName: '统万突',
    role: 'monarch',
    roleLabel: '君主',
    camp: 'west-zhou',
    campLabel: '西魏·北周',
    dynastyId: 'northern-zhou',
    monarchId: 'yuwen-yu',
    lifespan: '534–560',
    title: '周明帝 · 临终传位贤弟',
    bio: '宇文泰长子，独孤信长女婿；聪慧明敏为宇文护所忌，560年被毒杀，临终口授遗诏传位于宇文邕。',
    significance: '临终择贤弟宇文邕继位，为北周日后复兴灭齐留下火种。'
  },
  {
    id: 'p-yuwen-yong',
    name: '宇文邕',
    courtesyName: '祢罗突',
    role: 'monarch',
    roleLabel: '君主',
    camp: 'west-zhou',
    campLabel: '西魏·北周',
    dynastyId: 'northern-zhou',
    monarchId: 'yuwen-yong',
    lifespan: '543–578',
    title: '周武帝 · 一统北方雄主',
    bio: '宇文泰第四子，隐忍十二年后于572年亲诛宇文护，强兵富国、建德灭佛，577年灭亡北齐统一北方。',
    significance: '南北朝后期最杰出的帝王，直接奠定隋唐统一大业的基础。'
  },
  {
    id: 'p-wei-xiaokuan',
    name: '韦孝宽',
    courtesyName: '叔裕',
    role: 'minister',
    roleLabel: '权臣名将',
    camp: 'west-zhou',
    campLabel: '西魏·北周',
    dynastyId: 'northern-zhou',
    lifespan: '509–580',
    title: '郧国公 · 玉璧守城名将',
    bio: '京兆韦氏，546年玉璧之战死守孤城五十日逼退高欢十万大军；后行反间计助周除斛律光，580年平尉迟迥助杨坚。',
    significance: '西魏北周三朝柱石名将，以极高战略智谋左右了东西魏齐周胜负天平。'
  },
  {
    id: 'p-yang-jian',
    name: '杨坚',
    courtesyName: '那罗延',
    role: 'monarch',
    roleLabel: '君主',
    camp: 'west-zhou',
    campLabel: '西魏·北周（至隋）',
    dynastyId: 'northern-zhou',
    lifespan: '541–604',
    title: '隋文帝 · 代周灭陈一统',
    bio: '关陇柱国杨忠之子、独孤信七女婿、周宣帝岳父；580年入主北周朝政平定尉迟迥，581年建隋，589年灭陈。',
    significance: '结束自西晋永嘉以来近三百年分裂局面，开创“开皇之治”。'
  },
  {
    id: 'p-dugu-qieluo',
    name: '独孤伽罗',
    courtesyName: '—',
    role: 'consort',
    roleLabel: '关键后妃',
    camp: 'west-zhou',
    campLabel: '西魏·北周（至隋）',
    dynastyId: 'northern-zhou',
    lifespan: '544–602',
    title: '隋文献皇后 · 贤内助政',
    bio: '独孤信第七女，十四岁嫁杨坚；580年北周大乱之际力劝杨坚“骑虎之势，必不得下”果断代周。',
    significance: '关陇集团婚姻纽带的核心象征，佐助杨坚成就大隋开皇大一统与“二圣”共治。'
  },
  {
    id: 'p-yang-lihua',
    name: '杨丽华',
    courtesyName: '—',
    role: 'consort',
    roleLabel: '关键后妃',
    camp: 'west-zhou',
    campLabel: '西魏·北周',
    dynastyId: 'northern-zhou',
    lifespan: '561–609',
    title: '北周杨皇后 · 乐平公主',
    bio: '杨坚与独孤伽罗长女，周宣帝宇文赟皇后；581年父杨坚代周建隋，曾怒斥父夺女婿江山而坚持不嫁。',
    significance: '连接北周皇室与隋室杨氏的关键纽带，反映代周禅让中的复杂家族情感。'
  }
];

/**
 * 人物关系连线（type: kinship 血缘宗室 / marriage 婚姻联姻 / minister 君臣辅政 / usurp 挟持篡夺 / rival 政敌交锋）
 */
window.NSDData.relations = [
  /* 南朝脉络 */
  {
    source: 'p-liu-yu',
    target: 'p-liu-yilong',
    type: 'kinship',
    typeLabel: '血缘宗室',
    label: '父子',
    description: '刘裕第三子刘义隆于424年继位为宋文帝，继承北府基业开创元嘉之治。'
  },
  {
    source: 'p-liu-yu',
    target: 'p-xu-xianzhi',
    type: 'minister',
    typeLabel: '君臣辅政',
    label: '托孤辅政',
    description: '宋武帝临终托孤于徐羡之等四辅臣，令其辅佐少帝刘义符。'
  },
  {
    source: 'p-liu-yu',
    target: 'p-tan-daoji',
    type: 'minister',
    typeLabel: '君臣辅政',
    label: '君臣征战',
    description: '檀道济随刘裕平乱北伐立功，受命为顾命辅政大臣。'
  },
  {
    source: 'p-liu-yilong',
    target: 'p-xu-xianzhi',
    type: 'rival',
    typeLabel: '政敌交锋',
    label: '迎立后诛杀',
    description: '徐羡之废少帝迎立宋文帝，426年文帝即位稳定后以弑君罪诛杀徐羡之。'
  },
  {
    source: 'p-liu-yilong',
    target: 'p-tan-daoji',
    type: 'rival',
    typeLabel: '政敌交锋',
    label: '君臣猜忌诛杀',
    description: '436年宋文帝病重猜忌檀道济兵威，诱召建康诛之，自毁万里长城。'
  },
  {
    source: 'p-xiao-daocheng',
    target: 'p-xiao-ze',
    type: 'kinship',
    typeLabel: '血缘宗室',
    label: '父子继统',
    description: '萧道成479年代宋建齐，482年长子萧赜继位为齐武帝，成永明之治。'
  },
  {
    source: 'p-xiao-ze',
    target: 'p-xiao-ziliang',
    type: 'kinship',
    typeLabel: '血缘宗室',
    label: '父子',
    description: '萧子良为齐武帝次子，封竟陵王，开西邸聚八友兴文学。'
  },
  {
    source: 'p-xiao-ziliang',
    target: 'p-xiao-yan',
    type: 'minister',
    typeLabel: '君臣辅政',
    label: '西邸门客/八友',
    description: '萧衍早年为竟陵王萧子良门下“竟陵八友”之一，由此崭露头角。'
  },
  {
    source: 'p-xiao-yan',
    target: 'p-xiao-tong',
    type: 'kinship',
    typeLabel: '血缘宗室',
    label: '父子',
    description: '萧统为梁武帝长子，立为皇太子并主编《昭明文选》，531年早逝。'
  },
  {
    source: 'p-xiao-yan',
    target: 'p-chen-qingzhi',
    type: 'minister',
    typeLabel: '君臣辅政',
    label: '君臣北伐',
    description: '梁武帝破格任用侍从出身的陈庆之领七千白袍骑兵北伐，直入洛阳。'
  },
  {
    source: 'p-xiao-yan',
    target: 'p-hou-jing',
    type: 'rival',
    typeLabel: '政敌交锋',
    label: '纳叛招祸',
    description: '梁武帝于547年接纳侯景投降，次年侯景反叛攻陷台城，致武帝饿死。'
  },
  {
    source: 'p-hou-jing',
    target: 'p-wang-sengbian',
    type: 'rival',
    typeLabel: '政敌交锋',
    label: '讨伐剿灭',
    description: '王僧辩受梁元帝命与陈霸先联军东下，552年击溃并平灭侯景。'
  },
  {
    source: 'p-hou-jing',
    target: 'p-chen-baxian',
    type: 'rival',
    typeLabel: '政敌交锋',
    label: '平乱克敌',
    description: '陈霸先自岭南率兵北上，主力破侯景于建康，声威大震。'
  },
  {
    source: 'p-wang-sengbian',
    target: 'p-chen-baxian',
    type: 'rival',
    typeLabel: '政敌交锋',
    label: '战友转政敌',
    description: '二人共平侯景；555年王僧辩迎北齐所立萧渊明，陈霸先夜袭杀王僧辩。'
  },
  {
    source: 'p-chen-baxian',
    target: 'p-chen-qian',
    type: 'kinship',
    typeLabel: '血缘宗室',
    label: '叔侄传位',
    description: '陈霸先559年病逝时唯一子陈昌留长安，遗诏传位于贤侄陈蒨（陈文帝）。'
  },
  {
    source: 'p-chen-qian',
    target: 'p-chen-shubao',
    type: 'kinship',
    typeLabel: '血缘宗室',
    label: '伯侄',
    description: '陈叔宝为陈文帝弟陈宣帝之长子，582年继承南陈帝位。'
  },
  {
    source: 'p-chen-shubao',
    target: 'p-zhang-lihua',
    type: 'marriage',
    typeLabel: '婚姻联姻',
    label: '帝妃专宠',
    description: '陈后主极度宠爱张丽华，置其于膝上共裁国政，亡国时同匿枯井被俘。'
  },

  /* 北魏脉络 */
  {
    source: 'p-tuoba-tao',
    target: 'p-cui-hao',
    type: 'minister',
    typeLabel: '君臣辅政',
    label: '君臣转嫌隙',
    description: '太武帝初倚重崔浩统一北方，450年因“国史狱”诛杀崔浩及其宗族。'
  },
  {
    source: 'p-feng-taihou',
    target: 'p-tuoba-hong-xw',
    type: 'rival',
    typeLabel: '政敌交锋',
    label: '嫡母与继子政争',
    description: '冯太后临朝后与献文帝围绕权柄及宠臣李奕冲突，逼其471年内禅并在476年疑涉其暴崩。'
  },
  {
    source: 'p-feng-taihou',
    target: 'p-yuan-hong',
    type: 'kinship',
    typeLabel: '血缘宗室',
    label: '祖母抚政教化',
    description: '冯太后亲手抚育孝文帝并辅政二十年，先行俸禄、均田、三长制，奠定太和改革基础。'
  },
  {
    source: 'p-tuoba-hong-xw',
    target: 'p-yuan-hong',
    type: 'kinship',
    typeLabel: '血缘宗室',
    label: '父子内禅',
    description: '471年献文帝内禅皇位于年仅四岁的长子拓跋宏（孝文帝）。'
  },
  {
    source: 'p-hu-taihou',
    target: 'p-yuan-xu',
    type: 'rival',
    typeLabel: '政敌交锋',
    label: '母子猜忌鸩杀',
    description: '胡太后长期称制专权，528年因孝明帝密诏尔朱荣清君侧，竟鸩杀亲生儿子。'
  },
  {
    source: 'p-yuan-xu',
    target: 'p-erzhu-rong',
    type: 'minister',
    typeLabel: '君臣辅政',
    label: '密诏入京勤王',
    description: '孝明帝密诏晋阳尔朱荣率兵入洛清君侧，未及入京帝已被毒死，遂成河阴之变由头。'
  },
  {
    source: 'p-hu-taihou',
    target: 'p-erzhu-rong',
    type: 'rival',
    typeLabel: '政敌交锋',
    label: '河阴沉河诛灭',
    description: '528年四月尔朱荣兵入洛阳，将胡太后及幼主元钊沉入黄河。'
  },
  {
    source: 'p-erzhu-rong',
    target: 'p-yuan-ziyou',
    type: 'usurp',
    typeLabel: '挟持篡夺',
    label: '拥立与反杀',
    description: '尔朱荣河阴之变后立元子攸并专擅朝政；530年元子攸伏兵亲手格杀尔朱荣。'
  },
  {
    source: 'p-erzhu-rong',
    target: 'p-gao-huan',
    type: 'minister',
    typeLabel: '君臣辅政',
    label: '幕主与旧部',
    description: '高欢早年归附尔朱荣成为亲信统军，熟知尔朱军虚实，后于531年起兵灭尔朱氏。'
  },
  {
    source: 'p-erzhu-rong',
    target: 'p-hou-jing',
    type: 'minister',
    roleHint: '旧部',
    typeLabel: '君臣辅政',
    label: '部将',
    description: '侯景早年投效尔朱荣麾下，与高欢同出怀朔镇。'
  },
  {
    source: 'p-gao-huan',
    target: 'p-yuan-xiu',
    type: 'usurp',
    typeLabel: '挟持篡夺',
    label: '拥立后决裂',
    description: '高欢532年立孝武帝元修并嫁女为后；534年元修反抗高欢西奔长安，北魏分裂。'
  },
  {
    source: 'p-yuwen-tai',
    target: 'p-yuan-xiu',
    type: 'usurp',
    typeLabel: '挟持篡夺',
    label: '迎奉后鸩杀',
    description: '534年宇文泰迎孝武帝入长安，同年闰十二月因权力及私德矛盾将其鸩杀，另立西魏文帝。'
  },

  /* 东魏 · 北齐脉络 */
  {
    source: 'p-gao-huan',
    target: 'p-lou-zhaojun',
    type: 'marriage',
    typeLabel: '婚姻联姻',
    label: '夫妻创业',
    description: '娄昭君倾囊助寒微高欢起家，生育四位皇帝与两位皇后，是高氏基业贤内助。'
  },
  {
    source: 'p-gao-huan',
    target: 'p-gao-cheng',
    type: 'kinship',
    typeLabel: '血缘宗室',
    label: '父子传霸府',
    description: '547年高欢病逝前托大业于长子高澄，高澄稳住晋阳邺城权柄。'
  },
  {
    source: 'p-gao-huan',
    target: 'p-gao-yang',
    type: 'kinship',
    typeLabel: '血缘宗室',
    label: '父子',
    description: '高洋为高欢次子，550年承父兄之业代东魏建立北齐。'
  },
  {
    source: 'p-gao-huan',
    target: 'p-yuan-shanjian',
    type: 'usurp',
    typeLabel: '挟持篡夺',
    label: '霸府挟天子',
    description: '高欢534年拥立年幼的元善见迁都邺城，建立东魏，总揽朝政。'
  },
  {
    source: 'p-gao-cheng',
    target: 'p-yuan-shanjian',
    type: 'usurp',
    typeLabel: '挟持篡夺',
    label: '权臣逼辱',
    description: '高澄控制东魏期间曾怒殴孝静帝并布置禅代，惜未及受禅即遇刺。'
  },
  {
    source: 'p-gao-yang',
    target: 'p-yuan-shanjian',
    type: 'usurp',
    typeLabel: '挟持篡夺',
    label: '受禅代立后鸩杀',
    description: '550年高洋迫孝静帝禅位建立北齐，551年将其毒杀。'
  },
  {
    source: 'p-gao-cheng',
    target: 'p-gao-changgong',
    type: 'kinship',
    typeLabel: '血缘宗室',
    label: '父子',
    description: '兰陵王高长恭为高澄第四子，高齐宗室第一名将。'
  },
  {
    source: 'p-gao-huan',
    target: 'p-hou-jing',
    type: 'rival',
    typeLabel: '政敌交锋',
    label: '君臣转叛离',
    description: '侯景为高欢镇守河南十余年，高欢临终密嘱高澄防备侯景；547年高欢卒后侯景即叛降梁。'
  },
  {
    source: 'p-gao-huan',
    target: 'p-yuwen-tai',
    type: 'rival',
    typeLabel: '政敌交锋',
    label: '东西魏宿敌争霸',
    description: '二人在沙苑、河桥、邙山、玉璧展开十余年宿命对决，奠定南北朝后期东西并峙。'
  },
  {
    source: 'p-gao-wei',
    target: 'p-hulv-guang',
    type: 'rival',
    typeLabel: '政敌交锋',
    label: '昏主冤杀名将',
    description: '齐后主高纬中韦孝宽反间计兼受祖珽、穆提婆谗言，572年勒杀名将斛律光。'
  },
  {
    source: 'p-gao-wei',
    target: 'p-gao-changgong',
    type: 'rival',
    typeLabel: '政敌交锋',
    label: '猜忌赐死堂兄',
    description: '高纬忌兰陵王高长恭军功盖世，573年遣使赐鸩酒毒杀之。'
  },
  {
    source: 'p-gao-wei',
    target: 'p-lu-lingxuan',
    type: 'minister',
    typeLabel: '君臣辅政',
    label: '乳母专宠乱政',
    description: '陆令萱抚育高纬并尊为女侍中，母子独揽朝政陷害忠良，加速北齐崩溃。'
  },

  /* 西魏 · 北周 · 隋脉络 */
  {
    source: 'p-yuwen-tai',
    target: 'p-su-chuo',
    type: 'minister',
    typeLabel: '君臣辅政',
    label: '心腹智囊',
    description: '宇文泰推行《六条诏书》与计帐户籍改革全倚苏绰擘画，“得苏绰如得天下”。'
  },
  {
    source: 'p-yuwen-tai',
    target: 'p-dugu-xin',
    type: 'minister',
    typeLabel: '君臣辅政',
    label: '同乡柱国战友',
    description: '二人同出武川镇并位列西魏八柱国，共同建构关陇军功贵族集团。'
  },
  {
    source: 'p-yuwen-tai',
    target: 'p-wei-xiaokuan',
    type: 'minister',
    typeLabel: '君臣辅政',
    label: '君臣死守玉璧',
    description: '宇文泰重用韦孝宽镇守玉璧要塞，成功抵御高欢十万大军强攻。'
  },
  {
    source: 'p-yuwen-tai',
    target: 'p-yuwen-hu',
    type: 'kinship',
    typeLabel: '血缘宗室',
    label: '叔侄托孤',
    description: '556年宇文泰病逝时诸子年幼，遂将大政托付于成熟干练的侄儿宇文护。'
  },
  {
    source: 'p-yuwen-tai',
    target: 'p-yuwen-jue',
    type: 'kinship',
    typeLabel: '血缘宗室',
    label: '父子',
    description: '宇文觉为宇文泰嫡长子，557年承父余荫受禅建立北周。'
  },
  {
    source: 'p-yuwen-tai',
    target: 'p-yuwen-yong',
    type: 'kinship',
    typeLabel: '血缘宗室',
    label: '父子',
    description: '宇文邕为宇文泰第四子，最终继承父亲遗志消灭北齐一统北方。'
  },
  {
    source: 'p-yuwen-hu',
    target: 'p-yuwen-jue',
    type: 'usurp',
    typeLabel: '挟持篡夺',
    label: '废杀天王',
    description: '557年宇文觉密谋除宇文护失败，反遭宇文护废黜杀害。'
  },
  {
    source: 'p-yuwen-hu',
    target: 'p-yuwen-yu',
    type: 'usurp',
    typeLabel: '挟持篡夺',
    label: '拥立后鸩杀',
    description: '宇文护立明帝宇文毓，旋因忌其明察干练于560年派人以毒饼鸩杀之。'
  },
  {
    source: 'p-yuwen-hu',
    target: 'p-dugu-xin',
    type: 'rival',
    typeLabel: '政敌交锋',
    label: '逼杀元老柱国',
    description: '557年独孤信涉赵贵反宇文护案，被宇文护逼令在家自尽。'
  },
  {
    source: 'p-yuwen-yu',
    target: 'p-yuwen-yong',
    type: 'kinship',
    typeLabel: '血缘宗室',
    label: '兄终弟及',
    description: '明帝临终口授遗诏，绕过幼子传位于沉稳雄毅的弟弟宇文邕。'
  },
  {
    source: 'p-yuwen-hu',
    target: 'p-yuwen-yong',
    type: 'rival',
    typeLabel: '政敌交锋',
    label: '权臣专横与亲手诛杀',
    description: '宇文邕韬光养晦十二年，572年联合近卫亲手诛杀宇文护夺回皇权。'
  },
  {
    source: 'p-yuwen-yong',
    target: 'p-wei-xiaokuan',
    type: 'minister',
    typeLabel: '君臣辅政',
    label: '反间除斛律光',
    description: '韦孝宽献谣言反间计除掉北齐名将斛律光，助力周武帝东征灭齐。'
  },
  {
    source: 'p-yuwen-yong',
    target: 'p-gao-wei',
    type: 'rival',
    typeLabel: '政敌交锋',
    label: '灭齐之战宿敌',
    description: '576–577年周武帝宇文邕率大军东征攻克晋阳邺城，灭亡北齐俘杀高纬。'
  },
  {
    source: 'p-wei-xiaokuan',
    target: 'p-hulv-guang',
    type: 'rival',
    typeLabel: '政敌交锋',
    label: '反间离间致死',
    description: '韦孝宽作“百升飞上天”童谣传入邺城，离间高纬与斛律光君臣关系。'
  },
  {
    source: 'p-dugu-xin',
    target: 'p-yuwen-yu',
    type: 'marriage',
    typeLabel: '婚姻联姻',
    label: '翁婿',
    description: '独孤信长女为周明帝皇后。'
  },
  {
    source: 'p-dugu-xin',
    target: 'p-dugu-qieluo',
    type: 'kinship',
    typeLabel: '血缘宗室',
    label: '父女',
    description: '独孤伽罗为独孤信第七女，日后成为大隋文献皇后。'
  },
  {
    source: 'p-dugu-xin',
    target: 'p-yang-jian',
    type: 'marriage',
    typeLabel: '婚姻联姻',
    label: '翁婿联姻',
    description: '独孤信赏识关陇才俊杨坚（杨忠之子），将七女独孤伽罗许配于他。'
  },
  {
    source: 'p-yang-jian',
    target: 'p-dugu-qieluo',
    type: 'marriage',
    typeLabel: '婚姻联姻',
    label: '夫妻共创大隋',
    description: '杨坚与独孤伽罗情深意笃、政治同心，共谋代周建隋。'
  },
  {
    source: 'p-yang-jian',
    target: 'p-yang-lihua',
    type: 'kinship',
    typeLabel: '血缘宗室',
    label: '父女',
    description: '杨丽华为杨坚长女，嫁予周武帝长子宇文赟为北周皇后。'
  },
  {
    source: 'p-yuwen-yong',
    target: 'p-yang-jian',
    type: 'marriage',
    typeLabel: '婚姻联姻',
    label: '皇室亲家/君臣',
    description: '周武帝为太子宇文赟娶杨坚长女杨丽华，使杨坚晋升北周最重要外戚。'
  },
  {
    source: 'p-yang-jian',
    target: 'p-wei-xiaokuan',
    type: 'minister',
    typeLabel: '君臣辅政',
    label: '平定尉迟迥',
    description: '580年杨坚辅政遇相州尉迟迥起兵反对，倚重老将韦孝宽东征平乱奠定建隋胜局。'
  },
  {
    source: 'p-yang-jian',
    target: 'p-chen-shubao',
    type: 'rival',
    typeLabel: '政敌交锋',
    label: '灭陈一统',
    description: '589年隋文帝杨坚遣军渡江破建康俘陈叔宝，正式终结南北朝。'
  }
];
