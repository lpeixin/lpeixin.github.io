window.CAHistory = window.CAHistory || {};

/**
 * 六大国运周期（兼作历史时期分组、筛选项与宏观分析卡片）
 */
window.CAHistory.eras = [
  {
    id: "foundation",
    name: "殖民与联邦奠基期",
    shortName: "联邦奠基",
    years: "1867–1896",
    pmRange: "第 1–6 位总理",
    description: "从最初四省迈向横跨大陆的自治领，修筑加拿大太平洋铁路、推行高关税“国家政策”，并在政治丑闻与宗教学校危机中完成早期政党磨合。",
    sovereigntyStage: "大英帝国自治领初期（外交与修宪仍受伦敦节制）",
    economyStage: "皮毛与木材逐步让位于铁路基建、西部垦荒与早期关税保护制造",
    usRelation: "防范美国北扩，以东西向铁路与高关税构建独立于美国的国内市场"
  },
  {
    id: "dominion-ww1",
    name: "自治领崛起与一战成人礼",
    shortName: "自治领与一战",
    years: "1896–1920",
    pmRange: "第 7–8 位总理",
    description: "“二十世纪属于加拿大”的西部移民与小麦繁荣；一战维米岭战役赢得民族自豪，战后以独立身份签署凡尔赛和约并加入国联。",
    sovereigntyStage: "半独立自治领迈向国际法主体（独立签约、参加帝国战时内阁）",
    economyStage: "草原三省小麦经济起飞，水电、采矿与战时军工迅猛扩张",
    usRelation: "英美关系缓和，1911 年互惠贸易争议落空，但对美资本依赖开始升温"
  },
  {
    id: "depression-ww2",
    name: "大萧条与二战工业化跃升",
    shortName: "萧条与二战",
    years: "1920–1948",
    pmRange: "第 9–11 位总理",
    description: "历经金-宾宪政危机与《1931年威斯敏斯特法案》法理独立；熬过严酷大萧条后在二战中跃升为全球第四大军事工业国，并开启福利国家雏形。",
    sovereigntyStage: "《威斯敏斯特法案》确立立法完全平等，1939 年独立对德宣战",
    economyStage: "成立加拿大央行与 CBC，二战催生航空、铝业、汽车与重工业体系",
    usRelation: "《奥格登斯堡协定》确立北美联合防务，经济贸易重心加速由英转美"
  },
  {
    id: "golden-welfare",
    name: "战后黄金时代与福利国家成型",
    shortName: "黄金时代",
    years: "1948–1968",
    pmRange: "第 12–14 位总理",
    description: "纽芬兰并入完成十省版图，参与创建北约与维和机制；枫叶国旗、全民医保（Medicare）与养老金计划（CPP）共同塑造现代加拿大国民认同。",
    sovereigntyStage: "中等强国黄金外交期（诺贝尔和平奖与独特维和角色）",
    economyStage: "圣劳伦斯海道通航、石油发现与汽车协议带来战后中产阶层繁荣",
    usRelation: "在 NORAD 协同防务与冷战核武器、古巴导弹危机中既协作又保持自主"
  },
  {
    id: "repatriation-nafta",
    name: "宪法独立与北美一体化",
    shortName: "修宪与自贸",
    years: "1968–2003",
    pmRange: "第 15–20 位总理",
    description: "官方双语与多元文化入法，历经两次魁北克独立公投考验；1982 年修宪彻底脱离英国立法管辖，随后通过 CUSFTA/NAFTA 深度融入北美市场。",
    sovereigntyStage: "《1982年宪法法案》与《权利与自由宪章》实现完全主权独立",
    economyStage: "服务业、金融、能源与汽车跨境产业链高度融合，90 年代根除财政赤字",
    usRelation: "贸易对美依存度一度逾八成；在伊拉克战争等议题上仍坚持独立判断"
  },
  {
    id: "modern-rebalance",
    name: "21世纪资源/科技转型与地缘再平衡",
    shortName: "21世纪新变局",
    years: "2003–2026",
    pmRange: "第 21–24 位总理",
    description: "稳健度过 2008 年金融危机与新冠疫情，但面临通胀、住房与移民承载压力；2025 年马克·卡尼就任第 24 任总理，直面美加关税摩擦并推进经济主权多元化。",
    sovereigntyStage: "全球多元阵营中的资源、能源与 AI 创新强国，强化国防与北极主权",
    economyStage: "油气/关键矿产、清洁能源、AI 科研与数字服务并行，降低单一市场依赖",
    usRelation: "从 USMCA 协作迈向 2025–2026 关税与产业博弈，积极拓展欧亚多元化贸易"
  }
];

/**
 * 图表 1：加拿大国运综合指数与主权演进趋势（1867–2026）
 */
