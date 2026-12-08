/**
 * 三国国祚对比、帝王寿数统计与曹魏皇权更迭数据模块
 */

export const REGIME_DURATIONS = [
  {
    id: 'wei',
    name: '曹魏',
    period: '220–265',
    years: 45,
    emperorsCount: 5,
    note: '220年十月曹丕受禅建国，265年十二月曹奂禅让司马炎，国祚45年（历五帝）'
  },
  {
    id: 'shu',
    name: '蜀汉',
    period: '221–263',
    years: 42,
    emperorsCount: 2,
    note: '221年四月刘备成都称帝，263年十一月刘禅降魏，国祚42年（历二帝）'
  },
  {
    id: 'wu',
    name: '孙吴',
    period: '229–280',
    years: 51,
    emperorsCount: 4,
    note: '229年四月孙权武昌称帝（若计222年黄武建元则58年），280年三月孙皓降晋，国祚51年（历四帝）'
  }
];

export const WEI_POWER_SHIFT = [
  {
    id: 'stage-220',
    year: 220,
    label: '220 · 曹丕代汉',
    emperor: '魏文帝曹丕',
    caoShare: 90,
    simaShare: 10,
    simaActor: '司马懿（尚书·抚军大将军）',
    title: '皇权稳固，宗室防闲埋隐患',
    detail: '曹丕受禅建魏，总揽兵权；重用陈群立九品中正制，司马懿仅为东宫旧属文臣参赞机务。但文帝严防曹植等宗室诸王，令魏室日后缺乏藩屏外援。'
  },
  {
    id: 'stage-226',
    year: 226,
    label: '226 · 明帝亲政',
    emperor: '魏明帝曹叡',
    caoShare: 78,
    simaShare: 22,
    simaActor: '司马懿（骠骑大将军·太尉）',
    title: '明帝乾纲独断，司马氏握兵关陇',
    detail: '曹叡亲政，以曹真、司马懿分督荆雍抗蜀。曹真卒（231）后，司马懿独自对垒诸葛亮并获重兵；238年远征辽东灭公孙渊，司马氏军功与关陇旧部网络空前膨胀。'
  },
  {
    id: 'stage-239',
    year: 239,
    label: '239 · 临终托孤',
    emperor: '齐王曹芳（八岁）',
    caoShare: 56,
    simaShare: 44,
    simaActor: '司马懿（太尉 → 太傅）',
    title: '曹爽与司马懿二元共辅',
    detail: '曹叡病逝前仓促易诏，以宗室曹爽与太尉司马懿共辅八岁幼主曹芳。正始年间曹爽架空司马懿实权，司马懿佯病退居并暗养死士三千以待其变。'
  },
  {
    id: 'stage-249',
    year: 249,
    label: '249 · 高平陵之变',
    emperor: '齐王曹芳',
    caoShare: 22,
    simaShare: 78,
    simaActor: '司马懿（太傅 → 丞相辞不就）',
    title: '政变诛曹爽，大权彻底旁落',
    detail: '正始十年正月，司马懿趁曹爽扈从谒高平陵，突袭控制洛阳武库与浮桥，诛曹爽三族及何晏、桓范等宗室名士集团。自此曹魏中枢军政完全归于司马氏。'
  },
  {
    id: 'stage-254',
    year: 254,
    label: '254 · 废立齐王',
    emperor: '曹芳被废 → 曹髦立',
    caoShare: 12,
    simaShare: 88,
    simaActor: '司马师（大将军）',
    title: '权臣废主，宗室地方反抗被清剿',
    detail: '251年王凌淮南起兵失败。254年曹芳与李丰、夏侯玄密谋诛司马师泄密，司马师夷李丰等三族并逼郭太后废曹芳，改立十四岁的曹髦；255年复平毌丘俭、文钦叛乱。'
  },
  {
    id: 'stage-260',
    year: 260,
    label: '260 · 甘露之变',
    emperor: '高贵乡公曹髦遇弑',
    caoShare: 4,
    simaShare: 96,
    simaActor: '司马昭（大将军 → 相国晋公）',
    title: '皇权最后反抗遭血腥镇压',
    detail: '258年诸葛诞寿春之叛覆灭，忠魏重兵尽毁。260年曹髦愤言“司马昭之心，路人所知也”，亲率宿卫出讨却遭成济刺杀于南阙下，曹魏皇权名实俱亡。'
  },
  {
    id: 'stage-265',
    year: 265,
    label: '265 · 禅代建晋',
    emperor: '魏元帝曹奂 → 晋武帝',
    caoShare: 0,
    simaShare: 100,
    simaActor: '司马炎（晋王 → 西晋皇帝）',
    title: '曹奂禅位，西晋正式取代曹魏',
    detail: '263年司马昭遣邓艾、钟会灭蜀，264年进封晋王建晋国百官。265年八月司马昭卒，十二月子司马炎受曹奂禅让建立西晋，完成“司马代魏”的最终一跃。'
  }
];
