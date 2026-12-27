window.RUHistory = window.RUHistory || {};

/**
 * 俄罗斯历史六大政权阶段与国运四维时间序列（862–2026）
 */
window.RUHistory.eras = [
  {
    id: "rus-muscovy",
    name: "基辅罗斯与莫斯科公国",
    shortName: "莫斯科公国",
    years: "862–1547",
    sub: "起源 · 摆脱金帐汗国",
    description: "起源于基辅罗斯，历经蒙古入侵与两百余年“鞑靼枷锁”，莫斯科公国借收税与联纵逐步崛起，伊凡三世终结附庸地位并确立双头鹰国徽。"
  },
  {
    id: "tsardom",
    name: "沙皇俄国时期",
    shortName: "沙皇俄国",
    years: "1547–1721",
    sub: "留里克末期 · 混乱时代 · 罗曼诺夫",
    description: "伊凡四世加冕为首位“沙皇”，开启向西伯利亚扩张；经历混乱时代剧变后，罗曼诺夫王朝于 1613 年建立并完成欧亚草原初步整合。"
  },
  {
    id: "empire",
    name: "俄罗斯帝国时期",
    shortName: "俄罗斯帝国",
    years: "1721–1917",
    sub: "全部 14 位皇帝/女皇",
    description: "彼得大帝欧化改革并建帝国，经叶卡捷琳娜二世黄金扩张、1812 卫国战争击退拿破仑、1861 废除农奴制与工业起步，最终在一战泥潭中倾覆。"
  },
  {
    id: "provisional",
    name: "1917 年二月革命与临时政府",
    shortName: "临时政府",
    years: "1917.3–1917.11",
    sub: "李沃夫亲王 · 克伦斯基",
    description: "罗曼诺夫王朝覆灭后短暂执政的资产阶级民主政权，因坚持参加一战、未能解决土地与和平诉求而迅速被十月革命推翻。"
  },
  {
    id: "soviet",
    name: "苏维埃俄国与苏联时期",
    shortName: "苏俄与苏联",
    years: "1917–1991",
    sub: "全部 8 位最高领导人",
    description: "历经内战、新经济政策、高速工业化与惨烈苏德战争，跃升为两极冷战超级大国；后期因僵化体制与军备竞赛陷入停滞，1991 年和平解体。"
  },
  {
    id: "modern",
    name: "当代俄罗斯联邦",
    shortName: "俄罗斯联邦",
    years: "1991–2026",
    sub: "叶利钦 · 普京 · 梅德韦杰夫",
    description: "历经 1990 年代休克疗法阵痛与宪政危机，2000 年后借能源红利复苏并强化中央集权；2014 克里米亚事件与 2022 俄乌冲突重塑欧亚地缘格局。"
  }
];

/**
 * 国运四维时间序列（1300–2026）
 * composite: 综合国力, territory: 领土扩张度, economy: 经济与工业化, military: 军事与国际地位, stability: 内部稳定度
 */
