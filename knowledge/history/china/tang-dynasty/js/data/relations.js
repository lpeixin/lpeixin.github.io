(function (global) {
  'use strict';

  const TangData = (global.TangData = global.TangData || {});

  /**
   * 人物类别元数据（与图例及配色一致）
   */
  TangData.FIGURE_CATEGORIES = {
    emperor: { id: 'emperor', label: '皇帝', color: '#C88A2E', stroke: '#92400E' },
    consort: { id: 'consort', label: '后妃与公主', color: '#9D174D', stroke: '#831843' },
    minister: { id: 'minister', label: '名臣名将', color: '#1E3A5F', stroke: '#0F172A' },
    eunuch_rebel: { id: 'eunuch_rebel', label: '权宦与叛将', color: '#B91C1C', stroke: '#7F1D1D' },
    literati: { id: 'literati', label: '文人代表', color: '#0F766E', stroke: '#134E4A' }
  };

  /**
   * 核心人物节点（力导向图谱）
   */
  TangData.FIGURE_NODES = [
    // --- 皇帝 (22位全收录) ---
    { id: 'gaozu', name: '李渊 (高祖)', category: 'emperor', period: 'early', emperorId: 'gaozu', importance: 10, years: '566–635', bio: '唐朝开国皇帝，晋阳起兵建唐，确立武德律与唐初三省六部、租庸调等基本制度。' },
    { id: 'taizong', name: '李世民 (太宗)', category: 'emperor', period: 'early', emperorId: 'taizong', importance: 12, years: '598–649', bio: '玄武门之变继位，开创贞观之治，灭东突厥，受尊四夷“天可汗”。' },
    { id: 'gaozong', name: '李治 (高宗)', category: 'emperor', period: 'early', emperorId: 'gaozong', importance: 10, years: '628–683', bio: '永徽之治推唐版图至巅峰，废王立武打破关陇门阀，后期与武则天二圣临朝。' },
    { id: 'zhongzong', name: '李显 (中宗)', category: 'emperor', period: 'early', emperorId: 'zhongzong', importance: 8, years: '656–710', bio: '两度即位：684年被武则天废黜，705年神龙政变复唐，后疑遭韦后毒杀。' },
    { id: 'ruizong', name: '李旦 (睿宗)', category: 'emperor', period: 'early', emperorId: 'ruizong', importance: 8, years: '662–716', bio: '两度即位两让天下：690年禅位武周，710年复辟，712年主动传位李隆基。' },
    { id: 'wuzetian', name: '武则天 (圣神皇帝)', category: 'emperor', period: 'early', emperorId: 'wuzetian', importance: 12, years: '624–705', bio: '中国唯一正统女皇，690年改唐为周，首创殿试与武举，承前启后“政启开元”。' },
    { id: 'shangdi', name: '李重茂 (殇帝)', category: 'emperor', period: 'early', emperorId: 'shangdi', importance: 5, years: '695–714', bio: '中宗庶子，710年韦后立为傀儡少帝仅十七日，唐隆政变后逊位睿宗。' },
    { id: 'xuanzong', name: '李隆基 (玄宗)', category: 'emperor', period: 'high', emperorId: 'xuanzong', importance: 12, years: '685–762', bio: '平定内乱缔造开元盛世巅峰；天宝年间怠政宠妃引发安史之乱，马嵬坡后退位。' },
    { id: 'suzong', name: '李亨 (肃宗)', category: 'emperor', period: 'mid', emperorId: 'suzong', importance: 9, years: '711–762', bio: '756年灵武即位领导平叛收复两京，却首开重用宦官典禁军先例。' },
    { id: 'daizong', name: '李豫 (代宗)', category: 'emperor', period: 'mid', emperorId: 'daizong', importance: 8, years: '727–779', bio: '763年平定安史之乱，诛杀权宦李辅国、鱼朝恩，然姑息河朔三镇藩镇割据。' },
    { id: 'dezong', name: '李适 (德宗)', category: 'emperor', period: 'mid', emperorId: 'dezong', importance: 9, years: '742–805', bio: '推行两税法改革税制，建中削藩失败引发泾原兵变，此后专任神策宦官。' },
    { id: 'shunzong', name: '李诵 (顺宗)', category: 'emperor', period: 'mid', emperorId: 'shunzong', importance: 7, years: '761–806', bio: '带病重用王叔文等推行“永贞革新”抑宦官罢宫市，八月后被迫内禅退位。' },
    { id: 'xianzong', name: '李纯 (宪宗)', category: 'emperor', period: 'mid', emperorId: 'xianzong', importance: 10, years: '778–820', bio: '重用裴度、李愬平定淮西与诸镇，实现“元和中兴”，晚年遭宦官弑杀。' },
    { id: 'muzong', name: '李恒 (穆宗)', category: 'emperor', period: 'late', emperorId: 'muzong', importance: 6, years: '795–824', bio: '听信销兵愚策致河朔再失，与吐蕃“长庆会盟”，廿九岁服丹崩逝。' },
    { id: 'jingzong', name: '李湛 (敬宗)', category: 'emperor', period: 'late', emperorId: 'jingzong', importance: 5, years: '809–827', bio: '荒耽游猎击鞠，十八岁遭宦官刘克明弑杀于寝殿。' },
    { id: 'wenzong', name: '李昂 (文宗)', category: 'emperor', period: 'late', emperorId: 'wenzong', importance: 8, years: '809–840', bio: '感叹“去河北贼易，去朝中朋党难”，发动甘露之变诛宦官惨败遭软禁。' },
    { id: 'wuzong', name: '李炎 (武宗)', category: 'emperor', period: 'late', emperorId: 'wuzong', importance: 8, years: '814–846', bio: '专任李德裕成就“会昌中兴”，破回鹘、平泽潞、推行会昌灭佛。' },
    { id: 'xuanzong_late', name: '李忱 (宣宗)', category: 'emperor', period: 'late', emperorId: 'xuanzong_late', importance: 9, years: '810–859', bio: '装痴三十年由皇太叔登基，开创“大中之治”收复河湟，史誉“小太宗”。' },
    { id: 'yizong', name: '李漼 (懿宗)', category: 'emperor', period: 'late', emperorId: 'yizong', importance: 6, years: '833–873', bio: '奢靡佞佛（迎法门寺佛骨），苛政激起庞勋起义，耗尽大中家底。' },
    { id: 'xizong', name: '李儇 (僖宗)', category: 'emperor', period: 'late', emperorId: 'xizong', importance: 7, years: '862–888', bio: '任田令孜掌权，黄巢破长安后西逃成都，唐室威严荡然无存。' },
    { id: 'zhaozong', name: '李晔 (昭宗)', category: 'emperor', period: 'late', emperorId: 'zhaozong', importance: 8, years: '867–904', bio: '借朱温尽诛百年宦官，反沦朱温掌中傀儡，迁都洛阳后遇弑。' },
    { id: 'aidi', name: '李柷 (哀帝)', category: 'emperor', period: 'late', emperorId: 'aidi', importance: 6, years: '892–908', bio: '白马驿之祸后于907年被迫禅位于朱温，大唐二百八十九年国祚终结。' },

    // --- 后妃与公主 ---
    { id: 'dou_huanghou', name: '太穆窦皇后', category: 'consort', period: 'early', importance: 6, years: '569–613', bio: '李渊正妻，李建成、李世民、平阳昭公主生母，极具政治眼光。' },
    { id: 'zhangsun_huanghou', name: '长孙皇后', category: 'consort', period: 'early', importance: 9, years: '601–636', bio: '太宗贤后，长孙无忌之妹，高宗生母，屡次保全魏征等忠直名臣，谥文德。' },
    { id: 'pingyang', name: '平阳昭公主', category: 'consort', period: 'early', importance: 7, years: '?–623', bio: '李渊三女，自组“娘子军”助父兄定关中，中国史上首位以军礼举殡的公主。' },
    { id: 'wei_huanghou', name: '韦皇后', category: 'consort', period: 'early', importance: 8, years: '?–710', bio: '中宗皇后，复辟后专权乱政、效法武则天，唐隆政变中被李隆基斩杀。' },
    { id: 'anle_princess', name: '安乐公主', category: 'consort', period: 'early', importance: 6, years: '684–710', bio: '中宗与韦后幼女，求为“皇太女”不成且大卖官爵，死于唐隆政变。' },
    { id: 'taiping_princess', name: '太平公主', category: 'consort', period: 'early', importance: 9, years: '665–713', bio: '高宗与武则天幼女，参与神龙、唐隆两度政变，713年与侄李隆基斗败赐死。' },
    { id: 'shangguan_waner', name: '上官婉儿', category: 'consort', period: 'early', importance: 8, years: '664–710', bio: '“巾帼宰相”，掌武周与中宗两朝制诰文辞，引领初唐诗坛风气，死于唐隆政变。' },
    { id: 'yang_guifei', name: '杨贵妃 (杨玉环)', category: 'consort', period: 'high', importance: 10, years: '719–756', bio: '玄宗宠妃，“三千宠爱在一身”，安史之乱爆发后于马嵬坡被禁军逼令赐死。' },
    { id: 'zhang_huanghou_su', name: '张皇后 (肃宗)', category: 'consort', period: 'mid', importance: 5, years: '?–762', bio: '肃宗皇后，曾佐平灵武危局，后因与李辅国争权被杀。' },
    { id: 'shen_huanghou', name: '睿真沈皇后', category: 'consort', period: 'mid', importance: 5, years: '生卒不详', bio: '代宗之妃、德宗生母，安史乱中流离失踪，德宗终生遣使寻母未果。' },
    { id: 'guo_huanghou', name: '懿安郭皇后', category: 'consort', period: 'late', importance: 6, years: '778–848', bio: '郭子仪孙女、宪宗贵妃、穆宗生母，历七朝太皇太后之尊。' },
    { id: 'he_huanghou', name: '积善何皇后', category: 'consort', period: 'late', importance: 5, years: '?–906', bio: '昭宗皇后、哀帝生母，昭宗遇弑后苦撑残局，仍被朱温借故杀害。' },

    // --- 名臣名将与皇子 ---
    { id: 'li_jiancheng', name: '太子李建成', category: 'minister', period: 'early', importance: 8, years: '589–626', bio: '高祖长子、原皇太子，与弟李世民争储，626年于玄武门被射杀。' },
    { id: 'li_chengqian', name: '太子李承乾', category: 'minister', period: 'early', importance: 6, years: '619–645', bio: '太宗嫡长子，因谋反案被废黜流放，由九弟李治继立。' },
    { id: 'li_chengqi', name: '让皇帝李成器', category: 'minister', period: 'early', importance: 6, years: '679–742', bio: '睿宗长子，710年主动礼让太子之位于有功的三弟李隆基，终生兄弟和睦。' },
    { id: 'pei_ji', name: '裴寂', category: 'minister', period: 'early', importance: 6, years: '570–629', bio: '晋阳宫副监，策动并鼎力支持李渊太原起兵的首功宰相。' },
    { id: 'li_jing', name: '李靖', category: 'minister', period: 'early', importance: 9, years: '571–649', bio: '大唐军神，平萧铣、灭东突厥、破吐谷浑，著有《唐太宗李卫公问对》。' },
    { id: 'fang_xuanling', name: '房玄龄', category: 'minister', period: 'early', importance: 10, years: '579–648', bio: '太宗首辅名相，“房谋杜断”之首，执政二十余年总领贞观制度建设。' },
    { id: 'wei_zheng', name: '魏征', category: 'minister', period: 'early', importance: 10, years: '580–643', bio: '原太子洗马，太宗朝直谏之臣代表，陈谏两百余事，被太宗誉为“明镜”。' },
    { id: 'zhangsun_wuji', name: '长孙无忌', category: 'minister', period: 'early', importance: 9, years: '594–659', bio: '太宗大舅子、凌烟阁第一功臣，主纂《唐律疏议》，因反对立武则天遭流放自缢。' },
    { id: 'xue_rengui', name: '薛仁贵', category: 'minister', period: 'early', importance: 8, years: '614–683', bio: '初唐名将，“三箭定天山”，平定高句丽并大破突厥，威震漠北。' },
    { id: 'di_renjie', name: '狄仁杰', category: 'minister', period: 'early', importance: 10, years: '630–700', bio: '武周名相，刚正断案并力劝武则天还政庐陵王李显，举荐张柬之、姚崇等栋梁。' },
    { id: 'zhang_jianzhi', name: '张柬之', category: 'minister', period: 'early', importance: 8, years: '625–706', bio: '狄仁杰所荐名臣，80岁高龄领衔705年“神龙政变”复唐社稷，封汉阳王。' },
    { id: 'yao_chong', name: '姚崇', category: 'minister', period: 'high', importance: 9, years: '651–721', bio: '历仕武周、睿宗、玄宗三朝，“救时宰相”，十事要说开启开元盛世。' },
    { id: 'song_jing', name: '宋璟', category: 'minister', period: 'high', importance: 9, years: '663–737', bio: '继姚崇之后任相，刑赏无私、刚正清廉，合称“姚宋”。' },
    { id: 'zhang_jiuling', name: '张九龄', category: 'minister', period: 'high', importance: 9, years: '678–740', bio: '开元末最后一位贤相，力劝玄宗诛杀“必反”的安禄山，著“海上生明月”。' },
    { id: 'guo_ziyi', name: '郭子仪', category: 'minister', period: 'mid', importance: 11, years: '697–781', bio: '中兴名将，“再造王室”，平定安史之乱并单骑退回纥，功高盖世而得善终。' },
    { id: 'li_mi', name: '李泌', category: 'minister', period: 'mid', importance: 8, years: '722–789', bio: '奇谋宰相，辅佐肃宗、代宗、德宗三朝，提出结回纥连南诏遏吐蕃大战略。' },
    { id: 'liu_yan', name: '刘晏', category: 'minister', period: 'mid', importance: 8, years: '716–780', bio: '中唐理财大师，改革漕运与常平盐法，在战乱废墟上重建唐朝财政命脉。' },
    { id: 'yang_yan', name: '杨炎', category: 'minister', period: 'mid', importance: 8, years: '727–781', bio: '德宗宰相，780年创制“两税法”，完成中国古代赋税从人头税向财产税的转型。' },
    { id: 'lu_zhi', name: '陆贽', category: 'minister', period: 'mid', importance: 8, years: '754–805', bio: '“内相”翰林学士出身，奉天之难中代德宗起草感人肺腑的《罪己诏》。' },
    { id: 'li_sheng', name: '李晟', category: 'minister', period: 'mid', importance: 7, years: '727–793', bio: '泾原兵变后孤军护京，收复长安击灭朱泚，与郭子仪齐名。' },
    { id: 'wang_shuwen', name: '王叔文', category: 'minister', period: 'mid', importance: 8, years: '753–806', bio: '顺宗朝“永贞革新”核心，图谋夺回神策军权并罢除宫市，败后赐死。' },
    { id: 'pei_du', name: '裴度', category: 'minister', period: 'mid', importance: 9, years: '765–839', bio: '宪宗朝名相，遇刺不退督战淮西平定吴元济，促成“元和中兴”，德望冠绝四朝。' },
    { id: 'li_su', name: '李愬', category: 'minister', period: 'mid', importance: 8, years: '773–821', bio: '李晟之子，817年“雪夜入蔡州”活捉淮西吴元济，写就古代奇袭经典。' },
    { id: 'li_deyu', name: '李德裕', category: 'minister', period: 'late', importance: 10, years: '787–850', bio: '牛李党争“李党”领袖、武宗朝贤相，运筹千里成就“会昌中兴”，宣宗朝被贬崖州。' },
    { id: 'niu_sengru', name: '牛僧孺', category: 'minister', period: 'late', importance: 8, years: '779–848', bio: '“牛党”领袖，以进士科起家对抗世族，与李德裕缠斗数十年。' },
    { id: 'zhang_yichao', name: '张议潮', category: 'minister', period: 'late', importance: 8, years: '799–872', bio: '敦煌豪杰，趁吐蕃内乱率众起义收复河西十一州归唐，创建沙州归义军。' },
    { id: 'linghu_tao', name: '令狐绹', category: 'minister', period: 'late', importance: 6, years: '795–872', bio: '宣宗朝牛党宰相，大中之治重要执政大臣。' },
    { id: 'lu_yan_prime', name: '路岩', category: 'minister', period: 'late', importance: 5, years: '829–874', bio: '懿宗朝权相，贪贿弄权，加剧咸通朝政腐败。' },
    { id: 'li_keyong', name: '李克用', category: 'minister', period: 'late', importance: 9, years: '856–908', bio: '沙陀名将，“独眼龙”，助唐平定黄巢立第一功，与朱温争霸终生。' },
    { id: 'cui_yin', name: '崔胤', category: 'minister', period: 'late', importance: 7, years: '854–904', bio: '昭宗朝宰相，痛恨宦官专权而密召朱温入关杀尽内侍，反被朱温所杀。' },
    { id: 'pei_shu', name: '裴枢', category: 'minister', period: 'late', importance: 6, years: '841–905', bio: '唐末清流宰相，拒绝依附朱温，于905年白马驿之祸遇害投尸黄河。' },

    // --- 权宦与叛将 ---
    { id: 'wu_sansi', name: '武三思', category: 'eunuch_rebel', period: 'early', importance: 7, years: '?–707', bio: '武则天侄子，神龙政变后勾结韦后反攻倒算害死五王，终被太子李重俊所杀。' },
    { id: 'gao_lishi', name: '高力士', category: 'eunuch_rebel', period: 'high', importance: 8, years: '684–762', bio: '玄宗最信赖之心腹内侍，“千古贤宦”之首，伴玄宗历开元盛世与马嵬流离。' },
    { id: 'an_lushan', name: '安禄山', category: 'eunuch_rebel', period: 'high', importance: 10, years: '703–757', bio: '胡人三镇节度使，755年发动安史之乱攻陷两京，将盛唐拖入血火深渊。' },
    { id: 'li_fuguo', name: '李辅国', category: 'eunuch_rebel', period: 'mid', importance: 7, years: '704–762', bio: '唐代第一位握有兵权并擅立天子（代宗）的权宦，762年被代宗遣侠客刺杀。' },
    { id: 'yu_chaoen', name: '鱼朝恩', category: 'eunuch_rebel', period: 'mid', importance: 7, years: '722–770', bio: '自肃宗朝起以观军容使节制诸将，总领神策军，终被代宗缢杀。' },
    { id: 'wang_shoucheng', name: '王守澄', category: 'eunuch_rebel', period: 'late', importance: 7, years: '?–835', bio: '参与弑宪宗、立穆宗与文宗，跋扈十余年，甘露之变前夕被文宗赐鸩杀。' },
    { id: 'qiu_shiliang', name: '仇士良', category: 'eunuch_rebel', period: 'late', importance: 9, years: '781–843', bio: '左神策军中尉，835年甘露之变血洗朝臣，临终传“天子不可令闲”固宠秘诀。' },
    { id: 'tian_lingzi', name: '田令孜', category: 'eunuch_rebel', period: 'late', importance: 7, years: '?–893', bio: '僖宗贴身权宦，尊为“阿父”，乱政招致黄巢破京并挟帝西逃蜀中。' },
    { id: 'huang_chao', name: '黄巢', category: 'eunuch_rebel', period: 'late', importance: 10, years: '820–884', bio: '落第士子出身，875年举兵横扫南北破长安建大齐，从根本上摧毁唐廷统治基础。' },
    { id: 'zhu_wen', name: '朱温 (朱全忠)', category: 'eunuch_rebel', period: 'late', importance: 11, years: '852–912', bio: '原黄巢降将，获赐名“全忠”，终灭宦官、屠白马驿、弑昭宗、907年篡唐建后梁。' },

    // --- 文人代表 ---
    { id: 'li_bai', name: '李白', category: 'literati', period: 'high', importance: 10, years: '701–762', bio: '“诗仙”，玄宗朝翰林供奉，盛唐浪漫气象化身，与杜甫并称“李杜”。' },
    { id: 'du_fu', name: '杜甫', category: 'literati', period: 'high', importance: 10, years: '712–770', bio: '“诗圣”，亲历开元至安史巨变，以“三吏三别”写尽时代血泪的史诗巨匠。' },
    { id: 'han_yu', name: '韩愈', category: 'literati', period: 'mid', importance: 9, years: '768–824', bio: '古文运动领袖，随裴度平淮西作《平淮西碑》，《论佛骨表》直谏宪宗被贬潮州。' },
    { id: 'bai_juyi', name: '白居易', category: 'literati', period: 'mid', importance: 9, years: '772–846', bio: '新乐府运动旗手，《长恨歌》《琵琶行》传诵天下，讽喻时政与牛党交厚。' },
    { id: 'liu_zongyuan', name: '柳宗元', category: 'literati', period: 'mid', importance: 8, years: '773–819', bio: '永贞革新干将，“二王八司马”被贬永州、柳州，古文大家与山水游记宗师。' },
    { id: 'liu_yuxi', name: '刘禹锡', category: 'literati', period: 'mid', importance: 8, years: '772–842', bio: '“诗豪”，永贞革新核心成员，二十三年贬谪仍吟“沉舟侧畔千帆过”。' },
    { id: 'du_mu', name: '杜牧', category: 'literati', period: 'late', importance: 8, years: '803–852', bio: '“小杜”，《阿房宫赋》《泊秦淮》警世忧时，曾为牛僧孺幕僚却深赏李德裕兵谋。' },
    { id: 'li_shangyin', name: '李商隐', category: 'literati', period: 'late', importance: 8, years: '813–858', bio: '晚唐唯美派大师，因牛党出身受李党王茂元器重而终生夹缝沉沦，感慨甘露之变。' }
  ];

  /**
   * 人物关系连线
   */
  TangData.FIGURE_LINKS = [
    // 初唐与武周
    { source: 'gaozu', target: 'dou_huanghou', type: '夫妻', detail: '太原起兵前奠定家业之贤内助' },
    { source: 'gaozu', target: 'taizong', type: '父子', detail: '次子李世民，玄武门之变后高祖禅位' },
    { source: 'gaozu', target: 'li_jiancheng', type: '父子', detail: '长子与原太子，高祖初意维持储位' },
    { source: 'gaozu', target: 'pingyang', type: '父女', detail: '平阳昭公主举娘子军响应太原起兵' },
    { source: 'gaozu', target: 'pei_ji', type: '君臣', detail: '裴寂密助李渊晋阳举事，任唐初宰相' },
    { source: 'taizong', target: 'li_jiancheng', type: '政变对手', detail: '626年玄武门之变兄弟相残，世民射杀建成' },
    { source: 'taizong', target: 'zhangsun_huanghou', type: '夫妻', detail: '相敬如宾，贞观贤后，每为臣下劝谏息怒' },
    { source: 'taizong', target: 'zhangsun_wuji', type: '君臣/外戚', detail: '布衣密友兼大舅子，玄武门首席谋主' },
    { source: 'taizong', target: 'fang_xuanling', type: '君臣', detail: '“房谋杜断”，贞观治国总设计师' },
    { source: 'taizong', target: 'wei_zheng', type: '君臣', detail: '原东宫旧臣，直谏二百余事成贞观名镜' },
    { source: 'taizong', target: 'li_jing', type: '君臣', detail: '统兵灭东突厥、破吐谷浑，大唐军神' },
    { source: 'taizong', target: 'li_chengqian', type: '父子', detail: '嫡长子废太子，谋反被废' },
    { source: 'taizong', target: 'gaozong', type: '父子', detail: '第九子李治于储位之争后受立继统' },
    { source: 'taizong', target: 'wuzetian', type: '君臣/后妃', detail: '武氏十四岁入太宗宫为才人，赐号“武媚”' },
    { source: 'gaozong', target: 'zhangsun_wuji', type: '君臣/舅甥', detail: '初年辅政，后因反对废王立武遭放逐死' },
    { source: 'gaozong', target: 'wuzetian', type: '夫妻/二圣', detail: '废王立武后并称“二圣”，共理天下军政' },
    { source: 'gaozong', target: 'xue_rengui', type: '君臣', detail: '高宗破格拔擢名将，三箭定天山灭高句丽' },
    { source: 'gaozong', target: 'zhongzong', type: '父子', detail: '高宗第七子，683年遗诏继位' },
    { source: 'gaozong', target: 'ruizong', type: '父子', detail: '高宗第八子' },
    { source: 'gaozong', target: 'taiping_princess', type: '父女', detail: '掌上明珠，政治手腕肖似其母' },
    { source: 'wuzetian', target: 'zhongzong', type: '母子/废立', detail: '684年废为庐陵王，705年终迎其复唐' },
    { source: 'wuzetian', target: 'ruizong', type: '母子/禅让', detail: '684年立为帝，690年受李旦让位建武周' },
    { source: 'wuzetian', target: 'taiping_princess', type: '母女', detail: '极度宠爱且政见相通之小女' },
    { source: 'wuzetian', target: 'di_renjie', type: '君臣', detail: '称“国老”而不名，狄仁杰劝其还政李唐' },
    { source: 'wuzetian', target: 'zhang_jianzhi', type: '政变对手', detail: '狄仁杰临终所荐，705年发动神龙政变逼其退位' },
    { source: 'wuzetian', target: 'shangguan_waner', type: '君臣', detail: '贴身内舍人，代草诏诰权势熏灼' },
    { source: 'wuzetian', target: 'wu_sansi', type: '姑侄', detail: '武氏宗族代表，曾谋夺皇嗣未成' },
    { source: 'zhongzong', target: 'wei_huanghou', type: '夫妻', detail: '房州患难夫妻，复辟后韦后独擅朝政' },
    { source: 'zhongzong', target: 'anle_princess', type: '父女', detail: '极其溺爱，纵其求立“皇太女”' },
    { source: 'zhongzong', target: 'shangdi', type: '父子', detail: '中宗庶幼子，暴崩后被韦后推上傀儡帝位' },
    { source: 'zhongzong', target: 'zhang_jianzhi', type: '君臣', detail: '拥戴复辟首功，却任由武三思害死五王' },
    { source: 'wei_huanghou', target: 'wu_sansi', type: '同盟', detail: '景龙年间联手把持朝政剪除复唐功臣' },
    { source: 'wei_huanghou', target: 'shangguan_waner', type: '君臣/盟友', detail: '共居中宗政局中枢，皆亡于唐隆政变' },
    { source: 'ruizong', target: 'li_chengqi', type: '父子', detail: '长子李成器主动让储于三弟李隆基' },
    { source: 'ruizong', target: 'xuanzong', type: '父子', detail: '710年合力诛韦后，712年睿宗禅位玄宗' },
    { source: 'ruizong', target: 'taiping_princess', type: '兄妹', detail: '景云年间睿宗居中平衡兄妹与太子冲突' },
    { source: 'taiping_princess', target: 'xuanzong', type: '政变对手', detail: '先联手发动唐隆政变，713年先天政变反目对决' },
    { source: 'shangdi', target: 'wei_huanghou', type: '拥立', detail: '立为傀儡少帝十七日' },

    // 盛唐
    { source: 'xuanzong', target: 'yao_chong', type: '君臣', detail: '开元初相，十事要说奠定盛世格局' },
    { source: 'xuanzong', target: 'song_jing', type: '君臣', detail: '继姚崇任相，“姚宋”齐名整肃纲纪' },
    { source: 'xuanzong', target: 'zhang_jiuling', type: '君臣', detail: '开元最后贤相，曾识破安禄山反相' },
    { source: 'xuanzong', target: 'gao_lishi', type: '君臣', detail: '相伴四十余载，“力士上直，吾寝乃安”' },
    { source: 'xuanzong', target: 'yang_guifei', type: '夫妻/宠妃', detail: '天宝宠极专房，终因马嵬兵变忍痛赐死' },
    { source: 'xuanzong', target: 'an_lushan', type: '君臣/叛变', detail: '玄宗恩宠兼领三镇，755年反叛摧毁盛唐' },
    { source: 'xuanzong', target: 'li_bai', type: '君臣', detail: '召为翰林待诏，赋《清平调》助兴沉香亭' },
    { source: 'xuanzong', target: 'suzong', type: '父子', detail: '马嵬分道后李亨灵武自即，玄宗无奈认可' },
    { source: 'li_bai', target: 'du_fu', type: '诗友', detail: '洛阳相遇结下千年情谊，盛唐诗坛双璧' },
    { source: 'li_bai', target: 'gao_lishi', type: '政敌', detail: '“力士脱靴”传闻结怨，致李白遭谗离京' },
    { source: 'an_lushan', target: 'yang_guifei', type: '母子(养)', detail: '禄山认贵妃为养母出入禁中，后成反唐口实' },

    // 中唐
    { source: 'suzong', target: 'zhang_huanghou_su', type: '夫妻', detail: '患难共赴灵武，末年因权争被李辅国杀害' },
    { source: 'suzong', target: 'li_fuguo', type: '君臣', detail: '倚重掌禁军，终受制于其手惊崩' },
    { source: 'suzong', target: 'yu_chaoen', type: '君臣', detail: '破格任观军容使监军，开宦官统兵之弊' },
    { source: 'suzong', target: 'guo_ziyi', type: '君臣', detail: '平叛主力统帅，收复长安与洛阳' },
    { source: 'suzong', target: 'li_mi', type: '君臣', detail: '白衣山人布衣参谋，定灵武平叛大计' },
    { source: 'suzong', target: 'daizong', type: '父子', detail: '广平王任天下兵马元帅收复两京继位' },
    { source: 'daizong', target: 'guo_ziyi', type: '君臣', detail: '重用郭子仪再克京师并单骑退回纥' },
    { source: 'daizong', target: 'liu_yan', type: '君臣', detail: '总揽盐铁漕运，稳定大历财政' },
    { source: 'daizong', target: 'li_fuguo', type: '拥立/诛杀', detail: '辅国弑张后拥立代宗，旋被代宗暗杀' },
    { source: 'daizong', target: 'yu_chaoen', type: '君臣/诛杀', detail: '因鱼朝恩专横不可制，770年密谋缢杀' },
    { source: 'daizong', target: 'shen_huanghou', type: '夫妻', detail: '安史乱中散失，一生虚悬中宫待寻' },
    { source: 'daizong', target: 'dezong', type: '父子', detail: '779年正常传位' },
    { source: 'dezong', target: 'yang_yan', type: '君臣', detail: '创制两税法，后因与卢杞倾轧遇害' },
    { source: 'dezong', target: 'lu_zhi', type: '君臣', detail: '奉天随驾起草《罪己诏》，后遭贬斥' },
    { source: 'dezong', target: 'li_mi', type: '君臣', detail: '贞元年间拜相，调和君臣并定西结南诏策' },
    { source: 'dezong', target: 'li_sheng', type: '君臣', detail: '收复长安击败朱泚，再造皇室' },
    { source: 'dezong', target: 'shunzong', type: '父子', detail: '长子李诵居东宫二十六年继位' },
    { source: 'shunzong', target: 'wang_shuwen', type: '君臣', detail: '东宫旧属，携手推行永贞革新' },
    { source: 'shunzong', target: 'xianzong', type: '父子/内禅', detail: '迫于俱文珍等逼宫内禅传位长子李纯' },
    { source: 'wang_shuwen', target: 'liu_zongyuan', type: '同盟', detail: '永贞革新核心干将，“二王八司马”' },
    { source: 'wang_shuwen', target: 'liu_yuxi', type: '同盟', detail: '永贞革新锐意改革派' },
    { source: 'liu_zongyuan', target: 'liu_yuxi', type: '诗友/同盟', detail: '同遭长期贬谪的“刘柳”，文章诗名并重' },
    { source: 'xianzong', target: 'pei_du', type: '君臣', detail: '君臣一心平定淮西，成就“元和中兴”' },
    { source: 'xianzong', target: 'li_su', type: '君臣', detail: '雪夜入蔡州擒吴元济，打破藩镇不可胜神话' },
    { source: 'xianzong', target: 'han_yu', type: '君臣', detail: '韩愈随裴度平淮西，后因谏迎佛骨被贬' },
    { source: 'xianzong', target: 'guo_huanghou', type: '夫妻', detail: '郭子仪孙女，穆宗生母' },
    { source: 'xianzong', target: 'muzong', type: '父子', detail: '宦官陈弘志、王守澄弑宪宗后立李恒' },
    { source: 'xianzong', target: 'xuanzong_late', type: '父子', detail: '宪宗第十三子，后于846年以皇太叔登基' },
    { source: 'han_yu', target: 'liu_zongyuan', type: '诗友/文坛', detail: '并称“韩柳”，共同倡导中唐古文运动' },
    { source: 'han_yu', target: 'bai_juyi', type: '文坛', detail: '中唐文坛两座高峰（古文与新乐府）' },

    // 晚唐
    { source: 'muzong', target: 'wang_shoucheng', type: '拥立', detail: '王守澄矫诏拥立，掌禁军兵权' },
    { source: 'muzong', target: 'jingzong', type: '父子', detail: '长子继位，游猎荒政' },
    { source: 'muzong', target: 'wenzong', type: '父子', detail: '次子李昂' },
    { source: 'muzong', target: 'wuzong', type: '父子', detail: '五子李炎' },
    { source: 'jingzong', target: 'wang_shoucheng', type: '君臣', detail: '敬宗遇弑后王守澄另立文宗' },
    { source: 'wenzong', target: 'wang_shoucheng', type: '政变对手', detail: '文宗最终赐鸩杀王守澄以除内患' },
    { source: 'wenzong', target: 'qiu_shiliang', type: '政变对手', detail: '835年甘露之变，仇士良血洗朝官软禁文宗' },
    { source: 'wenzong', target: 'li_deyu', type: '君臣', detail: '大和年间欲用李德裕抑牛党，然旋即受排挤' },
    { source: 'wenzong', target: 'niu_sengru', type: '君臣', detail: '牛李党争核心大臣，维州事件争执不下' },
    { source: 'li_deyu', target: 'niu_sengru', type: '党争', detail: '牛李党争四十年两派核心，门第与科举路线对立' },
    { source: 'niu_sengru', target: 'bai_juyi', type: '同盟/诗友', detail: '白居易倾向牛党，晚年洛阳与牛僧孺交游' },
    { source: 'niu_sengru', target: 'du_mu', type: '幕主/故交', detail: '杜牧早年为牛僧孺淮南幕僚，受其知遇' },
    { source: 'li_deyu', target: 'li_shangyin', type: '党争牵连', detail: '李商隐娶李党王茂元女而遭牛党长年排斥' },
    { source: 'wuzong', target: 'qiu_shiliang', type: '政变对手', detail: '仇士良矫诏立之，却被武宗联合李德裕架空逼退' },
    { source: 'wuzong', target: 'li_deyu', type: '君臣', detail: '言听计从，破回鹘、平泽潞、灭佛，创“会昌中兴”' },
    { source: 'xuanzong_late', target: 'li_deyu', type: '君臣/贬逐', detail: '即位当日即罢逐李德裕，牛李党争终结' },
    { source: 'xuanzong_late', target: 'linghu_tao', type: '君臣', detail: '任用牛党令狐绹辅理大中之治' },
    { source: 'xuanzong_late', target: 'zhang_yichao', type: '君臣', detail: '嘉奖张议潮收复河西十一州，授归义军节度使' },
    { source: 'xuanzong_late', target: 'yizong', type: '父子', detail: '859年长子李漼继位' },
    { source: 'yizong', target: 'lu_yan_prime', type: '君臣', detail: '纵容路岩贪腐专政' },
    { source: 'yizong', target: 'xizong', type: '父子', detail: '五子李儇十二岁由宦官拥立' },
    { source: 'yizong', target: 'zhaozong', type: '父子', detail: '七子李晔' },
    { source: 'xizong', target: 'tian_lingzi', type: '君臣/拥立', detail: '尊称“阿父”，政务尽委之，致两度西逃' },
    { source: 'xizong', target: 'huang_chao', type: '敌对', detail: '黄巢大起义攻破长安，僖宗出奔成都' },
    { source: 'xizong', target: 'li_keyong', type: '君臣', detail: '借沙陀军入关勤王破黄巢，封河东节度使' },
    { source: 'xizong', target: 'zhu_wen', type: '君臣/招降', detail: '朱温降唐赐名“全忠”，封宣武节度使崛起中原' },
    { source: 'huang_chao', target: 'zhu_wen', type: '旧部/倒戈', detail: '朱温原为黄巢大将，同州战败后叛齐降唐' },
    { source: 'zhaozong', target: 'cui_yin', type: '君臣', detail: '共谋引朱温入京诛杀全部宦官，反引狼入室' },
    { source: 'zhaozong', target: 'li_keyong', type: '君臣', detail: '沙陀李氏一直试图保唐对抗朱温，终力不从心' },
    { source: 'zhaozong', target: 'zhu_wen', type: '废弑对手', detail: '朱温逼迁洛阳并于904年刺杀昭宗' },
    { source: 'zhaozong', target: 'he_huanghou', type: '夫妻', detail: '同历华州、凤翔播迁之苦' },
    { source: 'zhaozong', target: 'aidi', type: '父子', detail: '昭宗遇弑后十三岁幼子被朱温立为傀儡' },
    { source: 'aidi', target: 'zhu_wen', type: '禅位/废弑', detail: '907年朱温逼唐哀帝禅让建后梁，翌年鸩杀之' },
    { source: 'aidi', target: 'pei_shu', type: '君臣', detail: '裴枢等三十余清流重臣死于905年白马驿之祸' },
    { source: 'li_keyong', target: 'zhu_wen', type: '敌对', detail: '唐末至五代初最大宿敌，沙陀与汴梁连年死斗' }
  ];

  /**
   * 视图四：皇位传承与政变脉络树（DAG 分层布局，兼顾血缘代际与非正常更迭）
   * col: 横向代际/时序层级（0–15），row: 纵向分支槽位（0–5）
   */
  TangData.SUCCESSION_NODES = [
    { id: 'gaozu', col: 0, row: 1.5, title: '1. 高祖 李渊', years: '618–626', tag: '开国建唐' },
    { id: 'taizong', col: 1, row: 1.5, title: '2. 太宗 李世民', years: '626–649', tag: '玄武门夺嫡' },
    { id: 'gaozong', col: 2, row: 1.5, title: '3. 高宗 李治', years: '649–683', tag: '二圣临朝' },
    { id: 'wuzetian', col: 3, row: 0.3, title: '6. 武周 武则天', years: '690–705', tag: '改唐为周', isWuZhou: true },
    { id: 'zhongzong', col: 3, row: 1.7, title: '4. 中宗 李显', years: '684 / 705–710', tag: '两度即位', isDouble: true },
    { id: 'ruizong', col: 3, row: 3.1, title: '5. 睿宗 李旦', years: '684–690 / 710–712', tag: '两让天下', isDouble: true },
    { id: 'shangdi', col: 4, row: 1.7, title: '7. 殇帝 李重茂', years: '710 (17天)', tag: '短期过渡' },
    { id: 'xuanzong', col: 4, row: 3.1, title: '8. 玄宗 李隆基', years: '712–756', tag: '开元·马嵬' },
    { id: 'suzong', col: 5, row: 3.1, title: '9. 肃宗 李亨', years: '756–762', tag: '灵武即位' },
    { id: 'daizong', col: 6, row: 3.1, title: '10. 代宗 李豫', years: '762–779', tag: '平定安史' },
    { id: 'dezong', col: 7, row: 3.1, title: '11. 德宗 李适', years: '779–805', tag: '两税·奉天' },
    { id: 'shunzong', col: 8, row: 3.1, title: '12. 顺宗 李诵', years: '805 (8月)', tag: '永贞内禅' },
    { id: 'xianzong', col: 9, row: 2.3, title: '13. 宪宗 李纯', years: '805–820', tag: '元和中兴' },
    { id: 'muzong', col: 10, row: 1.5, title: '14. 穆宗 李恒', years: '820–824', tag: '宦官拥立' },
    { id: 'jingzong', col: 11, row: 0.4, title: '15. 敬宗 李湛', years: '824–827', tag: '宝历遇弑' },
    { id: 'wenzong', col: 11, row: 1.6, title: '16. 文宗 李昂', years: '827–840', tag: '甘露之变' },
    { id: 'wuzong', col: 11, row: 2.8, title: '17. 武宗 李炎', years: '840–846', tag: '会昌中兴' },
    { id: 'xuanzong_late', col: 12, row: 3.7, title: '18. 宣宗 李忱', years: '846–859', tag: '皇太叔·大中' },
    { id: 'yizong', col: 13, row: 3.7, title: '19. 懿宗 李漼', years: '859–873', tag: '骄奢启乱' },
    { id: 'xizong', col: 14, row: 2.8, title: '20. 僖宗 李儇', years: '873–888', tag: '黄巢西逃' },
    { id: 'zhaozong', col: 14, row: 4.1, title: '21. 昭宗 李晔', years: '888–904', tag: '迁洛遇弑' },
    { id: 'aidi', col: 15, row: 4.1, title: '22. 哀帝 李柷', years: '904–907', tag: '禅位唐亡' }
  ];

  TangData.SUCCESSION_LINKS = [
    {
      source: 'gaozu', target: 'taizong', isCoup: true, label: '玄武门之变',
      detail: '626年六月初四，秦王李世民于玄武门伏杀太子李建成与齐王李元吉，高祖李渊被迫立其为太子，两月后禅位退居太上皇。'
    },
    {
      source: 'taizong', target: 'gaozong', isCoup: false, label: '父死子继',
      detail: '太子李承乾废黜、魏王李泰失宠后，太宗改立九子晋王李治，649年正常继统。'
    },
    {
      source: 'gaozong', target: 'zhongzong', isCoup: false, label: '遗诏继位 (684)',
      detail: '683年末高宗崩，太子李显遵遗诏即位，政事仍委天后武氏。'
    },
    {
      source: 'zhongzong', target: 'ruizong', isCoup: true, label: '嗣圣废立 (684)',
      detail: '684年二月，中宗因欲重用韦后父韦玄贞忤逆武后，在位仅两月被废为庐陵王，武太后改立四子豫王李旦（睿宗）。'
    },
    {
      source: 'ruizong', target: 'wuzetian', isCoup: true, label: '武周代唐 (690)',
      detail: '690年九月，睿宗李旦顺势上表请赐武姓并退居皇嗣，武则天于神都洛阳正式称帝，改国号“周”（武周）。'
    },
    {
      source: 'wuzetian', target: 'zhongzong', isCoup: true, label: '神龙政变 (705)',
      detail: '705年正月，张柬之等五王趁武则天病重发兵入玄武门诛杀张易之兄弟，逼其传位中宗李显，恢复大唐国号。'
    },
    {
      source: 'zhongzong', target: 'shangdi', isCoup: true, label: '景龙暴崩立少帝 (710)',
      detail: '710年六月中宗骤崩（疑遭韦后与安乐公主毒杀），韦后秘不发丧，立十六岁庶子李重茂为傀儡少帝，欲临朝称制。'
    },
    {
      source: 'shangdi', target: 'ruizong', isCoup: true, label: '唐隆政变 (710)',
      detail: '710年六月二十，临淄王李隆基联合太平公主起兵入宫诛杀韦皇后、安乐公主与上官婉儿，迫少帝李重茂禅位于叔父李旦（睿宗复位）。'
    },
    {
      source: 'ruizong', target: 'xuanzong', isCoup: false, label: '内禅传位 (712)',
      detail: '712年八月，睿宗见太平公主与太子李隆基冲突日深，主动将皇位禅让于长于干练的三子李隆基。'
    },
    {
      source: 'xuanzong', target: 'suzong', isCoup: true, label: '马嵬分道 · 灵武即位 (756)',
      detail: '安史叛军破长安，玄宗逃至马嵬坡赐死杨贵妃；太子李亨北上朔方，未经玄宗正式诏书即于灵武自行登极，遥尊玄宗为太上皇。'
    },
    {
      source: 'suzong', target: 'daizong', isCoup: false, label: '父死子继 (兼诛权宦)',
      detail: '762年肃宗病危之际李辅国杀张皇后并拥戴太子李豫继位，代宗登基数月后旋即遣侠客诛杀李辅国。'
    },
    {
      source: 'daizong', target: 'dezong', isCoup: false, label: '父死子继',
      detail: '779年代宗病逝，长子皇太子李适正常即位。'
    },
    {
      source: 'dezong', target: 'shunzong', isCoup: false, label: '父死子继',
      detail: '805年正月德宗崩，居东宫二十六年且已中风失语的李诵勉强登基。'
    },
    {
      source: 'shunzong', target: 'xianzong', isCoup: true, label: '永贞内禅 (805)',
      detail: '顺宗任王叔文推行永贞革新触犯神策宦官与藩镇利益，仅八个月即遭宦官俱文珍联合外藩逼迫，内禅皇位于长子李纯。'
    },
    {
      source: 'xianzong', target: 'muzong', isCoup: true, label: '中和殿遇弑拥立 (820)',
      detail: '820年正月宪宗在中和殿遭宦官陈弘志、王守澄弑害，宦官秘丧并矫诏立太子李恒（穆宗）继位。'
    },
    {
      source: 'muzong', target: 'jingzong', isCoup: false, label: '父死子继',
      detail: '824年穆宗服丹崩，十六岁长子李湛即位。'
    },
    {
      source: 'jingzong', target: 'wenzong', isCoup: true, label: '宝历遇弑兄终弟及 (827)',
      detail: '826年末敬宗夜猎被宦官刘克明杀害，王守澄发神策兵诛刘克明，改立穆宗次子江王李昂（文宗）。'
    },
    {
      source: 'wenzong', target: 'wuzong', isCoup: true, label: '仇士良矫诏改立 (840)',
      detail: '840年文宗病危，左神策军中尉仇士良矫诏废文宗原立太子李成美，改立文宗五弟颍王李炎（武宗）。'
    },
    {
      source: 'wuzong', target: 'xuanzong_late', isCoup: true, label: '宦官拥立皇太叔 (846)',
      detail: '846年武宗暴卒，马元贽等宦官误认宪宗十三子光王李忱痴愚易控，绕过武宗诸子而立“皇太叔”为帝（实为深藏不露之宣宗）。'
    },
    {
      source: 'xuanzong_late', target: 'yizong', isCoup: true, label: '中尉矫诏废长立长 (859)',
      detail: '宣宗本欲立幼子夔王李滋，然859年崩逝后，左神策军中尉王宗实联合大臣矫诏立长子郓王李漼（懿宗）。'
    },
    {
      source: 'yizong', target: 'xizong', isCoup: true, label: '宦官拥立十二岁幼帝 (873)',
      detail: '873年懿宗病危，宦官刘行深、韩文约矫诏立年仅十二岁的五子普王李儇（僖宗）。'
    },
    {
      source: 'xizong', target: 'zhaozong', isCoup: true, label: '杨复恭拥立七弟 (888)',
      detail: '888年僖宗自蜀返京即病危，神策军中尉杨复恭压制众臣，扶立僖宗七弟寿王李晔（昭宗）。'
    },
    {
      source: 'zhaozong', target: 'aidi', isCoup: true, label: '朱温弑昭宗立傀儡 (904)',
      detail: '904年八月朱温派蒋玄晖入洛阳椒殿刺杀昭宗，次日矫诏立十三岁九子李柷为傀儡，三年后（907年）逼其禅位，唐朝灭亡。'
    }
  ];
})(window);
