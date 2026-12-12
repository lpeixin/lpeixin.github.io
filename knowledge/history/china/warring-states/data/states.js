/**
 * 战国七雄政权档案、专属色系、阶段划分与数据洞察基础表
 * 数据与视图彻底解耦，挂载于 window.WS_DATA
 */
(function (global) {
  'use strict';

  const WS_DATA = (global.WS_DATA = global.WS_DATA || {});

  WS_DATA.meta = {
    title: '战国七雄历史全景图谱',
    periodLabel: '公元前475年—公元前221年',
    startYear: -481,
    endYear: -221,
    notes: '起讫年代采通行《史记·六国年表》及《资治通鉴》体例（含前481—前403三家分晋、田氏代齐前奏）。'
  };

  // 战国四阶段格局演变
  WS_DATA.phases = [
    {
      id: 'phase-1',
      name: '魏国首霸与列国变法序幕',
      shortName: '魏国首霸',
      startYear: -475,
      endYear: -356,
      yearRange: '前475—前356',
      summary: '三家分晋与田氏代齐打破西周春秋宗法礼制。魏文侯率先任用李悝、吴起、西门豹变法，夺取河西，成为战国初期首霸；秦献公、齐威王、韩昭侯亦相继整顿内政。'
    },
    {
      id: 'phase-2',
      name: '变法图强·齐秦并强与合纵连横',
      shortName: '齐秦合纵',
      startYear: -356,
      endYear: -284,
      yearRange: '前356—前284',
      summary: '商鞅变法使秦国确立耕战体制，桂陵、马陵之战重创魏国霸权；徐州相王后列国普遍称王。苏秦、公孙衍合纵抗秦与张仪连横破纵交替上演，赵武灵王胡服骑射崛起于北疆，齐湣王灭宋后招致五国伐齐。'
    },
    {
      id: 'phase-3',
      name: '远交近攻·秦昭襄王东出与长平转折',
      shortName: '长平转折',
      startYear: -284,
      endYear: -247,
      yearRange: '前284—前247',
      summary: '田单以火牛阵复齐后齐国元气难复。秦昭襄王重用白起、范雎行“远交近攻”之策，伊阙、鄢郢、长平连破韩魏楚赵主力。长平之战坑杀赵卒四十余万，六国再无力单独抗秦；虽有信陵君窃符救赵解邯郸之围，秦霸主之势已成。'
    },
    {
      id: 'phase-4',
      name: '奋六世余烈·秦王政灭六国',
      shortName: '一统六国',
      startYear: -247,
      endYear: -221,
      yearRange: '前247—前221',
      summary: '秦王嬴政亲政后平定嫪毐之乱、罢免吕不韦，任用李斯、尉缭、王翦父子，以“先弱后强、各个击破”方略自前230年至前221年先后灭韩、赵、魏、楚、燕、齐，建立中国历史上首个大一统中央集权帝国。'
    }
  ];

  // 七雄专属档案与双主题色系
  WS_DATA.states = [
    {
      id: 'qin',
      name: '秦',
      fullName: '秦国',
      sealChar: '秦',
      surname: '嬴姓赵氏',
      colorName: '玄黑 / 鎏金',
      lightColor: '#3D3326',
      lightAccent: '#9A7225',
      darkColor: '#D4AF37',
      darkAccent: '#E2C15A',
      span: '前770—前221（战国前475—前221）',
      coreRegion: '关中、巴蜀、汉中、河西',
      finalFate: '前221年统一六国，建立秦朝',
      regimeOrigin:
        '秦祖伯益辅禹治水赐姓嬴，非子因善养马被周孝王封于秦邑为附庸。前770年秦襄公护送周平王东迁有功，始列为诸侯并获岐西之地。春秋战国之际秦国一度受制于魏而退守洛水以西，直至秦献公、秦孝公任用商鞅两次变法，废井田、奖军功、行县制，国力脱胎换骨，终成统一天下之基业。',
      capitalHistory: [
        { period: '前677—前383', name: '雍城（今陕西凤翔）', note: '春秋至战国初长期国都，宗庙与蘄年宫所在。' },
        { period: '前383—前350', name: '栎阳（今陕西西安阎良）', note: '秦献公东进图强所迁，商鞅初行变法之地。' },
        { period: '前350—前221', name: '咸阳（今陕西咸阳东北）', note: '商鞅第二次变法筑冀阙营建，直指关东六国，直至统一帝国建立。' }
      ],
      titleEvolution: '战国初称公（献公、孝公）→ 前325年秦惠文王称王 → 前288年秦昭襄王短暂称西帝 → 前221年嬴政定号“始皇帝”'
    },
    {
      id: 'qi',
      name: '齐',
      fullName: '齐国（田齐）',
      sealChar: '齊',
      surname: '姜姓（前）→ 妫姓田氏（后）',
      colorName: '青碧',
      lightColor: '#1D7870',
      lightAccent: '#1D7870',
      darkColor: '#3DB6A9',
      darkAccent: '#3DB6A9',
      span: '前386—前221（前481田氏专齐）',
      coreRegion: '胶东、鲁北、渤海湾渔盐富庶之地',
      finalFate: '前221年齐王建不战而降，秦置齐郡',
      regimeOrigin:
        '周初姜太公封于营丘建齐。春秋后期陈国公子完奔齐改姓田氏，借“小斗收、大斗出”深得民心。前481年田恒（田成子）杀齐简公而专齐政；前391年田和迁齐康公于海滨；前386年周安王正式册封田和为齐侯（史称“田氏代齐”）。田齐凭借渔盐之利与稷下学宫文教之盛，经齐威王、宣王改革与秦长期并强。',
      capitalHistory: [
        { period: '西周—前221', name: '临淄（今山东淄博临淄）', note: '海内名都，“车毂击，人肩摩”，稷下学宫所在地，历姜齐、田齐未迁。' },
        { period: '前284—前279（战时行都）', name: '莒城、即墨', note: '五国伐齐破临淄后，齐襄王保莒城、田单守即墨，火牛阵破燕后复归临淄。' }
      ],
      titleEvolution: '前386年田和受封齐侯 → 前334年齐威王徐州相王称王 → 前288年齐湣王短暂称东帝 → 齐王建降秦'
    },
    {
      id: 'chu',
      name: '楚',
      fullName: '楚国',
      sealChar: '楚',
      surname: '芈姓熊氏',
      colorName: '朱赤',
      lightColor: '#B3322B',
      lightAccent: '#B3322B',
      darkColor: '#E2624E',
      darkAccent: '#E2624E',
      span: '西周—前223',
      coreRegion: '江汉平原、淮域、江南吴越故地',
      finalFate: '前223年王翦破寿春俘楚王负刍灭楚',
      regimeOrigin:
        '祝融之后熊绎于周成王时受封丹阳（今湖北秭归/丹江口一带），地处江汉，“筚路蓝缕，以启山林”。春秋初熊通自称武王，率先僭越称王并兼并汉阳诸姬。战国初楚悼王任用吴起裁汰冗贵、北拒三晋、南平百越，国势一度极盛；然宗室守旧势力根深蒂固，吴起遇害后变法中辍，终在秦楚决战中节节东退。',
      capitalHistory: [
        { period: '前689—前278', name: '郢（纪南城，今湖北荆州）', note: '楚国全盛期核心王都，前278年为白起所拔。' },
        { period: '前278—前253', name: '陈郢（今河南淮阳）', note: '郢都失守后楚顷襄王东北迁都于此。' },
        { period: '前253—前241', name: '巨阳（今安徽阜阳北）', note: '楚考烈王东徙避秦锋芒的过渡都城。' },
        { period: '前241—前223', name: '寿春（今安徽寿县）', note: '楚考烈王迁都寿春，直至前223年亡国。' }
      ],
      titleEvolution: '自春秋楚武王起世称楚王（历战国全程皆称王，未经历改侯为王阶段）'
    },
    {
      id: 'zhao',
      name: '赵',
      fullName: '赵国',
      sealChar: '趙',
      surname: '嬴姓赵氏',
      colorName: '绛紫',
      lightColor: '#783D6F',
      lightAccent: '#783D6F',
      darkColor: '#BF7EB6',
      darkAccent: '#BF7EB6',
      span: '前403—前228（代王嘉至前222）',
      coreRegion: '晋中、冀南、河套云中、代北草原',
      finalFate: '前228年邯郸破灭，前222年秦灭代',
      regimeOrigin:
        '赵氏与秦同源嬴姓，西周造父以善御受封赵城，后入晋为六卿。前455—前453年晋阳之战中，赵襄子联韩、魏灭智伯，奠定三家分晋格局；前403年周威烈王正式册封赵籍为诸侯（赵烈侯）。战国中期赵武灵王推行“胡服骑射”，北破林胡楼烦，使赵国成为关东唯一能在野战抗衡秦军的军事强国，直至长平惨败国运逆转。',
      capitalHistory: [
        { period: '前453—前425', name: '晋阳（今山西太原西南）', note: '赵氏龙兴根本重镇，晋阳之战坚守之地。' },
        { period: '前425—前386', name: '中牟（今河南汤阴西/鹤壁一带）', note: '赵献侯、烈侯时期逐鹿中原的前哨都城。' },
        { period: '前386—前228', name: '邯郸（今河北邯郸）', note: '赵敬侯定都邯郸，成战国北方繁华王都，前228年为王翦攻破。' }
      ],
      titleEvolution: '前403年赵烈侯受封诸侯 → 前325年前后赵武灵王初称王（一度自号“主父”）→ 赵幽缪王亡国'
    },
    {
      id: 'wei',
      name: '魏',
      fullName: '魏国',
      sealChar: '魏',
      surname: '姬姓魏氏',
      colorName: '琥珀',
      lightColor: '#B87B1E',
      lightAccent: '#B87B1E',
      darkColor: '#E6AD42',
      darkAccent: '#E6AD42',
      span: '前403—前225',
      coreRegion: '晋南河东、中原腹心、大梁豫东',
      finalFate: '前225年王贲引河水灌大梁灭魏',
      regimeOrigin:
        '毕公高之后魏氏入晋为卿。前453年魏桓子联合赵、韩覆灭智氏，前403年魏斯受周王册命为魏侯（魏文侯）。魏文侯礼贤下士，师从子夏、田子方，任李悝行尽地力之教与《法经》，用吴起练“魏武卒”夺秦河西，用西门豹治邺，率先开创战国首霸局面。然地处四战之地，后经桂陵、马陵之败国力渐衰。',
      capitalHistory: [
        { period: '前403—前361', name: '安邑（今山西夏县西北）', note: '魏国早期河东都城，扼守河西与关中门户。' },
        { period: '前361—前225', name: '大梁（今河南开封）', note: '魏惠王因避秦患且图谋中原东迁大梁（又称梁国），前225年水灌而亡。' }
      ],
      titleEvolution: '前403年魏文侯受封魏侯 → 前334年魏惠王与齐威王徐州相王改称王 → 魏王假亡国'
    },
    {
      id: 'han',
      name: '韩',
      fullName: '韩国',
      sealChar: '韓',
      surname: '姬姓韩氏',
      colorName: '赭石',
      lightColor: '#AE5B26',
      lightAccent: '#AE5B26',
      darkColor: '#DF8D51',
      darkAccent: '#DF8D51',
      span: '前403—前230',
      coreRegion: '晋东南上党、嵩洛腹心、郑故地',
      finalFate: '前230年秦灭六国首灭韩国',
      regimeOrigin:
        '晋国公族曲沃桓叔之后韩万受封韩原，世为晋卿。前453年韩康子联赵魏灭智伯，前403年韩虔受封韩侯（韩景侯），前375年韩哀侯灭郑并徙都新郑。韩地虽狭小却居天下枢要，且长于冶铁强弩（“天下之强弓劲弩皆自韩出”）。韩昭侯用申不害行“术”治曾小康一时，但因西邻强秦、北接魏赵而首当秦锋，终成六国最先覆灭者。',
      capitalHistory: [
        { period: '前403—前375', name: '平阳 / 阳翟（今山西临汾 / 河南禹州）', note: '三家分晋初期核心治所。' },
        { period: '前375—前230', name: '新郑（今河南新郑）', note: '韩灭郑国后迁都于此，经营至前230年韩王安降秦。' }
      ],
      titleEvolution: '前403年韩景侯受封韩侯 → 前323年五国相王前后韩宣惠王称王 → 韩王安降秦'
    },
    {
      id: 'yan',
      name: '燕',
      fullName: '燕国',
      sealChar: '燕',
      surname: '姬姓',
      colorName: '靛蓝',
      lightColor: '#2B5282',
      lightAccent: '#2B5282',
      darkColor: '#6699D6',
      darkAccent: '#6699D6',
      span: '西周—前222',
      coreRegion: '冀北幽州、辽西、辽东走廊',
      finalFate: '前222年王贲破辽东俘燕王喜灭燕',
      regimeOrigin:
        '周武王灭商后封宗室召公奭于北燕，为周初北疆屏藩。春秋战国初燕国偏处东北，长期默默无闻，前314年更因燕王哙禅位子之内乱遭齐国趁虚攻破。前311年燕昭王即位，筑黄金台礼贤下士，招揽乐毅、邹衍、剧辛励精图治二十余载，终在前284年统率五国联军攻破临淄七十余城，写下燕国最辉煌的一页。',
      capitalHistory: [
        { period: '西周—前226', name: '蓟城（今北京西南）', note: '燕国千年国都；另设有燕下都（今河北易县），前226年王翦破蓟城。' },
        { period: '前226—前222（流亡王都）', name: '襄平（今辽宁辽阳）', note: '燕王喜东逃辽东，前222年秦军攻克辽东而亡。' }
      ],
      titleEvolution: '战国前期称公/侯（如燕文公）→ 前323年五国相王燕易王正式称王 → 燕王喜亡于辽东'
    }
  ];

  // 辅助政权标签（用于事件关联，不占用七雄泳道）
  WS_DATA.auxStates = {
    zhou: { id: 'zhou', name: '周室', lightColor: '#6E6659', darkColor: '#A09788' },
    jin: { id: 'jin', name: '晋', lightColor: '#6E6659', darkColor: '#A09788' },
    song: { id: 'song', name: '宋', lightColor: '#6E6659', darkColor: '#A09788' }
  };

  // 秦灭六国十年进程推演数据（用于视图五）
  WS_DATA.unificationSteps = [
    {
      step: 1,
      year: -230,
      yearLabel: '前230年',
      targetStateId: 'han',
      targetName: '灭韩',
      generals: '内史腾',
      keyBattle: '攻克新郑，俘韩王安',
      remainingStates: 6,
      qinTerritoryPct: 38,
      strategy: '秦相李斯、尉缭“先弱后强”首战，乘韩长期受创、无力驰援之机闪电灭韩，置颍川郡，打开东出中原门户。'
    },
    {
      step: 2,
      year: -228,
      yearLabel: '前228年',
      targetStateId: 'zhao',
      targetName: '灭赵',
      generals: '王翦、杨端和、羌瘣',
      keyBattle: '井陉之战与破邯郸（前229李牧被杀，前228破邯郸俘赵王迁）',
      remainingStates: 5,
      qinTerritoryPct: 50,
      strategy: '李牧曾多次大破秦军；秦行反间计除李牧、罢司马尚，随后两路合围邯郸。公子嘉逃往代地称代王，延至前222年灭亡。'
    },
    {
      step: 3,
      year: -225,
      yearLabel: '前225年',
      targetStateId: 'wei',
      targetName: '灭魏',
      generals: '王贲',
      keyBattle: '引黄河与鸿沟水灌大梁',
      remainingStates: 4,
      qinTerritoryPct: 61,
      strategy: '大梁城坚且魏军死守三个月不破，王贲决黄河、鸿沟之水灌入城中，城垣崩坏，魏王假投降，中原核心遂定。'
    },
    {
      step: 4,
      year: -223,
      yearLabel: '前223年',
      targetStateId: 'chu',
      targetName: '灭楚',
      generals: '王翦、蒙武',
      keyBattle: '蕲南破项燕、克寿春俘楚王负刍',
      remainingStates: 3,
      qinTerritoryPct: 82,
      strategy: '初用李信二十万伐楚受挫，秦王政复请老将王翦统六十万大军出征，坚壁休养后于蕲南大破楚军、斩项燕，前223年灭南楚。'
    },
    {
      step: 5,
      year: -222,
      yearLabel: '前222年',
      targetStateId: 'yan',
      targetName: '灭燕（兼平代）',
      generals: '王贲、李信',
      keyBattle: '前226破蓟城，前222克辽东俘燕王喜',
      remainingStates: 2,
      qinTerritoryPct: 91,
      strategy: '前227年荆轲刺秦失败触发秦军全力伐燕，翌年克蓟城并斩太子丹首级；前222年王贲进军辽东俘燕王喜，并顺势灭代。'
    },
    {
      step: 6,
      year: -221,
      yearLabel: '前221年',
      targetStateId: 'qi',
      targetName: '灭齐（天下一统）',
      generals: '王贲、蒙恬',
      keyBattle: '大军南下临淄，齐王建不战而降',
      remainingStates: 1,
      qinTerritoryPct: 100,
      strategy: '齐国长期受秦贿赂“事秦不助五国”，待五国既灭，秦军自燕南下直逼临淄，齐民无备、齐王建遂降，秦始皇一统天下。'
    }
  ];

  // 七雄变法对比与五维评估（用于视图五雷达图与对照表）
  WS_DATA.reformComparison = [
    {
      stateId: 'qin',
      name: '商鞅变法（秦）',
      ruler: '秦孝公',
      year: '前356 / 前350',
      scores: [96, 98, 95, 97, 94], // [农战经济, 军功军事, 削弱宗室, 法治集权, 制度延续]
      measures: '废井田开阡陌、重农抑商、奖励耕织、二十等军功爵、连坐什伍、普遍推行县制。',
      outcome: '最为彻底且持续贯穿六世，“商鞅虽死，秦法未败”，直接造就统一实力。'
    },
    {
      stateId: 'wei',
      name: '李悝变法（魏）',
      ruler: '魏文侯',
      year: '前422左右',
      scores: [90, 86, 75, 88, 74],
      measures: '“尽地力之教”、平籴法稳粮价、食有劳而禄有功、撰《法经》六篇，配合吴起练“魏武卒”。',
      outcome: '战国变法开山之作，使魏率先称雄近百年；后期因分封与四战消耗，制度优势减弱。'
    },
    {
      stateId: 'chu',
      name: '吴起变法（楚）',
      ruler: '楚悼王',
      year: '前386—前381',
      scores: [70, 84, 92, 76, 35],
      measures: '“明法审令”、封君三世而收其爵禄、裁汰无用官吏、强兵南平百越、迁贵族充实边地。',
      outcome: '成效迅猛却直接激怒楚国旧宗室；楚悼王一逝，旧贵族射杀吴起，变法戛然而止。'
    },
    {
      stateId: 'zhao',
      name: '胡服骑射（赵）',
      ruler: '赵武灵王',
      year: '前307',
      scores: [68, 95, 72, 74, 80],
      measures: '改穿胡服短衣紧袖、废车战重骑射、组建强大机动骑兵、北拓云中九原并设郡防边。',
      outcome: '军事转型极度成功，使赵成关东唯一可与秦野战抗衡之强邦；惜未触及深层官僚土地体制。'
    },
    {
      stateId: 'qi',
      name: '邹忌改革（齐）',
      ruler: '齐威王',
      year: '前356前后',
      scores: [84, 78, 70, 80, 76],
      measures: '悬赏纳谏、整顿吏治（烹阿大夫、封即墨大夫）、慎赏罚并重稷下学宫养士。',
      outcome: '迅速澄清吏治，促成齐国“最强于诸侯”与徐州相王；偏重君主察举，体制化不如秦严密。'
    },
    {
      stateId: 'han',
      name: '申不害变法（韩）',
      ruler: '韩昭侯',
      year: '前355',
      scores: [64, 65, 74, 82, 58],
      measures: '重“术”治，循名责实、整饬官僚考核、以君驭臣、内修政教与铸强弓劲弩。',
      outcome: '使韩保持十七年“国治兵强，无侵韩者”；但偏术轻法、未动摇旧贵族根基，难以扭转地狭国弱。'
    },
    {
      stateId: 'yan',
      name: '燕昭王兴革（燕）',
      ruler: '燕昭王',
      year: '前311—前284',
      scores: [72, 85, 68, 72, 48],
      measures: '筑黄金台卑身厚币招贤、任用乐毅统筹军政、轻赋休养二十余载后联五国伐齐。',
      outcome: '缔造破齐七十余城奇迹，然高度依赖燕昭王与乐毅君臣知遇，惠王猜忌即迅速衰落。'
    }
  ];

  // 辅助查询方法
  WS_DATA.getState = function (stateId) {
    return (
      WS_DATA.states.find((s) => s.id === stateId) ||
      WS_DATA.auxStates[stateId] || {
        id: stateId,
        name: stateId,
        lightColor: '#666',
        darkColor: '#aaa'
      }
    );
  };
})(window);
