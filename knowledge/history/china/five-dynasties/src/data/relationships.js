/**
 * 五代十国核心人物关系网络数据
 * 涵盖：血缘与宗室（含义子）、后妃与姻亲、君臣与幕僚、政敌与更迭
 */

export const RELATIONSHIP_TYPES = [
  {
    id: 'kinship',
    label: '血缘与宗室（含养子）',
    shortLabel: '血缘·义子',
    color: '#A8322D',
    darkColor: '#D46A5E',
    dash: 'none',
    desc: '父子、兄弟及五代极具特色的军事养子/假子承袭关系'
  },
  {
    id: 'marriage',
    label: '后妃与姻亲',
    shortLabel: '后妃·姻亲',
    color: '#9C5C8E',
    darkColor: '#C98BB8',
    dash: '6,3',
    desc: '帝王后妃、皇室联姻及政治联结纽带'
  },
  {
    id: 'monarch_minister',
    label: '君臣与幕僚',
    shortLabel: '君臣·幕僚',
    color: '#3A5B6B',
    darkColor: '#6BA4BA',
    dash: 'none',
    desc: '核心谋臣、宰相、统帅与辅政大臣'
  },
  {
    id: 'rivalry',
    label: '政敌与更迭',
    shortLabel: '政敌·更迭',
    color: '#8C6A43',
    darkColor: '#C9A86A',
    dash: '3,3',
    desc: '宿敌对峙、政变篡夺、征伐灭国关系'
  }
];

