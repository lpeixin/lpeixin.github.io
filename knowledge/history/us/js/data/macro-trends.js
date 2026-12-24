window.USHistory = window.USHistory || {};

/**
 * 美国国运宏观趋势可视化数据（用于 ECharts 四组图表）
 */
window.USHistory.macroTrends = {
  /**
   * 图表 1：美国国运综合演进曲线（1789–2026）
   * score 为综合历史相对指数（0–100，示意性综合指标：领土、经济、科技、国际影响力、制度稳定性）
   */
  destinyCurve: [
    { year: 1789, score: 12, stage: "孤立建国", event: "联邦宪法生效", detail: "人口约 390 万，国力远逊英法列强，专注于制度稳定与偿债信用。", targetPresident: 1 },
    { year: 1803, score: 20, stage: "大陆扩张起步", event: "路易斯安那购地", detail: "国土面积一夜翻倍，彻底打通密西西比河内陆航道。", targetPresident: 3 },
    { year: 1815, score: 24, stage: "大陆扩张起步", event: "1812年战争结束", detail: "赢得“第二次独立战争”信心，国内制造业与民族认同显著增强。", targetPresident: 4 },
    { year: 1823, score: 27, stage: "区域强权", event: "《门罗宣言》", detail: "宣布美洲不再是欧洲殖民对象，奠定西半球势力范围主张。", targetPresident: 5 },
    { year: 1848, score: 38, stage: "大陆帝国成型", event: "美墨战争结束", detail: "领土跨越落基山直抵太平洋，同年加州发现金矿引爆西进浪潮。", targetPresident: 11 },
    { year: 1861, score: 26, stage: "内战危机", event: "南北战争爆发", detail: "联邦一度濒临分裂，国力与人口遭遇建国以来最大内耗。", targetPresident: 16 },
    { year: 1865, score: 42, stage: "统一与工业起飞", event: "内战结束与废奴", detail: "联邦重新统一、废除奴隶制，扫除统一全国市场的最后障碍。", targetPresident: 16 },
    { year: 1894, score: 56, stage: "工业霸主崛起", event: "跃居世界第一工业国", detail: "钢铁、铁路与电气革命使美国工业总产值超越英国。", targetPresident: 24 },
    { year: 1918, score: 66, stage: "迈向全球舞台", event: "一战胜利", detail: "由债务国转为全球最大债权国，开始参与全球和平秩序塑造。", targetPresident: 28 },
    { year: 1932, score: 46, stage: "大萧条低谷", event: "经济大萧条谷底", detail: "失业率逼近 25%，银行体系瘫痪，触发罗斯福新政重构政府职能。", targetPresident: 31 },
    { year: 1945, score: 88, stage: "世界霸权确立", event: "二战胜利与布雷顿森林", detail: "本土未遭战火破坏，工业产能占全球近半，美元与联合国体系建立。", targetPresident: 32 },
    { year: 1969, score: 85, stage: "冷战博弈", event: "阿波罗 11 号登月", detail: "科技与军力达冷战高峰，但国内同时面临越战泥潭与社会撕裂。", targetPresident: 37 },
    { year: 1979, score: 74, stage: "滞胀与调整", event: "第二次石油危机与滞胀", detail: "高通胀、伊朗人质危机与制造业竞争引发国内信心低谷。", targetPresident: 39 },
    { year: 1991, score: 95, stage: "单极巅峰", event: "苏联解体", detail: "冷战以美国胜出告终，成为全球唯一超级大国。", targetPresident: 41 },
    { year: 2000, score: 96, stage: "新经济高峰", event: "互联网革命与财政盈余", detail: "信息科技引领全球创新，联邦财政连续四年实现盈余。", targetPresident: 42 },
    { year: 2008, score: 82, stage: "金融危机冲击", event: "次贷与全球金融危机", detail: "华尔街海啸重创实体经济与美式金融模式信誉。", targetPresident: 43 },
    { year: 2020, score: 78, stage: "疫情与撕裂", event: "新冠疫情全球大流行", detail: "公共卫生冲击、通胀与社会极化叠加，加速全球供应链重组。", targetPresident: 45 },
    { year: 2023, score: 84, stage: "科技与多极博弈", event: "AI 革命与产业回流", detail: "生成式 AI 巩固科技优势，同时面对债务高企与地缘竞争。", targetPresident: 46 },
    { year: 2025, score: 83, stage: "新变局调整期", event: "第 47 任特朗普就职", detail: "高关税、制造回流与盟友责任重塑引发全球贸易与地缘秩序再平衡。", targetPresident: 47 },
    { year: 2026, score: 84, stage: "新变局调整期", event: "建国 250 周年之际", detail: "在技术创新优势、财政赤字压力与多极化挑战之间探索新平衡。", targetPresident: 47 }
  ],

  /**
   * 图表 2：领土面积（万 km²）与人口（百万）变迁
   */
  territoryPop: [
    { year: 1790, area: 230, population: 3.9, states: 13, milestone: "首次人口普查（13 州）" },
    { year: 1803, area: 440, population: 5.8, states: 17, milestone: "路易斯安那购地" },
    { year: 1820, area: 463, population: 9.6, states: 23, milestone: "佛罗里达并入后" },
    { year: 1848, area: 775, population: 21.8, states: 30, milestone: "得克萨斯合并与美墨战争割地" },
    { year: 1860, area: 783, population: 31.4, states: 33, milestone: "内战前夕" },
    { year: 1867, area: 935, population: 37.0, states: 37, milestone: "向俄国购得阿拉斯加" },
    { year: 1898, area: 937, population: 73.5, states: 45, milestone: "夏威夷并入" },
    { year: 1920, area: 937, population: 106.0, states: 48, milestone: "城市人口首超农村" },
    { year: 1950, area: 937, population: 151.3, states: 48, milestone: "战后婴儿潮" },
    { year: 1960, area: 963, population: 179.3, states: 50, milestone: "阿拉斯加与夏威夷正式建州（50 州）" },
    { year: 1980, area: 963, population: 226.5, states: 50, milestone: "太阳带人口崛起" },
    { year: 2000, area: 963, population: 281.4, states: 50, milestone: "新世纪千禧年" },
    { year: 2020, area: 963, population: 331.4, states: 50, milestone: "疫情前夕普查" },
    { year: 2025, area: 963, population: 341.0, states: 50, milestone: "建国 250 周年近前" }
  ],

  /**
   * 图表 3：政党执政时长与任期分布（累计至 2026 年）
   */
  partySummary: [
    { party: "共和党", key: "rep", years: 94, terms: 20, note: "林肯至特朗普 #47（含非连续任期；第 47 任按当前已执政计）" },
    { party: "民主党", key: "dem", years: 93, terms: 16, note: "杰克逊至拜登（含克利夫兰 #22/#24 及富兰克林·罗斯福四任）" },
    { party: "民主共和党", key: "demrep", years: 28, terms: 4, note: "杰斐逊、麦迪逊、门罗、约翰·昆西·亚当斯" },
    { party: "辉格党", key: "whig", years: 8, terms: 4, note: "哈里森、泰勒、泰勒（后无党籍）、菲尔莫尔（短命多变）" },
    { party: "无党籍", key: "none", years: 10, terms: 1, note: "乔治·华盛顿（8年）及泰勒被开除党籍期间约2年（此处仅计华盛顿任期1次）" },
    { party: "联邦党", key: "federalist", years: 4, terms: 1, note: "约翰·亚当斯（唯一正式联邦党籍总统）" }
  ],

  /**
   * 图表 4：重大内外冲击事件时间分布图
   * type: 'domestic'（美国国内大事件） | 'world'（世界大事件对美国的影响）
   */
  shockEvents: [
    { year: 1776, type: "domestic", impact: 9.5, title: "《独立宣言》与建国", summary: "宣告脱离大英帝国，确立天赋人权与人民主权原则。", targetFounding: "declaration-1776" },
    { year: 1787, type: "domestic", impact: 9.6, title: "费城制宪会议", summary: "制定联邦宪法与三权分立制度，奠定现代美国政治框架。", targetFounding: "constitutional-convention-1787" },
    { year: 1789, type: "world", impact: 8.4, title: "法国大革命爆发", summary: "引发欧洲二十余年战争，也造成美国早期亲英派与亲法派的政党分裂。", targetPresident: 1 },
    { year: 1803, type: "domestic", impact: 8.8, title: "路易斯安那购地", summary: "领土面积翻倍，为向西部大陆扩张打开通道。", targetPresident: 3 },
    { year: 1812, type: "world", impact: 7.5, title: "拿破仑战争与 1812 战争", summary: "英法封锁波及美国航运并触发第二次美英战争，促成美国工业起步。", targetPresident: 4 },
    { year: 1823, type: "world", impact: 7.8, title: "拉美独立浪潮与《门罗宣言》", summary: "回应欧洲神圣同盟干涉威胁，宣布美洲事务独立原则。", targetPresident: 5 },
    { year: 1848, type: "domestic", impact: 8.6, title: "美墨战争与淘金热", summary: "获得加州与西南广大领土，推动铁路与人口西进狂潮。", targetPresident: 11 },
    { year: 1848, type: "world", impact: 6.5, title: "欧洲 1848 革命浪潮", summary: "大批德意志、爱尔兰移民赴美，充实北美工业与农业劳动力。", targetPresident: 11 },
    { year: 1861, type: "domestic", impact: 10.0, title: "美国南北战争爆发", summary: "建国以来最严峻生存危机，最终维系联邦统一并废除奴隶制。", targetPresident: 16 },
    { year: 1869, type: "domestic", impact: 8.2, title: "横贯大陆铁路贯通", summary: "打通全国统一大市场，催生工业革命与镀金时代。", targetPresident: 18 },
    { year: 1898, type: "world", impact: 7.9, title: "美西战争与列强瓜分潮", summary: "美国夺取菲律宾、波多黎各与关岛，正式踏上海外扩张舞台。", targetPresident: 25 },
    { year: 1913, type: "domestic", impact: 8.5, title: "美联储体系建立", summary: "确立现代中央银行制度，重塑美国金融稳定性与货币调控能力。", targetPresident: 28 },
    { year: 1914, type: "world", impact: 9.0, title: "第一次世界大战", summary: "欧洲流血耗尽实力，美国靠军火贸易与贷款跃升为世界最大债权国。", targetPresident: 28 },
    { year: 1929, type: "domestic", impact: 9.8, title: "1929 华尔街股灾与大萧条", summary: "全球经济陷入十年寒冬，促使罗斯福新政大幅拓展联邦政府权能。", targetPresident: 31 },
    { year: 1939, type: "world", impact: 9.9, title: "第二次世界大战", summary: "珍珠港遇袭使美国彻底告别孤立主义，成为战后超级大国与秩序缔造者。", targetPresident: 32 },
    { year: 1944, type: "world", impact: 9.2, title: "布雷顿森林体系确立", summary: "美元挂钩黄金并主导国际贸易结算，建立延续至今的金融霸权根基。", targetPresident: 32 },
    { year: 1947, type: "world", impact: 9.1, title: "冷战铁幕与杜鲁门主义", summary: "美苏两极对峙开启，深刻塑造美国外交、军工复合体与太空竞赛。", targetPresident: 33 },
    { year: 1964, type: "domestic", impact: 8.7, title: "《1964 年民权法案》", summary: "法律上终结种族隔离制度，推动美国社会结构深刻转型。", targetPresident: 36 },
    { year: 1973, type: "world", impact: 8.3, title: "第一次石油危机与滞胀", summary: "中东石油禁运引发欧美滞胀，推动经济政策向新自由主义转向。", targetPresident: 37 },
    { year: 1991, type: "world", impact: 9.5, title: "苏联解体与冷战终结", summary: "两极格局瓦解，美国进入“单极时刻”并主导新一轮全球化浪潮。", targetPresident: 41 },
    { year: 1995, type: "domestic", impact: 8.8, title: "互联网商业化革命", summary: "硅谷科技集群崛起，巩固美国在新经济与信息技术领域的全球领导力。", targetPresident: 42 },
    { year: 2001, type: "world", impact: 9.3, title: "9·11 恐怖袭击", summary: "美国本土遭袭触发阿富汗与伊拉克战争，外交与国内安全格局剧变。", targetPresident: 43 },
    { year: 2008, type: "domestic", impact: 9.4, title: "2008 全球金融危机", summary: "次贷泡沫破裂引发大衰退，重塑货币政策并加剧国内民粹思潮。", targetPresident: 43 },
    { year: 2020, type: "world", impact: 9.5, title: "新冠疫情全球大流行", summary: "重创公共卫生与供应链，催生超大规模财政刺激与高通胀周期。", targetPresident: 45 },
    { year: 2022, type: "world", impact: 8.4, title: "俄乌冲突与地缘重构", summary: "强化北约团结的同时加速能源、粮食与全球阵营分化。", targetPresident: 46 },
    { year: 2023, type: "domestic", impact: 8.6, title: "生成式 AI 产业爆发", summary: "掀开新一轮科技革命浪潮，美国半导体与大模型生态成为竞争焦点。", targetPresident: 46 },
    { year: 2025, type: "domestic", impact: 8.5, title: "特朗普 #47 新政与关税博弈", summary: "重启全面关税谈判、强化移民管控与制造业回流，引发全球贸易重组。", targetPresident: 47 }
  ]
};
