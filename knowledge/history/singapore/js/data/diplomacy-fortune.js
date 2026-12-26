/**
 * 国运趋势、人均 GDP、双轨时间轴与大国关系演变数据
 */

export const gdpFortuneSeries = [
  { year: 1965, gdp: 516, fortune: 26, pres: 1, event: "正式独立建国", note: "无自然资源、缺乏腹地、英军拟撤军，生存焦虑极高。" },
  { year: 1967, gdp: 626, fortune: 33, pres: 1, event: "东盟成立 & 国民服役", note: "建立国防自主并开启区域多边合作。" },
  { year: 1970, gdp: 925, fortune: 44, pres: 1, event: "工业化初见成效", note: "跨国制造与炼油基地在裕廊迅速成型。" },
  { year: 1973, gdp: 1916, fortune: 48, pres: 2, event: "第一次石油危机", note: "高通胀冲击，但炼油与航运枢纽地位反获巩固。" },
  { year: 1978, gdp: 3423, fortune: 59, pres: 2, event: "邓小平访新", note: "区域地缘改善，新加坡发展模式获高度关注。" },
  { year: 1981, gdp: 5511, fortune: 66, pres: 2, event: "樟宜机场启用", note: "巩固亚太航空枢纽地位，迈入“亚洲四小龙”。" },
  { year: 1985, gdp: 6996, fortune: 55, pres: 3, event: "首次严重经济衰退", note: "高工资与全球电子周期低谷引发转型阵痛。" },
  { year: 1990, gdp: 11862, fortune: 73, pres: 4, event: "新中建交 & 2G交棒", note: "李光耀交棒吴作栋，冷战结束打开区域合作红利。" },
  { year: 1993, gdp: 18302, fortune: 78, pres: 5, event: "首位民选总统诞生", note: "王鼎昌当选，国家储备金宪政监护制启动。" },
  { year: 1997, gdp: 26397, fortune: 68, pres: 5, event: "亚洲金融风暴", note: "货币承压与周边动荡，但金融监管稳健率先复苏。" },
  { year: 2003, gdp: 23730, fortune: 67, pres: 6, event: "SARS 疫情考验", note: "公共卫生体系经受考验并迅速重启经济增长。" },
  { year: 2008, gdp: 40008, fortune: 74, pres: 6, event: "2008 全球金融海啸", note: "首次动用国家储备金 49 亿新元稳住就业与银行信心。" },
  { year: 2010, gdp: 47237, fortune: 85, pres: 6, event: "综合度假胜地开业", note: "滨海湾金沙与名胜世界开业，创下惊人 GDP 反弹。" },
  { year: 2015, gdp: 55647, fortune: 88, pres: 7, event: "SG50 & 习马会", note: "建国 50 周年，建国总理李光耀逝世，国际调停地位突出。" },
  { year: 2018, gdp: 66859, fortune: 90, pres: 8, event: "圣淘沙特金会", note: "凸显新加坡作为中立可信国际外交平台的稀缺价值。" },
  { year: 2020, gdp: 61274, fortune: 77, pres: 8, event: "COVID-19 疫情冲击", note: "实施阻断措施，史上最大规模动用国家储备金保民生。" },
  { year: 2022, gdp: 88429, fortune: 86, pres: 8, event: "疫后重启与财富涌入", note: "率先全面开放，全球家族办公室与区域总部加速集聚。" },
  { year: 2024, gdp: 90674, fortune: 89, pres: 9, event: "4G 领导班子接棒", note: "黄循财接任第四任总理，强化社会契约与 AI 转型。" },
  { year: 2025, gdp: 92800, fortune: 90, pres: 9, event: "SG60 建国 60 周年", note: "迈过一甲子，在关税摩擦与多极化中保持高度韧性。" },
  { year: 2026, gdp: 95200, fortune: 91, pres: 9, event: "绿色与 AI 枢纽升级", note: "深化东盟数字互联与能源转型，平衡中美战略竞争。" }
];

