(function (global) {
  'use strict';

  var SongData = (global.SongData = global.SongData || {});

  SongData.JIN_EMPERORS = [
    {
      id: 'jin-taizu',
      order: 1,
      regime: 'jin',
      dynasty: 'jin',
      dynastyLabel: '金（女真）',
      ethnicity: '女真族（完颜氏）',
      capital: '上京会宁府（今黑龙江哈尔滨阿城）',
      templeName: '金太祖',
      personalName: '完颜阿骨打',
      pinyinHint: '汉名 完颜旻',
      reignStart: 1115,
      reignEnd: 1123,
      reignYears: 8,
      birthYear: 1068,
      deathYear: 1123,
      lifespan: 55,
      eraNames: ['收国 (1115–1116)', '天辅 (1117–1123)'],
      successionMethod: '统一生女真诸部，反辽起兵后称帝建金',
      successionCategory: '开国建统',
      systemTags: ['猛安谋克制', '勃极烈议政制', '女真大字', '女真不满万，满万不可敌'],
      songRelationSummary: '1120年与宋徽宗遣使订立「海上之盟」约定夹击辽国：金攻辽中京与上京、宋攻燕京，战后燕云归宋；然宋军攻燕京惨败，金太祖亲破燕京后仅以高额岁币代价将燕京六州空城归宋。',
      keywords: ['女真建国', '护步达冈大捷', '猛安谋克制', '海上之盟', '连克辽五京'],
      lineage: '金朝开国太祖（完颜部酋长）',
      achievements: [
        '1114年率二千五百人起兵反辽，宁江州、出河店连战皆捷；1115年正月于会宁府称帝建元「收国」，国号大金。',
        '同年于护步达冈以两万骑兵击溃辽天祚帝号称七十万亲征大军，奠定金国崛起基石；随后连下辽上京、中京、西京、南京。',
        '全面推行兵农合一的「猛安谋克制」，命完颜希尹创制女真文字，保持部落军事高效动员力。'
      ],
      flaws: [
        '临终前虽与北宋交涉燕云问题，却未能看透部下宗翰等人南下掠宋之野心，且采取「兄终弟及」勃极烈储位制埋下后来皇室内部残杀隐患。'
      ],
      evaluation:
        '横空出世的杰出军事统帅与民族领袖，以弱胜强颠覆东亚强权辽帝国；对宋尚保持克制守信，惜乎骤崩于灭辽前夜。',
      events: [
        {
          id: 'ev-1115-jin-found',
          year: 1115,
          title: '完颜阿骨打称帝建金，护步达冈破辽',
          type: '王朝转折',
          isTurningPoint: true,
          regimePair: ['金', '辽'],
          summary: '阿骨打建国号「大金」，随即以少胜多于护步达冈彻底击溃辽天祚帝主力军。',
          detail: '女真骑兵以「女真不满万，满万不可敌」之势迅速席卷辽东与草原。'
        },
        {
          id: 'ev-1120-haishang',
          year: 1120,
          title: '宋金订立「海上之盟」',
          type: '王朝转折',
          isTurningPoint: true,
          regimePair: ['宋', '金', '辽'],
          summary: '宋徽宗遣赵良嗣渡海与阿骨打约定夹击辽国，宋将原输辽岁币转予金，金允诺归还燕云六州。',
          detail: '盟约执行中宋军攻燕京暴露无能，金国轻视宋军战力，为日后南侵埋下伏笔。'
        }
      ]
    },
    {
      id: 'jin-taizong',
      order: 2,
      regime: 'jin',
      dynasty: 'jin',
      dynastyLabel: '金（女真）',
      ethnicity: '女真族（完颜氏）',
      capital: '上京会宁府',
      templeName: '金太宗',
      personalName: '完颜晟',
      pinyinHint: '晟 shèng（女真名 吴乞买）',
      reignStart: 1123,
      reignEnd: 1135,
      reignYears: 12,
      birthYear: 1075,
      deathYear: 1135,
      lifespan: 60,
      eraNames: ['天会 (1123–1135)'],
      successionMethod: '兄终弟及（太祖四弟，依女真勃极烈旧制继统）',
      successionCategory: '兄终弟及',
      systemTags: ['灭辽灭北宋', '扶立张邦昌大楚与刘豫伪齐', '汉化官制萌芽'],
      songRelationSummary: '金宋战争最惨烈时期：1125年灭辽后以「张觉事件」为由分东西两路（宗翰、宗望）南侵，1127年攻破汴京制造「靖康之变」掳走徽钦二帝；随后派完颜宗弼（兀术）追击宋高宗「搜山检海」，扶立刘豫伪齐政权以华制华。',
      keywords: ['灭辽俘天祚', '靖康之变', '掳徽钦二帝', '搜山检海追高宗', '立伪齐刘豫'],
      lineage: '太祖完颜阿骨打四弟',
      achievements: [
        '1125年彻底灭亡辽朝，受西夏李乾顺称臣，统一北方草原至黄河流域。',
        '1127年攻破北宋都城汴京，夺得中原广袤疆域与巨量财帛工匠，一跃成为东亚霸主；晚期立太祖嫡孙完颜亶为谙班勃极烈（皇储）实现和平传位。'
      ],
      flaws: [
        '军国仍受诸大帅（宗翰、宗望、宗弼）控制，以劫掠屠城为主、缺乏长远治理中原良策，扶立的张邦昌与刘豫政权皆不得人心。'
      ],
      evaluation:
        '完成灭辽、灭北宋两大军事奇迹，将女真部落推上东亚霸主巅峰，却也使金宋结下不共戴天之深仇。',
      events: [
        {
          id: 'ev-1127-jin-jingkang',
          year: 1127,
          title: '灭北宋，制造「靖康之变」',
          type: '王朝转折',
          isTurningPoint: true,
          regimePair: ['金', '宋'],
          summary: '完颜宗翰与完颜宗望合军攻陷汴京，俘获宋徽宗、宋钦宗及宗室工匠三千余人北返，立张邦昌为大楚帝。',
          detail: '金朝势力跨越黄河并逐步吞并中原，惟遭南宋岳飞、韩世忠、吴玠等军民强力阻击未能渡江灭宋。'
        }
      ]
    },
    {
      id: 'jin-xizong',
      order: 3,
      regime: 'jin',
      dynasty: 'jin',
      dynastyLabel: '金（女真）',
      ethnicity: '女真族（完颜氏）',
      capital: '上京会宁府',
      templeName: '金熙宗',
      personalName: '完颜亶',
      pinyinHint: '亶 dǎn（女真名 合剌）',
      reignStart: 1135,
      reignEnd: 1149,
      reignYears: 14,
      birthYear: 1119,
      deathYear: 1149,
      lifespan: 30,
      eraNames: ['天会 (1135–1137)', '天眷 (1138–1140)', '皇统 (1141–1149)'],
      successionMethod: '隔代受让（太祖嫡长孙，太宗立为谙班勃极烈继位）',
      successionCategory: '隔代继统',
      systemTags: ['废勃极烈改三省制', '颁行《皇统制》', '创女真小字', '绍兴和议'],
      songRelationSummary: '1137年废除傀儡伪齐，一度将河南陕西归还南宋；1140年宗弼撕毁协议南侵遭岳飞顺昌、郾城重创后，1141年与宋高宗、秦桧订立「绍兴和议」，划淮水—大散关为界，接受南宋称臣纳币。',
      keywords: ['废勃极烈行汉制', '绍兴和议', '女真小字', '嗜酒滥杀遭弑'],
      lineage: '金太祖嫡长孙（父完颜宗峻）',
      achievements: [
        '大力推进中央汉化改革：废除女真原始勃极烈议政制，建立汉式三省六部与御史台体制，颁行统一成文法典《皇统制》，造女真小字。',
        '1141年与南宋达成「绍兴和议」，确立宋金称臣纳币边界和平，换得北方休养生息与经济恢复。'
      ],
      flaws: [
        '因改革触动完颜宗室旧贵族利益，且皇子早夭、裴满皇后干政，后期性格大变、酗酒狂躁滥杀宗室大臣，1149年终被堂兄完颜亮发动宫廷政变弑杀。'
      ],
      evaluation:
        '将金朝从军事部落联盟彻底改造为中原式中央集权帝国的改革家，可惜性格脆弱嗜酒滥杀，自身亦成为贵族反扑下的牺牲品。',
      events: [
        {
          id: 'ev-1138-xizong-reform',
          year: 1138,
          title: '改行汉式三省官制与《皇统制》',
          type: '政治变法',
          isTurningPoint: false,
          regimePair: ['金'],
          summary: '熙宗改元天眷，废除部落色彩的勃极烈制，确立三省六部、行台尚书省并普及猛安谋克迁入中原屯田。',
          detail: '金朝正式迈入汉化集权国家轨道。'
        },
        {
          id: 'ev-1141-jin-shaoxing',
          year: 1141,
          title: '金宋「绍兴和议」定界',
          type: '王朝转折',
          isTurningPoint: true,
          regimePair: ['金', '宋'],
          summary: '经历完颜宗弼南侵受挫与岳飞被害，宋金划淮水大散关为界，宋向金称臣、年贡银绢各二十五万。',
          detail: '南北形成长达二十年的战略僵持与贸易互通期。'
        }
      ]
    },
    {
      id: 'jin-hailing',
      order: 4,
      regime: 'jin',
      dynasty: 'jin',
      dynastyLabel: '金（女真）',
      ethnicity: '女真族（完颜氏）',
      capital: '中都大兴府（1153年自上京迁都北京）',
      templeName: '海陵王',
      personalName: '完颜亮',
      pinyinHint: '女真名 迪古乃（后被降封海陵庶人）',
      reignStart: 1149,
      reignEnd: 1161,
      reignYears: 12,
      birthYear: 1122,
      deathYear: 1161,
      lifespan: 39,
      eraNames: ['天德 (1149–1153)', '贞元 (1153–1156)', '正隆 (1156–1161)'],
      successionMethod: '宫廷政变弑君篡立（太祖长庶子完颜宗干次子）',
      successionCategory: '政变篡立',
      systemTags: ['迁都燕京（中都）', '毁上京宫殿', '废行台尚书省集权', '正隆南侵'],
      songRelationSummary: '狂妄宣称「提兵百万西湖上，立马吴山第一峰」，1161年撕毁绍兴和议率六十万大军分四路大举灭宋，却在采石矶被虞允文击溃、海上水师遭李宝全歼，同时后院起火，兵败瓜洲渡被部将弑杀。',
      keywords: ['迁都北京（中都）', '削弱宗室集权', '撕毁和议南侵', '采石矶大败', '瓜洲遇弑'],
      lineage: '金太祖庶长子完颜宗干之子',
      achievements: [
        '1153年力排守旧派非议迁都燕京改名「中都」（奠定北京八百余年帝都地位，甚至下令毁去东北上京宫室以断女真贵族归念）。',
        '废除中书门下省专任尚书省、设立枢密院与御史台高度集权，扩充汉人科举并编成汉文化水准极高的统治体制。'
      ],
      flaws: [
        '嗜杀宗室（几乎杀尽太宗一脉近百人）且荒淫暴虐，强行征发全国兵役民夫造船南侵南宋，致后方契丹撒八起义与完颜雍东京称帝，1161年在瓜洲兵变被杀。'
      ],
      evaluation:
        '雄才与暴虐并存的极权君主。迁都中都（北京）和强化中央集权极具历史远见，然妄动百万南侵与滥杀宗室终致身死名裂。',
      events: [
        {
          id: 'ev-1153-zhongdu',
          year: 1153,
          title: '迁都燕京，定名「中都」',
          type: '王朝转折',
          isTurningPoint: true,
          regimePair: ['金'],
          summary: '完颜亮将金国政治中心由黑龙江上京南迁至燕京（今北京），增修汴京为南京，立意彻底入主中原一统天下。',
          detail: '这是北京首次成为统一北方大型王朝的正式都城，具有深远历史意义。'
        },
        {
          id: 'ev-1161-jin-caishi',
          year: 1161,
          title: '正隆南侵与采石矶大败、瓜洲兵变',
          type: '王朝转折',
          isTurningPoint: true,
          regimePair: ['金', '宋'],
          summary: '完颜亮亲率大军攻宋，西路水师于采石矶败于虞允文，东路水师于唐岛湾被宋将李宝火攻全歼；后方辽东完颜雍自立，完颜亮遂于瓜洲被部下元宜弑杀。',
          detail: '金朝统一全国的最后狂飙彻底破灭，南北对峙步入长期稳态。'
        }
      ]
    },
    {
      id: 'jin-shizong',
      order: 5,
      regime: 'jin',
      dynasty: 'jin',
      dynastyLabel: '金（女真）',
      ethnicity: '女真族（完颜氏）',
      capital: '中都大兴府',
      templeName: '金世宗',
      personalName: '完颜雍',
      pinyinHint: '女真名 乌禄',
      reignStart: 1161,
      reignEnd: 1189,
      reignYears: 28,
      birthYear: 1123,
      deathYear: 1189,
      lifespan: 66,
      eraNames: ['大定 (1161–1189)'],
      successionMethod: '东京兵变称帝（太祖三子完颜宗辅之子，趁海陵王南侵拥兵自立）',
      successionCategory: '宗室拥立',
      systemTags: ['大定之治', '金国「小尧舜」', '与宋隆兴和议', '保留女真语风'],
      songRelationSummary: '与宋孝宗同为一代明君，1163年击退宋军「隆兴北伐」后于1164年订立「隆兴和议」——宽容改宋金「君臣」为「叔侄」、减宋岁币五万，随后近四十年金宋边界安宁、贸易文化交流极盛。',
      keywords: ['大定之治', '小尧舜', '隆兴和议', '拒绝任得敬分夏', '金朝全盛'],
      lineage: '金太祖嫡三子完颜宗辅之子',
      achievements: [
        '休兵息民、整顿吏治、通检推排均平赋税、禁止猛安谋克圈地奴役汉人，开创史称「大定之治」的金国极盛时代，后世比肩「小尧舜」。',
        '对外以和促稳：1164年与宋孝宗订立隆兴和议；1170年严词拒绝西夏权相任得敬分裂西夏的请求，维护西北和平。',
        '清醒意识到女真腐化危机，设立女真进士科并屡赴上京巡幸，试图平衡中原汉化与保持女真尚武传统。'
      ],
      flaws: [
        '晚年对女真贵族日益腐化与猛安谋克土地兼并虽痛心疾首，仍难以从制度上逆转趋势；边防界壕虽修却渐失进取之心。'
      ],
      evaluation:
        '金朝最贤明、最令人敬仰的皇帝，在位28年使北方经历战乱后人口翻倍、府库充盈，与南宋「乾淳之治」交相辉映。',
      events: [
        {
          id: 'ev-1164-jin-longxing',
          year: 1164,
          title: '隆兴和议与「大定之治」',
          type: '王朝转折',
          isTurningPoint: true,
          regimePair: ['金', '宋'],
          summary: '金军虽在符离击退宋将张浚北伐军，世宗仍果断停战与宋孝宗订立平等度更高的「隆兴和议」（改叔侄之礼）。',
          detail: '大定年间北方户口由三百余万户增至近七百万户，文化与商业繁荣空前。'
        }
      ]
    },
    {
      id: 'jin-zhangzong',
      order: 6,
      regime: 'jin',
      dynasty: 'jin',
      dynastyLabel: '金（女真）',
      ethnicity: '女真族（完颜氏）',
      capital: '中都大兴府',
      templeName: '金章宗',
      personalName: '完颜璟',
      pinyinHint: '璟 jǐng（女真名 麻达葛）',
      reignStart: 1189,
      reignEnd: 1208,
      reignYears: 19,
      birthYear: 1168,
      deathYear: 1208,
      lifespan: 40,
      eraNames: ['明昌 (1190–1196)', '承安 (1196–1200)', '泰和 (1201–1208)'],
      successionMethod: '祖死孙继（世宗嫡孙，皇太子完颜允恭早逝后立为太孙）',
      successionCategory: '隔代继统',
      systemTags: ['明昌之治', '《泰和律义》', '瘦金体文治极盛', '胥持国与李师儿专宠'],
      songRelationSummary: '面对1206年南宋韩侂胄发动的「开禧北伐」，金章宗冷静起用名将仆散揆全线反击大破宋军，于1208年迫宋斩韩侂胄函首求和，订立「嘉定和议」（宋金改为伯侄之国、岁币加至银绢各三十万）。',
      keywords: ['明昌之治', '《泰和律》', '挫败宋开禧北伐', '嘉定和议', '漠北渐危'],
      lineage: '金世宗嫡孙',
      achievements: [
        '全面汉化、文采风流（书法酷似宋徽宗瘦金体），颁行金朝集大成法典《泰和律义》，设立常平仓、鼓励经义词赋科举，缔造「明昌之治」文化巅峰（元好问等名家辈出）。',
        '1206–1208年完美击退南宋开禧北伐并签下对金极其有利的「嘉定和议」。'
      ],
      flaws: [
        '中后期宠信李元妃（李师儿）与外戚胥持国，推行「交钞」滥发引发严重通货膨胀；1196年后在漠北对塔塔儿与克烈部战争虽胜却耗费巨资，未能遏制铁木真统一蒙古草原。'
      ],
      evaluation:
        '金朝的「宋徽宗式」风雅盛世之主，既承大定余烈将金代文化与法制推向极盛，又在嘉定和议赢得外交荣光，然奢靡浮华下盛极而衰已现。',
      events: [
        {
          id: 'ev-1201-taihe',
          year: 1201,
          title: '颁行《泰和律义》与明昌文化巅峰',
          type: '文化科技',
          isTurningPoint: false,
          regimePair: ['金'],
          summary: '章宗朝完成《泰和律》十二篇与完整经籍书院体系，北方杂剧、院本及金代书画进入极盛期。',
          detail: '标志女真统治层在文化上已与中原汉士大夫高度融合。'
        },
        {
          id: 'ev-1208-jin-jiading',
          year: 1208,
          title: '破宋开禧北伐，订「嘉定和议」',
          type: '军事外交',
          isTurningPoint: true,
          regimePair: ['金', '宋'],
          summary: '金军反攻渡淮并逼迫南宋史弥远刺杀主战权相韩侂胄，函首献金，重订岁币赔款和约。',
          detail: '这是金国对外最后的辉煌胜利，同年章宗病逝、两年后铁木真即倾国南下。'
        }
      ]
    },
    {
      id: 'jin-weishao',
      order: 7,
      regime: 'jin',
      dynasty: 'jin',
      dynastyLabel: '金（女真）',
      ethnicity: '女真族（完颜氏）',
      capital: '中都大兴府',
      templeName: '卫绍王',
      personalName: '完颜永济',
      pinyinHint: '女真名 兴胜（死后追贬卫绍王）',
      reignStart: 1208,
      reignEnd: 1213,
      reignYears: 5,
      birthYear: 1153,
      deathYear: 1213,
      lifespan: 60,
      eraNames: ['大安 (1209–1211)', '崇庆 (1212–1213)', '至宁 (1213)'],
      successionMethod: '叔死侄空后由李元妃与内侍拥立宗室叔父（世宗七子）',
      successionCategory: '宗室入继',
      systemTags: ['傲慢拒蒙启战端', '野狐岭惨败', '胡沙虎弑君'],
      songRelationSummary: '在位期间继续坐收南宋嘉定和议岁币，却在西夏遭蒙古进攻时袖手旁观结怨西夏，且因拒绝向新汗成吉思汗俯首而招致蒙古灭国性南下。',
      keywords: ['野狐岭惨败', '蒙古南侵', '中都危机', '胡沙虎弑君'],
      lineage: '金世宗第七子（章宗叔父）',
      achievements: [
        '个人素以俭约柔顺著称，然在巨变时代毫无驭下与御敌能力。'
      ],
      flaws: [
        '早年出使蒙古即轻慢铁木真，1211年成吉思汗起兵南征，金军将领胡沙虎、完颜承裕在「野狐岭之战」全军溃败（金朝精锐丧失殆尽）；1213年胡沙虎发动兵变弑杀卫绍王。'
      ],
      evaluation:
        '「以常人之资逢千年未有之敌」，既无决断御敌之谋，又不能制约骄将叛臣，野狐岭一役令金国门户洞开、急转直下。',
      events: [
        {
          id: 'ev-1211-yehuling',
          year: 1211,
          title: '野狐岭之战惨败于蒙古',
          type: '王朝转折',
          isTurningPoint: true,
          regimePair: ['金'],
          summary: '成吉思汗大举南征，金军数十万主力在张家口野狐岭与浍河堡遭蒙军各个击破，精锐殆尽。',
          detail: '野狐岭之败彻底打断金国脊梁，此后蒙军兵临中都城下如入无人之境。'
        },
        {
          id: 'ev-1213-hushahu',
          year: 1213,
          title: '胡沙虎弑君拥立宣宗',
          type: '王朝转折',
          isTurningPoint: false,
          regimePair: ['金'],
          summary: '败军之将胡沙虎率兵入中都杀卫绍王，迎立昇王完颜珣即位，旋即胡沙虎亦被术虎高琪所杀。',
          detail: '金朝高层在国难之际仍自相残杀，加速了中都的沦陷。'
        }
      ]
    },
    {
      id: 'jin-xuanzong',
      order: 8,
      regime: 'jin',
      dynasty: 'jin',
      dynastyLabel: '金（女真）',
      ethnicity: '女真族（完颜氏）',
      capital: '南京开封府（汴京，1214年南迁）',
      templeName: '金宣宗',
      personalName: '完颜珣',
      pinyinHint: '珣 xún（女真名 吾睹补）',
      reignStart: 1213,
      reignEnd: 1224,
      reignYears: 11,
      birthYear: 1163,
      deathYear: 1224,
      lifespan: 61,
      eraNames: ['贞祐 (1213–1217)', '兴定 (1217–1222)', '元光 (1222–1224)'],
      successionMethod: '权将胡沙虎拥立（世宗长孙、章宗庶兄）',
      successionCategory: '宗室拥立',
      systemTags: ['贞祐南渡汴京', '失中都丢河北', '取偿于宋与夏', '重用术虎高琪'],
      songRelationSummary: '「失之于北，欲取偿于南」：中都陷落南迁汴京后，竟在1217年采纳术虎高琪馊主意同时向南宋停发岁币并大举南侵（唐邓、枣阳之战），又与附蒙的西夏连年交恶，导致金、宋、夏三方互耗惨烈。',
      keywords: ['贞祐南迁汴京', '蒙古破中都', '南侵攻宋', '三面树敌'],
      lineage: '金世宗长孙（显宗完颜允恭庶长子）',
      achievements: [
        '1214年果断迁都汴京保存了金室余脉十年喘息之机，并重用胥鼎、赵秉文、李复亨等汉族文臣与完颜合达等将领支撑河南防务。'
      ],
      flaws: [
        '中都留守完颜承晖孤军殉国，河北山东陷于红袄军与蒙军割据；宣宗听信术虎高琪「以南宋赔补北方损失」，1217–1223年连年攻宋损兵折将，彻底断绝了宋金联合抗蒙的政治可能。'
      ],
      evaluation:
        '鼠目寸光的乱世守成之君，南迁汴京本可卧薪尝胆联宋夏抗蒙，却短视地同时对宋夏开战，把金朝拖入三面受敌的绝境。',
      events: [
        {
          id: 'ev-1214-zhenyou',
          year: 1214,
          title: '贞祐南迁汴京与中都陷落',
          type: '王朝转折',
          isTurningPoint: true,
          regimePair: ['金'],
          summary: '1214年五月宣宗畏蒙南迁开封，成吉思汗怒其违约再度围攻中都，1215年五月攻破屠城，金朝尽失燕山与河北。',
          detail: '金朝从此缩居河南、关中一隅。'
        },
        {
          id: 'ev-1217-attack-song',
          year: 1217,
          title: '金军南侵南宋（兴定之役）',
          type: '军事外交',
          isTurningPoint: false,
          regimePair: ['金', '宋'],
          summary: '金宣宗以南宋停输岁币为由连年攻宋淮南与襄汉，遭孟宗政、赵方等宋军顽强击退。',
          detail: '金宋因此结怨更深，直接促成日后南宋「联蒙灭金」的复仇心态。'
        }
      ]
    },
    {
      id: 'jin-aizong',
      order: 9,
      regime: 'jin',
      dynasty: 'jin',
      dynastyLabel: '金（女真）',
      ethnicity: '女真族（完颜氏）',
      capital: '汴京 → 归德府 → 蔡州（今河南汝南）',
      templeName: '金哀宗',
      personalName: '完颜守绪',
      pinyinHint: '女真名 宁甲速',
      reignStart: 1224,
      reignEnd: 1234,
      reignYears: 10,
      birthYear: 1198,
      deathYear: 1234,
      lifespan: 36,
      eraNames: ['正大 (1224–1232)', '开兴 (1232)', '天兴 (1232–1234)'],
      successionMethod: '父死子继（宣宗第三子）',
      successionCategory: '父死子继',
      systemTags: ['停战宋夏', '大昌原与倒回谷大捷', '三峰山惨败', '假道于宋灭亡警示', '蔡州自缢'],
      songRelationSummary: '即位即下诏停止对南宋攻伐，试图「联宋联夏抗蒙」，1233–1234年更遣使向南宋警告「唇亡齿寒，他日必及宋」；然南宋理宗朝野雪耻心切，反派孟珙率军联合蒙军围破蔡州，哀宗传位完颜承麟后自缢殉国。',
      keywords: ['停战修好宋夏', '大昌原大捷', '三峰山雪战惨败', '汴京崔立叛降', '蔡州自缢'],
      lineage: '金宣宗第三子',
      achievements: [
        '即位即改弦更张：停止攻宋、与西夏复交、重用完颜陈和尚、移剌蒲阿、完颜合达组建「忠孝军」，在大昌原（1229）、倒回谷（1231）两度以少胜多击败蒙古军，令蒙军罕见挫败。',
        '面对亡国宁死不降，临终禅位完颜承麟以防「金亡之名」，独自于幽兰轩自缢焚尸，堪称「非亡国之君而当亡国之运」。'
      ],
      flaws: [
        '1232年「三峰山之战」金军十五万主力在暴雪冻馁下被拖雷、速不台歼灭，完颜合达、陈和尚战死；此后轻信小人撤出汴京致崔立献城降蒙，自己被宋蒙联军围困蔡州绝粮灭亡。'
      ],
      evaluation:
        '极具骨气与悲剧色彩的末世英主，「区区蔡州，与宋蒙相持三月余」，以自身殉国挽回了女真王朝最后的尊严。',
      events: [
        {
          id: 'ev-1229-dachangyuan',
          year: 1229,
          title: '大昌原大捷与忠孝军抗蒙',
          type: '军事外交',
          isTurningPoint: false,
          regimePair: ['金'],
          summary: '完颜陈和尚率四百「忠孝军」破八千蒙古骑兵于大昌原，取得金蒙战争二十年来首次野战大捷。',
          detail: '短暂提振了正大年间的抗蒙军心，但无法弥补整体国力兵源差距。'
        },
        {
          id: 'ev-1232-sanfengshan',
          year: 1232,
          title: '三峰山之战全军覆没',
          type: '王朝转折',
          isTurningPoint: true,
          regimePair: ['金'],
          summary: '窝阔台与拖雷南北夹击，在钧州三峰山暴雪严寒中全歼金军十五万野战主力，忠孝军主将完颜陈和尚壮烈牺牲。',
          detail: '金国野战有生力量彻底消亡，汴京随之孤立无援。'
        },
        {
          id: 'ev-1234-jin-fall',
          year: 1234,
          title: '蔡州城破 · 宋蒙联军灭金',
          type: '王朝转折',
          isTurningPoint: true,
          regimePair: ['宋', '金'],
          summary: '1234年正月宋将孟珙与蒙将塔察儿合兵攻入蔡州，金哀宗传位于完颜承麟后于幽兰轩自缢，金朝灭亡。',
          detail: '金哀宗临终前曾告宋使「大元灭金，次必及宋」，一语成谶，数月后宋蒙「端平入洛」便全面开战。'
        }
      ]
    },
    {
      id: 'jin-modi',
      order: 10,
      regime: 'jin',
      dynasty: 'jin',
      dynastyLabel: '金（女真）',
      ethnicity: '女真族（完颜氏）',
      capital: '蔡州（行在）',
      templeName: '金末帝',
      personalName: '完颜承麟',
      pinyinHint: '女真名 呼敦（在位不足一日）',
      reignStart: 1234,
      reignEnd: 1234,
      reignYears: 1,
      birthYear: 1202,
      deathYear: 1234,
      lifespan: 32,
      eraNames: ['天兴 (1234，沿用哀宗年号)'],
      successionMethod: '哀宗临终禅位（世祖劾里钵后裔、宗室猛将，痛哭受禅）',
      successionCategory: '父禅/宗室受命',
      systemTags: ['在位不足一日', '中国历史在位最短皇帝', '蔡州巷战殉国'],
      songRelationSummary: '受禅登基典礼刚毕，宋将孟珙率军已攻破蔡州南门、蒙军突入北门，完颜承麟即刻率残部迎战殉国，大金享国119年覆灭。',
      keywords: ['在位不足一日', '蔡州巷战', '金朝覆灭'],
      lineage: '金室宗亲宿将（东面元帅）',
      achievements: [
        '明知受禅即是赴死，仍忠勇受命不避国难，于蔡州城破之际挥戈巷战壮烈殉国。'
      ],
      flaws: [
        '大势已去，登基未及半日即亡国战死，成为中国帝王史上在位时间最短（不足数小时）的皇帝。'
      ],
      evaluation:
        '「死社稷」的悲壮忠魂，以不足一日的帝位替哀宗与金朝守住了不降而死的最后气节。',
      events: [
        {
          id: 'ev-1234-chenglin',
          year: 1234,
          title: '受禅即位旋即战死，金朝终结',
          type: '王朝转折',
          isTurningPoint: true,
          regimePair: ['金', '宋'],
          summary: '1234年正月初十日晨受禅登基，正值宋蒙联军破城，承麟率近卫巷战力竭阵亡，享国119年的金朝灭亡。',
          detail: '金朝虽亡，其女真猛安谋克遗民渐融入华北汉族社会，而宋蒙之间失去屏障直接开启四十五年血战。'
        }
      ]
    }
  ];

  SongData.JIN_PEOPLE = [
    { id: 'pj-aguda', name: '完颜阿骨打', title: '金太祖', role: 'emperor', roleLabel: '皇帝', regime: 'jin', emperorIds: ['jin-taizu'], emperorRef: 'jin-taizu', years: '1068–1123', bio: '起兵反辽建金，护步达冈以少胜多击溃辽军，创猛安谋克制。' },
    { id: 'pj-wuqimai', name: '完颜晟', title: '金太宗（吴乞买）', role: 'emperor', roleLabel: '皇帝', regime: 'jin', emperorIds: ['jin-taizu', 'jin-taizong'], emperorRef: 'jin-taizong', years: '1075–1135', bio: '灭辽灭北宋，制造靖康之变并将金朝疆域推至黄淮流域。' },
    { id: 'pj-zonghan', name: '完颜宗翰', title: '粘罕/太保尚书令', role: 'general', roleLabel: '武将', regime: 'jin', emperorIds: ['jin-taizu', 'jin-taizong', 'jin-xizong'], years: '1080–1137', bio: '金初第一主战谋主，灭辽平西京，与宗望分道南侵攻陷汴京掳走宋徽钦二帝，主立张邦昌与刘豫。' },
    { id: 'pj-zongwang', name: '完颜宗望', title: '斡离不/东路元帅', role: 'general', roleLabel: '武将', regime: 'jin', emperorIds: ['jin-taizu', 'jin-taizong'], years: '？–1127', bio: '金太祖次子，智勇兼备，率东路军直逼汴京完成靖康之变，旋即病逝。' },
    { id: 'pj-zongbi', name: '完颜宗弼', title: '金兀术/越国王', role: 'general', roleLabel: '武将', regime: 'jin', emperorIds: ['jin-taizong', 'jin-xizong'], years: '？–1148', bio: '太祖四子，追击宋高宗渡海至明州，黄天荡被韩世忠阻击、郾城败于岳飞，终促成绍兴和议。' },
    { id: 'pj-dan', name: '完颜亶', title: '金熙宗', role: 'emperor', roleLabel: '皇帝', regime: 'jin', emperorIds: ['jin-xizong', 'jin-hailing'], emperorRef: 'jin-xizong', years: '1119–1149', bio: '废勃极烈行汉官制度，与宋订绍兴和议，后期嗜酒滥杀遭完颜亮弑杀。' },
    { id: 'pj-liang', name: '完颜亮', title: '海陵王', role: 'emperor', roleLabel: '皇帝', regime: 'jin', emperorIds: ['jin-hailing', 'jin-shizong'], emperorRef: 'jin-hailing', years: '1122–1161', bio: '迁都中都（北京）强化皇权，1161年南侵采石矶大败后遭瓜洲兵变弑杀。' },
    { id: 'pj-yong', name: '完颜雍', title: '金世宗', role: 'emperor', roleLabel: '皇帝', regime: 'jin', emperorIds: ['jin-shizong', 'jin-zhangzong'], emperorRef: 'jin-shizong', years: '1123–1189', bio: '开创「大定之治」的金国「小尧舜」，与宋孝宗订立隆兴和议。' },
    { id: 'pj-jing', name: '完颜璟', title: '金章宗', role: 'emperor', roleLabel: '皇帝', regime: 'jin', emperorIds: ['jin-zhangzong', 'jin-weishao'], emperorRef: 'jin-zhangzong', years: '1168–1208', bio: '明昌之治成就法制文化巅峰，挫败宋开禧北伐订嘉定和议。' },
    { id: 'pj-yongji', name: '完颜永济', title: '卫绍王', role: 'emperor', roleLabel: '皇帝', regime: 'jin', emperorIds: ['jin-weishao'], emperorRef: 'jin-weishao', years: '1153–1213', bio: '金世宗七子，野狐岭惨败于蒙古，1213年被败将胡沙虎弑杀。' },
    { id: 'pj-hushahu', name: '胡沙虎', title: '纥石烈执中/权将', role: 'villain', roleLabel: '权臣/奸臣', regime: 'jin', emperorIds: ['jin-weishao', 'jin-xuanzong'], years: '？–1213', bio: '野狐岭溃逃后入中都弑杀卫绍王并拥立金宣宗，不久被术虎高琪诱杀。' },
    { id: 'pj-xun', name: '完颜珣', title: '金宣宗', role: 'emperor', roleLabel: '皇帝', regime: 'jin', emperorIds: ['jin-weishao', 'jin-xuanzong', 'jin-aizong'], emperorRef: 'jin-xuanzong', years: '1163–1224', bio: '贞祐南迁汴京却误信术虎高琪连年攻宋，陷入蒙宋夏三面夹击。' },
    { id: 'pj-gaoqi', name: '术虎高琪', title: '宣宗朝权相', role: 'villain', roleLabel: '权臣/奸臣', regime: 'jin', emperorIds: ['jin-xuanzong'], years: '？–1219', bio: '杀胡沙虎掌权，力主弃中都南迁汴京及「失之于北、取偿于南」连年攻宋，终因专横被宣宗诛杀。' },
    { id: 'pj-shouxu', name: '完颜守绪', title: '金哀宗', role: 'emperor', roleLabel: '皇帝', regime: 'jin', emperorIds: ['jin-xuanzong', 'jin-aizong', 'jin-modi'], emperorRef: 'jin-aizong', years: '1198–1234', bio: '金朝末世英主，停战宋夏抗蒙，蔡州城破传位完颜承麟后自缢殉国。' },
    { id: 'pj-chenheshang', name: '完颜陈和尚', title: '忠孝军统领/名将', role: 'general', roleLabel: '武将', regime: 'jin', emperorIds: ['jin-aizong'], years: '1192–1232', bio: '率四百忠孝军大昌原破八千蒙军，三峰山血战被俘后骂贼不屈惨烈就义，元好问称「二十年来第一战功」。' },
    { id: 'pj-chenglin', name: '完颜承麟', title: '金末帝', role: 'emperor', roleLabel: '皇帝', regime: 'jin', emperorIds: ['jin-modi'], emperorRef: 'jin-modi', years: '1202–1234', bio: '哀宗禅位受命，在位不足一日于蔡州巷战殉国。' }
  ];

  SongData.JIN_RELATIONS = [
    { source: 'pj-aguda', target: 'pj-wuqimai', label: '兄弟创业传位', emperorIds: ['jin-taizu', 'jin-taizong'], desc: '阿骨打建金反辽，依勃极烈制传位四弟完颜晟完成灭辽灭宋。' },
    { source: 'pj-wuqimai', target: 'pj-zonghan', label: '主战灭宋中枢', emperorIds: ['jin-taizong'], desc: '完颜宗翰主导南侵北宋策略，并与熙宗时期因权势过大遭削权抑郁死。' },
    { source: 'pj-zonghan', target: 'pj-zongwang', label: '东西两路破汴京', emperorIds: ['jin-taizong'], desc: '靖康之役中宗翰出西路太原、宗望出东路燕京合围开封，掳走二帝。' },
    { source: 'pj-wuqimai', target: 'pj-zongbi', label: '南征主力统帅', emperorIds: ['jin-taizong', 'jin-xizong'], desc: '完颜宗弼（兀术）两度率大军追击高宗与激战岳飞，最终于熙宗朝主导绍兴和议。' },
    { source: 'pj-dan', target: 'pj-zongbi', label: '君臣汉化与议和', emperorIds: ['jin-xizong'], desc: '熙宗倚重宗弼稳住皇室与南方战局，完成三省改制与绍兴和议。' },
    { source: 'pj-liang', target: 'pj-dan', label: '弑君篡位', emperorIds: ['jin-hailing'], desc: '完颜亮因熙宗滥杀猜忌于1149年发动宫变弑君自立，并迁都中都。' },
    { source: 'pj-yong', target: 'pj-liang', label: '政变反制自立', emperorIds: ['jin-shizong'], desc: '趁海陵王南侵兵败之时，完颜雍于辽东东京称帝取代之，开创大定盛世。' },
    { source: 'pj-yong', target: 'pj-jing', label: '祖孙盛世相承', emperorIds: ['jin-shizong', 'jin-zhangzong'], desc: '世宗隔代立嫡孙完颜璟为太孙，大定与明昌连缀金朝巅峰四十七年。' },
    { source: 'pj-jing', target: 'pj-yongji', label: '叔侄继统危机', emperorIds: ['jin-weishao'], desc: '章宗无嗣而崩，叔父完颜永济在李元妃拥立下即位，随后面临蒙古南征风暴。' },
    { source: 'pj-hushahu', target: 'pj-yongji', label: '兵变弑君', emperorIds: ['jin-weishao'], desc: '野狐岭败将胡沙虎于1213年发动中都兵变弑杀卫绍王。' },
    { source: 'pj-hushahu', target: 'pj-xun', label: '迎立宣宗', emperorIds: ['jin-weishao', 'jin-xuanzong'], desc: '胡沙虎弑卫绍王后迎立昇王完颜珣为宣宗，不久即被术虎高琪诛杀。' },
    { source: 'pj-xun', target: 'pj-gaoqi', label: '南迁与攻宋误国', emperorIds: ['jin-xuanzong'], desc: '宣宗听从术虎高琪迁都汴京并连年攻宋以补北方之失，造成三面树敌绝境。' },
    { source: 'pj-xun', target: 'pj-shouxu', label: '父死子继与转圜', emperorIds: ['jin-xuanzong', 'jin-aizong'], desc: '哀宗继承宣宗烂摊子后立即停战宋夏、专注抗蒙。' },
    { source: 'pj-shouxu', target: 'pj-chenheshang', label: '抗蒙最后柱石', emperorIds: ['jin-aizong'], desc: '哀宗委任完颜陈和尚统率忠孝军，大昌原、倒回谷连捷震动蒙古军。' },
    { source: 'pj-shouxu', target: 'pj-chenglin', label: '临终托国殉社稷', emperorIds: ['jin-aizong', 'jin-modi'], desc: '蔡州城破前夜哀宗禅位宗亲完颜承麟，双双殉国结束金朝119年。' }
  ];
})(window);
