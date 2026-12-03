/* ============================================================================
 * content.js — Site content (the only file that needs to be maintained)
 * ----------------------------------------------------------------------------
 * Rules:
 *   1. All text facing visitors should be written as { zh: "...", en: "..." } two segments, and the language switcher will automatically take care of it.
 *   2. To add a new project / note, just add an object to the corresponding array,
 *      and the page will render it automatically, no need to touch HTML and CSS.
 * 规则：
 *   1. 所有面向访客的文字都写成 { zh: "...", en: "..." } 两段，切换语言时自动取用。
 *   2. 想新增一个项目 / 一条笔记，就是往对应数组里加一个对象，
 *      页面会自动渲染，不需要动 HTML 和 CSS。
 * ========================================================================== */

window.SITE = {

  /* ──────────────────────────────────────────────────────────────────────────
   * personal profile —— update here will affect the header, footer and SEO structured data
   * ──────────────────────────────────────────────────────────────────────── */
  profile: {
    name:      "Peixin Liu",
    handle:    "lpeixin",
    initials:  "PL",
    email:     "",   // if you want to hide your email, change it to "" and the button will be hidden automatically
    github:    "https://github.com/lpeixin",
    avatar:    "https://avatars.githubusercontent.com/u/1281563?v=4",
    since:     "2011",                      // joined GitHub in the year
    location:  { zh: "加拿大", en: "Canada" }, // location
    updated:   "2026-12-02",                // last updated date, update it when making changes

    /* 首屏三个数字。开着 liveStats 时，页面加载后会尝试用 GitHub API 覆盖前两个；
       请求失败（限流 / 离线）就静静保留下面的兜底值，不会报错也不会留空。 */
    liveStats:     true,
    fallbackStats: { repos: 25, followers: 18 }
  },

  /* ──────────────────────────────────────────────────────────────────────────
   * interface copy —— buttons, nav, footer etc
   * ──────────────────────────────────────────────────────────────────────── */
  ui: {
    zh: {
      brandSub:     "软件工程师 / AI Agent",
      nav: [
        { id: "now",      label: "最近在做" },
        { id: "apps",     label: "应用" },
        { id: "projects", label: "项目" },
        { id: "oss",      label: "开源" },
        { id: "notes",    label: "笔记" },
        { id: "skills",   label: "技能" },
        { id: "contact",  label: "联系" }
      ],
      appPageLabel: "产品介绍页",
      btnGithub:    "GitHub",
      btnEmail:     "邮件联系",
      btnProjects:  "看项目",
      copied:       "邮箱已复制到剪贴板",
      copyLabel:    "复制邮箱",
      moreRepos:    "更多仓库",
      moreReposAlt: "More repositories",
      seeAll:       "在 GitHub 上查看全部 {n} 个公开仓库",
      ossNote:      "GitHub Pull Shark ×2 —— 有已合并进上游的 Pull Request。",
      slotLabel:    "继续添加",
      slotHint:     "下一步：在 content.js 的 notes.items 里加一条，并复制 notes/fde/ 目录建新子页面。",
      notesCountUnit: "篇文档",
      slotPrTitle:  "已合并的 PR",
      slotPrDesc:   "把你提交并被合并的 Pull Request 链接补充在这里。",
      builtWith:    "手写 HTML / CSS / JavaScript",
      rights:       "保留所有权利",
      backTop:      "回到顶部",
      views:        "次浏览"
    },
    en: {
      brandSub:     "Software Engineer / AI Agents",
      nav: [
        { id: "now",      label: "Now" },
        { id: "apps",     label: "Apps" },
        { id: "projects", label: "Work" },
        { id: "oss",      label: "Open Source" },
        { id: "notes",    label: "Notes" },
        { id: "skills",   label: "Skills" },
        { id: "contact",  label: "Contact" }
      ],
      appPageLabel: "Product page",
      btnGithub:    "GitHub",
      btnEmail:     "Email me",
      btnProjects:  "View work",
      copied:       "Email copied to clipboard",
      copyLabel:    "Copy email address",
      moreRepos:    "More repositories",
      moreReposAlt: "更多仓库",
      seeAll:       "See all {n} public repositories on GitHub",
      ossNote:      "GitHub Pull Shark ×2 — pull requests merged upstream.",
      slotLabel:    "Add more",
      slotHint:     "Next: add an entry to notes.items in content.js and copy the notes/fde/ folder to create a new sub-page.",
      notesCountUnit: "docs",
      slotPrTitle:  "Merged pull requests",
      slotPrDesc:   "Drop links to the pull requests you submitted and got merged.",
      builtWith:    "Hand-written HTML / CSS / JavaScript",
      rights:       "All rights reserved",
      backTop:      "Back to top",
      views:        "views"
    }
  },

  /* ──────────────────────────────────────────────────────────────────────────
   * hero section —— the big headline and stats
   * ──────────────────────────────────────────────────────────────────────── */
  hero: {
    kicker: { zh: "软件工程师 · AI Agent 开发者", en: "Software Engineer · AI Agent Developer" },
    headline: {
      zh: "把大模型接进真实的工作流里。",
      en: "Putting LLMs to work in real workflows."
    },
    sub: {
      zh: "专注探索 AI Agent 技术栈与应用开发，关注 Agent 架构、MCP、Agent Skills 等方向。也喜欢 Vibe Coding，通过 AI 快速把想法变成有趣的工具和产品，并不断迭代、打磨，让它们变得越来越好用。",
      en: "Exploring AI agents through hands-on development, with a focus on agent architectures, MCP, Agent Skills, and the tooling around them. I also enjoy vibe coding — turning ideas into interesting tools and products with AI, then continuously iterating on them to make them more useful and enjoyable."
    },
    status: { zh: "开放远程协作与技术交流", en: "Open to remote collaboration" },
    stats: [
      { key: "repos",     label: { zh: "GitHub 公开仓库", en: "Public repositories" } },
      /* { key: "followers", label: { zh: "GitHub Followers", en: "GitHub followers" } },*/
      { value: "2011",    label: { zh: "开始使用 GitHub", en: "On GitHub since" } } 
    ]
  },

  /* ──────────────────────────────────────────────────────────────────────────
   * recent work —— cards. Pick 4-6 projects that best represent you, the rest go in more
   * ──────────────────────────────────────────────────────────────────────── */
  now: {
    title: { zh: "最近在做", en: "Now" },
    lede: {
      zh: "近期个人项目。",
      en: "Recent personal projects."
    },
    items: [
      {
        tag: "Shipping",
        title: "QualityForge (dsh-qualityforge)",
        url: "https://github.com/lpeixin/dsh-qualityforge",
        desc: {
          zh: "面向 DeepSeek Harness 的系统性 QA 插件：覆盖 45 个测试域与 1,363 项可验证检查，自动产出 P0–P3 严重度分级、可逐条勾选的测试报告与质量门禁。",
          en: "A DeepSeek Harness QA plugin for finished projects: runs systematic checks across 45 domains and 1,363 verifiable cases, producing P0–P3 checkable reports and quality gates."
        }
      },
      {
        tag: "Shipping",
        title: "Project Compass (dsh-project-compass)",
        url: "https://github.com/lpeixin/dsh-project-compass",
        desc: {
          zh: "面向 DeepSeek Harness 的代码库侦察与带引用问答插件：零依赖静态扫描仓库，离线生成架构、模块地图与上手指南并支持本地追问。",
          en: "A zero-dependency DeepSeek Harness plugin for codebase reconnaissance: statically scans repositories to generate evidence-cited architecture and onboarding docs plus offline Q&A."
        }
      },
      {
        tag: "Iterating",
        title: "HoldingScope",
        url: "https://github.com/lpeixin/holdingscope",
        desc: {
          zh: "离线优先的 13F 机构持仓追踪桌面应用：本地 SQLite 缓存 80+ 位 Dataroma 价值投资大户持仓、行业配置、季度调仓与跨季对比。",
          en: "An offline-first 13F superinvestor tracker desktop app: caches 80+ Dataroma portfolios in local SQLite with sector weights, quarterly moves, and multi-quarter diffs."
        }
      }
    ]
  },

  /* ──────────────────────────────────────────────────────────────────────────
   * apps showcase —— each card links to its dedicated landing page under apps/
   * ──────────────────────────────────────────────────────────────────────── */
  apps: {
    title: { zh: "应用展示", en: "Apps" },
    lede: {
      zh: "几个打磨成独立产品的桌面应用，每个都有单独的介绍页面与截图展示，点击卡片即可查看详情。",
      en: "Standalone local-first desktop apps with dedicated product pages and screenshots. Click any card to explore."
    },
    items: [
      {
        name: "Stock MCPilot",
        subtitle: {
          zh: "本地优先的股票研究驾驶舱",
          en: "Local-first equity research cockpit"
        },
        url: "apps/stock-mcpilot/index.html",
        thumb: {
          zh: "apps/stock-mcpilot/assets/img/home-zh.png",
          en: "apps/stock-mcpilot/assets/img/home-en.png"
        },
        thumbAlt: {
          zh: "Stock MCPilot 个股研究界面截图",
          en: "Stock MCPilot stock research interface screenshot"
        },
        platform: "macOS · Windows · Linux",
        tags: ["Tauri 2", "React", "FastAPI", "AI Analysis"],
        desc: {
          zh: "美股、港股与 A 股的行情、可交互 K 线图表、财务数据、新闻与模型自选的 AI 解读，全部运行在你自己的机器上。",
          en: "Quotes, interactive candlestick charts, financials, news, and model-agnostic AI analysis for US, HK, and A-share markets — running entirely on your machine."
        }
      },
      {
        name: "HoldingScope",
        subtitle: {
          zh: "大户持仓观察台",
          en: "Superinvestor portfolio tracker"
        },
        url: "apps/holdingscope/index.html",
        thumb: {
          zh: "apps/holdingscope/assets/img/overview-zh-CN.jpg",
          en: "apps/holdingscope/assets/img/overview-en.jpg"
        },
        thumbAlt: {
          zh: "HoldingScope 投资组合概览界面截图",
          en: "HoldingScope portfolio overview interface screenshot"
        },
        platform: "macOS · Windows · Linux",
        tags: ["Rust", "Tauri 2", "React 19", "SQLite"],
        desc: {
          zh: "离线优先的 13F 持仓追踪桌面应用，本地 SQLite 缓存 80+ 位 Dataroma 机构与价值投资大户的持仓、行业配置与跨季变动。",
          en: "Offline-first desktop tracker for 80+ Dataroma superinvestors. Browse disclosed 13F holdings, sector weights, quarterly moves, and multi-quarter diffs locally."
        }
      },
      {
        name: "AppPocket",
        subtitle: {
          zh: "本地优先的 macOS 应用启动器",
          en: "Local-only macOS app launcher"
        },
        url: "apps/apppocket/index.html",
        thumb: {
          zh: "apps/apppocket/assets/img/screenshot-main-zh.jpg",
          en: "apps/apppocket/assets/img/screenshot-main-en.jpg"
        },
        thumbAlt: {
          zh: "AppPocket 应用启动器主界面截图",
          en: "AppPocket launcher main interface screenshot"
        },
        platform: "macOS 14+",
        tags: ["Swift", "SwiftUI", "macOS", "Local-only"],
        desc: {
          zh: "专为 macOS 26 打造的纯本地 SwiftUI 启动器：智能分组、自定义分类、拖拽归类与实时运行状态监控，不联网、无账号。",
          en: "A fast, local-only SwiftUI launcher for macOS 26 with smart groups, custom categories, drag-and-drop organization, and live app monitoring."
        }
      },
      {
        name: "MarketPulse",
        subtitle: {
          zh: "多市场量化行情可视化终端",
          en: "Multi-market quantitative visual terminal"
        },
        url: "apps/market-pulse/index.html",
        thumb: {
          zh: "apps/market-pulse/assets/img/screenshot_zh_main.png",
          en: "apps/market-pulse/assets/img/screenshot_en_main.png"
        },
        thumbAlt: {
          zh: "MarketPulse 多市场量化行情终端主界面截图",
          en: "MarketPulse multi-market quantitative visual terminal screenshot"
        },
        platform: "macOS · Windows · Linux",
        tags: ["Python", "FastAPI", "ECharts 5", "PyWebView"],
        desc: {
          zh: "覆盖美股、A 股、港股与 7×24 加密货币的本地桌面终端，提供市值热力图、涨跌幅龙虎榜、RVOL 异动雷达与 52 周水位表。",
          en: "Cross-platform desktop terminal for US, China A-Shares, HK, and 24/7 Crypto with market-cap treemaps, gainers/losers butterfly charts, RVOL radars, and 52W drawdown tables."
        }
      }
    ]
  },

  /* ──────────────────────────────────────────────────────────────────────────
   * selected work —— cards. Pick 4-6 projects that best represent you, the rest go in more
   * ──────────────────────────────────────────────────────────────────────── */
  projects: {
    title: { zh: "代表项目", en: "Selected Work" },
    lede: {
      zh: "挑出来的一部分。写代码的偏好在这里能看出来：本地优先、接口干净、能长期跑。",
      en: "A subset. My defaults are visible here: local-first, clean interfaces, built to keep running."
    },
    items: [
      {
        name: "market-pulse",
        url:  "https://github.com/lpeixin/market-pulse",
        lang: "Python",
        stars: 3,
        tags: ["FastAPI", "ECharts 5", "PyWebView", "SQLite", "Quant"],
        desc: {
          zh: "跨平台多市场量化行情可视化桌面终端，覆盖美股、A 股、港股与 7×24 加密货币，提供市值热力图、涨跌幅龙虎榜、RVOL 异动雷达与 52 周回撤表。",
          en: "Cross-platform multi-market quantitative visualization desktop terminal for US, China A-Shares, HK, and 24/7 Crypto — with market-cap treemaps, gainers/losers charts, RVOL radars, and 52W drawdown tables."
        }
      },
      {
        name: "app-pocket",
        url:  "https://github.com/lpeixin/app-pocket",
        lang: "Swift",
        stars: 4,
        tags: ["SwiftUI", "macOS", "Local-only"],
        desc: {
          zh: "macOS 上的高密度纯本地 SwiftUI 启动器：智能分类、拖拽整理与实时应用状态监控。",
          en: "A fast, high-density, local-only SwiftUI launcher for macOS with smart categories, drag-and-drop, and live app monitoring."
        }
      },
      {
        name: "dsh-qualityforge",
        url:  "https://github.com/lpeixin/dsh-qualityforge",
        lang: "JavaScript",
        stars: 6,
        tags: ["DSH Plugin", "QA Automation", "Node.js", "Quality Gate"],
        desc: {
          zh: "面向 DeepSeek Harness 的系统性 QA 插件：覆盖 45 个测试域与 1,363 项可验证检查，自动产出 P0–P3 严重度分级、可逐条勾选的测试报告与质量门禁。",
          en: "An enterprise-grade DeepSeek Harness QA plugin covering 45 domains and 1,363 verifiable checks, producing P0–P3 severity-rated, checkable reports and quality gates."
        }
      },
      {
        name: "dsh-project-compass",
        url:  "https://github.com/lpeixin/dsh-project-compass",
        lang: "JavaScript",
        stars: 6,
        tags: ["DSH Plugin", "Codebase Analysis", "Static Scan", "Offline Q&A"],
        desc: {
          zh: "零依赖的 DeepSeek Harness 代码库侦察插件：静态扫描仓库，离线生成带证据引用的架构、模块与上手文档，并提供可追问的本地问答。",
          en: "A zero-dependency DeepSeek Harness plugin that statically scans codebases to generate evidence-cited architecture and onboarding docs, plus offline extractive Q&A."
        }
      },
      {
        name: "holdingscope",
        url:  "https://github.com/lpeixin/holdingscope",
        lang: "TypeScript",
        stars: 3,
        tags: ["Rust", "Tauri 2", "React 19", "SQLite"],
        desc: {
          zh: "离线优先的 13F 机构持仓追踪桌面应用，本地 SQLite 缓存 80+ 位 Dataroma 价值投资大户持仓、行业配置、季度调仓与跨季对比。",
          en: "Offline-first desktop tracker for 80+ Dataroma superinvestors, browsing disclosed 13F holdings, sector weights, quarterly activity, and multi-quarter diffs locally."
        }
      },
      {
        name: "stock-mcpilot",
        url:  "https://github.com/lpeixin/stock-mcpilot",
        lang: "Python",
        stars: 3,
        tags: ["Tauri 2", "React", "TypeScript", "FastAPI", "Multi-Provider AI", "SQLite"],
        desc: {
          zh: "面向美股、港股和 A 股市场的本地优先 AI 辅助股票研究桌面应用，提供交互式图表、财务数据、新闻，以及本地/云端 LLM 分析。",
          en: "Local-first AI-assisted stock research desktop app for US, HK, and A-share markets, with interactive charts, financial data, news, and local/cloud LLM analysis."
        }
      }
    ],

    /* more repositories */
    more: {
      title: { zh: "更多仓库", en: "More repositories" },
      items: [
        {
          name: "codebench", url: "https://github.com/lpeixin/codebench",
          lang: "Rust", stars: 0,
          desc: { zh: "跨平台离线刷题练习桌面应用：本地 LLM 生成测试用例并在本地沙箱评测解法。",
                  en: "Cross-platform offline LeetCode-style practice app that generates test cases with a local LLM and judges solutions locally." }
        },
        {
          name: "dsh-xiangqi-mate", url: "https://github.com/lpeixin/dsh-xiangqi-mate",
          lang: "JavaScript", stars: 2,
          desc: { zh: "运行在 DeepSeek Harness 中的中国象棋人机对弈插件，执红对阵会话配置的 AI 模型。",
                  en: "A human-vs-AI Chinese Chess (Xiangqi) plugin for DeepSeek Harness — play Red against your session's AI model." }
        },
        {
          name: "cats-perilous-adventure", url: "https://github.com/lpeixin/cats-perilous-adventure",
          lang: "JavaScript", stars: 2,
          desc: { zh: "基于 Phaser 3 的高难度横版平台跳跃游戏：隐藏陷阱、会塌的假平台与反套路关卡设计。",
                  en: "A devilishly tricky Phaser 3 platformer packed with hidden traps, fake platforms, and cruel surprises." }
        },
        {
          name: "epub-agent-skill", url: "https://github.com/lpeixin/epub-agent-skill",
          lang: "Python", stars: 0,
          desc: { zh: "符合 Agent Skills 规范的模块：用可扩展的 LLM 流水线从 EPUB 中抽取结构化大纲与章节摘要。",
                  en: "An Agent Skills–compliant module that extracts structured outlines and chapter summaries from EPUB books via LLM pipelines." }
        },
        {
          name: "knowmemo", url: "https://github.com/lpeixin/knowmemo",
          lang: "Python", stars: 0,
          desc: { zh: "私有的 AI 记忆系统，为你自己的对话与个人知识建立可检索的记忆层。",
                  en: "A private AI memory system for your conversations and personal knowledge." }
        },
        {
          name: "stock-k-line-prediction", url: "https://github.com/lpeixin/stock-k-line-prediction",
          lang: "Python", stars: 2,
          desc: { zh: "基于 K 线历史、由 Kronos 模型驱动的股价预测工具。",
                  en: "Tools for stock price prediction based on k-line history, powered by Kronos models." }
        }
      ]
    }
  },

  /* ──────────────────────────────────────────────────────────────────────────
   * open source — fork / PR / upstream contributions
   * ──────────────────────────────────────────────────────────────────────── */
  oss: {
    title: { zh: "开源参与", en: "Open Source" },
    lede: {
      zh: "我参与过、也长期跟踪的上游项目。下面这些仓库是 fork，用来跟进与本地改造。",
      en: "Upstream projects I've worked with and kept following. The repositories below are forks, kept for tracking and local work."
    },
    items: [
      {
        name: "awesome-dsh-plugin",
        label: "Awesome DSH Plugin",
        url: "https://github.com/lpeixin/awesome-dsh-plugin",
        badge: { zh: "Fork", en: "Fork" },
        desc: {
          zh: "DeepSeek Harness (dsh) 插件精选列表与插件市场索引。",
          en: "A curated list of plugins and market index for DeepSeek Harness (dsh)."
        }
      },
      {
        name: "microsoft-authentication-library-for-android",
        label: "MSAL for Android",
        url: "https://github.com/lpeixin/microsoft-authentication-library-for-android",
        badge: { zh: "Fork", en: "Fork" },
        desc: {
          zh: "微软身份认证库的 Android 实现。",
          en: "Microsoft Authentication Library (MSAL) for Android."
        }
      },
      {
        name: "communication-services-android-calling-hero",
        label: "ACS · Android Calling Hero",
        url: "https://github.com/lpeixin/communication-services-android-calling-hero",
        badge: { zh: "Fork", en: "Fork" },
        desc: {
          zh: "Azure Communication Services 的 Android 通话示例工程。",
          en: "Hero sample for Android calling on Azure Communication Services."
        }
      },
      {
        name: "communication-services-web-calling-tutorial",
        label: "ACS · Web Calling Tutorial",
        url: "https://github.com/lpeixin/communication-services-web-calling-tutorial",
        badge: { zh: "Fork", en: "Fork" },
        desc: {
          zh: "Azure Communication Services 的 Web 通话入门示例。",
          en: "Onboarding sample for web calling capabilities on Azure Communication Services."
        }
      }
    ]
  },

  /* ──────────────────────────────────────────────────────────────────────────
   * 07. 学习笔记 —— 每个条目都是一个「文档子页面」的入口。
   *     子页面用 Docsify 构建，放在 notes/<站点名>/ 目录下，形如：
   *       notes/fde/index.html  →  https://lpeixin.github.io/notes/fde/#/
   *     加一个子页面入口：往 items 数组里加一个对象即可（见下面的形状）。
   *     形状：
   *       {
   *         title:   { zh: "…", en: "…" },      // 子页面名称
   *         summary: { zh: "…", en: "…" },      // 一句话简介
   *         url:     "notes/xxx/index.html",    // 相对路径=同标签打开；http(s)://=新标签打开
   *         count:   12,                        // 可选：文档篇数，显示在卡片底部
   *         date:    "2026-10",                 // 可选：最近更新月份
   *         tags:    ["MCP", "Agent"]           // 可选：主题标签
   *       }
   *     想新建一个子页面：复制 notes/fde/ 整个目录改名为 notes/<新站点>/，
   *     编辑其中的 _sidebar.md 与 markdown 文件，再回到这里加一条入口即可。
   * ──────────────────────────────────────────────────────────────────────── */
  notes: {
    title: { zh: "学习笔记", en: "Notes" },
    lede: {
      zh: "把读源码、跑实验、踩完坑之后写下来的东西，整理成可以分享的文档站。每个卡片是一个独立的子页面，点进去就是一整套笔记。",
      en: "Notes distilled from reading source, running experiments and hitting walls — packaged as shareable documentation sites. Each card is its own sub-site."
    },
    items: [
      {
        title:   { zh: "FDE 知识库", en: "FDE Knowledge Base" },
        summary: {
          zh: "AI 前线部署工程师的学习与面试笔记：角色认知、交付方法论、AI 落地与行业案例。这是一个 Docsify 模板子页面，直接替换内容即可。",
          en: "A Docsify starter: forward-deployed engineer notes on role, delivery methodology, AI rollout and industry cases. Swap in your own content."
        },
        url:     "notes/fde/index.html",
        count:   6,
        date:    "2026-10",
        tags:    ["Docsify", "AI", "模板"]
      }
    ],
    slotCount: 2        // ← 空槽数量：提示「还可以继续添加更多子页面」
  },

  /* ──────────────────────────────────────────────────────────────────────────
   * technology stack — based on technology inferred from your public repositories
   * ──────────────────────────────────────────────────────────────────────── */
  skills: {
    title: { zh: "技能栈", en: "Toolbox" },
    lede: {
      zh: "我实际在用的东西，按用途分组。",
      en: "What I actually reach for, grouped by purpose."
    },
    groups: [
      { name: { zh: "语言", en: "Languages" }, alt: "langs",
        items: ["Python", "Java", "TypeScript", "JavaScript", "Swift"] },
      { name: { zh: "AI 与 Agent", en: "AI & Agents" }, alt: "agents",
        items: ["MCP", "Agent Skills", "RAG", "LangChain", "LLM Integration"] },
      { name: { zh: "客户端", en: "Clients" }, alt: "clients",
        items: ["SwiftUI", "macOS desktop", "cross-platform desktop", "Phaser 3"] },
      { name: { zh: "数据与量化", en: "Data & Quant" }, alt: "quant",
        items: ["financial data", "K-line / Time Series Analysis", "Pandas", "Data Visualization"] },
      { name: { zh: "工程与工具", en: "Engineering" }, alt: "tools",
        items: ["Docker", "Vibe coding", "Kubernetes", "Git/GitHub"] }
    ]
  },

  /* ──────────────────────────────────────────────────────────────────────────
   * about the site — key-value pairs, feel free to add or remove lines
   * ──────────────────────────────────────────────────────────────────────── */
  colophon: {
    title: { zh: "关于本站", en: "About this site" },
    rows: [
      { k: { zh: "构建方式", en: "Built with" },
        v: { zh: "手写 HTML / CSS / JavaScript，没有框架，没有构建步骤。",
             en: "Hand-written HTML, CSS and JavaScript. No framework, no build step." } },
      { k: { zh: "内容在哪", en: "Content" },
        v: { zh: "全部内容集中在 assets/js/content.js 一个文件里。",
             en: "All copy lives in a single file: assets/js/content.js" } },
      { k: { zh: "托管", en: "Hosting" },
        v: { zh: "GitHub Pages，直接从这个仓库发布。",
             en: "GitHub Pages, served straight from this repository." } },
      { k: { zh: "字体", en: "Type" },
        v: { zh: "系统字体栈，不请求任何外部字体文件。",
             en: "System font stack — no external font requests." } },
      { k: { zh: "隐私", en: "Privacy" },
        v: { zh: "没有分析脚本，没有 Cookie，没有第三方追踪。",
             en: "No analytics, no cookies, no third-party tracking." } },
      { k: { zh: "源码", en: "Source" },
        v: { zh: "<a href=\"https://github.com/lpeixin/lpeixin.github.io\">lpeixin.github.io</a>",
             en: "<a href=\"https://github.com/lpeixin/lpeixin.github.io\">lpeixin.github.io</a>" } }
    ]
  }
};