export const primeMinistersTrack = [
  { name: "李光耀 (1G)", start: 1959, end: 1990.9, note: "1959–1990 · 建国总理，奠定法治、组屋、双语与经济奇迹", pmId: "lky" },
  { name: "吴作栋 (2G)", start: 1990.9, end: 2004.6, note: "1990–2004 · 温和协商式治理，推动民选总统与全球化扩张", pmId: "gct" },
  { name: "李显龙 (3G)", start: 2004.6, end: 2024.4, note: "2004–2024 · 经历金融海啸、SG50、疫情与产业高端升级", pmId: "lhl" },
  { name: "黄循财 (4G)", start: 2024.4, end: 2026.9, note: "2024–至今 · 领导“新加坡携手前进”，迎接 SG60 与新变局", pmId: "lw" }
];

/**
 * 以总理任期为主轴的 4 大执政世代（完整关联对应时间段的所有总统）
 */
export const primeMinisterEras = [
  {
    id: "lky",
    gen: "1G",
    order: 1,
    name: "李光耀",
    enName: "Lee Kuan Yew",
    years: "1959–1990",
    exactTerm: "1959年6月5日 — 1990年11月28日（任期 31 年 5 个月）",
    lifespan: "1923–2015",
    theme: "建国求存与经济奇迹",
    summary: "领导新加坡实现内部自治、短暂新马合并与 1965 年独立建国；以严明法治、反腐高效、组屋计划、国民服役与吸引跨国资本，将资源匮乏的小岛打造为“亚洲四小龙”。",
    keyHighlights: [
      "1959 全面自治、1960 创立建屋发展局（HDB）",
      "1965.8.9 独立建国、1967 国民服役（NS）与东盟（ASEAN）",
      "1970s 裕廊工业区腾飞、1981 樟宜机场启用、1983 MRT 动工",
      "1978 邓小平访新、1990.10 新中正式建交"
    ],
    primaryPresidents: [1, 2, 3, 4],
    overlapNotes: []
  },
  {
    id: "gct",
    gen: "2G",
    order: 2,
    name: "吴作栋",
    enName: "Goh Chok Tong",
    years: "1990–2004",
    exactTerm: "1990年11月28日 — 2004年8月12日（任期 13 年 8 个月）",
    lifespan: "1941–",
    theme: "温和协商、民选总统与全球化扩张",
    summary: "完成独立后首次和平代际交替，开创更具包容性与协商性的治理风格；推动 1991 年民选总统修宪落地、开征 GST 消费税，并引领新加坡搭乘全球化快车度过亚洲金融风暴与 SARS 考验。",
    keyHighlights: [
      "1991 民选总统宪政改革落地、1993 首位民选总统诞生",
      "1994 苏州工业园区启动、开征消费税（GST 3%）",
      "1997 亚洲金融风暴稳健过关、2003 美新自贸协定（USSFTA）",
      "2001 反恐防务升级、2003 SARS 危机应对"
    ],
    primaryPresidents: [5, 6],
    overlapNotes: [
      {
        presNum: 4,
        presName: "黄金辉",
        overlapPeriod: "1990.11 — 1993.9",
        note: "李光耀交棒吴作栋时，黄金辉正任第 4 任总统；两人共同见证了 1991 年民选总统宪法修正案生效，黄金辉由此成为首位行使民选总统职权的国家元首。"
      }
    ]
  },
  {
    id: "lhl",
    gen: "3G",
    order: 3,
    name: "李显龙",
    enName: "Lee Hsien Loong",
    years: "2004–2024",
    exactTerm: "2004年8月12日 — 2024年5月15日（任期 19 年 9 个月）",
    lifespan: "1952–",
    theme: "危机韧性、SG50 与高端枢纽转型",
    summary: "执政近二十年，带领新加坡稳健穿越 2008 全球金融海啸与 COVID-19 百年疫情（先后两度批准大规模动用国家储备金），打造滨海湾世界级地标并主持 SG50、习马会与特金会。",
    keyHighlights: [
      "2008 金融海啸与首次动用国家储备金（49 亿新元）",
      "2010 滨海湾金沙与名胜世界开业、2011 分水岭大选",
      "2015 李光耀逝世、SG50 建国 50 周年与习马会",
      "2018 特金会、2020–2022 新冠疫情大考与 2023 互免签证推进"
    ],
    primaryPresidents: [7, 8],
    overlapNotes: [
      {
        presNum: 6,
        presName: "纳丹",
        overlapPeriod: "2004.8 — 2011.8",
        note: "李显龙 2004 年接任总理时，纳丹正处于总统任期中段；两人在 2009 年初历史性首次批准动用 49 亿新元国家储备金应对全球金融海啸。"
      },
      {
        presNum: 9,
        presName: "尚达曼",
        overlapPeriod: "2023.9 — 2024.5",
        note: "尚达曼于 2023 年 9 月以 70.41% 高票就任第 9 任总统，其就任最初八个月与李显龙内阁共同度过 3G 尾声。"
      }
    ]
  },
  {
    id: "lw",
    gen: "4G",
    order: 4,
    name: "黄循财",
    enName: "Lawrence Wong",
    years: "2024–至今",
    exactTerm: "2024年5月15日 — 至今（第 4 任总理）",
    lifespan: "1972–",
    theme: "携手前进、SG60 与多极转型",
    summary: "第四代（4G）领导班子正式接棒，以“新加坡携手前进”（Forward SG）重塑社会契约；在建国 60 周年（SG60）节点直面生活成本、老龄化、AI 科技竞赛及全球关税博弈。",
    keyHighlights: [
      "2024.5 接任第四任总理，推进 Forward SG 社会契约升级",
      "2024–2025 签署并推进柔新经济特区（JS-SEZ）与新柔地铁",
      "2025 建国 60 周年（SG60）与 2025 年全国大选检验",
      "2024–2026 国家 AI 战略 2.0、绿能转型与供应链韧性布局"
    ],
    primaryPresidents: [9],
    overlapNotes: []
  }
];