window.RUHistory.fortuneSeries = [
  { year: 1300, composite: 18, territory: 10, economy: 14, military: 16, stability: 28, event: "莫斯科公国初兴", leaderId: "daniel", note: "仍处于金帐汗国附庸期，但已开始汇聚东北罗斯人口。" },
  { year: 1480, composite: 38, territory: 28, economy: 30, military: 44, stability: 50, event: "伊凡三世终结鞑靼枷锁", leaderId: "ivan3", note: "乌格拉河对峙后不再纳贡，莫斯科成为“第三罗马”核心。" },
  { year: 1547, composite: 48, territory: 42, economy: 36, military: 55, stability: 44, event: "伊凡四世称沙皇", leaderId: "ivan4", note: "正式建立沙皇俄国，随后吞并喀山与阿斯特拉罕汗国。" },
  { year: 1610, composite: 20, territory: 36, economy: 15, military: 18, stability: 10, event: "混乱时代谷底", leaderId: "seven-boyars", note: "饥荒、伪王迭起、波兰军队入驻莫斯科，国家濒临灭亡。" },
  { year: 1649, composite: 45, territory: 58, economy: 34, military: 46, stability: 48, event: "罗曼诺夫稳定与西伯利亚扩张", leaderId: "alexis", note: "《会议法典》固化农奴制，但探险队已抵太平洋沿岸。" },
  { year: 1721, composite: 68, territory: 72, economy: 58, military: 76, stability: 64, event: "彼得大帝建俄罗斯帝国", leaderId: "peter1", note: "北方战争击败瑞典，夺取波罗的海出海口并建立圣彼得堡。" },
  { year: 1795, composite: 78, territory: 88, economy: 64, military: 85, stability: 72, event: "叶卡捷琳娜二世全盛", leaderId: "catherine2", note: "夺取黑海北岸克里米亚并三次瓜分波兰，帝国如日中天。" },
  { year: 1815, composite: 82, territory: 90, economy: 60, military: 92, stability: 68, event: "1812 卫国战争胜利与“欧洲宪兵”", leaderId: "alexander1", note: "击溃拿破仑并率军进入巴黎，在维也纳会议主导欧洲保守秩序。" },
  { year: 1856, composite: 64, territory: 92, economy: 48, military: 60, stability: 52, event: "克里米亚战争战败", leaderId: "nicholas1", note: "暴露农奴制与前工业军事体系落后，倒逼 1861 年大改革。" },
  { year: 1861, composite: 70, territory: 95, economy: 58, military: 68, stability: 58, event: "亚历山大二世农奴制改革", leaderId: "alexander2", note: "解放数千万农奴，开启资本主义工业化与铁路建设。" },
  { year: 1905, composite: 62, territory: 96, economy: 66, military: 54, stability: 34, event: "日俄战争战败与 1905 革命", leaderId: "nicholas2", note: "远东受挫并爆发首次大规模革命，迫使沙皇颁布《十月宣言》设立杜马。" },
  { year: 1917, composite: 26, territory: 72, economy: 22, military: 24, stability: 12, event: "1917 二月与十月革命", leaderId: "lenin", note: "帝国崩塌、临时政府短命、内战爆发，国家陷入极度动荡。" },
  { year: 1945, composite: 86, territory: 98, economy: 78, military: 96, stability: 70, event: "反法西斯战争胜利", leaderId: "stalin", note: "付出逾 2600 万生命代价击败纳粹德国，建立东欧阵营成为两极之一。" },
  { year: 1957, composite: 89, territory: 98, economy: 80, military: 95, stability: 76, event: "斯普特尼克卫星上天", leaderId: "khrushchev", note: "航天科技领先全球，苏联综合国力与国际威望达冷战巅峰。" },
  { year: 1975, composite: 84, territory: 98, economy: 72, military: 96, stability: 74, event: "勃列日涅夫时期核均势与停滞", leaderId: "brezhnev", note: "战略核武器追平美国，但计划经济效益下滑且石油依赖加深。" },
  { year: 1991, composite: 36, territory: 74, economy: 30, military: 58, stability: 20, event: "苏联解体", leaderId: "gorbachev", note: "15 个加盟共和国分立，俄罗斯继承安理会席位与核武库但国力骤降。" },
  { year: 1998, composite: 32, territory: 74, economy: 26, military: 50, stability: 28, event: "俄罗斯金融违约低谷", leaderId: "yeltsin", note: "休克疗法与车臣战争后爆发卢布危机，经济跌入转型谷底。" },
  { year: 2008, composite: 68, territory: 74, economy: 66, military: 74, stability: 72, event: "能源复苏与慕尼黑演讲后", leaderId: "medvedev", note: "油价飙升带动 GDP 高速反弹并清偿外债，随后爆发俄格战争。" },
  { year: 2014, composite: 64, territory: 76, economy: 58, military: 76, stability: 68, event: "克里米亚事件与西方制裁", leaderId: "putin2", note: "收回克里米亚后遭遇欧美多轮制裁，加速推进“转向东方”。" },
  { year: 2022, composite: 56, territory: 78, economy: 52, military: 70, stability: 56, event: "俄乌冲突全面升级", leaderId: "putin2", note: "遭受史无前例制裁、欧俄能源脱钩，经济高度战时化并深度靠拢亚太。" },
  { year: 2026, composite: 58, territory: 78, economy: 54, military: 72, stability: 58, event: "多极重构与持久博弈", leaderId: "putin2", note: "在军工拉动、通胀压力、能源转口与地缘对峙间维持长期平衡。" }
];
