/**
 * =====================================================================
 * 个人简历网站中英文双语内容配置文件 (js/data.js)
 * ---------------------------------------------------------------------
 * 1. 公共图片/音视频路径统一放在顶部 MEDIA 中，中英文版本自动共享同一份素材。
 * 2. 中文内容在 zh 中，英文内容在 en 中，点击右上角「中 / EN」即可实时切换。
 * 3. 也支持通过网址参数指定默认语言，例如：index.html?lang=en
 * =====================================================================
 */

(function () {
  // 公共素材路径（后续放入图片或录音文件后，只需改这里一次，中英文同时生效）
  const MEDIA = {
    avatar: "",           // 例如: "assets/images/avatar.jpg"
    mathImage: "",        // 例如: "assets/images/math.jpg"
    soccerImage: "",      // 例如: "assets/images/soccer.jpg"
    chessImage: "",       // 例如: "assets/images/chess.jpg"
    guzhengImage: "",     // 例如: "assets/images/guzheng.jpg"
    guzhengAudio: "",     // 例如: "assets/media/guzheng-demo.mp3"
    campusImage: "",      // 例如: "assets/images/campus.jpg"
    awardImage: ""        // 例如: "assets/images/award.jpg"
  };

  window.RESUME_DATA = {
    defaultLang: "zh", // 默认打开语言："zh"（中文）或 "en"（英文）

    // =================================================================
    // 中文版本 (Chinese)
    // =================================================================
    zh: {
      htmlLang: "zh-CN",
      ui: {
        nav: {
          about: "关于我",
          academics: "课内成绩",
          activities: "课外活动",
          honors: "荣誉奖项",
          gallery: "精彩瞬间",
          contact: "联系方式"
        },
        actions: {
          print: "打印简历",
          printTitle: "打印或另存为 PDF 简历",
          menuLabel: "展开菜单",
          closeModal: "关闭弹窗"
        },
        hero: {
          ctaAcademics: "查看课内成绩",
          ctaActivities: "探索课外活动",
          avatarPlaceholderTitle: "个人形象照预留位"
        },
        sections: {
          academicsTitle: "课内成绩与学术表现",
          activitiesTitle: "课外活动与多元特长",
          activitiesDesc: "从绿茵场到棋盘，从古筝弦音到数学思维，记录课堂之外的热爱与坚持。",
          honorsTitle: "荣誉奖项与里程碑",
          honorsDesc: "按时间线整理学科竞赛、文体特长与校内外表彰记录。",
          galleryTitle: "精彩瞬间与作品展示",
          galleryDesc: "球场拼搏、棋盘落子、古筝演出、竞赛留念——点击卡片可放大查看详情。",
          contactTitle: "很高兴认识你"
        },
        academics: {
          subjectsTitle: "主要学科表现",
          coreBadge: "核心课程",
          strengthsTitle: "学习特点与方法",
          strengthsSubtitle: "优势领域与课堂参与"
        },
        filters: {
          all: "全部"
        },
        cards: {
          viewDetails: "查看详情 →",
          galleryPlaceholderNote: "素材预留位 · 点击查看说明",
          galleryModalEmptyNote: "暂无实图 · 替换图片后将在此大图展示",
          milestonesTitle: "重要节点与成果",
          mediaHintPrefix: "💡 素材提示：",
          audioFallback: "您的浏览器暂不支持音频播放。",
          defaultAudioTitle: "音频作品试听"
        },
        footer: {
          backToTop: "返回顶部 ↑"
        }
      },

      profile: {
        siteTitle: "陈文暄 · 个人简历与成长主页",
        metaDescription: "陈文暄的个人简历网站：展示课内成绩、数学竞赛、足球、象棋、古筝等课外活动与荣誉成果。",
        brandName: "陈文暄",
        statusPill: "个人简介 · 持续更新中",
        greetingPrefix: "你好，我是",
        name: "陈文暄",
        subtitle: "[学校名称] · [年级/班级] · 保持好奇，全面发展",
        bio: "一名热爱思考也热爱生活的学生。在课堂上专注数理逻辑与综合素养，在课余时间活跃于绿茵场、象棋盘、古筝舞台与数学竞赛之中，享受每一次专注、协作与突破。",
        avatar: MEDIA.avatar,
        avatarHint: "推荐放入个人生活照或半身照（assets/images/avatar.jpg）",
        tags: [
          { emoji: "∑", label: "数学竞赛" },
          { emoji: "⚽", label: "校园足球" },
          { emoji: "♟️", label: "象棋对弈" },
          { emoji: "🎵", label: "古筝演奏" }
        ],
        quickStats: [
          { value: "Top 5%", label: "综合学业表现" },
          { value: "4+", label: "核心课外特长" },
          { value: "10+", label: "竞赛与荣誉项" }
        ]
      },

      academics: {
        description: "以下为示例数据结构，后续提供成绩单、GPA、排名或优势科目说明后即可替换为真实数据。",
        termLabel: "示例学期：2025-2026 学年（待更新为实际学期）",
        highlights: [
          { label: "综合成绩 / GPA", value: "96.5 / 100", note: "示例数据 · 待替换" },
          { label: "年级综合评价", value: "优秀 (A+)", note: "保持稳步提升" },
          { label: "核心优势学科", value: "数学 · 科学", note: "逻辑与思维能力突出" },
          { label: "课堂与作业表现", value: "全优", note: "积极参与讨论与项目" }
        ],
        subjects: [
          {
            name: "数学",
            tag: "优势学科",
            scoreText: "99 / 100",
            percent: 99,
            note: "擅长代数推理、几何构造与综合压轴题，积极参与校内外数学竞赛拓展。"
          },
          {
            name: "英语",
            tag: "核心课程",
            scoreText: "96 / 100",
            percent: 96,
            note: "阅读理解与口语表达流畅，能够结合英文原版资料进行拓展学习。"
          },
          {
            name: "语文",
            tag: "核心课程",
            scoreText: "94 / 100",
            percent: 94,
            note: "写作条理清晰，热爱广泛阅读历史、科普与文学作品。"
          },
          {
            name: "物理 / 科学",
            tag: "理科拓展",
            scoreText: "97 / 100",
            percent: 97,
            note: "喜欢动手实验与探究问题本质，能把数学工具灵活应用到科学分析中。"
          },
          {
            name: "信息科技 / 编程",
            tag: "选修 / 实践",
            scoreText: "A+",
            percent: 95,
            note: "具备良好的算法思维与项目实践习惯（可按实际选修课调整或增删）。"
          }
        ],
        strengths: [
          "善于总结错题与知识框架，能把零散知识点串联成体系。",
          "在小组探究和课堂展示中主动承担核心分析与讲解任务。",
          "兼顾课内高效率学习与多项课外训练，具备较强的时间管理能力。"
        ],
        teacherQuote: {
          text: "思维敏捷、踏实专注，既能在理科探究中展现出色的逻辑深度，也能在体育与艺术活动中保持阳光热情与团队精神。",
          author: "—— 老师评语示例（后续可替换为真实期末评语或推荐语）"
        }
      },

      activities: [
        {
          id: "math-competition",
          category: "math",
          categoryLabel: "数学竞赛",
          theme: "math",
          icon: "∑",
          title: "数学竞赛与思维训练",
          role: "校数学竞赛队成员 / 长期专项训练",
          period: "2023 — 至今（待更新）",
          summary: "系统学习数论、组合、几何与代数专题，在竞赛中锻炼严密推导、逆向思维与临场抗压能力。",
          highlights: [
            "【待替换】填写参加过的赛事，如 AMC 8/10、校级/市级数学竞赛成绩",
            "每周坚持专题刷题与一题多解复盘，整理个人数学思维笔记",
            "乐于和同学交流解题思路，在讨论中碰撞出更简洁的解法"
          ],
          tags: ["逻辑推理", "一题多解", "竞赛思维"],
          detail: {
            story: "数学对我来说不只是计算，更像是一场充满美感的解谜游戏。准备竞赛的过程让我学会了面对陌生难题时保持冷静，把复杂问题拆解为熟悉的模型。",
            milestones: [
              "2026 年：[示例] 某数学竞赛一等奖 / 全球前 X%",
              "2025 年：[示例] 校级数学思维挑战赛最佳解题奖",
              "日常积累：完成专题笔记与错题集整理"
            ],
            image: MEDIA.mathImage,
            mediaHint: "后续可补充竞赛证书照片、解题笔记或领奖合影"
          }
        },
        {
          id: "soccer",
          category: "soccer",
          categoryLabel: "足球",
          theme: "soccer",
          icon: "⚽",
          title: "校园足球队与绿茵竞技",
          role: "[位置，如：中场 / 前锋] · 球队主力（待更新）",
          period: "2022 — 至今（待更新）",
          summary: "每周规律体能与战术训练，在快节奏比赛中培养大局观、默契配合以及逆境不放弃的意志力。",
          highlights: [
            "【待替换】填写所在校队/俱乐部名称及代表赛事（如区级联赛、校园杯）",
            "坚持传控与跑位训练，在比赛中注重团队协作与攻防衔接",
            "通过高强度运动保持充沛精力与积极心态，反哺日常学习效率"
          ],
          tags: ["团队协作", "体能毅力", "球场大局观"],
          detail: {
            story: "足球教会我最重要的一课是信任队友与永不言弃。无论是领先时的冷静控场，还是落后时的全力反击，每一场比赛都让我更加坚韧。",
            milestones: [
              "2026 年：[示例] 校园足球联赛团体亚军 / 最佳拼搏奖",
              "2025 年：[示例] 代表校队出战多场区级邀请赛",
              "常规训练：每周固定体能、带球、传接球与战术配合训练"
            ],
            image: MEDIA.soccerImage,
            mediaHint: "后续可补充球场抓拍、球队大合照或比赛精彩集锦链接"
          }
        },
        {
          id: "chess",
          category: "chess",
          categoryLabel: "象棋",
          theme: "chess",
          icon: "♟️",
          title: "象棋对弈与棋艺研习",
          role: "[等级/称号，如：象棋社成员 / 业余棋士]（待更新）",
          period: "2022 — 至今（待更新）",
          summary: "在楚河汉界（或黑白棋盘）间推演局势，磨炼多步预判、取舍权衡以及复盘总结的沉稳心态。",
          highlights: [
            "【待替换】填写中国象棋/国际象棋具体棋种、棋协等级与参赛成绩",
            "系统研习经典开局、中局战术与残局杀法，注重对局后深度复盘",
            "积极参与校内棋社交流与友谊赛，以棋会友"
          ],
          tags: ["策略规划", "沉稳专注", "深度复盘"],
          detail: {
            story: "下棋像一场安静的脑力长跑。一步轻率可能满盘被动，而耐心地寻找突破口往往能化险为夷。复盘时的自我反思，也让我把冷静思考的习惯带进了学习和生活中。",
            milestones: [
              "2026 年：[示例] 市/区青少年象棋锦标赛名次",
              "2025 年：[示例] 校级象棋争霸赛冠军",
              "棋艺成长：定期打谱学习名局并记录对局心得"
            ],
            image: MEDIA.chessImage,
            mediaHint: "后续可补充比赛对弈照片、棋协等级证书等素材"
          }
        },
        {
          id: "guzheng",
          category: "guzheng",
          categoryLabel: "古筝",
          theme: "guzheng",
          icon: "🎵",
          title: "古筝演奏与民乐修养",
          role: "[考级水平，如：古筝十级 / 校民乐团成员]（待更新）",
          period: "2021 — 至今（待更新）",
          summary: "多年坚持古筝基本功与经典曲目练习，在清越悠扬的传统民乐中滋养审美感知与舞台表现力。",
          highlights: [
            "【待替换】填写古筝考级级别（如中央音乐学院/中国音协等级）",
            "【待替换】代表曲目示例：《渔舟唱晚》《战台风》《临安遗恨》等",
            "多次参加校园艺术节、音乐会或公益演出，积累丰富登台经验"
          ],
          tags: ["艺术审美", "舞台表现", "持之以恒"],
          detail: {
            story: "练琴是与自己对话的安静时光。从最初的指法磨合到如今能用音色表达曲子的起承转合，古筝让我懂得了什么叫“台上一分钟，台下十年功”。",
            milestones: [
              "2026 年：[示例] 校园新年音乐会独奏演出",
              "2025 年：[示例] 通过古筝 X 级考试（优秀）",
              "代表曲目：[待补充个人最拿手的 2-3 首曲目]"
            ],
            image: MEDIA.guzhengImage,
            audioUrl: MEDIA.guzhengAudio,
            audioTitle: "古筝演奏试听片段（待上传 MP3）",
            mediaHint: "后续可补充古筝演出照片、证书，甚至可以直接内嵌你的古筝演奏音频/视频！"
          }
        },
        {
          id: "more-activities",
          category: "other",
          categoryLabel: "更多活动",
          theme: "other",
          icon: "✨",
          title: "更多社团、志愿或兴趣项目",
          role: "预留扩展卡片（可随时增删或复制）",
          period: "按需补充",
          summary: "这里为你预留了灵活扩展位，可以用来展示编程项目、科创比赛、阅读分享、志愿服务、辩论或其他体育艺术爱好。",
          highlights: [
            "在 js/data.js 中复制一段活动对象即可无限新增模块",
            "如果暂时只需要展示前面四项，也可以一键隐藏或替换为其他活动"
          ],
          tags: ["自由扩展", "志愿实践", "兴趣探索"],
          detail: {
            story: "等你发来更多课外经历素材（例如科技制作、研学活动、社团职务、公益志愿等），我们可以把这里打造成新的专属卡片。",
            milestones: ["等待补充更多精彩经历"],
            image: "",
            mediaHint: "支持添加任意数量的自定义课外活动卡片"
          }
        }
      ],

      honors: [
        {
          year: "2026",
          category: "math",
          categoryLabel: "数学竞赛",
          title: "[示例] 数学竞赛一等奖 / 优异奖",
          org: "主办单位名称（待替换为真实奖项）",
          level: "竞赛荣誉"
        },
        {
          year: "2026",
          category: "soccer",
          categoryLabel: "足球",
          title: "[示例] 校园足球联赛团体奖项 / 优秀队员",
          org: "学校 / 区级体育赛事组委会（待替换）",
          level: "体育竞技"
        },
        {
          year: "2025",
          category: "guzheng",
          categoryLabel: "古筝",
          title: "[示例] 古筝演奏考级证书 / 艺术节优秀表演奖",
          org: "音乐考级机构 / 校艺术节组委会（待替换）",
          level: "艺术特长"
        },
        {
          year: "2025",
          category: "chess",
          categoryLabel: "象棋",
          title: "[示例] 青少年象棋比赛名次 / 棋艺等级证书",
          org: "象棋协会 / 校棋社（待替换）",
          level: "智力运动"
        },
        {
          year: "2025",
          category: "academic",
          categoryLabel: "课内荣誉",
          title: "[示例] 三好学生 / 优秀学生标兵 / 学业卓越奖",
          org: "所在学校（待替换）",
          level: "校级表彰"
        }
      ],

      gallery: [
        {
          id: "moment-soccer",
          theme: "soccer",
          category: "足球",
          emoji: "⚽",
          title: "绿茵场上的专注时刻",
          caption: "待替换：球场带球、射门或球队合影（assets/images/soccer.jpg）",
          image: MEDIA.soccerImage
        },
        {
          id: "moment-guzheng",
          theme: "guzheng",
          category: "古筝",
          emoji: "🎵",
          title: "古筝舞台演奏留念",
          caption: "待替换：演出剧照或练琴特写（assets/images/guzheng.jpg）",
          image: MEDIA.guzhengImage
        },
        {
          id: "moment-chess",
          theme: "chess",
          category: "象棋",
          emoji: "♟️",
          title: "棋盘前的沉思与对弈",
          caption: "待替换：象棋比赛现场或残局研究照片（assets/images/chess.jpg）",
          image: MEDIA.chessImage
        },
        {
          id: "moment-math",
          theme: "math",
          category: "数学竞赛",
          emoji: "∑",
          title: "竞赛获奖与思维笔记",
          caption: "待替换：奖状合影或手写解题思路展示（assets/images/math.jpg）",
          image: MEDIA.mathImage
        },
        {
          id: "moment-campus",
          theme: "other",
          category: "校园生活",
          emoji: "📚",
          title: "课堂展示与小组合作",
          caption: "待替换：实验、演讲或校园活动照片（assets/images/campus.jpg）",
          image: MEDIA.campusImage
        },
        {
          id: "moment-award",
          theme: "math",
          category: "荣誉时刻",
          emoji: "🏆",
          title: "成长里程碑合影",
          caption: "待替换：重要领奖瞬间或阶段总结照（assets/images/award.jpg）",
          image: MEDIA.awardImage
        }
      ],

      contact: {
        description: "欢迎交流学习心得、数学题目、球赛约战、象棋切磋或古筝民乐。以下联系方式均可按需增删或隐藏。",
        items: [
          { icon: "✉️", label: "电子邮箱", value: "yourname@example.com", href: "mailto:yourname@example.com" },
          { icon: "📍", label: "所在城市", value: "[城市，如：北京 / 上海]", href: "" },
          { icon: "🎓", label: "在读学校", value: "[学校与年级]", href: "" },
          { icon: "🔗", label: "作品 / 个人主页", value: "待补充（如 B站 / GitHub）", href: "" }
        ],
        footerCopy: "© 2026 陈文暄 · 个人简历与成长主页"
      }
    },

    // =================================================================
    // 英文版本 (English)
    // =================================================================
    en: {
      htmlLang: "en",
      ui: {
        nav: {
          about: "About",
          academics: "Academics",
          activities: "Activities",
          honors: "Honors",
          gallery: "Moments",
          contact: "Contact"
        },
        actions: {
          print: "Print / PDF",
          printTitle: "Print or save resume as PDF",
          menuLabel: "Toggle navigation menu",
          closeModal: "Close modal"
        },
        hero: {
          ctaAcademics: "View Academics",
          ctaActivities: "Explore Activities",
          avatarPlaceholderTitle: "Portrait Photo Slot"
        },
        sections: {
          academicsTitle: "Academic Performance",
          activitiesTitle: "Extracurriculars & Talents",
          activitiesDesc: "From the soccer pitch and chessboard to the guzheng stage and math competitions — pursuing curiosity beyond the classroom.",
          honorsTitle: "Honors & Milestones",
          honorsDesc: "A chronological record of academic awards, competitions, athletics, and music achievements.",
          galleryTitle: "Moments & Showcase",
          galleryDesc: "Highlights from matches, tournaments, performances, and awards — click any card to view details.",
          contactTitle: "Let’s Connect"
        },
        academics: {
          subjectsTitle: "Key Subject Performance",
          coreBadge: "Core Courses",
          strengthsTitle: "Learning Approach",
          strengthsSubtitle: "Strengths & classroom engagement"
        },
        filters: {
          all: "All"
        },
        cards: {
          viewDetails: "View Details →",
          galleryPlaceholderNote: "Photo Slot · Click for Details",
          galleryModalEmptyNote: "No photo yet · Your image will appear here once added",
          milestonesTitle: "Key Milestones & Highlights",
          mediaHintPrefix: "💡 Media Tip: ",
          audioFallback: "Your browser does not support audio playback.",
          defaultAudioTitle: "Audio Performance Sample"
        },
        footer: {
          backToTop: "Back to Top ↑"
        }
      },

      profile: {
        siteTitle: "Wenxuan Chen · Personal Resume & Portfolio",
        metaDescription: "Personal resume website of Wenxuan Chen showcasing academic performance, math competitions, soccer, chess, guzheng, and honors.",
        brandName: "Wenxuan Chen",
        statusPill: "Personal Profile · Continuously Updated",
        greetingPrefix: "Hi, I'm",
        name: "Wenxuan Chen",
        subtitle: "[School Name] · [Grade / Class] · Curious Mind, Well-Rounded Growth",
        bio: "A curious student who loves both analytical problem-solving and vibrant campus life. Focused on STEM foundations in the classroom, and actively engaged in math competitions, soccer, chess, and traditional guzheng music beyond it.",
        avatar: MEDIA.avatar,
        avatarHint: "Add a personal portrait or candid photo (assets/images/avatar.jpg)",
        tags: [
          { emoji: "∑", label: "Math Competitions" },
          { emoji: "⚽", label: "Soccer" },
          { emoji: "♟️", label: "Chess / Xiangqi" },
          { emoji: "🎵", label: "Guzheng" }
        ],
        quickStats: [
          { value: "Top 5%", label: "Academic Standing" },
          { value: "4+", label: "Core Activities" },
          { value: "10+", label: "Honors & Awards" }
        ]
      },

      academics: {
        description: "Sample academic layout ready to be replaced with your real GPA, report card grades, class standing, and course highlights.",
        termLabel: "Sample Term: 2025–2026 Academic Year (To Be Updated)",
        highlights: [
          { label: "Overall GPA / Avg", value: "96.5 / 100", note: "Sample · Replace with real data" },
          { label: "Academic Rating", value: "Honors (A+)", note: "Consistent upward trend" },
          { label: "Core Strengths", value: "Math · Science", note: "Strong analytical reasoning" },
          { label: "Class Participation", value: "Excellent", note: "Active in projects & labs" }
        ],
        subjects: [
          {
            name: "Mathematics",
            tag: "Strength",
            scoreText: "99 / 100",
            percent: 99,
            note: "Strong in algebraic reasoning, geometric constructions, and challenge problems; active in competition math."
          },
          {
            name: "English",
            tag: "Core",
            scoreText: "96 / 100",
            percent: 96,
            note: "Confident in reading comprehension, structured writing, and spoken communication."
          },
          {
            name: "Chinese Language & Literature",
            tag: "Core",
            scoreText: "94 / 100",
            percent: 94,
            note: "Clear analytical writing style with broad reading interests across history, science, and literature."
          },
          {
            name: "Physics / Science",
            tag: "STEM",
            scoreText: "97 / 100",
            percent: 97,
            note: "Enjoys hands-on experiments and applying mathematical modeling to scientific inquiry."
          },
          {
            name: "Computer Science / Tech",
            tag: "Elective",
            scoreText: "A+",
            percent: 95,
            note: "Solid algorithmic thinking and project building habits (customize based on your actual electives)."
          }
        ],
        strengths: [
          "Builds structured concept maps and error-review logs to turn isolated topics into connected knowledge.",
          "Frequently leads analytical modeling and presentation sections during group projects.",
          "Balances high academic efficiency with multi-disciplinary training through disciplined time management."
        ],
        teacherQuote: {
          text: "Sharp, grounded, and genuinely curious — demonstrates impressive logical depth in STEM while bringing warmth, energy, and teamwork to athletics and the arts.",
          author: "— Sample Teacher Endorsement (Replace with your real report card comment)"
        }
      },

      activities: [
        {
          id: "math-competition",
          category: "math",
          categoryLabel: "Math",
          theme: "math",
          icon: "∑",
          title: "Math Competitions & Problem Solving",
          role: "School Math Team Member / Competition Training",
          period: "2023 — Present (Sample)",
          summary: "Systematic training across number theory, combinatorics, geometry, and algebra — sharpening rigorous proof skills and composure under pressure.",
          highlights: [
            "[Replace] Add specific contests such as AMC 8/10, regional, or school math competitions",
            "Practices multi-approach problem solving weekly and maintains curated math notes",
            "Enjoys collaborating with peers to compare insights and discover cleaner proofs"
          ],
          tags: ["Logical Reasoning", "Proofs", "Problem Solving"],
          detail: {
            story: "To me, mathematics is far more than computation — it feels like solving elegant puzzles. Preparing for competitions taught me to stay calm with unfamiliar problems and break complexity down into clear structures.",
            milestones: [
              "2026: [Sample] First Prize / Top X% in Mathematics Competition",
              "2025: [Sample] Best Solution Award at School Math Challenge",
              "Ongoing: Curated topic notes and challenge problem journal"
            ],
            image: MEDIA.mathImage,
            mediaHint: "Add competition certificates, handwritten notes, or award photos here."
          }
        },
        {
          id: "soccer",
          category: "soccer",
          categoryLabel: "Soccer",
          theme: "soccer",
          icon: "⚽",
          title: "School Soccer Team & Competitive Play",
          role: "[Position, e.g. Midfielder / Forward] · Team Starter (Sample)",
          period: "2022 — Present (Sample)",
          summary: "Consistent weekly conditioning and tactical drills, developing field vision, seamless teamwork, and resilience in competitive matches.",
          highlights: [
            "[Replace] Add your school team/club name and key leagues or tournaments",
            "Focuses on passing tempo, off-ball movement, and transitioning between attack and defense",
            "Regular athletic training builds stamina and focus that support everyday academics"
          ],
          tags: ["Teamwork", "Endurance", "Field Vision"],
          detail: {
            story: "Soccer taught me to trust my teammates and never give up before the final whistle. Whether protecting a narrow lead or fighting back from behind, every match strengthens my grit and sportsmanship.",
            milestones: [
              "2026: [Sample] Runner-Up / Most Spirited Player in Campus Soccer League",
              "2025: [Sample] Represented school team in district invitational tournaments",
              "Training: Weekly fitness, ball control, and tactical scrimmages"
            ],
            image: MEDIA.soccerImage,
            mediaHint: "Add match action shots, team photos, or highlight clip links here."
          }
        },
        {
          id: "chess",
          category: "chess",
          categoryLabel: "Chess",
          theme: "chess",
          icon: "♟️",
          title: "Chess / Xiangqi Strategy & Tournaments",
          role: "[Rank / Title, e.g. Chess Club Member / Rated Player] (Sample)",
          period: "2022 — Present (Sample)",
          summary: "Practicing multi-move calculation, positional trade-offs, and calm post-game analysis across classic openings and endgames.",
          highlights: [
            "[Replace] Specify Xiangqi (Chinese Chess) or International Chess, rating, and tournaments",
            "Studies classical openings, tactical motifs, and endgame technique with thorough post-game reviews",
            "Active in school chess club exchanges and friendly inter-school matches"
          ],
          tags: ["Strategic Thinking", "Deep Focus", "Game Review"],
          detail: {
            story: "Playing chess is like a quiet marathon of the mind. A single hasty move can turn the board upside down, while patience and calculation reveal hidden breakthroughs — a mindset I carry into academics too.",
            milestones: [
              "2026: [Sample] Top Placement in Municipal/District Youth Chess Championship",
              "2025: [Sample] Champion of School Chess Tournament",
              "Study: Regularly reviews master games and annotates personal matches"
            ],
            image: MEDIA.chessImage,
            mediaHint: "Add tournament photos or official rating certificates here."
          }
        },
        {
          id: "guzheng",
          category: "guzheng",
          categoryLabel: "Guzheng",
          theme: "guzheng",
          icon: "🎵",
          title: "Guzheng Performance & Traditional Music",
          role: "[Certification, e.g. Grade 10 / School Ensemble] (Sample)",
          period: "2021 — Present (Sample)",
          summary: "Years of dedicated guzheng technique and classical repertoire practice, nurturing musical artistry, patience, and stage presence.",
          highlights: [
            "[Replace] Add official guzheng grade exam certification level",
            "[Replace] Signature pieces: e.g., Fisherman's Song at Dusk, Fighting the Typhoon",
            "Performs regularly at school arts festivals, concerts, and community recitals"
          ],
          tags: ["Musicality", "Stage Presence", "Perseverance"],
          detail: {
            story: "Practicing the guzheng is my favorite quiet conversation with myself. Moving from mastering finger techniques to expressing the emotion and pacing of a piece taught me the true value of steady, long-term dedication.",
            milestones: [
              "2026: [Sample] Solo Performance at School New Year Concert",
              "2025: [Sample] Passed Guzheng Grade X Exam with Distinction",
              "Repertoire: [Add 2–3 of your signature performance pieces]"
            ],
            image: MEDIA.guzhengImage,
            audioUrl: MEDIA.guzhengAudio,
            audioTitle: "Guzheng Audio Clip (Upload MP3 to Enable)",
            mediaHint: "Add concert photos, certificates, or drop an MP3 recording into assets/media/ to enable the built-in audio player!"
          }
        },
        {
          id: "more-activities",
          category: "other",
          categoryLabel: "More",
          theme: "other",
          icon: "✨",
          title: "Clubs, Volunteering & Future Projects",
          role: "Flexible Slot (Add, Edit, or Remove Anytime)",
          period: "Customizable",
          summary: "A ready-made expandable card for robotics, coding projects, debate, community service, reading clubs, or any additional passions.",
          highlights: [
            "Duplicate any activity block in js/data.js to add unlimited new sections",
            "Can be removed or replaced whenever you want to focus strictly on your top activities"
          ],
          tags: ["Expandable", "Volunteering", "Exploration"],
          detail: {
            story: "Whenever you share more activities — such as STEM builds, volunteering, student leadership, or creative hobbies — we can turn this slot into dedicated showcase cards.",
            milestones: ["Ready for your next exciting project"],
            image: "",
            mediaHint: "Supports any number of custom activity cards."
          }
        }
      ],

      honors: [
        {
          year: "2026",
          category: "math",
          categoryLabel: "Math",
          title: "[Sample] First Prize / Honor Roll in Math Competition",
          org: "Organizing Committee (Replace with actual award)",
          level: "Competition"
        },
        {
          year: "2026",
          category: "soccer",
          categoryLabel: "Soccer",
          title: "[Sample] Campus Soccer League Team Award / MVP",
          org: "School / District Athletics Committee (Sample)",
          level: "Athletics"
        },
        {
          year: "2025",
          category: "guzheng",
          categoryLabel: "Guzheng",
          title: "[Sample] Guzheng Grade Certification / Arts Festival Award",
          org: "Music Examination Board / School Arts Festival (Sample)",
          level: "Music & Arts"
        },
        {
          year: "2025",
          category: "chess",
          categoryLabel: "Chess",
          title: "[Sample] Youth Chess Tournament Placement / Player Rating",
          org: "Chess Association / School Chess Club (Sample)",
          level: "Mind Sports"
        },
        {
          year: "2025",
          category: "academic",
          categoryLabel: "Academic",
          title: "[Sample] Merit Student / Academic Excellence Award",
          org: "School Administration (Sample)",
          level: "School Honor"
        }
      ],

      gallery: [
        {
          id: "moment-soccer",
          theme: "soccer",
          category: "Soccer",
          emoji: "⚽",
          title: "Focused Moments on the Pitch",
          caption: "Placeholder: Match action shot or team photo (assets/images/soccer.jpg)",
          image: MEDIA.soccerImage
        },
        {
          id: "moment-guzheng",
          theme: "guzheng",
          category: "Guzheng",
          emoji: "🎵",
          title: "Guzheng Stage Recital",
          caption: "Placeholder: Concert stage photo or practice portrait (assets/images/guzheng.jpg)",
          image: MEDIA.guzhengImage
        },
        {
          id: "moment-chess",
          theme: "chess",
          category: "Chess",
          emoji: "♟️",
          title: "Deep Thinking at the Board",
          caption: "Placeholder: Tournament game or endgame study photo (assets/images/chess.jpg)",
          image: MEDIA.chessImage
        },
        {
          id: "moment-math",
          theme: "math",
          category: "Math",
          emoji: "∑",
          title: "Competition Awards & Math Notes",
          caption: "Placeholder: Award photo or handwritten solution showcase (assets/images/math.jpg)",
          image: MEDIA.mathImage
        },
        {
          id: "moment-campus",
          theme: "other",
          category: "Campus Life",
          emoji: "📚",
          title: "Classroom Projects & Teamwork",
          caption: "Placeholder: Lab experiment, presentation, or club event (assets/images/campus.jpg)",
          image: MEDIA.campusImage
        },
        {
          id: "moment-award",
          theme: "math",
          category: "Milestones",
          emoji: "🏆",
          title: "Proud Milestone Moments",
          caption: "Placeholder: Award ceremony or highlight memory (assets/images/award.jpg)",
          image: MEDIA.awardImage
        }
      ],

      contact: {
        description: "Happy to connect on academics, math puzzles, soccer matches, chess games, or guzheng music. Any field below can be edited or hidden.",
        items: [
          { icon: "✉️", label: "Email", value: "yourname@example.com", href: "mailto:yourname@example.com" },
          { icon: "📍", label: "Location", value: "[City, Country]", href: "" },
          { icon: "🎓", label: "School", value: "[School & Grade]", href: "" },
          { icon: "🔗", label: "Portfolio / Links", value: "Coming soon (e.g., GitHub / YouTube)", href: "" }
        ],
        footerCopy: "© 2026 Wenxuan Chen · Personal Resume & Portfolio"
      }
    }
  };
})();
