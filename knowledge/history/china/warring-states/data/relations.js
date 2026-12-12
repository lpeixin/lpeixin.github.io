/**
 * 战国人物关系网络边数据
 * 严格与 figures.js 中的人物 ID 一一对应，涵盖君臣、父子、母子、夫妻、师徒、政敌、合纵/连横对手、举荐/陷害等维度
 */
(function (global) {
  'use strict';

  const WS_DATA = (global.WS_DATA = global.WS_DATA || {});

  WS_DATA.relations = [
    // ==================== 秦国变法、宗室与统一主线 ====================
    { id: 'r-01', source: 'f-qin-xian', target: 'f-qin-xiao', type: '父子', label: '父子', description: '秦献公传位于秦孝公，奠定变法前奏。' },
    { id: 'r-02', source: 'f-qin-xiao', target: 'f-shangyang', type: '君臣', label: '君臣·变法', description: '秦孝公发布求贤令任商鞅两次变法，君臣相得二十年。' },
    { id: 'r-03', source: 'f-qin-xiao', target: 'f-qin-huiwen', type: '父子', label: '父子', description: '秦孝公传位于太子嬴驷（秦惠文王）。' },
    { id: 'r-04', source: 'f-gongziqian', target: 'f-shangyang', type: '政敌', label: '政敌·复仇', description: '公子虔因代太子受劓刑闭门八年，孝公逝后告发商鞅致其车裂。' },
    { id: 'r-05', source: 'f-qin-huiwen', target: 'f-shangyang', type: '君臣', label: '君臣·诛杀', description: '秦惠文王即位后车裂商鞅以息宗室怨愤，然保留秦法未废。' },
    { id: 'r-06', source: 'f-qin-huiwen', target: 'f-zhangyi', type: '君臣', label: '君臣·连横', description: '秦惠文王拜张仪为相推行连横，拆散六国合纵。' },
    { id: 'r-07', source: 'f-qin-huiwen', target: 'f-chuliji', type: '兄弟', label: '同父异母兄弟', description: '樗里疾为秦惠文王异母弟，素称“智囊”，历仕三朝。' },
    { id: 'r-08', source: 'f-qin-huiwen', target: 'f-xuantaihou', type: '夫妻', label: '夫妻（姬妾）', description: '芈八子为秦惠文王姬妾，生秦昭襄王嬴稷。' },
    { id: 'r-09', source: 'f-qin-huiwen', target: 'f-qin-wu', type: '父子', label: '父子', description: '秦惠文王长子嬴荡继位为秦武王。' },
    { id: 'r-10', source: 'f-xuantaihou', target: 'f-qin-zhaoxiang', type: '母子', label: '母子·摄政', description: '宣太后力主迎立嬴稷为秦昭襄王，长期以太后之尊专政。' },
    { id: 'r-11', source: 'f-xuantaihou', target: 'f-weiran', type: '兄弟', label: '姐弟·外戚', description: '魏冉为宣太后异父弟，共拥秦昭襄王，四度出任秦相。' },
    { id: 'r-12', source: 'f-weiran', target: 'f-baiqi', type: '举荐', label: '举荐', description: '穰侯魏冉慧眼识才，多次举荐并重用白起统兵东出。' },
    { id: 'r-13', source: 'f-qin-zhaoxiang', target: 'f-baiqi', type: '君臣', label: '君臣·赐死', description: '秦昭襄王倚白起连破伊阙、鄢郢、长平，后因攻邯郸分歧赐剑自刎。' },
    { id: 'r-14', source: 'f-qin-zhaoxiang', target: 'f-fanju', type: '君臣', label: '君臣·远交近攻', description: '秦昭襄王采范雎“远交近攻”之策，拜为应侯并收归王权。' },
    { id: 'r-15', source: 'f-fanju', target: 'f-weiran', type: '政敌', label: '政敌·罢逐', description: '范雎揭发四贵专权，劝秦昭襄王罢免魏冉并逐出关外。' },
    { id: 'r-16', source: 'f-fanju', target: 'f-baiqi', type: '政敌', label: '举荐/陷害', description: '长平战后范雎忌白起功高劝秦王撤军，终致将相交恶白起被赐死。' },
    { id: 'r-17', source: 'f-lubuwei', target: 'f-qin-zhuangxiang', type: '举荐', label: '举荐·奇货', description: '吕不韦在邯郸散财奔走，助质子异人认母华阳夫人而登上王位。' },
    { id: 'r-18', source: 'f-huayang', target: 'f-qin-zhuangxiang', type: '母子', label: '养母子', description: '华阳夫人无子，纳吕不韦之言认异人为嫡嗣并改名子楚。' },
    { id: 'r-19', source: 'f-qin-zhuangxiang', target: 'f-zhaoji', type: '夫妻', label: '夫妻', description: '子楚娶赵姬为正妻，生嬴政。' },
    { id: 'r-20', source: 'f-zhaoji', target: 'f-qin-zheng', type: '母子', label: '母子·决裂', description: '赵姬为秦始皇生母，因嫪毐叛乱与子决裂幽禁雍城，后复迎回。' },
    { id: 'r-21', source: 'f-lubuwei', target: 'f-zhaoji', type: '同僚', label: '旧主与私交', description: '赵姬原为吕不韦邯郸姬妾，后由吕不韦献给子楚，复引嫪毐入宫。' },
    { id: 'r-22', source: 'f-zhaoji', target: 'f-laoai', type: '夫妻', label: '私通外戚', description: '赵姬与假宦官嫪毐私通生二子，共谋蘄年宫之变。' },
    { id: 'r-23', source: 'f-lubuwei', target: 'f-laoai', type: '举荐', label: '举荐·反目', description: '吕不韦本欲脱身而引荐嫪毐入侍太后，最终反受嫪毐案牵连倒台。' },
    { id: 'r-24', source: 'f-qin-zheng', target: 'f-lubuwei', type: '君臣', label: '君臣·罢相', description: '秦王政尊吕不韦为“仲父”，亲政后因嫪毐案将其免相饮鸩。' },
    { id: 'r-25', source: 'f-qin-zheng', target: 'f-lisi', type: '君臣', label: '君臣·共创帝制', description: '秦王政采李斯《谏逐客书》，委以法制与灭六国重任。' },
    { id: 'r-26', source: 'f-qin-zheng', target: 'f-weiliao', type: '君臣', label: '君臣·谋略', description: '秦王政礼遇尉缭为国尉，采金间瓦解六国之谋。' },
    { id: 'r-27', source: 'f-qin-zheng', target: 'f-wangjian', type: '君臣', label: '君臣·灭赵楚', description: '王翦统军灭赵、破燕蓟城并倾六十万大军灭楚。' },
    { id: 'r-28', source: 'f-wangjian', target: 'f-wangben', type: '父子', label: '父子名将', description: '王翦王贲父子联手灭赵、魏、楚、燕、齐五国。' },
    { id: 'r-29', source: 'f-qin-zheng', target: 'f-wangben', type: '君臣', label: '君臣·灭魏燕齐', description: '王贲水灌大梁灭魏、破辽东灭燕代、南下临淄降齐。' },
    { id: 'r-30', source: 'f-mengwu', target: 'f-mengtian', type: '父子', label: '父子将门', description: '蒙武随王翦破楚，子蒙恬随王贲破齐并北筑长城。' },
    { id: 'r-31', source: 'f-qin-zheng', target: 'f-fusu', type: '父子', label: '父子', description: '扶苏为秦始皇长子，因谏止坑儒被派往北疆监军。' },
    { id: 'r-32', source: 'f-fusu', target: 'f-mengtian', type: '同僚', label: '监军与主将', description: '扶苏与蒙恬镇守上郡共三十万军，沙丘之变后同死。' },

    // ==================== 师徒与法家传承 ====================
    { id: 'r-33', source: 'f-xunzi', target: 'f-lisi', type: '师徒', label: '师徒', description: '李斯受学于荀子帝王之术，辞师西入强秦。' },
    { id: 'r-34', source: 'f-xunzi', target: 'f-hanfei', type: '师徒', label: '师徒', description: '韩国公子韩非受学于荀子，集法家思想大成。' },
    { id: 'r-35', source: 'f-lisi', target: 'f-hanfei', type: '政敌', label: '同门·陷害', description: '李斯自认才不如同门韩非，遂与姚贾合力将其构陷死于秦狱。' },
    { id: 'r-36', source: 'f-qin-zheng', target: 'f-hanfei', type: '君臣', label: '慕才与猜忌', description: '嬴政读《孤愤》《五蠹》叹“得见此人死不恨”，却终听谗杀之。' },
    { id: 'r-37', source: 'f-han-an', target: 'f-hanfei', type: '君臣', label: '君臣·宗室', description: '韩王安危急之际遣韩非使秦，图谋救亡。' },
    { id: 'r-38', source: 'f-han-zhao', target: 'f-shenbuhai', type: '君臣', label: '君臣·术治', description: '韩昭侯任申不害相韩十五年，循名责实令韩国小康。' },

    // ==================== 魏、齐早期变法与桂陵马陵 ====================
    { id: 'r-39', source: 'f-wei-wen', target: 'f-likui', type: '君臣', label: '君臣·变法', description: '魏文侯用李悝变法著《法经》，开启战国变法先河。' },
    { id: 'r-40', source: 'f-likui', target: 'f-wuqi', type: '举荐', label: '举荐', description: '李悝向魏文侯举荐吴起镇守西河。' },
    { id: 'r-41', source: 'f-wei-wen', target: 'f-wuqi', type: '君臣', label: '君臣', description: '魏文侯重用吴起练“魏武卒”，尽夺秦国河西之地。' },
    { id: 'r-42', source: 'f-wei-wen', target: 'f-wei-wu', type: '父子', label: '父子', description: '魏文侯传位于太子魏击（魏武侯）。' },
    { id: 'r-43', source: 'f-wei-wu', target: 'f-wuqi', type: '政敌', label: '君臣·猜忌', description: '魏武侯听信王错谗言猜忌吴起，迫使吴起逃亡楚国。' },
    { id: 'r-44', source: 'f-wei-wu', target: 'f-wei-hui', type: '父子', label: '父子', description: '魏武侯子魏罃争位胜出，即魏惠王。' },
    { id: 'r-45', source: 'f-wei-hui', target: 'f-pangjuan', type: '君臣', label: '君臣', description: '魏惠王倚重庞涓为将，屡伐赵韩，终败于马陵。' },
    { id: 'r-46', source: 'f-wei-hui', target: 'f-gongziang', type: '同宗', label: '君臣·宗室', description: '魏惠王命宗室公子卬伐秦，中商鞅诈计被俘。' },
    { id: 'r-47', source: 'f-shangyang', target: 'f-gongziang', type: '政敌', label: '旧识·诱俘', description: '商鞅曾居魏与公子卬友善，前340年借故饮宴将其诱俘破魏。' },
    { id: 'r-48', source: 'f-sunbin', target: 'f-pangjuan', type: '政敌', label: '同门·陷害复仇', description: '同师鬼谷子，庞涓妒才施膑刑于孙膑，后被孙膑减灶诱杀于马陵。' },
    { id: 'r-49', source: 'f-tianji', target: 'f-sunbin', type: '举荐', label: '举荐·军师', description: '田忌赏识赛马奇谋，向齐威王举荐孙膑为军师。' },
    { id: 'r-50', source: 'f-qi-wei', target: 'f-tianji', type: '君臣', label: '君臣', description: '齐威王拜田忌为主将两破魏军。' },
    { id: 'r-51', source: 'f-qi-wei', target: 'f-zouji', type: '君臣', label: '君臣·纳谏改革', description: '齐威王采纳邹忌讽谏整顿吏治。' },
    { id: 'r-52', source: 'f-zouji', target: 'f-tianji', type: '政敌', label: '政敌·构陷', description: '相邦邹忌与大将田忌权斗，逼使田忌一度出奔楚国。' },
    { id: 'r-53', source: 'f-qi-wei', target: 'f-wei-hui', type: '合纵/连横对手', label: '交兵·徐州相王', description: '桂陵马陵相争之后，前334年齐威王与魏惠王会于徐州互相尊王。' },
    { id: 'r-54', source: 'f-wei-hui', target: 'f-mencius', type: '师徒', label: '宾师问政', description: '孟子入大梁对谈梁惠王，“何必曰利，亦有仁义而已矣”。' },
    { id: 'r-55', source: 'f-qi-xuan', target: 'f-mencius', type: '师徒', label: '宾师论王道', description: '齐宣王礼聘孟子于稷下学宫，论“保民而王”。' },

    // ==================== 纵横家与楚国兴衰 ====================
    { id: 'r-56', source: 'f-suqin', target: 'f-zhangyi', type: '合纵/连横对手', label: '合纵与连横对手', description: '同师鬼谷子而分掌合纵与连横，象征战国中后期两大外交路线。' },
    { id: 'r-57', source: 'f-gongsunyan', target: 'f-zhangyi', type: '合纵/连横对手', label: '纵横死敌', description: '公孙衍与张仪在秦魏之间反复较量，犀首主五国相王合纵抗秦。' },
    { id: 'r-58', source: 'f-suqin', target: 'f-yan-zhao', type: '君臣', label: '君臣·反间齐国', description: '据《战国纵横家书》考订，苏秦实为燕昭王忠臣，入齐反间促成五国伐齐。' },
    { id: 'r-59', source: 'f-chu-dao', target: 'f-wuqi', type: '君臣', label: '君臣·变法', description: '楚悼王破格拜吴起为令尹厉行削宗室变法，悼王卒后吴起被旧贵族射杀。' },
    { id: 'r-60', source: 'f-chu-huai', target: 'f-quyuan', type: '君臣', label: '君臣·疏远', description: '楚怀王初任屈原拟定宪令，后轻信谗言将其疏远流放。' },
    { id: 'r-61', source: 'f-chu-huai', target: 'f-zhengxiu', type: '夫妻', label: '宠妃误国', description: '郑袖深得楚怀王宠爱，收张仪贿赂左右怀王决断。' },
    { id: 'r-62', source: 'f-jinshang', target: 'f-quyuan', type: '政敌', label: '政敌·谗害', description: '上官大夫靳尚妒恨屈原之才，多次谗毁致其长期遭逐。' },
    { id: 'r-63', source: 'f-zhangyi', target: 'f-chu-huai', type: '合纵/连横对手', label: '连横欺诈', description: '张仪以空头“商於六百里”骗楚怀王绝齐，致楚连败失汉中。' },
    { id: 'r-64', source: 'f-zhangyi', target: 'f-zhengxiu', type: '同僚', label: '贿赂串谋', description: '张仪入楚被囚时，重金买通靳尚、郑袖说服楚怀王放归。' },
    { id: 'r-65', source: 'f-chu-huai', target: 'f-chu-qingxiang', type: '父子', label: '父子', description: '怀王被秦扣留后，太子熊横归立为楚顷襄王。' },
    { id: 'r-66', source: 'f-chu-qingxiang', target: 'f-quyuan', type: '君臣', label: '君臣·流放', description: '顷襄王再次放逐屈原至江南，郢都破灭后屈原沉汨罗江。' },

    // ==================== 战国四公子与合纵抗秦 ====================
    { id: 'r-67', source: 'f-qi-min', target: 'f-mengchang', type: '君臣', label: '堂兄弟·君臣猜忌', description: '齐湣王先用孟尝君为相后猜忌逼走，导致田文在魏参与合纵破齐。' },
    { id: 'r-68', source: 'f-zhao-huiwen', target: 'f-pingyuan', type: '兄弟', label: '兄弟·君臣', description: '平原君赵胜为赵惠文王之弟，长期担任赵相。' },
    { id: 'r-69', source: 'f-pingyuan', target: 'f-zhao-xiaocheng', type: '兄弟', label: '叔侄·辅政', description: '平原君在赵孝成王危急之际赴楚求援并力保邯郸。' },
    { id: 'r-70', source: 'f-wei-anxi', target: 'f-xinling', type: '兄弟', label: '兄弟·君臣猜忌', description: '信陵君魏无忌为魏安釐王异母弟，窃符救赵与五国破秦后仍遭王兄猜忌。' },
    { id: 'r-71', source: 'f-xinling', target: 'f-pingyuan', type: '同宗', label: '姻亲·救赵', description: '平原君夫人为信陵君姊，前257年信陵君窃符救赵挽救赵国。' },
    { id: 'r-72', source: 'f-chu-kaolie', target: 'f-chunshen', type: '君臣', label: '君臣·患难之交', description: '黄歇助太子熊元逃秦归立为考烈王，受封春申君执政二十余年。' },
    { id: 'r-73', source: 'f-chunshen', target: 'f-xunzi', type: '举荐', label: '举荐礼聘', description: '春申君黄歇礼聘荀子出任楚国兰陵令。' },
    { id: 'r-74', source: 'f-chunshen', target: 'f-pingyuan', type: '同僚', label: '合纵呼应', description: '前257年春申君派楚军配合信陵君救赵；前241年主导五国最后合纵。' },

    // ==================== 赵国武灵王变革与将相和、长平 ====================
    { id: 'r-75', source: 'f-zhao-wuling', target: 'f-gongzizhang', type: '父子', label: '父子·废长', description: '赵武灵王废长子章而立少子何，终致前295年沙丘之变。' },
    { id: 'r-76', source: 'f-zhao-wuling', target: 'f-zhao-huiwen', type: '父子', label: '父子·内禅', description: '赵武灵王禅位予少子赵何，自号主父。' },
    { id: 'r-77', source: 'f-zhao-huiwen', target: 'f-lianpo', type: '君臣', label: '君臣', description: '廉颇为赵惠文王大将，屡挫齐魏秦。' },
    { id: 'r-78', source: 'f-zhao-huiwen', target: 'f-linxiangru', type: '君臣', label: '君臣·礼重', description: '蔺相如完璧归赵与渑池抗秦后拜上卿，位在廉颇之右。' },
    { id: 'r-79', source: 'f-lianpo', target: 'f-linxiangru', type: '同僚', label: '将相和', description: '廉颇初不服蔺相如，感其先国家之急而后私仇，负荆请罪成生死之交。' },
    { id: 'r-80', source: 'f-zhao-huiwen', target: 'f-zhaoshe', type: '君臣', label: '君臣·封马服君', description: '赵奢于阏与大破秦军，被赵惠文王封为马服君。' },
    { id: 'r-81', source: 'f-zhaoshe', target: 'f-zhaokuo', type: '父子', label: '父子', description: '赵奢虽叹子赵括仅知纸上谈兵，“必破赵军”，未能阻止其领军。' },
    { id: 'r-82', source: 'f-zhao-xiaocheng', target: 'f-zhaoweihou', type: '母子', label: '母子·摄政', description: '赵孝成王年少即位，由母赵威后摄政。' },
    { id: 'r-83', source: 'f-zhao-xiaocheng', target: 'f-lianpo', type: '君臣', label: '君臣·换将', description: '长平之战赵孝成王嫌廉颇老怯，听秦反间计改用赵括。' },
    { id: 'r-84', source: 'f-zhao-xiaocheng', target: 'f-zhaokuo', type: '君臣', label: '君臣·长平败亡', description: '赵括代廉颇出战，与白起决战被围战死。' },
    { id: 'r-85', source: 'f-baiqi', target: 'f-zhaokuo', type: '政敌', label: '战场死敌', description: '长平决战中白起佯败诱敌合围赵括，坑杀赵降卒四十余万。' },
    { id: 'r-86', source: 'f-zhao-qian', target: 'f-limu', type: '君臣', label: '君臣·冤杀', description: '赵幽缪王先倚李牧两破秦军，后中秦反间计冤杀李牧，自毁长城。' },
    { id: 'r-87', source: 'f-wangjian', target: 'f-limu', type: '政敌', label: '战场死敌', description: '王翦北伐赵国屡受李牧阻击，秦行反间除李牧后始破邯郸。' },

    // ==================== 燕齐兴亡与荆轲刺秦 ====================
    { id: 'r-88', source: 'f-yan-zhao', target: 'f-yueyi', type: '君臣', label: '君臣·黄金台', description: '燕昭王筑黄金台拜乐毅为上将军，联五国伐齐破七十余城。' },
    { id: 'r-89', source: 'f-yan-zhao', target: 'f-yan-hui', type: '父子', label: '父子', description: '燕昭王病卒，子燕惠王即位即猜忌乐毅。' },
    { id: 'r-90', source: 'f-yan-hui', target: 'f-yueyi', type: '政敌', label: '君臣·猜忌换帅', description: '燕惠王中田单反间计免去乐毅兵权，乐毅奔赵。' },
    { id: 'r-91', source: 'f-qi-xiang', target: 'f-tiandan', type: '君臣', label: '君臣·复齐', description: '田单于即墨以火牛阵破燕复齐，迎立齐襄王归临淄。' },
    { id: 'r-92', source: 'f-tiandan', target: 'f-yueyi', type: '政敌', label: '战场与反间对手', description: '田单深知乐毅难敌，遣细作入燕施反间计除掉乐毅。' },
    { id: 'r-93', source: 'f-yan-xi', target: 'f-taizidan', type: '父子', label: '父子·弑子求和', description: '燕王喜在蓟城破灭后为向秦乞和，追杀太子丹献首。' },
    { id: 'r-94', source: 'f-taizidan', target: 'f-jingke', type: '举荐', label: '易水托命', description: '太子丹倾心礼遇荆轲，易水悲歌送其入咸阳刺秦王。' },
    { id: 'r-95', source: 'f-jingke', target: 'f-qin-zheng', type: '政敌', label: '刺杀对手', description: '前227年荆轲于咸阳宫图穷匕见刺秦王政未遂格杀。' },

    // ==================== 战国末代君主承继补全 ====================
    { id: 'r-96', source: 'f-qi-xuan', target: 'f-qi-min', type: '父子', label: '父子', description: '齐宣王传位于齐湣王。' },
    { id: 'r-97', source: 'f-qi-min', target: 'f-qi-xiang', type: '父子', label: '父子', description: '齐湣王死于莒城，子田法章即位为齐襄王。' },
    { id: 'r-98', source: 'f-qi-xiang', target: 'f-qi-jian', type: '父子', label: '父子', description: '齐襄王传位于齐王建，直至前221年亡国。' },
    { id: 'r-99', source: 'f-wei-anxi', target: 'f-wei-jia', type: '同宗', label: '祖孙', description: '魏安釐王经景湣王传至末代魏王假。' }
  ];
})(window);
