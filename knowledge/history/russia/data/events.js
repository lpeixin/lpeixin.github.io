window.RUHistory = window.RUHistory || {};

/**
 * 重大历史事件与“世界大事件 ↔ 俄罗斯影响”双向联动数据
 */
window.RUHistory.events = [
  {
    id: "ev-kulikovo",
    year: "1380",
    eraId: "rus-muscovy",
    type: "战争与扩张",
    title: "库利科沃战役",
    worldContext: "金帐汗国因内讧与黑死病余波实力衰退，东欧诸国寻求摆脱游牧帝国控制。",
    russiaImpact: "德米特里·顿斯科伊首次正面击败蒙古主力，打破“蒙古不可战胜”神话，确立莫斯科作为罗斯反抗中心。",
    leaderId: "dmitry"
  },
  {
    id: "ev-ugra",
    year: "1480",
    eraId: "rus-muscovy",
    type: "改革与制度",
    title: "乌格拉河对峙（终结鞑靼枷锁）",
    worldContext: "奥斯曼帝国已攻陷君士坦丁堡（1453），东正教世界寻求新庇护者。",
    russiaImpact: "伊凡三世正式停止向汗国纳贡，莫斯科迎娶拜占庭末代公主、采纳双头鹰国徽，开启独立主权国家时代。",
    leaderId: "ivan3"
  },
  {
    id: "ev-tsardom",
    year: "1547",
    eraId: "tsardom",
    type: "改革与制度",
    title: "伊凡四世加冕为首位“沙皇”",
    worldContext: "欧洲民族国家兴起、西班牙与奥斯曼帝国强势扩张。",
    russiaImpact: "确立高度集权的沙皇专制制度，随即吞并喀山与阿斯特拉罕汗国，打通伏尔加河至里海通道。",
    leaderId: "ivan4"
  },
  {
    id: "ev-smuta",
    year: "1612–1613",
    eraId: "tsardom",
    type: "革命与政变",
    title: "波扎尔斯基光复莫斯科与罗曼诺夫建朝",
    worldContext: "波兰立陶宛联邦与瑞典王国乘虚介入东欧权力真空。",
    russiaImpact: "终结混乱时代，全俄缙绅会议推举米哈伊尔·罗曼诺夫登基，开启长达 304 年的新王朝。",
    leaderId: "mikhail"
  },
  {
    id: "ev-nerchinsk",
    year: "1689",
    eraId: "tsardom",
    type: "战争与扩张",
    title: "中俄《尼布楚条约》签署",
    worldContext: "清朝康熙时期国力强盛，与东扩至黑龙江流域的俄国探险军直接碰撞。",
    russiaImpact: "这是中国历史上首个近代平等边界条约，暂时划定东段边界，开启中俄长期茶马通商。",
    leaderId: "ivan5"
  },
  {
    id: "ev-great-northern",
    year: "1700–1721",
    eraId: "empire",
    type: "战争与扩张",
    title: "大北方战争与建圣彼得堡",
    worldContext: "西欧航海与军事革命日新月异，瑞典波罗的海霸权衰落。",
    russiaImpact: "彼得一世击败瑞典取得波罗的海出海口，于 1721 年宣布建立俄罗斯帝国并全面推行西化改革。",
    leaderId: "peter1"
  },
  {
    id: "ev-french-rev",
    year: "1789–1795",
    eraId: "empire",
    type: "外部冲击",
    title: "法国大革命与瓜分波兰",
    worldContext: "法国推翻君主制震撼全欧保守王室，反法同盟战争爆发。",
    russiaImpact: "叶卡捷琳娜二世转向保守打压国内启蒙思想，并借机联合普奥完成三次瓜分波兰，疆域西推至中欧。",
    leaderId: "catherine2"
  },
  {
    id: "ev-1812",
    year: "1812–1815",
    eraId: "empire",
    type: "战争与扩张",
    title: "1812 年卫国战争与维也纳会议",
    worldContext: "拿破仑大陆封锁体系覆盖欧洲，强逼俄国遵从。",
    russiaImpact: "俄国以焦土战术与严冬摧毁法军主力并攻入巴黎，确立“欧洲宪兵”地位；但远征见闻亦启发十二月党人起义。",
    leaderId: "alexander1"
  },
  {
    id: "ev-crimean",
    year: "1853–1856",
    eraId: "empire",
    type: "外部冲击",
    title: "克里米亚战争战败",
    worldContext: "英法凭借蒸汽铁甲舰与线膛步枪完成第一次工业革命军事转化。",
    russiaImpact: "惨败暴露农奴制与前工业军队落后，彻底击碎尼古拉一世保守神话，直接倒逼 1861 年废除农奴制。",
    leaderId: "nicholas1"
  },
  {
    id: "ev-emancipation",
    year: "1861",
    eraId: "empire",
    type: "改革与制度",
    title: "废除农奴制与大改革",
    worldContext: "欧美工业革命深化、美国同期爆发南北战争解放黑奴。",
    russiaImpact: "解放逾 2300 万农奴并改革司法与地方自治，为铁路与工业资本腾飞释放劳动力，但赎金负担引发农村积怨。",
    leaderId: "alexander2"
  },
  {
    id: "ev-russo-japanese",
    year: "1904–1905",
    eraId: "empire",
    type: "外部冲击",
    title: "日俄战争战败与 1905 革命",
    worldContext: "日本经明治维新崛起为东亚近代海军强国。",
    russiaImpact: "对马海战与旅顺失守极大震撼帝国合法性，引发“流血星期日”与首次立宪设立国家杜马。",
    leaderId: "nicholas2"
  },
  {
    id: "ev-1917",
    year: "1917",
    eraId: "soviet",
    type: "革命与政变",
    title: "二月革命与十月革命",
    worldContext: "第一次世界大战造成欧洲三大帝国（俄、德、奥匈）同步崩解。",
    russiaImpact: "沙皇退位、临时政府倾覆，布尔什维克建立全球首个苏维埃社会主义国家，退出一战并重塑 20 世纪国际格局。",
    leaderId: "lenin"
  },
  {
    id: "ev-industrialization",
    year: "1929–1939",
    eraId: "soviet",
    type: "经济与科技",
    title: "五年计划与高速工业化",
    worldContext: "资本主义世界爆发 1929 年经济大萧条，工业产出骤跌。",
    russiaImpact: "苏联借助指令计划与农业集体化快速跃居欧洲第一工业国，但伴随严酷大饥荒与大清洗政治灾难。",
    leaderId: "stalin"
  },
  {
    id: "ev-ww2",
    year: "1941–1945",
    eraId: "soviet",
    type: "战争与扩张",
    title: "伟大卫国战争（苏德战争）",
    worldContext: "纳粹德国席卷欧陆，美英苏组成反法西斯同盟。",
    russiaImpact: "历经莫斯科、斯大林格勒与库尔斯克战役攻克柏林，付出逾 2600 万生命代价，换来战后超级大国与安理会席位。",
    leaderId: "stalin"
  },
  {
    id: "ev-sputnik",
    year: "1957–1961",
    eraId: "soviet",
    type: "经济与科技",
    title: "第一颗人造卫星与加加林太空飞行",
    worldContext: "美苏冷战军备与科技竞赛进入白热化。",
    russiaImpact: "苏联航天一度领跑全球，极大提振社会主义阵营信心，也刺激美国倾全力启动阿波罗登月计划。",
    leaderId: "khrushchev"
  },
  {
    id: "ev-cuban-missile",
    year: "1962.10",
    eraId: "soviet",
    type: "外部冲击",
    title: "古巴导弹危机",
    worldContext: "美国此前在土耳其部署核导弹，冷战核威慑达到生死边缘。",
    russiaImpact: "美苏对峙 13 天后妥协撤弹，既建立热线防止核误判，也促成苏联内部对赫鲁晓夫冒进的不满。",
    leaderId: "khrushchev"
  },
  {
    id: "ev-oil-stagnation",
    year: "1973–1986",
    eraId: "soviet",
    type: "经济与科技",
    title: "全球油价暴涨与 1986 年暴跌冲击",
    worldContext: "中东石油危机推高油价后，沙特于 1985–1986 年增产致油价腰斩。",
    russiaImpact: "高油价曾掩盖苏联经济僵化，油价崩盘令外汇收入锐减，直接加剧阿富汗战后的财政破产危机。",
    leaderId: "gorbachev"
  },
  {
    id: "ev-collapse-1991",
    year: "1991.12",
    eraId: "soviet",
    type: "革命与政变",
    title: "“八一九事件”与苏联解体",
    worldContext: "东欧剧变、冷战格局瓦解，西方自由市场全球化席卷世界。",
    russiaImpact: "15 个加盟共和国各自独立，俄罗斯联邦作为国际法主体继承核武库与联合国常任理事国席位。",
    leaderId: "gorbachev"
  },
  {
    id: "ev-shock-1998",
    year: "1992–1998",
    eraId: "modern",
    type: "经济与科技",
    title: "休克疗法与 1998 年金融违约",
    worldContext: "1997 年亚洲金融风暴波及新兴市场与大宗商品价格。",
    russiaImpact: "物价恶性通胀、寡头崛起与国债违约重创民众生活，直接为 2000 年强势中央集权政治转向铺路。",
    leaderId: "yeltsin"
  },
  {
    id: "ev-nato-crimea",
    year: "1999–2014",
    eraId: "modern",
    type: "外部冲击",
    title: "北约东扩与 2014 年克里米亚事件",
    worldContext: "波兰、波罗的海三国等相继加入北约，2014 年乌克兰政局剧变。",
    russiaImpact: "俄罗斯安全焦虑急剧升温，收回克里米亚并引发欧美长期制裁，加速战略与经贸“转向东方”。",
    leaderId: "putin2"
  },
  {
    id: "ev-ukraine-2022",
    year: "2022–2026",
    eraId: "modern",
    type: "战争与扩张",
    title: "俄乌冲突全面升级与全球制裁重构",
    worldContext: "芬兰与瑞典加入北约，全球能源、粮食与支付体系加速阵营化。",
    russiaImpact: "欧俄关系跌至冷战后冰点，俄经济转向军工拉动、本币结算与中印等亚太能源贸易替代。",
    leaderId: "putin2"
  }
];