export const FIGURES = [
  // === 河东晋 / 后唐 ===
  {
    id: 'li-keyong',
    name: '李克用',
    title: '唐晋王 · 后唐太祖（追尊）',
    regime: '河东晋 / 后唐',
    role: 'monarch',
    years: '856—908',
    bio: '沙陀部首领，因平黄巢有功封晋王，镇守太原，号“独眼龙”。与朱温（后梁）为一生宿敌，广收勇将为义子（“十三太保”雏形），为后唐基业奠基人。'
  },
  {
    id: 'li-cunxu',
    name: '李存勖',
    title: '后唐庄宗',
    regime: '后唐',
    role: 'monarch',
    years: '885—926',
    monarchId: 'tang-licunxu',
    bio: '李克用长子，勇略盖世，灭桀燕、破后梁、平前蜀，923年建后唐。然得天下后宠信伶人、杀害郭崇韬等功臣，926年死于兴教门兵变。'
  },
  {
    id: 'li-siyuan',
    name: '李嗣源',
    title: '后唐明宗',
    regime: '后唐',
    role: 'monarch',
    years: '867—933',
    monarchId: 'tang-lisiyuan',
    bio: '李克用养子，沙陀猛将。926年借邺都兵变入主洛阳，革除庄宗弊政，任内减赋安民，成就五代难得“天成、长兴”小康治世。'
  },
  {
    id: 'li-congke',
    name: '李从珂',
    title: '后唐末帝',
    regime: '后唐',
    role: 'monarch',
    years: '885—936',
    monarchId: 'tang-licongke',
    bio: '李嗣源养子，勇武善战。934年举兵推翻李从厚即位，936年因猜忌调任石敬瑭引发契丹南下，于洛阳玄武楼携传国玺自焚殉国。'
  },
  {
    id: 'guo-chongtao',
    name: '郭崇韬',
    title: '后唐枢密使 · 侍中',
    regime: '后唐',
    role: 'minister',
    years: '？—926',
    bio: '李存勖核心谋主与统帅，极力主张奇袭大梁一举灭梁，925年率军七十日灭前蜀。然因功高震主且劝谏除伶人，被庄宗皇后刘氏与宦官诬杀于成都。'
  },
  {
    id: 'zhou-dewei',
    name: '周德威',
    title: '河东名将 · 卢龙节度使',
    regime: '河东晋',
    role: 'minister',
    years: '？—918',
    bio: '李克用、李存勖麾下第一宿将，沉稳善谋，柏乡之战破梁精锐，平定幽州刘守光；918年胡柳陂之战为救晋军而力战阵亡。'
  },

  // === 后梁 ===
  {
    id: 'zhu-wen',
    name: '朱温',
    title: '后梁太祖',
    regime: '后梁',
    role: 'monarch',
    years: '852—912',
    monarchId: 'liang-zhuwen',
    bio: '降唐后任宣武军节度使，907年篡唐建后梁、定都汴州。一生与李克用父子鏖战中原，晚年因废立储君与宫闱丑行被次子朱友珪弑杀。'
  },
  {
    id: 'zhu-youzhen',
    name: '朱友贞',
    title: '后梁末帝',
    regime: '后梁',
    role: 'monarch',
    years: '888—923',
    monarchId: 'liang-zhuyouzhen',
    bio: '朱温子，913年联手禁军诛杀弑父篡位的朱友珪继位，坚守开封十载，923年城破前令皇甫麟杀己殉国。'
  },
  {
    id: 'jing-xiang',
    name: '敬翔',
    title: '后梁首席谋士 · 崇政院使',
    regime: '后梁',
    role: 'minister',
    years: '？—923',
    bio: '朱温布衣谋主，跟随三十余年参与筹划篡唐建梁大计；末帝时遭外戚排挤不被重用，923年大梁城破自缢殉梁。'
  },
  {
    id: 'wang-yanzhang',
    name: '王彦章',
    title: '后梁名将 · “王铁枪”',
    regime: '后梁',
    role: 'minister',
    years: '863—923',
    bio: '骁勇绝伦，曾三日破德胜南城，令晋军闻风丧胆；然遭末帝近臣段凝排挤，923年中都之战孤军兵败被俘，拒降被李存勖斩杀。'
  },

  // === 后晋 ===
  {
    id: 'shi-jingtang',
    name: '石敬瑭',
    title: '后晋高祖',
    regime: '后晋',
    role: 'monarch',
    years: '892—942',
    monarchId: 'jin-shijingtang',
    bio: '李嗣源女婿、河东节度使。936年向耶律德光称“儿皇帝”并割让燕云十六州，借契丹兵灭后唐建立后晋。'
  },
  {
    id: 'shi-chonggui',
    name: '石重贵',
    title: '后晋出帝',
    regime: '后晋',
    role: 'monarch',
    years: '914—约964',
    monarchId: 'jin-shichonggui',
    bio: '石敬瑭侄，即位后对契丹改称孙不称臣，抗辽三年初有胜绩，947年因杜重威降辽而兵败开封，被俘北迁辽境终老。'
  },
  {
    id: 'sang-weihan',
    name: '桑维翰',
    title: '后晋宰相 · 枢密使',
    regime: '后晋',
    role: 'minister',
    years: '898—947',
    bio: '石敬瑭首席谋臣，力主联合契丹称晋帝；后晋建立后执掌大政、迁都开封、整顿财赋。出帝后期谏止与辽全面决裂未果，辽军入汴前被张彦泽杀害。'
  },
  {
    id: 'feng-dao',
    name: '冯道',
    title: '五代十朝老臣 · 太师',
    regime: '跨后唐、后晋、契丹、后汉、后周',
    role: 'minister',
    years: '882—954',
    bio: '“长乐老”，历仕后唐、后晋、契丹、后汉、后周四朝十君皆居相位，主持雕版印制《九经》，亦屡次劝谏契丹主勿屠戮中原百姓，在乱世中备受“忠节”争议。'
  },

  // === 后汉 ===
  {
    id: 'liu-zhiyuan',
    name: '刘知远',
    title: '后汉高祖',
    regime: '后汉',
    role: 'monarch',
    years: '895—948',
    monarchId: 'han-liuzhiyuan',
    bio: '石敬瑭部将、河东节度使。947年乘辽军北退真空在太原称帝入汴建后汉，仅一年病逝。'
  },
  {
    id: 'liu-chengyou',
    name: '刘承祐',
    title: '后汉隐帝',
    regime: '后汉',
    role: 'monarch',
    years: '931—950',
    monarchId: 'han-liuchengyou',
    bio: '刘知远次子，950年诛杀杨邠、史弘肇等顾命大臣并密令杀郭威、屠其全家，反被郭威起兵推翻，死于乱兵。'
  },

  // === 后周与宋初 ===
  {
    id: 'guo-wei',
    name: '郭威',
    title: '后周太祖',
    regime: '后周',
    role: 'monarch',
    years: '904—954',
    monarchId: 'zhou-guowei',
    bio: '后汉枢密使，平三镇叛乱后遭隐帝屠族而起兵，951年澶州兵变代汉建周。崇尚节俭、薄赋恤民，传位内侄兼养子柴荣。'
  },
  {
    id: 'empress-chai-guowei',
    name: '圣穆皇后柴氏',
    title: '郭威结发夫人（追封皇后）',
    regime: '后周',
    role: 'consort',
    years: '？—950前',
    bio: '原为后唐庄宗宫人，出宫后识郭威于微贱并相随辅佐，促成郭威收其侄柴荣为养子，奠定后周皇统传承。'
  },
  {
    id: 'chai-rong',
    name: '柴荣',
    title: '后周世宗',
    regime: '后周',
    role: 'monarch',
    years: '921—959',
    monarchId: 'zhou-chairong',
    bio: '郭威养子，五代第一明君。高平之战破北汉辽军，改革军政、毁佛铸钱、三征南唐取淮南、北伐收三关，为北宋统一奠定决定性基础。'
  },
  {
    id: 'fu-empress-elder',
    name: '宣懿符皇后（大符后）',
    title: '周世宗元配皇后',
    regime: '后周',
    role: 'consort',
    years: '931—956',
    bio: '名将符彦卿长女，原嫁李守贞子，城破归柴荣为妻。性情贞静明敏、善劝谏柴荣息怒保臣，956年随军南征病逝。'
  },
  {
    id: 'fu-empress-younger',
    name: '宣慈符皇后（小符后）',
    title: '周世宗继后 · 周太后',
    regime: '后周',
    role: 'consort',
    years: '933—993',
    bio: '大符后之妹，柴荣959年病危立为皇后，幼帝柴宗训继位后临朝听政；960年陈桥兵变后迁西宫（号周太后），受宋廷优待至老。'
  },
  {
    id: 'chai-zongxun',
    name: '柴宗训',
    title: '后周恭帝',
    regime: '后周',
    role: 'monarch',
    years: '953—973',
    monarchId: 'zhou-chaizongxun',
    bio: '柴荣第四子，七岁登基，960年陈桥兵变禅位于赵匡胤，降封郑王迁居房州，终年二十一岁。'
  },
  {
    id: 'fan-zhi',
    name: '范质',
    title: '后周、北宋初宰相',
    regime: '后周 / 北宋',
    role: 'minister',
    years: '911—964',
    bio: '桑维翰门生，历仕后晋、后汉、后周、北宋。博学清廉，辅助郭威、柴荣革新政令；960年虽一度斥责陈桥兵变诸将，终审时度势促成禅让过渡。'
  },
  {
    id: 'wang-pu',
    name: '王朴',
    title: '后周枢密使',
    regime: '后周',
    role: 'minister',
    years: '906—959',
    bio: '周世宗第一谋臣，撰《平边策》奠定“先南后北”统一战略蓝图（后为北宋采纳），兼通历法《钦天历》、音乐律吕与都城规划，959年猝逝，世宗痛哭。'
  },
  {
    id: 'zhao-kuangyin',
    name: '赵匡胤',
    title: '北宋太祖',
    regime: '后周 / 北宋',
    role: 'monarch',
    years: '927—976',
    bio: '后周殿前都点检，高平之战与南征淮南屡立战功；960年发动陈桥兵变建北宋，“杯酒释兵权”终结藩镇武人专政，推行“先南后北”统一大业。'
  },
  {
    id: 'zhao-guangyi',
    name: '赵光义',
    title: '北宋太宗',
    regime: '北宋',
    role: 'monarch',
    years: '939—997',
    bio: '赵匡胤之弟，参与策划陈桥兵变；976年“烛影斧声”后继位，978年纳吴越，979年亲征灭北汉正式终结五代十国，旋即北伐幽蓟败于高梁河。'
  },
  {
    id: 'zhao-pu',
    name: '赵普',
    title: '北宋开国宰相',
    regime: '北宋',
    role: 'minister',
    years: '922—992',
    bio: '赵匡胤幕府核心谋主，“半部论语治天下”典故主角，筹划陈桥兵变、杯酒释兵权及“雪夜定策”先南后北统一诸国方略。'
  },
  {
    id: 'cao-bin',
    name: '曹彬',
    title: '北宋开国名将 · 枢密使',
    regime: '后周 / 北宋',
    role: 'minister',
    years: '931—999',
    bio: '柴荣张贵妃从弟、郭威外戚，沉稳仁厚不嗜杀。964年任征蜀都监平后蜀，974年统军破金陵灭南唐且严禁屠城，名列宋初第一良将。'
  },

  // === 契丹 / 辽 ===
  {
    id: 'yelv-abaoji',
    name: '耶律阿保机',
    title: '辽太祖',
    regime: '契丹 / 辽',
    role: 'monarch',
    years: '872—926',
    bio: '907年统一契丹八部称可汗，916年正式称帝建契丹国，创制契丹文字、东灭渤海国，奠定北方草原帝国强权。'
  },
  {
    id: 'yelv-deguang',
    name: '耶律德光',
    title: '辽太宗',
    regime: '契丹 / 辽',
    role: 'monarch',
    years: '902—947',
    bio: '阿保机次子。936年受石敬瑭献燕云十六州灭后唐；947年长驱直入灭后晋进驻开封改号“大辽”，因纵兵“打草谷”激起反抗北归病逝杀胡林。'
  },

  // === 巴蜀（前蜀、后蜀） ===
  {
    id: 'wang-jian',
    name: '王建',
    title: '前蜀高祖',
    regime: '前蜀',
    role: 'monarch',
    years: '847—918',
    monarchId: 'qianshu-wangjian',
    bio: '唐末统一两川，907年在成都称帝建前蜀，礼贤韦庄、兴修农桑，令巴蜀成乱世乐土。'
  },
  {
    id: 'wang-yan',
    name: '王衍',
    title: '前蜀后主',
    regime: '前蜀',
    role: 'monarch',
    years: '899—926',
    monarchId: 'qianshu-wangyan',
    bio: '王建幼子，耽于词赋嬉游而政事废弛，925年向郭崇韬投降，次年遭李存勖下令诛杀全族于秦川驿。'
  },
  {
    id: 'meng-zhixiang',
    name: '孟知祥',
    title: '后蜀高祖',
    regime: '后蜀',
    role: 'monarch',
    years: '874—934',
    monarchId: 'houshu-mengzhixiang',
    bio: '李克用侄婿，镇守西川并兼并东川，934年趁后唐内乱在成都称帝建后蜀，半年后病逝。'
  },
  {
    id: 'meng-chang',
    name: '孟昶',
    title: '后蜀后主',
    regime: '后蜀',
    role: 'monarch',
    years: '919—965',
    monarchId: 'houshu-mengchang',
    bio: '孟知祥子，在位三十年令巴蜀文雅富足（《颁令箴》《花间集》），后期渐奢；965年北宋大军临城而降，卒于汴京。'
  },
  {
    id: 'madam-huarui',
    name: '花蕊夫人（徐氏）',
    title: '后蜀孟昶慧妃',
    regime: '后蜀',
    role: 'consort',
    years: '约940—976',
    bio: '才貌双绝，著《宫词》百首传世。965年后蜀亡后入宋宫，面对宋太祖追问蜀亡缘由，赋诗“十四万人齐解甲，更无一个是男儿”名震千古。'
  },

  // === 江淮（南吴、南唐） ===
  {
    id: 'yang-xingmi',
    name: '杨行密',
    title: '南吴太祖（武皇帝）',
    regime: '南吴',
    role: 'monarch',
    years: '852—905',
    monarchId: 'wu-yangxingmi',
    bio: '击败孙儒、屡挫朱温，据有淮南三十余州并封吴王，抚民劝农，开创杨吴江淮基业。'
  },
  {
    id: 'yang-pu',
    name: '杨溥',
    title: '南吴睿帝',
    regime: '南吴',
    role: 'monarch',
    years: '900—938',
    monarchId: 'wu-yangpu',
    bio: '杨行密第四子，927年称帝，实权归于徐温、徐知诰父子；937年和平禅让给徐知诰，保全家族性命。'
  },
  {
    id: 'xu-wen',
    name: '徐温',
    title: '南吴太尉 · 义祖（南唐追尊）',
    regime: '南吴',
    role: 'minister',
    years: '862—927',
    bio: '杨行密亲兵牙将，908年弑杨渥后杀同伙张颢独掌吴国政权二十年，外御吴越钱镠、内扶农业，养子徐知诰最终取代杨吴。'
  },
  {
    id: 'li-bian',
    name: '李昪（徐知诰）',
    title: '南唐烈祖',
    regime: '南唐',
    role: 'monarch',
    years: '889—943',
    monarchId: 'nt-libian',
    bio: '杨行密收养转赠徐温为养子，治理升州政绩卓著；937年受杨溥禅位建齐，939年复李姓改国号唐，息兵养民。'
  },
  {
    id: 'li-jing',
    name: '李璟',
    title: '南唐元宗',
    regime: '南唐',
    role: 'monarch',
    years: '916—961',
    monarchId: 'nt-lijing',
    bio: '李昪长子，文采斐然。乘乱灭闽、灭楚扩疆至极盛，然遭后周世宗三征大败，958年割淮南十四州去帝号。'
  },
  {
    id: 'li-yu',
    name: '李煜',
    title: '南唐后主',
    regime: '南唐',
    role: 'monarch',
    years: '937—978',
    monarchId: 'nt-liyu',
    bio: '李璟第六子，千古词帝。不擅军国权谋而疏远忠良，975年宋将曹彬破金陵出降，978年七夕卒于汴京。'
  },
  {
    id: 'zhou-ehuang',
    name: '大周后（周娥皇）',
    title: '南唐李煜昭惠国后',
    regime: '南唐',
    role: 'consort',
    years: '936—965',
    bio: '南唐司徒周宗长女，通晓音律诗文、复原《霓裳羽衣曲》，与李煜伉俪情深，病重期间因李煜与妹小周后暗通而抑郁病逝。'
  },
  {
    id: 'zhou-nuhuang',
    name: '小周后',
    title: '南唐李煜继后',
    regime: '南唐',
    role: 'consort',
    years: '950—978',
    bio: '大周后之妹，968年正式册立为南唐国后，随李煜入宋封郑国夫人，978年李煜死后不久亦悲痛逝世。'
  },
  {
    id: 'han-xizai',
    name: '韩熙载',
    title: '南唐中书侍郎 · 政坛名士',
    regime: '南唐',
    role: 'minister',
    years: '902—970',
    bio: '北方流寓名士，富有经世远见而为南唐皇室猜忌，故在府中夜夜纵情声色以自晦（顾闳中绘《韩熙载夜宴图》传世）。'
  },

  // === 两浙、八闽、湖湘、岭南、荆南、河东 ===
  {
    id: 'qian-liu',
    name: '钱镠',
    title: '吴越太祖 · 武肃王',
    regime: '吴越',
    role: 'monarch',
    years: '852—932',
    monarchId: 'wy-qianliu',
    bio: '起家杭州八都，据有两浙十三州，筑钱塘江海塘、疏西湖，“善事中国，保境安民”，定下百年钱氏治国纲领。'
  },
  {
    id: 'qian-hongchu',
    name: '钱弘俶',
    title: '吴越忠懿王',
    regime: '吴越',
    role: 'monarch',
    years: '929—988',
    monarchId: 'wy-qianhongchu',
    bio: '钱镠之孙，谨奉中原并助宋灭南唐；978年献两浙十三州“纳土归宋”，保全数百万江南生灵免于战火。'
  },
  {
    id: 'wang-shenzhi',
    name: '王审知',
    title: '闽国太祖',
    regime: '闽国',
    role: 'monarch',
    years: '862—925',
    monarchId: 'min-wangshenzhi',
    bio: '固始入闽三王之首（继兄王潮），轻徭薄赋、兴办四门学、辟甘棠港通海商，使荒僻闽疆繁庶安定，惜身后诸子互相残杀。'
  },
  {
    id: 'ma-yin',
    name: '马殷',
    title: '南楚武穆王',
    regime: '南楚',
    role: 'monarch',
    years: '852—930',
    monarchId: 'chu-mayin',
    bio: '以茶桑贸易与铅铁钱立国湖湘，令楚国富裕一方；然临终遗命兄终弟及，酿成诸子“众驹争槽”内乱亡国。'
  },
  {
    id: 'liu-yan-sh',
    name: '刘䶮',
    title: '南汉高祖',
    regime: '南汉',
    role: 'monarch',
    years: '889—942',
    monarchId: 'nh-liuyan',
    bio: '917年于广州称帝建南汉，兴海外贸易与科举，然嗜好严刑酷法，为岭南带来独特而残酷的半世纪统治。'
  },
  {
    id: 'gao-jixing',
    name: '高季兴',
    title: '荆南武信王',
    regime: '荆南',
    role: 'monarch',
    years: '858—928',
    monarchId: 'jn-gaojixing',
    bio: '朱温养子出身，据江陵三州依托长江水运咽喉立南平国，传五世周旋列强三十九年。'
  },
  {
    id: 'sun-guangxian',
    name: '孙光宪',
    title: '荆南幕府重臣 · 史学家',
    regime: '荆南',
    role: 'minister',
    years: '901—968',
    bio: '辅佐高从诲至高继冲三代，以远见劝高继冲纳土降宋免遭兵祸；著《北梦琐言》，保存极多唐末五代珍贵史料。'
  },
  {
    id: 'liu-min',
    name: '刘旻',
    title: '北汉世祖',
    regime: '北汉',
    role: 'monarch',
    years: '895—954',
    monarchId: 'bh-liumin',
    bio: '刘知远之弟，951年因郭威代汉在太原称帝建北汉，倚辽抗周，954年高平之战大败于柴荣后忧愤而逝。'
  },
  {
    id: 'liu-jiyuan',
    name: '刘继元',
    title: '北汉英武帝',
    regime: '北汉',
    role: 'monarch',
    years: '？—991',
    monarchId: 'bh-liujiyuan',
    bio: '北汉末帝（刘钧外甥兼养子），凭太原坚城与辽援三挫宋太祖，979年降于宋太宗，宣告五代十国正式落幕。'
  },
  {
    id: 'yang-ye',
    name: '杨业（杨继业）',
    title: '北汉降将 · 北宋“杨无敌”',
    regime: '北汉 / 北宋',
    role: 'minister',
    years: '？—986',
    bio: '原名刘继业（北汉刘旻赐姓），北汉第一名将，979年刘继元降宋后方才归宋，镇守代州屡破辽兵，为宋辽边境传奇名将。'
  }
];