window.CAHistory.fortuneCurve = [
  { year: 1867, sovereignty: 28, power: 18, event: "《1867年英属北美法案》生效", detail: "四个殖民地合并为加拿大自治领，但外交与修宪权仍在英国。", targetPm: 1 },
  { year: 1885, sovereignty: 36, power: 26, event: "加拿大太平洋铁路贯通", detail: "首次实现从大西洋到太平洋的陆路连接，巩固西部主权。", targetPm: 1 },
  { year: 1905, sovereignty: 44, power: 40, event: "阿尔伯塔与萨斯喀彻温建省", detail: "西部移民与小麦繁荣推动人口快速突破 600 万。", targetPm: 7 },
  { year: 1917, sovereignty: 58, power: 52, event: "维米岭战役", detail: "四个加拿大师首次联合独立作战获胜，被视为“国家诞生时刻”。", targetPm: 8 },
  { year: 1919, sovereignty: 66, power: 55, event: "独立签署《凡尔赛和约》", detail: "首次作为独立成员参与国际和约并加入国际联盟。", targetPm: 8 },
  { year: 1931, sovereignty: 80, power: 38, event: "《威斯敏斯特法案》& 大萧条", detail: "法理上获完全立法独立；但同期遭遇大萧条出口与就业暴跌。", targetPm: 10 },
  { year: 1945, sovereignty: 86, power: 78, event: "二战胜利与工业化跃升", detail: "跃居全球第四大军事工业体，成为联合国与布雷顿森林创始国。", targetPm: 10 },
  { year: 1957, sovereignty: 88, power: 82, event: "苏伊士运河维和与诺贝尔和平奖", detail: "皮尔逊开创现代联合国维和行动，中等强国外交声望达高峰。", targetPm: 12 },
  { year: 1965, sovereignty: 91, power: 85, event: "枫叶国旗与全民医保诞生", detail: "确立鲜明国家符号并奠定现代福利国家支柱。", targetPm: 14 },
  { year: 1982, sovereignty: 100, power: 84, event: "《1982年宪法法案》回归", detail: "彻底终止英国议会对加拿大的立法管辖，实现 100% 完全主权独立。", targetPm: 15 },
  { year: 1994, sovereignty: 100, power: 88, event: "北美自由贸易协定（NAFTA）", detail: "全面融入北美统一大市场，大幅提振出口与制造业。", targetPm: 20 },
  { year: 2000, sovereignty: 100, power: 92, event: "财政盈余与黄金增长期", detail: "成功终结长期联邦赤字，科技与能源出口双轮驱动。", targetPm: 20 },
  { year: 2008, sovereignty: 100, power: 86, event: "全球金融危机稳健应对", detail: "凭借严密银行监管避开美国式银行倒闭潮，经济恢复速度领跑 G7。", targetPm: 22 },
  { year: 2020, sovereignty: 100, power: 80, event: "新冠疫情与供应链冲击", detail: "实施 CERB 等大规模纾困，同时推高联邦债务与后期通胀压力。", targetPm: 23 },
  { year: 2025, sovereignty: 100, power: 83, event: "马克·卡尼就任第 24 任总理", detail: "面对美加关税摩擦与贸易重塑，推动取消消费者碳税与经济多元化转型。", targetPm: 24 },
  { year: 2026, sovereignty: 100, power: 84, event: "经济主权与地缘再平衡", detail: "强化跨洋贸易协定、国防自主与北极主权布局。", targetPm: 24 }
];

/**
 * 图表 3：领土扩张与联邦版图演进时间轴（1867–1999，共 10 省 3 地区）
 */
window.CAHistory.territoryTimeline = [
  { year: 1867, units: 4, area: 91, label: "4 省", title: "联邦创始四省", detail: "安大略、魁北克、新不伦瑞克、新斯科舍合并建立自治领。" },
  { year: 1870, units: 5, area: 860, label: "5 省 + 地区", title: "购入鲁珀特地 & 曼尼托巴建省", detail: "向哈德逊湾公司购入广大西北领地，领土面积瞬间跃升近 9 倍。" },
  { year: 1871, units: 6, area: 954, label: "6 省", title: "不列颠哥伦比亚（BC）加入", detail: "联邦承诺十年内修建太平洋铁路直抵太平洋沿岸。" },
  { year: 1873, units: 7, area: 955, label: "7 省", title: "爱德华王子岛（PEI）加入", detail: "联邦代偿其铁路债务并承诺常年渡轮连接。" },
  { year: 1898, units: 7, area: 955, label: "育空地区设立", title: "育空淘金热催生独立地区", detail: "克朗代克淘金热潮推动设立育空地区以强化北疆主权。" },
  { year: 1905, units: 9, area: 955, label: "9 省", title: "阿尔伯塔与萨斯喀彻温建省", detail: "伴随西部大开发与移民激增，草原三省版图完整成形。" },
  { year: 1949, units: 10, area: 998, label: "10 省", title: "纽芬兰与拉布拉多加入", detail: "公投险胜脱离英国并入联邦，大西洋门户完整闭合。" },
  { year: 1999, units: 13, area: 998, label: "10 省 3 地区", title: "努纳武特地区正式成立", detail: "自西北地区划出，落实因纽特人最大规模土地协议与自治权。" }
];