export const presidentsTrack = [
  { number: 1, name: "尤索夫·伊萨", start: 1965.6, end: 1970.9, mode: "委任" },
  { number: 2, name: "薛尔思", start: 1971.0, end: 1981.4, mode: "委任" },
  { number: 3, name: "蒂凡那", start: 1981.8, end: 1985.2, mode: "委任" },
  { number: 4, name: "黄金辉", start: 1985.7, end: 1993.7, mode: "委任→行使民选权" },
  { number: 5, name: "王鼎昌", start: 1993.7, end: 1999.7, mode: "民选" },
  { number: 6, name: "纳丹", start: 1999.7, end: 2011.7, mode: "自动当选(两届)" },
  { number: 7, name: "陈庆炎", start: 2011.7, end: 2017.7, mode: "民选" },
  { number: 8, name: "哈莉玛", start: 2017.7, end: 2023.7, mode: "保留选举" },
  { number: 9, name: "尚达曼", start: 2023.7, end: 2026.9, mode: "民选(70.41%)" }
];

export const diplomacyStages = [
  {
    id: "1965-survival",
    label: "1965 建国求存期",
    title: "1965–1975：夹缝求存与东盟抱团",
    desc: "刚脱离马来西亚且面临印尼“对抗政策”与英军撤退，外交核心在于确立主权承认、国防安全与不结盟生存空间。",
    countries: [
      { name: "马来西亚", score: 42, issue: "分家阵痛未消，依赖 1961/1962 年柔佛水供协议，关系敏感而务实。" },
      { name: "印尼", score: 35, issue: "经历“对抗政策”与麦唐纳大楼爆炸案，1967 年东盟成立后逐步破冰。" },
      { name: "美国", score: 70, issue: "冷战背景下视新加坡为稳定节点，美资跨国电子企业开始大规模进驻。" },
      { name: "中国", score: 30, issue: "受冷战与反共背景制约，尚无正式邦交，但保持有限民间转口贸易。" },
      { name: "英国", score: 78, issue: "虽宣布“苏伊士以东撤军”引发焦虑，但通过 1971 年五国联防（FPDA）保留安全联系。" },
      { name: "东盟", score: 68, issue: "1967 年作为创始五国共同成立 ASEAN，以区域合作化解邻里猜忌。" }
    ]
  },
  {
    id: "1980s-coldwar",
    label: "1980s 冷战后期",
    title: "1978–1990：抗衡区域动荡与对华破冰",
    desc: "应对柬埔寨危机、石油冲击与英军全面撤离后的防务现实，深度融入西方产业分工并逐步打开对华合作。",
    countries: [
      { name: "马来西亚", score: 60, issue: "双方在经济上互补增强，但马哈蒂尔执政后水供与桥梁议题摩擦偶发。" },
      { name: "印尼", score: 72, issue: "李光耀与苏哈托建立稳定互信，成为东盟内部压舱石。" },
      { name: "美国", score: 85, issue: "成为新加坡最大外资与出口市场之一，1990 年签署谅解备忘录允许美军使用设施。" },
      { name: "中国", score: 65, issue: "1978 年邓小平访新成为历史转折；1990 年新中正式建立外交关系。" },
      { name: "英国", score: 72, issue: "转向经贸、法律与教育纽带，保留英联邦与 FPDA 协同防务。" },
      { name: "东盟", score: 84, issue: "在柬埔寨问题上展现高度外交协调力，提升新加坡国际话语权。" }
    ]
  },
  {
    id: "1990s-globalization",
    label: "1990s–2000s 全球化黄金期",
    title: "1991–2014：左右逢源的全球枢纽",
    desc: "冷战结束与全球化浪潮带来最大战略红利，新加坡同时深化对美防务合作与对华经贸投资（苏州工业园、自贸协定）。",
    countries: [
      { name: "马来西亚", score: 64, issue: "虽出现白礁岛主权争端（2008 年国际法院判归新加坡），但经贸与柔新往来持续紧密。" },
      { name: "印尼", score: 76, issue: "后苏哈托时代深化反恐与跨境烟霾治理合作，新加坡成为印尼重要投资来源。" },
      { name: "美国", score: 92, issue: "2003 年签署美新自贸协定，樟宜海军基地可停靠美军航母。" },
      { name: "中国", score: 90, issue: "苏州工业园（1994）、天津生态城（2008）与中新自贸协定（2008）接连落地。" },
      { name: "英国", score: 74, issue: "金融、科研与高等教育合作稳步深化。" },
      { name: "东盟", score: 88, issue: "推动《东盟宪章》与东盟共同体建设，确立新加坡为区域金融与航运中枢。" }
    ]
  },
  {
    id: "2015-2026-rivalry",
    label: "2015–2026 大国博弈期",
    title: "2015–2026：“不选边站”与供应链再平衡",
    desc: "在中美战略竞争加剧、南海紧张、疫情与俄乌冲突背景下，新加坡坚持原则外交，巩固“可信中立节点”与多元韧性。",
    countries: [
      { name: "马来西亚", score: 80, issue: "2024–2025 年推进“柔新经济特区”（JS-SEZ）与新柔地铁（RTS），关系显著升温。" },
      { name: "印尼", score: 84, issue: "2022–2024 年解决领空、引渡与防务协议三大历史悬案，迈入高互信阶段。" },
      { name: "美国", score: 86, issue: "维持深厚防务、科技与投资伙伴关系，但面对关税波动需谨慎管控风险。" },
      { name: "中国", score: 82, issue: "2023 年升级为“全方位高质量的前瞻性伙伴关系”，并实现互免签证；南海与地缘问题仍存审慎距离。" },
      { name: "英国", score: 78, issue: "围绕数字经济协定、绿色金融与印太安全合作持续强化。" },
      { name: "东盟", score: 90, issue: "积极推进东盟电网、数字经济框架与区域全面经济伙伴关系（RCEP）。" }
    ]
  }
];
