/**
 * 南北朝（420–589）9大政权 51位君主深度档案
 * 涵盖：刘宋（8帝）、南齐（7帝）、南梁（4帝）、南陈（5帝）、
 *      北魏（12帝，含道武帝奠基）、东魏（1帝）、北齐（6帝）、西魏（3帝）、北周（5帝）
 */
window.NSDData = window.NSDData || {};

window.NSDData.monarchs = [
  /* ========================================================================
     一、刘宋（420–479 · 8帝）
     ======================================================================== */
  {
    id: 'liu-yu',
    dynastyId: 'liu-song',
    camp: 'south',
    order: 1,
    title: '宋武帝',
    name: '刘裕',
    courtesyName: '德舆（小字寄奴）',
    reignStart: 420,
    reignEnd: 422,
    eraNames: ['永初'],
    capital: '建康',
    stage: 'founding',
    stageLabel: '建立政权',
    highlight: true,
    succession:
      '出身京口寒微武人，投身北府军。平定孙恩卢循之乱、讨灭篡晋的桓玄，随后两次北伐收复山东、洛阳与关中（灭南燕、后秦），威望冠绝江南，420年受晋恭帝禅位建宋。',
    policies:
      '废除东晋以来权门把持朝政之弊，重用刘穆之、徐羡之等寒门干吏；厉行“土断”清查侨户隐漏人口，免除苛捐杂税，并限制士族兼并山泽，为江南经济恢复奠定法度。',
    decline:
      '称帝仅两年余即于422年病逝（享年六十），临终托孤于徐羡之、傅亮、谢晦、檀道济四辅臣，未能彻底解决北魏南侵之患及宗室幼主继位隐患。',
    evaluation:
      '东晋以来最具雄才大略的统帅与政治家，辛弃疾称其“气吞万里如虎”。他以武人禅代终结门阀专权，开启南朝皇权复兴与寒人掌机要之格局。'
  },
  {
    id: 'liu-yifu',
    dynastyId: 'liu-song',
    camp: 'south',
    order: 2,
    title: '宋少帝',
    name: '刘义符',
    courtesyName: '车兵',
    reignStart: 422,
    reignEnd: 424,
    eraNames: ['景平'],
    capital: '建康',
    stage: 'turmoil',
    stageLabel: '动荡衰落',
    highlight: false,
    succession:
      '刘裕长子，十七岁即位，由徐羡之、傅亮、谢晦、檀道济四大辅政大臣共同辅佐。',
    policies:
      '在位期间恰逢北魏明元帝趁丧南侵，夺去司、兖、豫三州大片土地（洛阳、虎牢相继失守），朝廷被迫防御。',
    decline:
      '少帝年少轻佻，居丧期间嬉戏无度、在华林园设列肆游戏。辅政大臣徐羡之、傅亮等恐其日后危及政局，于424年联合檀道济将其废为营阳王并杀害。',
    evaluation:
      '开刘宋大臣废弑君主之先例，致使君臣猜忌加深，为日后文帝清算辅臣埋下伏笔。'
  },
  {
    id: 'liu-yilong',
    dynastyId: 'liu-song',
    camp: 'south',
    order: 3,
    title: '宋文帝',
    name: '刘义隆',
    courtesyName: '车儿',
    reignStart: 424,
    reignEnd: 453,
    eraNames: ['元嘉'],
    capital: '建康',
    stage: 'prosperity',
    stageLabel: '鼎盛中兴',
    highlight: true,
    succession:
      '刘裕第三子，原封宜都王镇荆州。少帝被废后，由徐羡之等迎至建康即位；426年果断诛杀徐羡之、傅亮、谢晦，独揽大权。',
    policies:
      '在位近三十年间，躬耕劝农、薄赋轻徭、整顿吏治、设四学（儒、玄、史、文）育才，史称“元嘉之治”，民殷国富、户口繁息。',
    decline:
      '晚年忌杀名将檀道济，又三次发动大规模“元嘉北伐”均遭北魏反击惨败，450年魏太武帝饮马长江瓜步，江北残破；453年因欲废太子刘劭，被刘劭发动政变弑杀。',
    evaluation:
      '《宋书》赞其“江左风俗，于斯为美”。文治卓绝，然军事指挥屡次失策、遥控前线且错杀檀道济，致使南北实力逆转。'
  },
  {
    id: 'liu-jun',
    dynastyId: 'liu-song',
    camp: 'south',
    order: 4,
    title: '宋孝武帝',
    name: '刘骏',
    courtesyName: '休龙',
    reignStart: 453,
    reignEnd: 464,
    eraNames: ['孝建', '大明'],
    capital: '建康',
    stage: 'prosperity',
    stageLabel: '鼎盛中兴',
    highlight: false,
    succession:
      '宋文帝第三子。刘劭弑父夺位后，刘骏自江州起兵讨逆，453年攻入建康诛杀刘劭兄弟即位。',
    policies:
      '大幅削弱诸王方镇权力、推行“孝建改制”分置州郡以防地方坐大，任用戴法兴、巢尚之等寒人中书舍人掌机要，同时命祖冲之编订《大明历》。',
    decline:
      '在位后期大兴土木、奢靡荒淫，接连诛杀南郡王刘义宣、竟陵王刘诞等宗室，开启刘宋皇家骨肉自相残杀之风。464年病逝。',
    evaluation:
      '才华横溢而猜忌狠厉的守成之主，集权举措进一步强化寒人政治，却也为后嗣暴政与宗室内耗种下恶果。'
  },
  {
    id: 'liu-ziye',
    dynastyId: 'liu-song',
    camp: 'south',
    order: 5,
    title: '宋前废帝',
    name: '刘子业',
    courtesyName: '法师',
    reignStart: 464,
    reignEnd: 465,
    eraNames: ['永光', '景和'],
    capital: '建康',
    stage: 'turmoil',
    stageLabel: '动荡衰落',
    highlight: false,
    succession: '孝武帝长子，464年十六岁继位，初由戴法兴等辅政。',
    policies:
      '在位仅一年余，无实质建树；先杀顾命大臣戴法兴、柳元景、颜师伯等，专断残虐。',
    decline:
      '将叔父湘东王刘彧等人囚于殿内百般羞辱，称“猪王”“驴王”。465年末在宫廷射鬼宴乐之际，被寿寂之等近臣刺杀。',
    evaluation: '南北朝著名暴君之一，在位一年即引发统治集团全面解体。'
  },
  {
    id: 'liu-yu-ming',
    dynastyId: 'liu-song',
    camp: 'south',
    order: 6,
    title: '宋明帝',
    name: '刘彧',
    courtesyName: '休炳',
    reignStart: 465,
    reignEnd: 472,
    eraNames: ['泰始', '泰豫'],
    capital: '建康',
    stage: 'turmoil',
    stageLabel: '动荡衰落',
    highlight: false,
    succession:
      '宋文帝第十一子。前废帝被弑后，刘彧以皇叔身份即位，并与孝武帝诸子刘子勋等展开激烈内战，至466年始平定全国。',
    policies:
      '内战期间因淮北将领薛安都等降魏，导致淮北、山东重镇尽失于北魏，南朝从此失去淮北屏障；文化上好儒学，设立总明观。',
    decline:
      '即位后极度猜忌兄弟与宗室，将建安王刘休仁等诸弟几乎屠戮殆尽，反而重用外姓将领萧道成等，472年病卒。',
    evaluation:
      '虽能平定内乱勉强保住建康朝廷，但滥杀宗室与丧失淮北使刘宋元气大伤，直接造成萧道成崛起。'
  },
  {
    id: 'liu-yu-houfei',
    dynastyId: 'liu-song',
    camp: 'south',
    order: 7,
    title: '宋后废帝',
    name: '刘昱',
    courtesyName: '德融',
    reignStart: 472,
    reignEnd: 477,
    eraNames: ['元徽'],
    capital: '建康',
    stage: 'turmoil',
    stageLabel: '动荡衰落',
    highlight: false,
    succession: '宋明帝长子，十岁即位，由褚渊、袁粲、萧道成等辅政。',
    policies:
      '在位期间桂阳王刘休范、建平王刘景素相继起兵，均被禁军统帅萧道成迅速平定，萧氏由此独揽军权。',
    decline:
      '性情嗜杀暴虐，常率卫士出宫随意屠戮路人并欲杀萧道成。477年七夕，萧道成买通其亲信杨玉夫将之刺杀于仁寿殿。',
    evaluation: '暴虐失道加速了刘宋皇室倾覆，为萧道成代宋铺平道路。'
  },
  {
    id: 'liu-zhun',
    dynastyId: 'liu-song',
    camp: 'south',
    order: 8,
    title: '宋顺帝',
    name: '刘准',
    courtesyName: '仲谋',
    reignStart: 477,
    reignEnd: 479,
    eraNames: ['昇明'],
    capital: '建康',
    stage: 'fall',
    stageLabel: '政权更迭与灭亡',
    highlight: false,
    succession:
      '宋明帝第三子。后废帝被弑后，萧道成迎立十一岁的刘准为傀儡皇帝。',
    policies:
      '忠于宋室的尚书令袁粲与荆州刺史沈攸之先后起兵讨伐萧道成，均告失败。',
    decline:
      '479年被迫禅位于齐王萧道成，临别叹曰“愿生生世世，勿复生天王家”。同年五月在丹阳被杀，刘宋灭亡。',
    evaluation: '末代幼主，无力回天，见证了东晋刘宋以来又一次权臣禅代循环。'
  },

  /* ========================================================================
     二、南齐（479–502 · 7帝）
     ======================================================================== */
  {
    id: 'xiao-daocheng',
    dynastyId: 'southern-qi',
    camp: 'south',
    order: 1,
    title: '齐高帝',
    name: '萧道成',
    courtesyName: '绍伯',
    reignStart: 479,
    reignEnd: 482,
    eraNames: ['建元'],
    capital: '建康',
    stage: 'founding',
    stageLabel: '建立政权',
    highlight: true,
    succession:
      '兰陵萧氏出身，早年为宋将，平定桂阳王之乱及袁粲、沈攸之叛乱后独秉朝政，479年受宋顺帝禅位建立南齐。',
    policies:
      '倡导节俭、“使黄金与土同价”，免除宋末苛税并减省官署；击退北魏趁乱南侵，派遣黄回、虞玩之等整顿户籍（检籍）。',
    decline:
      '在位仅三年余即于482年病逝，遗诏告诫宗室诸王和睦、戒绝内斗。',
    evaluation:
      '务实宽简的开国之君，使历经宋末大乱的江南迅速恢复安定，为“永明之治”奠基。'
  },
  {
    id: 'xiao-ze',
    dynastyId: 'southern-qi',
    camp: 'south',
    order: 2,
    title: '齐武帝',
    name: '萧赜',
    courtesyName: '宣远',
    reignStart: 482,
    reignEnd: 493,
    eraNames: ['永明'],
    capital: '建康',
    stage: 'prosperity',
    stageLabel: '鼎盛中兴',
    highlight: true,
    succession: '齐高帝长子，久历军政，482年平稳继位，史称“永明之治”。',
    policies:
      '与北魏达成通好休战，停罢大规模征戍；兴修农桑、减免赋税、推行清简吏治，百姓安乐；文化上其子竟陵王萧子良集聚沈约、谢朓、王融、范缜等名士，开创“永明体”诗学，哲学与史学空前繁荣。',
    decline:
      '485年因检籍过严激起富阳唐寓之起义，随后被迫停罢部分严苛清查；493年长孙萧昭业继位前夕萧鸾已握重权，武帝病逝后政局骤变。',
    evaluation:
      '南齐极盛之主，与刘宋元嘉时期并称南朝治世，尤以文学声律革新泽被唐宋。'
  },
  {
    id: 'xiao-zhaoye',
    dynastyId: 'southern-qi',
    camp: 'south',
    order: 3,
    title: '郁林王',
    name: '萧昭业',
    courtesyName: '元尚',
    reignStart: 493,
    reignEnd: 494,
    eraNames: ['隆昌'],
    capital: '建康',
    stage: 'turmoil',
    stageLabel: '动荡衰落',
    highlight: false,
    succession:
      '齐武帝长孙（文惠太子萧长懋长子），493年即位，由从叔祖西昌侯萧鸾与萧子良辅政。',
    policies:
      '即位后挥霍武帝所积府库黄金布帛，沉湎游宴，疏远正臣。',
    decline:
      '图谋除掉专权的萧鸾未果，反于494年被萧鸾联合禁军弑杀于延德殿，追贬为郁林王。',
    evaluation: '轻浮昏庸的短命嗣君，成为萧鸾篡夺旁支皇权的导火索。'
  },
  {
    id: 'xiao-zhaowen',
    dynastyId: 'southern-qi',
    camp: 'south',
    order: 4,
    title: '海陵王',
    name: '萧昭文',
    courtesyName: '季尚',
    reignStart: 494,
    reignEnd: 494,
    eraNames: ['延兴'],
    capital: '建康',
    stage: 'turmoil',
    stageLabel: '动荡衰落',
    highlight: false,
    succession: '萧昭业之弟，494年七月被萧鸾立为傀儡皇帝。',
    policies: '在位仅三个月，军政大权全归骠骑大将军萧鸾。',
    decline:
      '同年十月萧鸾借太后名义废之并自立为齐明帝，封萧昭文为海陵王，旋即暗中鸩杀（年仅十五）。',
    evaluation: '纯系权力过渡傀儡，标志着南齐皇统由高、武直系转入旁支。'
  },
  {
    id: 'xiao-luan',
    dynastyId: 'southern-qi',
    camp: 'south',
    order: 5,
    title: '齐明帝',
    name: '萧鸾',
    courtesyName: '景栖',
    reignStart: 494,
    reignEnd: 498,
    eraNames: ['建武', '永泰'],
    capital: '建康',
    stage: 'turmoil',
    stageLabel: '动荡衰落',
    highlight: false,
    succession:
      '齐高帝之兄始安贞王萧道生之子。494年连废郁林、海陵二王后自立。',
    policies:
      '自身尚称节俭，但对高帝、武帝子孙极度猜忌，几乎将太祖、世祖诸子诸孙悉数诛戮，使齐室失去宗室屏障；同时北魏孝文帝趁齐内乱大举南伐，南齐失去沔北、南阳诸郡。',
    decline:
      '498年病重时仍大杀高、武残余宗室及重臣王敬则，同年病逝，留下一众虎视眈眈的顾命大臣。',
    evaluation:
      '苛刻寡恩的篡立君主，屠灭高武子孙导致南齐孤立无援，数年后便被萧衍推翻。'
  },
  {
    id: 'xiao-baojuan',
    dynastyId: 'southern-qi',
    camp: 'south',
    order: 6,
    title: '东昏侯',
    name: '萧宝卷',
    courtesyName: '智藏',
    reignStart: 498,
    reignEnd: 501,
    eraNames: ['永元'],
    capital: '建康',
    stage: 'turmoil',
    stageLabel: '动荡衰落',
    highlight: false,
    succession: '齐明帝次子，十六岁即位，由徐孝嗣、江祏、萧遥光等六贵辅政。',
    policies:
      '亲信茹法珍等佞幸，诛杀顾命重臣江祏、徐孝嗣、萧懿等，并大兴土木修筑神仙、永寿等奢华宫殿。',
    decline:
      '残杀萧懿激起其弟雍州刺史萧衍于襄阳起兵。501年萧衍大军围建康，萧宝卷在宫中被将军王珍国等刺杀，后被追贬为东昏侯。',
    evaluation: '荒淫嗜杀之典型亡国昏君，彻底摧毁了萧齐的政治合法性。'
  },
  {
    id: 'xiao-baorong',
    dynastyId: 'southern-qi',
    camp: 'south',
    order: 7,
    title: '齐和帝',
    name: '萧宝融',
    courtesyName: '智昭',
    reignStart: 501,
    reignEnd: 502,
    eraNames: ['中兴'],
    capital: '江陵（后至姑孰）',
    stage: 'fall',
    stageLabel: '政权更迭与灭亡',
    highlight: false,
    succession:
      '齐明帝第八子。501年萧衍率大军东下讨伐东昏侯之际，在江陵拥立十四岁的萧宝融称帝以号令天下。',
    policies: '在位期间由萧衍及其幕僚沈约、范云总揽全部军政大权。',
    decline:
      '502年三月东行至姑孰，被迫禅位于梁王萧衍，旋即被赐死，南齐历二十三年而亡。',
    evaluation: '作为萧衍平乱建梁的名义共主存在一年，终成禅代牺牲品。'
  },

  /* ========================================================================
     三、南梁（502–557 · 4正统帝）
     ======================================================================== */
  {
    id: 'xiao-yan',
    dynastyId: 'southern-liang',
    camp: 'south',
    order: 1,
    title: '梁武帝',
    name: '萧衍',
    courtesyName: '叔达',
    reignStart: 502,
    reignEnd: 549,
    eraNames: ['天监', '普通', '大通', '中大通', '大同', '中大同', '太清'],
    capital: '建康',
    stage: 'founding',
    stageLabel: '建立政权',
    highlight: true,
    succession:
      '兰陵萧氏疏宗，与齐高帝同出萧整之后。东昏侯杀其兄萧懿后，萧衍在襄阳起兵攻破建康，502年受齐和帝禅位建梁。',
    policies:
      '在位四十八年，前期勤政爱民、革除齐末苛政，推行“流内十八班”官制与五经博士制度，修建浮山堰及水利工程；其长子昭明太子萧统主持编纂《昭明文选》，梁朝诗赋、史学、佛教艺术达至南朝高峰（“天监之治”）。',
    decline:
      '晚年迷信佛教、三次舍身同泰寺以国库巨资赎身，朝政宽纵、宗室贪腐；547年纳东魏叛将侯景引发北伐大败，548年侯景反叛，549年攻陷建康台城，武帝受困饥渴而死（年八十六）。',
    evaluation:
      '中国历史上少见集帝王、学者、诗人、佛学家于一身的人物，前期造就南朝黄金盛世，晚年纳叛纵容致侯景之乱，使江南繁华一夜毁弃。'
  },
  {
    id: 'xiao-gang',
    dynastyId: 'southern-liang',
    camp: 'south',
    order: 2,
    title: '梁简文帝',
    name: '萧纲',
    courtesyName: '世缵',
    reignStart: 549,
    reignEnd: 551,
    eraNames: ['大宝'],
    capital: '建康',
    stage: 'turmoil',
    stageLabel: '动荡衰落',
    highlight: false,
    succession:
      '梁武帝第三子，昭明太子死后立为皇太子。549年台城陷落后，侯景立之为傀儡皇帝。',
    policies:
      '早年为太子时领导“宫体诗”创作，主持编纂《玉台新咏》；然即位后被幽禁台城，毫无实权，仅以吟咏排遣忧愤。',
    decline:
      '551年湘东王萧绎大军东进讨伐侯景，侯景遂将萧纲废黜并于永福省以土囊压杀（后自立汉帝）。',
    evaluation: '文学史上极具才华的“宫体诗”领袖，政治上则是侯景挟天子时代悲惨的囚徒皇帝。'
  },
  {
    id: 'xiao-yi',
    dynastyId: 'southern-liang',
    camp: 'south',
    order: 3,
    title: '梁元帝',
    name: '萧绎',
    courtesyName: '世诚',
    reignStart: 552,
    reignEnd: 554,
    eraNames: ['承圣'],
    capital: '江陵',
    stage: 'turmoil',
    stageLabel: '动荡衰落',
    highlight: false,
    succession:
      '梁武帝第七子，镇守荆州江陵。派王僧辩、陈霸先等平定侯景之乱后，552年在江陵即帝位，未还都建康。',
    policies:
      '聚书十四万卷，自撰《金楼子》，精通诗文书画；然军事上不顾大局，与镇守益州的武陵王萧纪及侄儿萧詧自相残杀，招致西魏大军南下。',
    decline:
      '554年西魏大将宇文护、于谨攻破江陵，萧绎投降前纵火焚毁十四万卷古籍善本（“江陵焚书”），旋即被西魏杀害（萧詧此后在江陵建立附庸政权西梁）。',
    evaluation:
      '才高而忌刻短视的文人皇帝，既无力重建建康中枢，临死焚毁江南典籍尤令文化史家痛惜。'
  },
  {
    id: 'xiao-fangzhi',
    dynastyId: 'southern-liang',
    camp: 'south',
    order: 4,
    title: '梁敬帝',
    name: '萧方智',
    courtesyName: '慧相',
    reignStart: 555,
    reignEnd: 557,
    eraNames: ['绍泰', '太平'],
    capital: '建康',
    stage: 'fall',
    stageLabel: '政权更迭与灭亡',
    highlight: false,
    succession:
      '梁元帝第九子，江陵陷落后由王僧辩与陈霸先于555年在建康迎立为梁王，不久击退北齐扶植的萧渊明后即帝位。',
    policies:
      '陈霸先袭杀议和派王僧辩，连续击退北齐十万南侵大军及杜龛等地方叛乱，稳定建康局势。',
    decline:
      '557年十月被迫禅位于陈王陈霸先，次年被杀，年仅十六。南梁正统覆亡。',
    evaluation: '梁末大乱中的幼年傀儡，军功与实权全归陈霸先所有。'
  },

  /* ========================================================================
     四、南陈（557–589 · 5帝）
     ======================================================================== */
  {
    id: 'chen-baxian',
    dynastyId: 'southern-chen',
    camp: 'south',
    order: 1,
    title: '陈武帝',
    name: '陈霸先',
    courtesyName: '兴国',
    reignStart: 557,
    reignEnd: 559,
    eraNames: ['永定'],
    capital: '建康',
    stage: 'founding',
    stageLabel: '建立政权',
    highlight: true,
    succession:
      '吴兴长城（今浙江长兴）人，寒门武人起家，平定交州李贲后趁侯景之乱自岭南北上，与王僧辩共平侯景；555年杀王僧辩、大破北齐南侵军，557年受梁敬帝禅位建陈。',
    policies:
      '江南土著豪族首次取代侨姓高门执掌南朝中枢；以仁厚安抚江南残破民生，在强敌环伺下艰难维持江东半壁河山，击退王琳等割据势力。',
    decline:
      '立国仅两年即于559年病逝（享年五十七），因唯一存世子陈昌尚被扣留长安（西魏江陵之役俘虏），临终传位于侄儿临川王陈蒨。',
    evaluation:
      '在江南经历侯景浩劫、士族崩塌后力挽狂澜的雄主，使汉族南朝文明得以延续三十二年。'
  },
  {
    id: 'chen-qian',
    dynastyId: 'southern-chen',
    camp: 'south',
    order: 2,
    title: '陈文帝',
    name: '陈蒨',
    courtesyName: '子华',
    reignStart: 559,
    reignEnd: 566,
    eraNames: ['天嘉', '天康'],
    capital: '建康',
    stage: 'prosperity',
    stageLabel: '鼎盛中兴',
    highlight: true,
    succession: '陈霸先兄始兴昭烈王陈道谭长子，559年受遗诏继位。',
    policies:
      '起用蔡景历、侯安都、章昭达等名将先后平定王琳、周迪、留异、陈宝应等东南地方豪酋割据，完成江南全境统一；在朝勤于政事、宵衣旰食（“鸡人伺漏”）、轻徭薄赋，史称“天嘉之治”。',
    decline:
      '长期操劳国事致使体弱多病，566年病逝前欲传位于弟安成王陈顼而未决，仍传长子陈伯宗。',
    evaluation:
      '南陈最杰出的守成中兴之主，以雄才平定内乱、兴复农桑，使南陈国力达于鼎盛。'
  },
  {
    id: 'chen-bozong',
    dynastyId: 'southern-chen',
    camp: 'south',
    order: 3,
    title: '陈废帝',
    name: '陈伯宗',
    courtesyName: '奉业',
    reignStart: 566,
    reignEnd: 568,
    eraNames: ['光大'],
    capital: '建康',
    stage: 'turmoil',
    stageLabel: '动荡衰落',
    highlight: false,
    succession: '陈文帝嫡长子，十三岁即位，由皇叔安成王陈顼与中书舍人刘师知等辅政。',
    policies:
      '在位期间华皎在湘州叛投北周，被名将吴明彻等迅速平定，但军政大权全由陈顼掌控。',
    decline:
      '568年十一月，皇太后依陈顼之意下诏指陈伯宗仁弱不堪大任，废为临海王，两年后郁郁而终（年十九）。',
    evaluation: '弱龄嗣君，政归叔父陈顼，实质上是南陈皇室内的权力平滑交接。'
  },
  {
    id: 'chen-xu',
    dynastyId: 'southern-chen',
    camp: 'south',
    order: 4,
    title: '陈宣帝',
    name: '陈顼',
    courtesyName: '绍世',
    reignStart: 569,
    reignEnd: 582,
    eraNames: ['太建'],
    capital: '建康',
    stage: 'prosperity',
    stageLabel: '鼎盛中兴',
    highlight: false,
    succession:
      '陈文帝胞弟，曾作为质子入长安数载。归陈后掌禁军辅政，568年废侄儿陈伯宗，569年正月即位。',
    policies:
      '鼓励垦荒、兴修水利并整顿军队；573年乘北齐衰乱发动“太建北伐”，命吴明彻一举收复淮南、寿阳，北境直抵彭城、吕梁，为南陈疆域极盛之时。',
    decline:
      '577年北周灭北齐后实力大增，578年南陈吕梁大败、吴明彻被俘，579年北周大举夺回淮南并逼近长江，南陈从此丧失战略纵深。582年陈顼病卒。',
    evaluation:
      '雄心颇大而战略后劲不足，太建北伐虽一度光复淮南，却终因南北国力悬殊及周灭齐后的大势逆转而痛失江北。'
  },
  {
    id: 'chen-shubao',
    dynastyId: 'southern-chen',
    camp: 'south',
    order: 5,
    title: '陈后主',
    name: '陈叔宝',
    courtesyName: '元秀',
    reignStart: 582,
    reignEnd: 589,
    eraNames: ['至德', '祯明'],
    capital: '建康',
    stage: 'fall',
    stageLabel: '政权更迭与灭亡',
    highlight: true,
    succession:
      '陈宣帝长子。582年宣帝崩逝时，次子始兴王陈叔陵持刀行刺夺位，陈叔宝伤愈后讨平叔陵即位。',
    policies:
      '雅好诗文乐府（著《玉树后庭花》），在建康建临春、结绮、望仙三阁，日与张丽华、孔贵嫔及江总等文人赋诗饮酒，疏于防务，任用施文庆、沈客卿聚敛，猜忌忠直大臣傅縡。',
    decline:
      '588年底隋文帝杨坚发动五十一万大军分八道渡江，陈叔宝依恃“长江天堑”不以为意；589年正月韩擒虎、贺若弼攻入建康，陈叔宝携张丽华躲入景阳宫枯井被俘。南陈灭亡，南北朝终结。',
    evaluation:
      '“商女不知亡国恨，隔江犹唱后庭花”所指之亡国之君。虽非酷虐之主，然耽于逸乐、轻忽边防，在北方大一统浪潮面前迅速倾覆。'
  },

  /* ========================================================================
     五、北魏（386–534 · 12帝，重点覆盖420年后及奠基）
     ======================================================================== */
  {
    id: 'tuoba-gui',
    dynastyId: 'northern-wei',
    camp: 'north',
    order: 1,
    title: '魏道武帝',
    name: '拓跋珪',
    courtesyName: '涉圭',
    reignStart: 386,
    reignEnd: 409,
    eraNames: ['登国', '皇始', '天兴', '天赐'],
    capital: '盛乐 → 平城（398年迁都）',
    stage: 'founding',
    stageLabel: '建立政权',
    highlight: true,
    succession:
      '代王拓跋什翼犍之孙。前秦崩溃后于386年在牛川复代国，旋改国号为“魏”，398年正式称帝。',
    policies:
      '参合陂之战大破后燕、进军河北定鼎中原；推行“离散部落，分土定居”改革，打破鲜卑传统部落联盟，任命崔宏、张衮等汉族士人制订礼仪官制，奠定北魏帝国根基。',
    decline:
      '晚年因服寒食散性情暴躁多疑，大杀功臣宗室，409年被次子清河王拓跋绍夜间刺杀。',
    evaluation:
      '北魏开国太祖，将游牧拓跋部成功转化为入主中原的强盛王朝，其奠基工作在420年前后由子孙发扬光大。'
  },
  {
    id: 'tuoba-si',
    dynastyId: 'northern-wei',
    camp: 'north',
    order: 2,
    title: '魏明元帝',
    name: '拓跋嗣',
    courtesyName: '木末',
    reignStart: 409,
    reignEnd: 423,
    eraNames: ['永兴', '神瑞', '泰常'],
    capital: '平城',
    stage: 'founding',
    stageLabel: '建立政权',
    highlight: false,
    succession:
      '道武帝长子。409年道武帝遇弑后，拓跋嗣在卫士支持下入宫讨平拓跋绍即位。',
    policies:
      '安抚功臣、亲信汉族名臣崔浩讲授经史并建立八大人官制；422年趁刘宋武帝崩逝、少帝新立之机发动大举南征，夺取洛阳、虎牢及司兖豫三州大片领土，奠定北魏南进黄淮的战略优势。',
    decline: '南征班师不久即于423年病卒（年三十二），传位于长子拓跋焘。',
    evaluation:
      '承前启后的守成雄主，既稳固了父亲开创的内政，又率先在420年代与刘宋争锋夺得战略主动。'
  },
  {
    id: 'tuoba-tao',
    dynastyId: 'northern-wei',
    camp: 'north',
    order: 3,
    title: '魏太武帝',
    name: '拓跋焘',
    courtesyName: '佛狸',
    reignStart: 423,
    reignEnd: 452,
    eraNames: ['始光', '神䴥', '延和', '太延', '太平真君', '正平'],
    capital: '平城',
    stage: 'prosperity',
    stageLabel: '鼎盛中兴',
    highlight: true,
    succession: '明元帝长子，十六岁即位，精明果毅，亲冒矢石领兵。',
    policies:
      '任用汉族谋臣崔浩与道士寇谦之：427年攻克统万城破胡夏、436年灭北燕、439年灭北凉，正式结束五胡十六国分裂局面、统一中国北方；450年击溃宋文帝北伐大军并直抵长江瓜步；又于446年推行“太武灭佛”，焚经毁寺。',
    decline:
      '450年因“国史狱”诛杀崔浩及其清河崔氏等北方高门，政局渐入苛暴；452年被中常侍宗爱弑杀于永安宫。',
    evaluation:
      '北朝历史上战功最盛的军事统帅之一，完成北方一统并确立南北朝长期南北对峙的基本盘，唯国史狱与灭佛暴露胡汉体制冲突。'
  },
  {
    id: 'tuoba-yu',
    dynastyId: 'northern-wei',
    camp: 'north',
    order: 4,
    title: '南安隐王',
    name: '拓跋余',
    courtesyName: '可博真',
    reignStart: 452,
    reignEnd: 452,
    eraNames: ['承平'],
    capital: '平城',
    stage: 'turmoil',
    stageLabel: '动荡衰落',
    highlight: false,
    succession:
      '太武帝第六子，452年三月宦官宗爱弑杀太武帝并杀皇叔拓跋翰后，矫诏拥立拓跋余为帝。',
    policies: '在位仅七个月，政权实操于中常侍宗爱之手，群臣畏惧。',
    decline:
      '拓跋余谋夺宗爱大权未成，同年十月被宗爱再次刺杀；随即羽林郎中陆丽等迎立皇孙拓跋濬，诛杀宗爱。',
    evaluation: '北魏罕见宦官弑君拥立的短暂插曲，随宗爱伏诛而迅速结束。'
  },
  {
    id: 'tuoba-jun',
    dynastyId: 'northern-wei',
    camp: 'north',
    order: 5,
    title: '魏文成帝',
    name: '拓跋濬',
    courtesyName: '乌雷直勤',
    reignStart: 452,
    reignEnd: 465,
    eraNames: ['兴安', '兴光', '太安', '和平'],
    capital: '平城',
    stage: 'prosperity',
    stageLabel: '鼎盛中兴',
    highlight: false,
    succession:
      '太武帝长子拓跋晃之长子。452年十月陆丽、源贺等诛灭宗爱后，年仅十三岁的拓跋濬即位。',
    policies:
      '休养生息、停罢连年对外征伐；发布复佛诏令，任用昙曜开凿平城“云冈石窟”（昙曜五窟）；任用宗室与冯氏外戚稳定朝纲。',
    decline: '二十六岁英年早逝（465年），此后冯太后临朝称制逐步掌权。',
    evaluation:
      '宽仁休养的和平之君，复佛兴建云冈石窟留下人类艺术瑰宝，使北魏由征战转向文治。'
  },
  {
    id: 'tuoba-hong-xianwen',
    dynastyId: 'northern-wei',
    camp: 'north',
    order: 6,
    title: '魏献文帝',
    name: '拓跋弘',
    courtesyName: '万民',
    reignStart: 465,
    reignEnd: 471,
    eraNames: ['天安', '皇兴'],
    capital: '平城',
    stage: 'prosperity',
    stageLabel: '鼎盛中兴',
    highlight: false,
    succession:
      '文成帝长子，十二岁即位；466年冯太后诛除专权丞相乙浑，临朝辅政，旋归政于献文帝。',
    policies:
      '派慕容白曜攻取刘宋青、冀、徐、兖四州（夺得整个淮北与山东）；整顿州郡吏治、崇尚清谈佛老。',
    decline:
      '与冯太后产生权力与私政矛盾（冯太后宠臣李奕被献文帝诛杀），471年被迫年仅十八岁内禅皇位于四岁幼子拓跋宏（孝文帝），自称太上皇；476年暴崩（史多疑为冯太后鸩杀）。',
    evaluation:
      '在位时期夺取淮北确立北朝地缘绝对优势，然母子政治博弈最终成就了冯太后与孝文帝的深层制度变革。'
  },
  {
    id: 'yuan-hong',
    dynastyId: 'northern-wei',
    camp: 'north',
    order: 7,
    title: '魏孝文帝',
    name: '元宏（原名拓跋宏）',
    courtesyName: '—',
    reignStart: 471,
    reignEnd: 499,
    eraNames: ['延兴', '承明', '太和'],
    capital: '平城 → 洛阳（493年迁都）',
    stage: 'prosperity',
    stageLabel: '鼎盛中兴',
    highlight: true,
    succession:
      '献文帝长子，471年五岁即位，前期由祖母冯太后（文明太后）临朝总政达二十年，490年太后崩后亲政。',
    policies:
      '冯太后时期推行“俸禄制”（严惩贪污）、“均田制”、“三长制”（废宗主督护）极大充实国力；490年亲政后以“南伐”为名强行于493–494年迁都洛阳，随后系统推进汉化改革：改拓跋姓为元（其余鲜卑大姓改汉姓）、禁胡服断北语、鼓励鲜卑勋贵与汉族高门通婚、定姓族门第、开凿龙门石窟。',
    decline:
      '迁都引发守旧贵族抵制，太子元恂谋叛北归被赐死；长期亲征南齐致积劳成疾，499年病逝于谷塘原（年仅三十三）。',
    evaluation:
      '中国历史上最杰出的少数民族政治改革家。汉化与均田三长制度深刻重塑北方社会，使鲜卑与汉族文化熔铸一体；但优遇洛阳门阀亦使边镇鲜卑武人边缘化，潜伏日后六镇之乱危机。'
  },
  {
    id: 'yuan-ke',
    dynastyId: 'northern-wei',
    camp: 'north',
    order: 8,
    title: '魏宣武帝',
    name: '元恪',
    courtesyName: '—',
    reignStart: 499,
    reignEnd: 515,
    eraNames: ['景明', '正始', '永平', '延昌'],
    capital: '洛阳',
    stage: 'turmoil',
    stageLabel: '动荡衰落',
    highlight: false,
    succession: '孝文帝次子，十七岁即位，初由叔父咸阳王元禧等六辅政，501年亲政。',
    policies:
      '乘南齐东昏侯之乱夺取寿阳与淮南部分土地，又发兵攻占梁朝益州汉中与剑阁外围，北魏疆域达于极盛；笃信佛教，在洛阳大建永宁寺、龙门宾阳洞，并立“子贵母死”改革之例外（保全胡充华生母）。',
    decline:
      '重用外戚高肇排斥宗室北海王元详、京兆王元愉，引起宗室剧烈内讧，朝政渐衰，515年三十三岁暴卒。',
    evaluation:
      '北魏极盛而转衰的转折君主。疆域虽广、佛寺繁盛，却因放任外戚专横与洛阳奢靡，耗尽了太和改革积攒的清明政治遗产。'
  },
  {
    id: 'yuan-xu',
    dynastyId: 'northern-wei',
    camp: 'north',
    order: 9,
    title: '魏孝明帝',
    name: '元诩',
    courtesyName: '—',
    reignStart: 515,
    reignEnd: 528,
    eraNames: ['熙平', '神龟', '正光', '孝昌', '武泰'],
    capital: '洛阳',
    stage: 'turmoil',
    stageLabel: '动荡衰落',
    highlight: false,
    succession:
      '宣武帝独子，六岁即位，生母胡充华（灵太后）临朝称制。',
    policies:
      '灵太后前期广建寺塔（洛阳永宁寺九层浮图），政治腐败、卖官鬻爵；523年北方边防“六镇起义”全面爆发，继而关陇、河北各地民变四起，洛阳朝廷无力镇压。',
    decline:
      '孝明帝成年后不满母后及幸臣郑俨、徐纥专权，密诏契胡枭雄尔朱荣入京清君侧；事泄后于528年二月被胡太后鸩杀（年仅十九）。两个月后尔朱荣攻入洛阳发动“河阴之变”。',
    evaluation: '母子猜忌引发毁灭性政变，六镇烽火与河阴屠戮令北魏彻底失控。'
  },
  {
    id: 'yuan-ziyou',
    dynastyId: 'northern-wei',
    camp: 'north',
    order: 10,
    title: '魏孝庄帝',
    name: '元子攸',
    courtesyName: '彦达',
    reignStart: 528,
    reignEnd: 530,
    eraNames: ['建义', '永安'],
    capital: '洛阳',
    stage: 'turmoil',
    stageLabel: '动荡衰落',
    highlight: false,
    succession:
      '献文帝之孙、彭城王元勰第三子。528年四月尔朱荣发动“河阴之变”，沉胡太后及幼主元钊于黄河、屠杀公卿二千余人，立元子攸为帝。',
    policies:
      '虽名义为帝，军政全受尔朱荣控制；期间梁朝陈庆之曾护送元颢一度攻占洛阳，旋被尔朱荣击退。',
    decline:
      '元子攸不甘做傀儡，于530年九月以“皇子诞育”诱骗尔朱荣入宫并亲手格杀之；随后尔朱兆攻破洛阳，将元子攸囚禁于晋阳并缢杀于三级佛寺。',
    evaluation:
      '极具血性与胆识的悲剧帝王，虽诛灭权臣尔朱荣，然因外无强援反遭尔朱家族报复，高欢、宇文泰遂乘势崛起。'
  },
  {
    id: 'yuan-gong',
    dynastyId: 'northern-wei',
    camp: 'north',
    order: 11,
    title: '魏节闵帝',
    name: '元恭',
    courtesyName: '修业',
    reignStart: 531,
    reignEnd: 532,
    eraNames: ['普泰'],
    capital: '洛阳',
    stage: 'turmoil',
    stageLabel: '动荡衰落',
    highlight: false,
    succession:
      '献文帝之孙、广陵王元羽之子。早年装哑避祸，531年尔朱世隆等杀长广王元晔后拥立为帝。',
    policies:
      '即位后展现卓越才识与宽明风度，试图平衡尔朱氏与朝臣，颁布宽松诏令并礼遇士大夫。',
    decline:
      '532年高欢在韩陵大败尔朱氏联军并攻入洛阳，先废元恭为傀儡后将其毒杀（谥号节闵，东魏又谥前废帝）。',
    evaluation: '乱世末期少有的英明之才，惜生不逢时、无兵无权，受制于尔朱与高欢的军阀角逐。'
  },
  {
    id: 'yuan-xiu',
    dynastyId: 'northern-wei',
    camp: 'north',
    order: 12,
    title: '魏孝武帝',
    name: '元修',
    courtesyName: '孝则',
    reignStart: 532,
    reignEnd: 534,
    eraNames: ['太昌', '永兴', '永熙'],
    capital: '洛阳 → 长安（534年西奔）',
    stage: 'fall',
    stageLabel: '政权更迭与灭亡',
    highlight: true,
    succession:
      '孝文帝之孙、广平王元怀第三子。532年高欢攻入洛阳灭尔朱氏主力后，迎立元修为帝并娶高欢长女为后。',
    policies:
      '不甘受高欢控制，暗中联合关中都督贺拔岳、宇文泰及斛斯椿等图谋反抗高欢。',
    decline:
      '534年七月高欢大军逼近洛阳，元修仓皇率万余人西奔长安依附宇文泰；高欢随即在洛阳立元善见迁都邺城（东魏）。同年闰十二月，元修因与宇文泰矛盾激化，被宇文泰鸩杀。统一北魏正式分裂为东、西魏。',
    evaluation:
      '北魏最后一任共主，他的出奔洛阳与遇害成为东魏、西魏分庭抗礼的直接历史分水岭。'
  },

  /* ========================================================================
     六、东魏（534–550 · 1帝）
     ======================================================================== */
  {
    id: 'yuan-shanjian',
    dynastyId: 'eastern-wei',
    camp: 'north',
    order: 1,
    title: '东魏孝静帝',
    name: '元善见',
    courtesyName: '—',
    reignStart: 534,
    reignEnd: 550,
    eraNames: ['天平', '元象', '兴和', '武定'],
    capital: '邺城',
    stage: 'fall',
    stageLabel: '政权更迭与灭亡',
    highlight: true,
    succession:
      '魏孝文帝曾孙、清河王元亶之子。534年孝武帝西奔长安后，高欢迎立年仅十一岁的元善见于洛阳，旋即下令迁都邺城。',
    policies:
      '在位十六年实权尽归晋阳霸府大丞相高欢及其长子高澄，高氏总揽鲜卑精锐六镇军与河北财赋；孝静帝本人在邺城勤学经史、举止文雅，能与南梁使节从容对谈，甚得士大夫同情。',
    decline:
      '高澄屡次殴辱侮慢皇帝，帝曾企图挖地道出逃被觉；549年高澄遇刺后，高洋继掌大权，550年迫孝静帝禅位建北齐，次年即被高洋鸩杀（年二十八）。',
    evaluation:
      '东魏唯一一任皇帝，文雅有识而一生受制于高氏霸府，是魏齐禅代之间的历史过渡。'
  },

  /* ========================================================================
     七、北齐（550–577 · 6帝）
     ======================================================================== */
  {
    id: 'gao-yang',
    dynastyId: 'northern-qi',
    camp: 'north',
    order: 1,
    title: '齐文宣帝',
    name: '高洋',
    courtesyName: '子进',
    reignStart: 550,
    reignEnd: 559,
    eraNames: ['天保'],
    capital: '邺城（别都晋阳）',
    stage: 'founding',
    stageLabel: '建立政权',
    highlight: true,
    succession:
      '东魏权臣高欢次子。549年兄长高澄遇刺后，高洋沉稳接管晋阳大政，550年迫东魏孝静帝禅位建立北齐。',
    policies:
      '即位初期（天保初年）励精图治、严惩贪官、改革百官与均田赋役、修筑北齐长城；军事上亲自大破库莫奚、契丹与柔然，又趁梁末内乱夺取江淮，军事威望胜过西魏北周。',
    decline:
      '天保六年后纵酒狂暴、嗜杀成性，不仅虐杀元魏宗室（“诛元氏七百余口”），亦杀害杨愔外之诸多朝臣及妃嫔，559年暴病而亡（年三十四）。',
    evaluation:
      '历史上极罕见的“政绩与疯癫并存”的雄主，开创北齐盛局却因晚年狂暴留下高氏皇室嗜杀的恶劣基因。'
  },
  {
    id: 'gao-yin',
    dynastyId: 'northern-qi',
    camp: 'north',
    order: 2,
    title: '齐废帝',
    name: '高殷',
    courtesyName: '正道',
    reignStart: 559,
    reignEnd: 560,
    eraNames: ['乾明'],
    capital: '邺城',
    stage: 'turmoil',
    stageLabel: '动荡衰落',
    highlight: false,
    succession: '高洋长子，十五岁即位，由汉人重臣杨愔、燕子献等辅政。',
    policies:
      '杨愔等试图裁抑高氏诸王（常山王高演、长广王高湛）权力，振作朝纲，巩固皇权。',
    decline:
      '560年高演、高湛发动政变诛杀杨愔等辅臣，废高殷为济南王；次年高演恐后患将其杀害，年仅十七。',
    evaluation: '聪明敏慧却无力抗衡军功皇叔，其被废开启北齐叔侄相残政局。'
  },
  {
    id: 'gao-yan',
    dynastyId: 'northern-qi',
    camp: 'north',
    order: 3,
    title: '齐孝昭帝',
    name: '高演',
    courtesyName: '延安',
    reignStart: 560,
    reignEnd: 561,
    eraNames: ['皇建'],
    capital: '晋阳 / 邺城',
    stage: 'prosperity',
    stageLabel: '鼎盛中兴',
    highlight: false,
    succession: '高欢第六子，560年发动政变杀杨愔、废侄高殷而自立。',
    policies:
      '在位虽不足两年，然虚心纳谏、亲贤远佞、省徭役减赋税、大破库莫奚，为北齐诸帝中政风最清正者。',
    decline:
      '因杀侄儿高殷内心愧疚惊悸，加之坠马重伤，561年十一月临终传位于弟高湛，盼其保全儿子高百年，然未如愿。',
    evaluation: '有作为的贤明之君，可惜在位过短，未能扭转高齐皇族内耗命运。'
  },
  {
    id: 'gao-zhan',
    dynastyId: 'northern-qi',
    camp: 'north',
    order: 4,
    title: '齐武成帝',
    name: '高湛',
    courtesyName: '步落稽',
    reignStart: 561,
    reignEnd: 565,
    eraNames: ['太宁', '河清'],
    capital: '邺城',
    stage: 'turmoil',
    stageLabel: '动荡衰落',
    highlight: false,
    succession: '高欢第九子，高演病逝后依兄终弟及之约即位（旋杀侄高百年）。',
    policies:
      '颁行《河清律》（《齐律》十二篇，确立“重罪十条”为隋唐《十恶》先驱），在邙山之战击退北周围洛之军；但内政重用和士开等佞幸，奢侈昏纵。',
    decline:
      '565年禅位于九岁太子高纬，自称太上皇继续荒淫享乐；569年年仅三十二岁病死。',
    evaluation:
      '法典成就斐然却私德极坏，宠任和士开与陆令萱彻底败坏北齐风气。'
  },
  {
    id: 'gao-wei',
    dynastyId: 'northern-qi',
    camp: 'north',
    order: 5,
    title: '齐后主',
    name: '高纬',
    courtesyName: '仁纲',
    reignStart: 565,
    reignEnd: 577,
    eraNames: ['天统', '武平', '隆化'],
    capital: '邺城',
    stage: 'fall',
    stageLabel: '政权更迭与灭亡',
    highlight: true,
    succession: '高湛长子，十岁受父亲禅位即位，569年太上皇高湛死后亲政。',
    policies:
      '朝政尽委陆令萱、穆提婆、祖珽等奸佞（“三贵用事”），大兴土木、封胡小儿与鹰犬为官（“无愁天子”）；听信谗言冤杀百战名将“落雕都督”斛律光（572年），又毒杀战功赫赫的兰陵王高长恭（573年）。',
    decline:
      '576–577年周武帝宇文邕东征攻占晋阳并兵临邺城，高纬仓皇内禅八岁幼子高恒逃往青州途中被俘，577年底在长安被杀。',
    evaluation:
      '自毁长城的亡国昏君。北齐原本兵甲强盛、文林馆群英荟萃，皆因高纬昏暴猜忌而葬送于北周。'
  },
  {
    id: 'gao-heng',
    dynastyId: 'northern-qi',
    camp: 'north',
    order: 6,
    title: '齐幼主',
    name: '高恒',
    courtesyName: '—',
    reignStart: 577,
    reignEnd: 577,
    eraNames: ['承光'],
    capital: '邺城（流亡中）',
    stage: 'fall',
    stageLabel: '政权更迭与灭亡',
    highlight: false,
    succession:
      '高纬长子，577年正月高纬兵败晋阳退回邺城后，为避天变（灾异）匆忙禅位于八岁的高恒，高纬自为太上皇。',
    policies: '在位不足一月，随即又让位于任城王高湝（未及传位已败）。',
    decline:
      '同年二月随高纬逃往青州时被北周军追及俘获，年底与高纬一并遇害于长安（年八岁）。北齐彻底灭亡。',
    evaluation: '大势已去之际的幼年傀儡，“五胡十六国至北朝东支”随着其被俘落幕。'
  },

  /* ========================================================================
     八、西魏（535–557 · 3帝）
     ======================================================================== */
  {
    id: 'yuan-baoju',
    dynastyId: 'western-wei',
    camp: 'north',
    order: 1,
    title: '西魏文帝',
    name: '元宝炬',
    courtesyName: '—',
    reignStart: 535,
    reignEnd: 551,
    eraNames: ['大统'],
    capital: '长安',
    stage: 'founding',
    stageLabel: '建立政权',
    highlight: true,
    succession:
      '魏孝文帝之孙、京兆王元愉之子。534年随孝武帝西奔长安；535年宇文泰鸩杀孝武帝后，推立元宝炬为帝，定都长安，史称西魏。',
    policies:
      '恭谨垂拱，将全部军政改革委付丞相宇文泰：实行大统十三年（547）大改革、苏绰《六条诏书》、创立“府兵制”与八柱国体制；在沙苑、玉璧大败东魏高欢，并趁南梁侯景之乱夺取汉中。',
    decline: '551年卒于长安，在位十七年与宇文泰君臣相得，未曾生隙。',
    evaluation:
      '西魏开国之君，虽实权归于宇文泰霸府，却以隐忍宽厚配合了关陇集团最具创造力的制度建设。'
  },
  {
    id: 'yuan-qin',
    dynastyId: 'western-wei',
    camp: 'north',
    order: 2,
    title: '西魏废帝',
    name: '元钦',
    courtesyName: '—',
    reignStart: 551,
    reignEnd: 554,
    eraNames: ['无年号（复称魏制）'],
    capital: '长安',
    stage: 'turmoil',
    stageLabel: '动荡衰落',
    highlight: false,
    succession: '西魏文帝长子，娶宇文泰长女宇文氏为后，551年即位。',
    policies:
      '在位期间宇文泰派尉迟迥于553年平定巴蜀，彻底奠定西魏强盛之势。',
    decline:
      '元钦不满宇文泰专权，密谋联合王室近臣诛杀宇文泰未遂，554年正月被宇文泰废黜并鸩杀。',
    evaluation: '试图挣脱权臣控制却力不从心，导致西魏末年皇室加速退出历史舞台。'
  },
  {
    id: 'tuoba-kuo',
    dynastyId: 'western-wei',
    camp: 'north',
    order: 3,
    title: '西魏恭帝',
    name: '拓跋廓',
    courtesyName: '—',
    reignStart: 554,
    reignEnd: 557,
    eraNames: ['无年号（从复姓拓跋）'],
    capital: '长安',
    stage: 'fall',
    stageLabel: '政权更迭与灭亡',
    highlight: false,
    succession: '西魏文帝第四子，元钦被废后由宇文泰拥立。',
    policies:
      '宇文泰推行“复胡姓”政策，恢复拓跋氏并赐汉族八柱国将领以鲜卑姓氏（如杨忠赐普六茹、李虎赐大野）；554年宇文护、于谨攻破江陵杀梁元帝；556年行《周礼》六官制。',
    decline:
      '556年宇文泰病卒，其侄宇文护掌权；557年正月迫拓跋廓禅位于宇文觉，西魏亡，不久被杀。',
    evaluation:
      '西魏末帝，恢复“拓跋”旧姓的特殊举措鲜明折射出宇文泰构建胡汉融合关陇集团的政治意图。'
  },

  /* ========================================================================
     九、北周（557–581 · 5帝）
     ======================================================================== */
  {
    id: 'yuwen-jue',
    dynastyId: 'northern-zhou',
    camp: 'north',
    order: 1,
    title: '周孝闵帝',
    name: '宇文觉',
    courtesyName: '陀罗尼',
    reignStart: 557,
    reignEnd: 557,
    eraNames: ['无年号（初称天王）'],
    capital: '长安',
    stage: 'founding',
    stageLabel: '建立政权',
    highlight: false,
    succession:
      '宇文泰第三子（嫡长子），556年袭封周公，557年正月受西魏恭帝禅位建立北周，初称天王，军政皆由堂兄大冢宰宇文护独揽。',
    policies: '建立周朝礼乐与六官体制名义，实无政权主动权。',
    decline:
      '年少刚毅，不满宇文护专横，与赵贵、独孤信及宫内侍从图谋除护；事泄后于同年九月被宇文护废为略阳公旋即弑杀（年仅十六）。',
    evaluation: '北周名义开国之君，虽惨遭权臣宇文护杀害，却标志着关陇政权正式定鼎宇文氏。'
  },
  {
    id: 'yuwen-yu',
    dynastyId: 'northern-zhou',
    camp: 'north',
    order: 2,
    title: '周明帝',
    name: '宇文毓',
    courtesyName: '统万突',
    reignStart: 557,
    reignEnd: 560,
    eraNames: ['武成'],
    capital: '长安',
    stage: 'turmoil',
    stageLabel: '动荡衰落',
    highlight: false,
    succession:
      '宇文泰长子（庶长子），娶独孤信长女，557年宇文觉被杀后由宇文护迎立；559年正式改称皇帝并定年号武成。',
    policies:
      '明敏有识、雅好文史，编纂《世谱》并与群臣讲论政事，展现治国才干。',
    decline:
      '正因其聪慧难制令宇文护深感忌惮，560年四月宇文护指使厨师进毒饼将其鸩杀；临终前宇文毓口授遗诏传位于稳重隐忍的四弟鲁公宇文邕。',
    evaluation: '聪明仁厚却被宇文护忌杀，其临终传位宇文邕改变了北朝乃至中国的历史走向。'
  },
  {
    id: 'yuwen-yong',
    dynastyId: 'northern-zhou',
    camp: 'north',
    order: 3,
    title: '周武帝',
    name: '宇文邕',
    courtesyName: '祢罗突',
    reignStart: 560,
    reignEnd: 578,
    eraNames: ['保定', '天和', '建德', '宣政'],
    capital: '长安',
    stage: 'prosperity',
    stageLabel: '鼎盛中兴',
    highlight: true,
    succession:
      '宇文泰第四子，560年受兄明帝遗诏即位。前十二年深沉韬晦，麻痹大冢宰宇文护以待时机。',
    policies:
      '572年亲手联合近卫诛杀权臣宇文护，正式亲政；随即便厉行强国大政：释放官私奴婢为良民以充户籍与府兵、将府兵直接收归皇帝统辖、574年推行“建德灭佛”（兼废道教，毁寺四万余所、还俗僧尼三百万以充赋役兵源）；576–577年两度亲征灭亡北齐，统一北方并乘势夺回南陈淮南之地。',
    decline:
      '578年率军北伐突厥时在途中急病重返长安病逝（年仅三十六），留下五岁遗命与荒诞太子宇文赟。',
    evaluation:
      '南北朝后期最杰出的政治家与军事统帅。他终结了宇文护专权并一举荡平北齐，铺就华夏大一统最坚实之基石；唯天不假年，未能亲手完成统一全国大业。'
  },
  {
    id: 'yuwen-yun',
    dynastyId: 'northern-zhou',
    camp: 'north',
    order: 4,
    title: '周宣帝',
    name: '宇文赟',
    courtesyName: '乾伯',
    reignStart: 578,
    reignEnd: 579,
    eraNames: ['大成'],
    capital: '长安',
    stage: 'turmoil',
    stageLabel: '动荡衰落',
    highlight: false,
    succession: '周武帝长子，578年六月即位（妻杨丽华为隋国公杨坚长女）。',
    policies:
      '尽废武帝节俭法度，猜忌杀死极具威望的皇叔齐王宇文宪，大兴土木并同时立五位皇后；仅在位八个月即于579年传位于七岁长子宇文阐，自称“天元皇帝”，纵情酒色。',
    decline:
      '580年五月荒淫暴卒（年仅二十二）。临终遗诏或由内臣郑译、刘昉伪矫，引外戚杨坚入宫总揽军政。',
    evaluation: '刚愎荒纵的败家嗣君，短短两年内毁掉武帝苦心经营的宇文宗室屏障，把江山拱手送入杨坚视野。'
  },
  {
    id: 'yuwen-chan',
    dynastyId: 'northern-zhou',
    camp: 'north',
    order: 5,
    title: '周静帝',
    name: '宇文阐',
    courtesyName: '—',
    reignStart: 579,
    reignEnd: 581,
    eraNames: ['大象', '大定'],
    capital: '长安',
    stage: 'fall',
    stageLabel: '政权更迭与灭亡',
    highlight: false,
    succession:
      '周宣帝长子，579年七岁受父禅位；580年宣帝暴卒后，由外祖父杨坚以左大丞相辅政。',
    policies:
      '相州总管尉迟迥、郧州总管司马消难等起兵讨伐杨坚，均被杨坚麾下韦孝宽等迅速平定，关陇军功集团倒向杨坚。',
    decline:
      '581年二月被迫禅位于隋王杨坚，北周灭亡；同年五月杨坚杀之并尽诛宇文泰诸子孙。大隋取代北周，随后于589年南下灭陈完成大一统。',
    evaluation: '北周末代幼帝，随着杨坚建隋，长达百七十年的南北朝时代即将合流归于盛世隋唐。'
  }
];