export const RELATIONSHIPS = [
  // === 1. 血缘与宗室（含义子） ===
  { source: 'li-keyong', target: 'li-cunxu', type: 'kinship', label: '亲生父子', detail: '李存勖承袭父李克用晋王爵位，克承遗志灭朱温建后唐。' },
  { source: 'li-keyong', target: 'li-siyuan', type: 'kinship', label: '养父与义子', detail: '李克用早年收沙陀勇将邈佶烈（李嗣源）为养子，赐名李嗣源，屡立大功。' },
  { source: 'li-siyuan', target: 'li-congke', type: 'kinship', label: '养父与义子', detail: '李嗣源战时收王氏子阿三为养子（李从珂），后从珂篡立为后唐末帝。' },
  { source: 'zhu-wen', target: 'zhu-youzhen', type: 'kinship', label: '父子', detail: '朱友贞为朱温庶子，讨杀弑父之兄朱友珪后继位后梁末帝。' },
  { source: 'shi-jingtang', target: 'shi-chonggui', type: 'kinship', label: '叔侄（嗣子）', detail: '石重贵为石敬瑭兄子，敬瑭将其养为子并最终承嗣后晋帝位。' },
  { source: 'liu-zhiyuan', target: 'liu-chengyou', type: 'kinship', label: '父子', detail: '刘承祐为后汉高祖刘知远次子，十八岁嗣立。' },
  { source: 'liu-zhiyuan', target: 'liu-min', type: 'kinship', label: '亲兄弟', detail: '刘旻为刘知远同胞弟，后汉亡后于太原建北汉延续刘氏香火。' },
  { source: 'guo-wei', target: 'chai-rong', type: 'kinship', label: '内侄兼养子', detail: '柴荣为郭威圣穆柴皇后兄之子，郭威诸子遭屠后遂立柴荣为嗣子继位。' },
  { source: 'chai-rong', target: 'chai-zongxun', type: 'kinship', label: '父子', detail: '柴宗训为周世宗柴荣第四子，七岁继位，半年后禅位于宋。' },
  { source: 'zhao-kuangyin', target: 'zhao-guangyi', type: 'kinship', label: '兄弟（兄终弟及）', detail: '宋太祖与宋太宗为亲兄弟，976年兄终弟及，完成最后统一。' },
  { source: 'wang-jian', target: 'wang-yan', type: 'kinship', label: '父子', detail: '王衍为前蜀高祖王建幼子，受宠封太子继位。' },
  { source: 'meng-zhixiang', target: 'meng-chang', type: 'kinship', label: '父子', detail: '孟昶为孟知祥第三子，十六岁继承后蜀基业。' },
  { source: 'yang-xingmi', target: 'yang-pu', type: 'kinship', label: '父子', detail: '杨溥为杨行密第四子，历经二兄之后继位南吴睿帝。' },
  { source: 'xu-wen', target: 'li-bian', type: 'kinship', label: '养父与义子', detail: '徐温收徐知诰（李昪）为养子，委以润州、金陵要职，实奠南唐取代杨吴之局。' },
  { source: 'li-bian', target: 'li-jing', type: 'kinship', label: '父子', detail: '李璟为南唐烈祖李昪长子。' },
  { source: 'li-jing', target: 'li-yu', type: 'kinship', label: '父子', detail: '李煜为南唐元宗李璟第六子，于金陵继位江南国主。' },
  { source: 'qian-liu', target: 'qian-hongchu', type: 'kinship', label: '祖孙', detail: '钱弘俶为武肃王钱镠之孙、世宗钱元瓘第九子，终奉祖训纳土归宋。' },
  { source: 'zhu-wen', target: 'gao-jixing', type: 'kinship', label: '养父与义子（赐姓朱）', detail: '高季兴早年为朱温侍从并被收为养子，后获授荆南节度使自成一国。' },

  // === 2. 后妃与姻亲 ===
  { source: 'li-siyuan', target: 'shi-jingtang', type: 'marriage', label: '岳父与女婿', detail: '石敬瑭娶后唐明宗李嗣源之女永宁公主（晋国长公主），故在明宗朝位高权重。' },
  { source: 'li-keyong', target: 'meng-zhixiang', type: 'marriage', label: '叔岳与侄婿', detail: '孟知祥娶李克用弟李克让之女琼华长公主，因而获李存勖重用镇蜀。' },
  { source: 'guo-wei', target: 'empress-chai-guowei', type: 'marriage', label: '结发夫妻', detail: '柴皇后佐郭威于微时，临终嘱其戒酒、爱护内侄柴荣。' },
  { source: 'chai-rong', target: 'fu-empress-elder', type: 'marriage', label: '元配夫妻', detail: '大符皇后聪慧贤淑，常以正言规劝柴荣，随驾南征时病故。' },
  { source: 'chai-rong', target: 'fu-empress-younger', type: 'marriage', detail: '继后小符后，柴荣病重册为皇后，辅幼帝临朝并见证陈桥禅让。' },
  { source: 'fu-empress-elder', target: 'fu-empress-younger', type: 'kinship', label: '亲姐妹（符彦卿之女）', detail: '魏王符彦卿二女先后嫁予周世宗柴荣为皇后。' },
  { source: 'li-yu', target: 'zhou-ehuang', type: 'marriage', label: '元配夫妻', detail: '李煜与大周后情深意笃、雅好音律，共谱霓裳词曲。' },
  { source: 'li-yu', target: 'zhou-nuhuang', type: 'marriage', label: '继配夫妻', detail: '大周后逝后三年，李煜立小周后为继后，同赴汴京亡国之路。' },
  { source: 'zhou-ehuang', target: 'zhou-nuhuang', type: 'kinship', label: '亲姐妹', detail: '周宗二女皆为南唐李煜皇后，史称大、小周后。' },
  { source: 'meng-chang', target: 'madam-huarui', type: 'marriage', label: '君主与慧妃', detail: '花蕊夫人深得孟昶宠爱，亡蜀后入宋宫作诗讽刺降将十四万。' },
  { source: 'guo-wei', target: 'cao-bin', type: 'marriage', label: '外甥与舅父（张氏姻亲）', detail: '曹彬母亲为郭威张贵妃之姊妹，柴荣亦以亲信礼遇曹彬。' },

  // === 3. 君臣与幕僚 ===
  { source: 'zhu-wen', target: 'jing-xiang', type: 'monarch_minister', label: '心腹谋主', detail: '敬翔辅佐朱温三十余年，草拟代唐建梁诏令与军国机要。' },
  { source: 'zhu-youzhen', target: 'wang-yanzhang', type: 'monarch_minister', label: '君臣（大将）', detail: '王彦章忠勇死战为后梁支撑战局，却遭末帝近臣忌妒未能尽其才。' },
  { source: 'li-keyong', target: 'zhou-dewei', type: 'monarch_minister', label: '晋王与大将', detail: '周德威佐李克用、李存勖征战河北中原，为晋军骨干支柱。' },
  { source: 'li-cunxu', target: 'zhou-dewei', type: 'monarch_minister', label: '主帅与先驱名将', detail: '胡柳陂之战周德威死战护军而殉难。' },
  { source: 'li-cunxu', target: 'guo-chongtao', type: 'monarch_minister', label: '君臣（灭梁灭蜀功臣）', detail: '郭崇韬助庄宗奇袭灭梁、七十日灭前蜀，终被庄宗猜忌冤杀。' },
  { source: 'li-siyuan', target: 'feng-dao', type: 'monarch_minister', label: '君臣（明宗朝宰相）', detail: '冯道任后唐明宗宰相期间劝农兴学，倡印《九经》。' },
  { source: 'shi-jingtang', target: 'sang-weihan', type: 'monarch_minister', label: '开国君臣', detail: '桑维翰主谋借契丹建晋并总揽财赋政务，为后晋第一重臣。' },
  { source: 'shi-jingtang', target: 'feng-dao', type: 'monarch_minister', label: '君臣', detail: '冯道续任后晋宰相，高祖逝后参与拥立石重贵。' },
  { source: 'shi-jingtang', target: 'liu-zhiyuan', type: 'monarch_minister', label: '君臣（元从大将）', detail: '刘知远曾数度救石敬瑭性命，为其镇守太原核心宿将。' },
  { source: 'liu-zhiyuan', target: 'guo-wei', type: 'monarch_minister', label: '君臣（托孤枢密使）', detail: '郭威助刘知远平定中原并受命辅佐隐帝。' },
  { source: 'guo-wei', target: 'fan-zhi', type: 'monarch_minister', label: '君臣（宰相）', detail: '范质深得郭威信赖，总揽后周法度与财赋改革。' },
  { source: 'chai-rong', target: 'wang-pu', type: 'monarch_minister', label: '明君与第一谋臣', detail: '王朴献《平边策》、整律历、定三征蓝图，柴荣视若左膀右臂。' },
  { source: 'chai-rong', target: 'fan-zhi', type: 'monarch_minister', label: '君臣（首辅）', detail: '范质长期出任后周宰相，并受周世宗托孤辅佐幼帝。' },
  { source: 'chai-rong', target: 'zhao-kuangyin', type: 'monarch_minister', label: '君主与殿前禁军统帅', detail: '柴荣赏识赵匡胤高平之战勇武，屡次拔擢至殿前都点检。' },
  { source: 'zhao-kuangyin', target: 'zhao-pu', type: 'monarch_minister', label: '开国君臣（首席谋相）', detail: '赵普自幕僚至北宋宰相，主导陈桥兵变与统一国策。' },
  { source: 'zhao-kuangyin', target: 'cao-bin', type: 'monarch_minister', label: '君主与平蜀平江南统帅', detail: '宋太祖重用曹彬以仁厚统兵，克成都、下金陵。' },
  { source: 'li-jing', target: 'han-xizai', type: 'monarch_minister', label: '君臣', detail: '韩熙载在南唐两朝历任高官，谏议多切中时弊却遭猜疑。' },
  { source: 'li-yu', target: 'han-xizai', type: 'monarch_minister', label: '君臣', detail: '李煜重韩熙载才望却疑其北方出身，韩熙载遂设夜宴韬晦自保。' },
  { source: 'gao-jixing', target: 'sun-guangxian', type: 'monarch_minister', label: '荆南幕府宾主', detail: '孙光宪在荆南佐高氏三代，撰《北梦琐言》并劝高继冲和平降宋。' },
  { source: 'liu-jiyuan', target: 'yang-ye', type: 'monarch_minister', label: '北汉君主与第一名将', detail: '杨业忠事北汉拒宋十余载，至刘继元出降后始受命归宋。' },

  // === 4. 政敌与更迭 ===
  { source: 'zhu-wen', target: 'li-keyong', type: 'rivalry', label: '毕生宿敌（梁晋争霸）', detail: '上源驿谋杀案结下血海深仇，梁晋连战二十余年决定唐末中原归属。' },
  { source: 'zhu-youzhen', target: 'li-cunxu', type: 'rivalry', label: '黄河十载死战 · 亡国灭朝', detail: '夹河鏖战十余年，923年李存勖奇袭开封，朱友贞殉国、后梁亡。' },
  { source: 'li-cunxu', target: 'wang-yan', type: 'rivalry', label: '灭前蜀（925）', detail: '925年后唐军七十日灭前蜀，次年李存勖杀王衍全族于秦川驿。' },
  { source: 'li-cunxu', target: 'li-siyuan', type: 'rivalry', label: '兵变易代（926）', detail: '邺都兵变后李嗣源倒戈向洛阳，兴教门之变庄宗身死，明宗登基。' },
  { source: 'li-congke', target: 'shi-jingtang', type: 'rivalry', label: '妹夫叛乱 · 后唐覆灭（936）', detail: '石敬瑭与李从珂互相猜忌，石敬瑭联合契丹南下，逼死末帝李从珂。' },
  { source: 'shi-jingtang', target: 'yelv-deguang', type: 'rivalry', label: '“儿皇帝”与契丹宗主（割十六州）', detail: '石敬瑭割让燕云十六州换取耶律德光册立，表面父子相称实则屈辱附庸。' },
  { source: 'yelv-deguang', target: 'shi-chonggui', type: 'rivalry', label: '辽晋决战 · 灭后晋（947）', detail: '石重贵不肯称臣引发辽军三次南侵，947年辽太宗破汴京俘石重贵北迁。' },
  { source: 'liu-chengyou', target: 'guo-wei', type: 'rivalry', label: '屠族逼反 · 后汉覆灭（950）', detail: '隐帝密诏杀郭威并屠郭威在京全家，逼成郭威反攻入汴，隐帝身亡。' },
  { source: 'guo-wei', target: 'liu-min', type: 'rivalry', label: '代汉与太原自立对抗（951）', detail: '郭威代汉杀刘赟，刘旻据太原称帝建北汉，两汉仇深似海。' },
  { source: 'chai-rong', target: 'liu-min', type: 'rivalry', label: '高平之战大破北汉（954）', detail: '柴荣刚登基即亲征高平，大溃刘旻与辽军主力。' },
  { source: 'chai-rong', target: 'li-jing', type: 'rivalry', label: '三征南唐 · 夺淮南十四州（955—958）', detail: '柴荣三度亲征迫使李璟割江北十四州、去帝号称江南国主。' },
  { source: 'zhao-kuangyin', target: 'chai-zongxun', type: 'rivalry', label: '陈桥兵变禅代（960）', detail: '赵匡胤陈桥驿黄袍加身回师开封，受周恭帝和平禅让建北宋。' },
  { source: 'zhao-kuangyin', target: 'meng-chang', type: 'rivalry', label: '北宋灭后蜀（965）', detail: '宋太祖遣王全斌等两路入蜀，六十六日灭后蜀。' },
  { source: 'zhao-kuangyin', target: 'li-yu', type: 'rivalry', label: '灭南唐（975）', detail: '“卧榻之侧，岂容他人鼾睡”，遣曹彬破金陵俘李煜。' },
  { source: 'cao-bin', target: 'li-yu', type: 'rivalry', label: '破金陵受降', detail: '975年十一月曹彬攻克金陵受李煜肉袒出降，严禁军士屠掠。' },
  { source: 'zhao-guangyi', target: 'qian-hongchu', type: 'rivalry', label: '纳土归宋（978）', detail: '钱弘俶朝觐宋太宗，主动献两浙十三州并入北宋版图。' },
  { source: 'zhao-guangyi', target: 'liu-jiyuan', type: 'rivalry', label: '平北汉终结五代十国（979）', detail: '宋太宗亲征太原击退辽援并毁晋阳城，刘继元出降，分裂时代终结。' },
  { source: 'li-jing', target: 'wang-shenzhi', type: 'rivalry', label: '南唐灭闽（945 · 闽后裔王延政降）', detail: '李璟趁闽国王审知诸子自相残杀之机派兵灭闽，收编八闽部分版图。' },
  { source: 'li-jing', target: 'ma-yin', type: 'rivalry', label: '南唐灭南楚（951 · 马氏宗室乱亡）', detail: '李璟趁马殷诸子内哄遣边镐入长沙灭马楚，短暂并有湖南。' }
];
