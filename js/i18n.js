/**
 * Bilingual UI dictionary (TH / EN) and natural English content overlay.
 * Classic browser script — safe for both GitHub Pages and local file:// usage.
 *
 * All English copy is written in a direct, grounded junior game developer voice
 * matching the original Thai source in js/projects-data.js.
 */
(function () {
  "use strict";

  window.PORTFOLIO_UI = {
    th: {
      skipLink: "ข้ามไปยังเนื้อหาหลัก",
      navAria: "เมนูหลัก",
      navHome: "หน้าหลัก",
      navWorks: "ผลงานทั้งหมด",
      navGameplay: "เกมเพลย์",
      navFeatured: "ผลงานเด่น",
      navMods: "ม็อด Minecraft",
      navAbout: "เกี่ยวกับฉัน",
      langSwitchAria: "เปลี่ยนภาษา",
      statusOpen: "กำลังหาที่ฝึกงาน",
      statusLabel: "Status",
      periodShort: "มี.ค.–มิ.ย.",
      heroAria: "หน้าแนะนำตัวและผลงานหลัก",
      heroKicker: "Game Programmer & Game Tester",
      heroNameTh: "วีรภัทร เหลืองทอง",
      heroNicknameLabel: "Alias",
      heroNicknameValue: "NloobNeon",
      heroAliasLabel: "Alias",
      heroSubtitle:
        "นักศึกษา Game Design ม.ศิลปากร · ถนัดระบบ Gameplay, AI / Behavior Tree และการทดสอบเกม (UE5 · Unity · Minecraft Forge)",
      heroWatchAria: "เล่นวิดีโอเกมเพลย์ XOII",
      heroWatchCaption: "ดูเกมเพลย์ XOII",
      heroCtaXo2: "ดูผลงานหลัก XOII ▸",
      heroCtaPlayItch: "เล่น XOII บน itch.io ↗",
      heroCtaAbout: "เกี่ยวกับฉัน",
      heroLaurel1Title: "★ POPULAR VOTE อันดับ 1 · ICTJAM 2026",
      heroLaurel1Sub: "XOII · กิจกรรมภายในคณะ ICT",
      heroLaurel2Title: "STEAM REWORK · 2027",
      heroLaurel2Sub: "คณะ ICT สนับสนุนพัฒนาต่อลง Steam",
      gpSectionTitle: "UNIQUE GAMEPLAY",
      gpSub: "สลับดูระบบเกมเพลย์เด่นแต่ละโปรเจกต์",
      gpSystemsCount: "{n} GAMES ▸",
      gpCtaDetail: "ดูรายละเอียด ▸",
      gpCtaWatch: "▶ ดูวิดีโอเต็มพร้อมเสียง",
      gpPrevAria: "เกมก่อนหน้า",
      gpNextAria: "เกมถัดไป",
      gpPride1: "PRIDE #1 · 1ST PLACE ICTJAM 2026",
      gpPride2: "PRIDE #2 · ARMY COMMAND",
      gpTagXo2: "UE5 · #1 PRIDE",
      gpTagOrder: "ARMY · #2 PRIDE",
      featSectionTitle: "FEATURED PROJECTS",
      featSub: "เกมและระบบหลักจาก Unreal Engine 5 และ Unity",
      featGamesCount: "{n} GAMES ▸",
      badgeFirstPlace: "อันดับ 1",
      badgeFlagship: "ตรงสายสุด",
      badgePinned: "ปักหมุด",
      orderAria: "โปรเจกต์ This Order",
      orderKicker: "PRIDE #2 · ARMY COMMAND",
      orderCtaDetail: "อ่านรายละเอียด This Order ▸",
      orderCtaWatch: "▶ ดูคลิปเกมเพลย์",
      orderClipPending: "● กำลังตัดต่อคลิปเกมเพลย์ตัวอย่าง (รองรับไฟล์ assets/video/this-order.mp4)",
      modsSectionTitle: "MINECRAFT MODS",
      modsSub: "Forge 1.20.1 · ครบทั้ง {n} ม็อด (ทำคนเดียวทุกตัว)",
      modsFeaturedSub: "Featured Systems · {n} Mods",
      modsOtherSub: "Additional Mods · {n} Mods",
      modsViewDetail: "ดูรายละเอียด ▸",
      modsAllWorksBtn: "ดูผลงานทั้งหมด ▸",
      homeAboutTitle: "ABOUT ME",
      homeAboutSub: "แนะนำตัวสั้น ๆ ก่อนลงลึกในหน้าเกี่ยวกับฉัน",
      homeAboutMoreBtn: "อ่านเกี่ยวกับฉันทั้งหมด ▸",
      worksTitle: "ผลงานทั้งหมด",
      worksKicker: "ALL WORKS",
      worksSub: "รวมทุกโปรเจกต์เกมและม็อด Minecraft ในขนาดเดียวกัน",
      worksFilterAll: "ทั้งหมด",
      worksFilterGames: "เกม",
      worksFilterMods: "ม็อด Minecraft",
      worksBtnDetail: "ดูรายละเอียด",
      downloadsSuffix: "ดาวน์โหลด",
      downloadsShort: "DL",
      detailNotFound: "ไม่พบโปรเจกต์ที่ระบุ",
      backHome: "← กลับหน้าหลัก",
      breadcrumbHome: "หน้าหลัก",
      copyProjectLink: "คัดลอกลิงก์โปรเจกต์",
      copiedProjectLink: "คัดลอกลิงก์โปรเจกต์แล้ว",
      copyFailed: "คัดลอกไม่สำเร็จ",
      copiedDefault: "คัดลอกแล้ว",
      copiedCode: "คัดลอกโค้ดแล้ว",
      copiedEmail: "คัดลอกอีเมล {email} แล้ว",
      copiedItem: "คัดลอก {label}: {val} แล้ว",
      metaTeam: "ขนาดทีม",
      metaContext: "บริบท / งานที่ส่ง",
      metaAward: "รางวัล",
      metaCategory: "หมวดหมู่",
      metaStatus: "สถานะ",
      teamFormat: "ทีม {n} คน",
      teamSolo: "Solo",
      secMediaToc: "สื่อและวิดีโอ",
      secMediaKicker: "Media",
      secMediaTitle: "สื่อและวิดีโอตัวอย่าง",
      secStoryToc: "เรื่องย่อ & เบื้องหลัง",
      secStoryKicker: "Concept",
      secStoryTitle: "แนวคิดและที่มา",
      soloContextLabel: "เบื้องหลังและเหตุผลที่ลุยเดี่ยว",
      secRoleToc: "สิ่งที่รับผิดชอบ",
      secRoleKicker: "Scope",
      secRoleTitle: "ขอบเขตงานที่ลงมือทำ",
      secHighlightsToc: "จุดเด่นทางเทคนิค",
      secHighlightsKicker: "Technical Highlights",
      secHighlightsTitle: "ระบบเกมเพลย์และจุดเด่นทางเทคนิค",
      secTechMediaToc: "ภาพเบื้องหลัง",
      secTechMediaKicker: "Behind the Scenes",
      secTechMediaTitle: "ภาพเบื้องหลัง / โครงสร้างระบบ",
      zoomImage: "ขยายภาพ ↗",
      secCodeToc: "ตัวอย่างโค้ด",
      secCodeKicker: "Code Samples",
      secCodeTitle: "ตัวอย่างโค้ดสำคัญ",
      copyBtn: "Copy",
      secChallengesToc: "ปัญหาและการแก้",
      secChallengesKicker: "Challenges",
      secChallengesTitle: "ปัญหาที่เจอและวิธีแก้ไข",
      secRoadmapToc: "แผนพัฒนาต่อยอด",
      secRoadmapKicker: "Roadmap",
      secRoadmapTitle: "เส้นทางการพัฒนาและก้าวต่อไป",
      nextPlanLabel: "แผนพัฒนาต่อยอด",
      secTakeawaysToc: "สิ่งที่ได้เรียนรู้",
      secTakeawaysKicker: "Takeaways",
      secTakeawaysTitle: "บทเรียนจากโปรเจกต์นี้",
      tocTitle: "สารบัญเนื้อหา",
      nextProjectBtn: "โปรเจกต์ถัดไป: {title} →",
      aboutKicker: "เกี่ยวกับฉัน",
      aboutResumeKicker: "About & Resume",
      factUniversity: "มหาวิทยาลัย",
      factEngines: "เอนจินที่ถนัด",
      factPeriod: "ช่วงฝึกงาน",
      factWorkMode: "รูปแบบงาน",
      factLocation: "พื้นที่ที่สะดวก",
      ctaAllProjects: "ดูผลงานทั้งหมด ▸",
      resumePdfBtn: "Resume PDF ↗",
      bioEduTitle: "แนะนำตัว & การศึกษา",
      eduTitle: "การศึกษา",
      expectedGrad: "คาดว่าจะจบปี {year}",
      awardsTitle: "รางวัลและกิจกรรม",
      contactTitle: "กำลังหาที่ฝึกงาน & ช่องทางติดต่อหลัก",
      copyEmail: "คัดลอกอีเมล",
      clickToCopy: "คลิกเพื่อคัดลอก",
      profileSuffix: "Profile",
      footerTitle: "LOOKING FOR AN INTERNSHIP",
      footerAboutBtn: "เกี่ยวกับฉัน & ติดต่อ",
      footerCopyEmailBtn: "คัดลอกอีเมลติดต่อ",
      close: "ปิด",
      closeVideo: "ปิดวิดีโอ",
      prev: "ก่อนหน้า",
      next: "ถัดไป",
      lightboxAria: "ดูภาพขนาดเต็ม",
      videoModalAria: "ดูวิดีโอตัวอย่าง",
      playVideoAria: "เล่นวิดีโอ {title}",
      portraitAlt: "ภาพถ่ายของ {name}",
      portraitNicknamePrefix: "Alias: ",
      copyAria: "คัดลอก {label}: {val}",
      copyTitle: "{label}: {val} (คลิกเพื่อคัดลอก)",
      pagePortfolio: "Portfolio",
      pageWorks: "ผลงานทั้งหมด",
      pageAbout: "เกี่ยวกับฉัน",
      pageAboutResume: "เกี่ยวกับฉัน & Resume",
      pageNotFound: "ไม่พบโปรเจกต์"
    },
    en: {
      skipLink: "Skip to main content",
      navAria: "Main navigation",
      navHome: "Home",
      navWorks: "All Works",
      navGameplay: "Gameplay",
      navFeatured: "Featured",
      navMods: "Minecraft Mods",
      navAbout: "About",
      langSwitchAria: "Switch language",
      statusOpen: "Looking for an Internship",
      statusLabel: "Status",
      periodShort: "Mar–Jun",
      heroAria: "Introduction and featured work",
      heroKicker: "Game Programmer & Game Tester",
      heroNameTh: "วีรภัทร เหลืองทอง",
      heroNicknameLabel: "Alias",
      heroNicknameValue: "NloobNeon",
      heroAliasLabel: "Alias",
      heroSubtitle:
        "Game Design student at Silpakorn University · Focused on Gameplay, AI / Behavior Trees, and game testing (UE5 · Unity · Minecraft Forge)",
      heroWatchAria: "Watch XOII gameplay video",
      heroWatchCaption: "Watch XOII Gameplay",
      heroCtaXo2: "View XOII ▸",
      heroCtaPlayItch: "Play XOII on itch.io ↗",
      heroCtaAbout: "About Me",
      heroLaurel1Title: "★ POPULAR VOTE #1 · ICTJAM 2026",
      heroLaurel1Sub: "XOII · Internal ICT Faculty Event",
      heroLaurel2Title: "STEAM REWORK · 2027",
      heroLaurel2Sub: "Backed by ICT Faculty for Steam release",
      gpSectionTitle: "UNIQUE GAMEPLAY",
      gpSub: "Switch between gameplay highlights from each project",
      gpSystemsCount: "{n} GAMES ▸",
      gpCtaDetail: "View Details ▸",
      gpCtaWatch: "▶ Watch Full Video",
      gpPrevAria: "Previous game",
      gpNextAria: "Next game",
      gpPride1: "PRIDE #1 · 1ST PLACE ICTJAM 2026",
      gpPride2: "PRIDE #2 · ARMY COMMAND",
      gpTagXo2: "UE5 · #1 PRIDE",
      gpTagOrder: "ARMY · #2 PRIDE",
      featSectionTitle: "FEATURED PROJECTS",
      featSub: "Core games and systems built in Unreal Engine 5 and Unity",
      featGamesCount: "{n} GAMES ▸",
      badgeFirstPlace: "1st Place",
      badgeFlagship: "Best Fit",
      badgePinned: "Pinned",
      orderAria: "This Order project spotlight",
      orderKicker: "PRIDE #2 · ARMY COMMAND",
      orderCtaDetail: "Read This Order Details ▸",
      orderCtaWatch: "▶ Watch Gameplay",
      orderClipPending: "● Gameplay clip currently being edited (supports assets/video/this-order.mp4)",
      modsSectionTitle: "MINECRAFT MODS",
      modsSub: "Forge 1.20.1 · All {n} mods built solo",
      modsFeaturedSub: "Featured Systems · {n} Mods",
      modsOtherSub: "Additional Mods · {n} Mods",
      modsViewDetail: "View Details ▸",
      modsAllWorksBtn: "View All Works ▸",
      homeAboutTitle: "ABOUT ME",
      homeAboutSub: "A quick intro before the full profile",
      homeAboutMoreBtn: "Read Full About ▸",
      worksTitle: "All Works",
      worksKicker: "ALL WORKS",
      worksSub: "Every game project and Minecraft mod in a unified showcase",
      worksFilterAll: "All",
      worksFilterGames: "Games",
      worksFilterMods: "Minecraft Mods",
      worksBtnDetail: "View Details",
      downloadsSuffix: "downloads",
      downloadsShort: "DL",
      detailNotFound: "Project not found",
      backHome: "← Back to Home",
      breadcrumbHome: "Home",
      copyProjectLink: "Copy project link",
      copiedProjectLink: "Project link copied",
      copyFailed: "Failed to copy",
      copiedDefault: "Copied",
      copiedCode: "Code copied",
      copiedEmail: "Copied email: {email}",
      copiedItem: "Copied {label}: {val}",
      metaTeam: "Team Size",
      metaContext: "Context / Event",
      metaAward: "Award",
      metaCategory: "Category",
      metaStatus: "Status",
      teamFormat: "Team of {n}",
      teamSolo: "Solo",
      secMediaToc: "Media & Video",
      secMediaKicker: "Media",
      secMediaTitle: "Media & Gameplay Video",
      secStoryToc: "Story & Background",
      secStoryKicker: "Concept",
      secStoryTitle: "Concept & Background",
      soloContextLabel: "Why I Went Solo",
      secRoleToc: "What I Did",
      secRoleKicker: "Scope",
      secRoleTitle: "What I Worked On",
      secHighlightsToc: "Technical Highlights",
      secHighlightsKicker: "Technical Highlights",
      secHighlightsTitle: "Gameplay Systems & Technical Details",
      secTechMediaToc: "Behind the Scenes",
      secTechMediaKicker: "Behind the Scenes",
      secTechMediaTitle: "Blueprints & System Breakdown",
      zoomImage: "Expand ↗",
      secCodeToc: "Code Samples",
      secCodeKicker: "Code Samples",
      secCodeTitle: "Key Code Snippets",
      copyBtn: "Copy",
      secChallengesToc: "Bugs & Fixes",
      secChallengesKicker: "Challenges",
      secChallengesTitle: "Problems I Hit & How I Fixed Them",
      secRoadmapToc: "Next Steps",
      secRoadmapKicker: "Roadmap",
      secRoadmapTitle: "Development Timeline & Next Steps",
      nextPlanLabel: "Future Plan",
      secTakeawaysToc: "Takeaways",
      secTakeawaysKicker: "Takeaways",
      secTakeawaysTitle: "What I Learned",
      tocTitle: "On This Page",
      nextProjectBtn: "Next Project: {title} →",
      aboutKicker: "About Me",
      aboutResumeKicker: "About & Resume",
      factUniversity: "University",
      factEngines: "Main Engines",
      factPeriod: "Internship Period",
      factWorkMode: "Work Mode",
      factLocation: "Location",
      ctaAllProjects: "View All Projects ▸",
      resumePdfBtn: "Resume PDF ↗",
      bioEduTitle: "About & Education",
      eduTitle: "Education",
      expectedGrad: "Expected {year}",
      awardsTitle: "Awards & Activities",
      contactTitle: "Internship Status & Primary Contact",
      copyEmail: "Copy email",
      clickToCopy: "Click to copy",
      profileSuffix: "Profile",
      footerTitle: "LOOKING FOR AN INTERNSHIP",
      footerAboutBtn: "About & Contact",
      footerCopyEmailBtn: "Copy Contact Email",
      close: "Close",
      closeVideo: "Close video",
      prev: "Previous",
      next: "Next",
      lightboxAria: "View full image",
      videoModalAria: "Watch video preview",
      playVideoAria: "Play {title} video",
      portraitAlt: "Portrait of {name}",
      portraitNicknamePrefix: "Alias: ",
      copyAria: "Copy {label}: {val}",
      copyTitle: "{label}: {val} (click to copy)",
      pagePortfolio: "Portfolio",
      pageWorks: "All Works",
      pageAbout: "About",
      pageAboutResume: "About & Resume",
      pageNotFound: "Project Not Found"
    }
  };

  window.PORTFOLIO_DATA_EN = {
    profile: {
      nickname: "NloobNeon",
      role: "Junior Game Developer / Game Programmer / Game Tester",
      roleTag: "Junior Game Developer · Programmer · Tester",
      pitch:
        "I build **Gameplay / AI** systems and like tracking down edge cases and bugs. Worked across Unreal Engine 5, Unity, and Minecraft Forge mods (32,000+ total downloads), plus **XOII**, a horror game I made solo in 48 hours.",
      bio: [
        "I'm interested in game development in general and open to both Game Programmer and Game Tester internships. I'm comfortable writing code, building systems, and thinking ahead about how things might break during testing. I can design games and understand how artists work, even though modeling and drawing aren't my main strengths.",
        "When I'm bored, I like coming up with new game ideas and prototyping them. As soon as I start designing a system, I tend to think about what players will try to do—or try to break—so I can handle it or mess with them back. I'm especially into AI/NPC systems and army-style games where keeping performance under control actually matters.",
        "I got serious about making games after watching a tech YouTuber named Techcast back in high school. Seeing him go from small beginner experiments to a bigger project on Steam made me think, \"If he can do it, why can't I?\" That's basically where all of this started.",
        "At my core, I like setting up a system, letting it run on its own, and testing where it wins or breaks. Watching logic I built come alive in front of me—and stubbornly hunting down tough bugs until they're fixed—is the part where I lose track of time. Long term, I want to build a grand siege game of my own, see players talking about what I made, and watch them grow inside the systems I designed."
      ],
      availability: {
        status: "Looking for an Internship",
        statusTh: "Looking for an Internship",
        period: "March – June (min. 320 hours)",
        type: "Internship · Min. 320 hours",
        location: "Bangkok & metro area, especially near Muang Thong Thani (moving there for senior year)"
      },
      education: {
        university: "Silpakorn University",
        universityTh: "",
        faculty: "Faculty of Information and Communication Technology (ICT)",
        major: "Digital Technology for Design (Game Design)",
        majorTh: "",
        year: "3rd Year Student"
      },
      languages: [
        { name: "Thai", level: "Native" },
        { name: "English", level: "Comfortable reading docs and tutorials · Basic speaking and listening" }
      ],
      philosophy:
        "The destination might be what gets you to set sail, but the storms along the way are what actually shape you."
    },

    categories: {
      unreal: {
        title: "Unreal Engine",
        desc: "Game projects and AI systems built with Unreal Engine 5"
      },
      unity: {
        title: "Unity",
        desc: "2D games and Game Jam projects built with Unity and C#"
      },
      minecraft: {
        title: "Minecraft Mods",
        desc: "Minecraft 1.20.1 Forge mods all developed solo"
      },
      tools: {
        title: "Tools & Bots",
        desc: "Tools, Discord bots, and small automation scripts"
      }
    },

    projects: {
      "this-order": {
        flagshipLabel: "Closest to My Target Role",
        status: "Completed (Class Submission)",
        event: "3D Game Design Course · Full Score",
        roles: ["AI & Gameplay Programmer", "Multiplayer / Replication", "Team of 5", "Full Score"],
        teamSize: "5",
        summary:
          "A 3v3 online PvP siege game where I built the troop AI and multiplayer networking. Players jump into the fight while commanding AI squads to capture flags and score points. Built with a team of 5 for our 3D Game Design course—received full marks.",
        synopsis:
          "A 3v3 online PvP siege game for PC (Windows). Players fight on the battlefield themselves while commanding AI squads at the same time to capture flags and outscore the other team. Inspired by Mount & Blade II: Bannerlord, with all game systems designed by our team of 5. This was our 3D Game Design course project, and it earned a full score.",
        whatIDid: [
          "Built the entire troop AI system: Blackboard setup, handling player commands, and formation positioning.",
          "Built the in-game match timer.",
          "Handled multiplayer networking and Server–Client data replication.",
          "Built the pre-battle flow from squad selection and spawn point selection to passing chosen data across maps."
        ],
        highlights: [
          "**Real-Time Squad Commands:** Press X to hold/form up (hold to aim further), C to follow, and V to charge freely. PlayerController reads Enhanced Input and fires an Event Dispatcher (OnCommandIssued) to two places: WBP_CommandUI to highlight the active icon, and the Blackboard to update CommandState and TargetLocation. The Behavior Tree uses Observer aborts: Self, so units immediately drop their current action and follow the new order without polling in Tick.",
          "**Automatic Formation Math:** I wrote CalculateFormationOffset to take SquadSize and Spacing, calculate row and column counts using Sqrt, Ceil, integer division, and Modulo, then lay units out symmetrically left-to-right (Spartan 20 = 5×4, HolyKnight 36 = 6×6, Sniper 4 = 2×2).",
          "**One Unit Class for Every Unit Type:** BP_UnitCharacter takes a unit ID via Expose on Spawn and pulls its stats from DT_UnitStats. Pre-battle selections are stored in GameInstance so they survive level transitions, and GameMode reads them across the Pre-Battle → Cinematic → Battle sequence."
        ],
        technicalMedia: [
          {
            title: "Formation Offset Blueprint",
            caption: "Blueprint graph that calculates each soldier's position in formation from squad size and spacing."
          },
          {
            title: "AI Control Functions & Blueprint",
            caption: "Blueprint functions and graph structure controlling troop AI behavior and player commands in This Order."
          }
        ],
        challenges: [
          "The scope ended up bigger than our team size and schedule could comfortably handle—mostly because we didn't plan tightly enough at the start.",
          "I originally put cutscenes and UI logic inside GameMode, which only runs on the Server. Clients saw nothing and their mouse froze. Fixed by moving that flow to GameState paired with RepNotify.",
          "In a few spots I used plain Replicate when I needed RepNotify, so values reached the Client without triggering the follow-up logic.",
          "In the formation function, I forgot to wire the Index pin once, which stacked every single soldier onto the exact same spot.",
          "TakeDamage accidentally subtracted from MaxHP directly, so I separated current HP from MaxHP.",
          "Created duplicate variables and accidentally referenced the wrong one.",
          "Packaged build bugs: sometimes units didn't spawn at the right point, didn't spawn with the player, or couldn't move/take orders even though everything worked fine in the Editor. Another programmer and I took turns debugging for about 2 days until it worked reliably."
        ],
        storyPhases: [
          {
            kicker: "Part 1 · Course Submission",
            title: "3D Game Design Final (Full Score)",
            points: [
              "Built a 3v3 online PvP siege game for PC (Windows) with a team of 5.",
              "Implemented troop AI, real-time squad commands, automatic formations, match timer, multiplayer replication, and pre-battle flow until playable.",
              "Debugged Server/Client issues and packaged-build bugs with another programmer for about 2 days until everything ran properly."
            ]
          },
          {
            kicker: "Part 2 · If We Continue (Planned, Not Built Yet)",
            title: "Planned Systems for Future Updates",
            points: [
              "Add Hunter AI waves to pressure campers and ranged players, paired with Anchor AI squads that hold key objectives.",
              "Add a retreat system: when calling a new squad at a supply point, the old squad stops fighting, runs out of combat, and despawns after FleeDuration to free resources.",
              "Move player selection data from GameInstance to PlayerState, since GameInstance doesn't replicate across machines.",
              "Replace the temporary 0.2s Delay workaround with OnPostLogin."
            ]
          }
        ],
        takeaways:
          "For multiplayer games, you have to decide where every piece of logic runs from day one—trying to retrofit it later means rewriting almost everything. Also, having lots of ideas isn't the problem; matching them to your team and deadline is.",
        media: {
          youtubeCaption: "This Order gameplay clip (course submission build)",
          gallery: [
            {
              label: "Gameplay",
              badge: "GAMEPLAY",
              caption: "This Order gameplay clip (course submission build)"
            }
          ]
        }
      },

      xo2: {
        title: "XOII (Dorm 2)",
        flagshipLabel: "1st Place · ICTJam 2026",
        status: "In Development for Steam (Target: Early 2027)",
        event: "2nd ICT Game Jam, Silpakorn University · Theme: Parallel · 48 Hours",
        roles: ["Solo Developer", "1st Place Winner", "48h Game Jam", "Steam Rework"],
        teamSize: "1",
        soloContext:
          "At the time, the younger students hadn't learned UE5 yet, and my classmates and seniors were burned out on it and wanted something chill. I really wanted to build with UE5 (\"if Techcast can do it, why can't I?\"), so I went solo from start to finish in 48 hours.",
        award: "1st Place · \"So Good, Please Finish It\"",
        awardFull:
          "Won 1st place in the \"So Good, Please Finish It\" category (one of 4 voted categories: Hits Hard, Great Visuals, So Good Please Finish It, and Animation). The ICT faculty also offered support to develop it further for Steam.",
        summary:
          "A first-person horror game inspired by Chilla's Art (my favorite indie horror studio), focused on atmosphere and storytelling. Made completely solo in 48 hours.",
        synopsis:
          "You're stuck inside Dorm 2. When you try to leave, strange things start happening and the hallway around you gradually distorts. A radio in the first room reports an accident where two trucks squeezed a car between them—and ever since, locals have been haunted whenever they stand between two parallel walls or objects. That was my take on the jam theme: Parallel.",
        whatIDid: [
          "Designed the story and levels from scratch.",
          "Recorded my own voice acting and set up audio cues to pace the tension.",
          "Built all gameplay systems in Blueprint: crawling and jumpscare triggers, switches and progression conditions, and room transformations after completing tasks.",
          "Modeled a few characters, did basic UV mapping and simple animations in Autodesk Maya, and adapted premade assets to finish within 48 hours."
        ],
        highlights: [
          "**Dynamic Room Transformation:** Entering the correct passcode hides/disables the old room geometry and props and shows/enables the new set in the same spot, changing the room instantly.",
          "**Claustrophobic Crawl & Camera-Lock Jumpscare:** Entering the tight crawlspace trigger shrinks the character Capsule and locks the camera so you can't look back. Halfway through, another trigger fires a jumpscare and nudges the camera slightly toward it.",
          "**Custom Blueprint Triggers on Horror Engine:** Used Horror Engine as a base after studying it beforehand, then built custom triggers and event sequences on top in Blueprint."
        ],
        steamPlan:
          "Currently expanding it for a Steam release (target: early 2027). My goal is to rely as little as possible on Horror Engine and write the game's core systems myself.",
        takeaways:
          "Even though I managed to finish it solo, talking to alumni and seeing what other teams built reminded me how much I still have to learn. There are a lot of ideas and techniques I haven't reached yet—that pushed me to keep improving.",
        storyPhases: [
          {
            kicker: "Part 1 · 48h Game Jam",
            title: "Solo Prototype in Unreal Engine 5.8",
            points: [
              "Went 100% solo on the Parallel theme, turning it into a horror story about being caught between two parallel sides.",
              "Handled story, level design, voice acting, basic modeling/UVs/animation in Maya, and all Blueprint systems myself.",
              "Won 1st place in the \"So Good, Please Finish It\" category from event voting."
            ]
          },
          {
            kicker: "Part 2 · What's Next",
            title: "Steam Rework (Target: Early 2027)",
            points: [
              "Received ICT faculty support to continue developing the game for Steam.",
              "Cutting down Horror Engine dependencies and replacing them with custom systems built for this game.",
              "Reworking level structure and story so it's ready for a full commercial release."
            ]
          }
        ],
        media: {
          youtubeCaption: "Gameplay: 48-hour Game Jam build (full 7-minute playthrough from start to finish)",
          shortsCaption: "Winning Moment: 1st place announcement filmed by a friend",
          gallery: [
            {
              label: "7-min Gameplay",
              badge: "GAMEPLAY",
              caption: "Gameplay: 48-hour Game Jam build (full 7-minute playthrough from start to finish)"
            },
            {
              label: "Winning Moment",
              badge: "SHORTS",
              caption: "Winning Moment: 1st place announcement filmed by a friend"
            }
          ]
        },
        links: [
          { label: "Play on itch.io" },
          { label: "View Game Jam Results" }
        ]
      },

      splashx: {
        status: "Completed",
        event: "2D Game Design Course · Theme: 2D Side-Scrolling Platformer · Duration: ~3 months",
        roles: ["Lead Programmer", "Project Manager", "Gameplay Designer", "Team of 5"],
        teamSize: "5",
        summary:
          "A 2D action game where you play as Kyo fighting through a futuristic Bangkok to stop robots from destroying everything. Inspired by Metal Slug, but shifted toward closer melee combat.",
        synopsis:
          "Robots have invaded a futuristic Bangkok. You play as Kyo, fighting through stages to reach the mastermind behind it all. We went for bright, loud colors and distinct character designs.",
        whatIDid: [
          "Programmed core gameplay: combat, movement, physics, and cutscenes.",
          "Built all enemy AI types and both boss fights.",
          "Acted as Project Manager—designed the core loop and pulled everyone's ideas together into one game.",
          "Took over audio integration near the end so we could finish on time.",
          "Every asset was made by the team with no premade assets; art was created together with the artists."
        ],
        highlights: [
          "**Combat System:** Even though it was my first game in this genre, I packed in multi-button combos, ranged attacks, air combos, and 3 ultimates: Berserker, Vampire, and Time Control.",
          "**Multiple Enemy AI Types:** Flying enemies split into melee and ranged variants, some spawning as ambushes. Ground enemies have distinct roles: tanky melee fighters, homing-shot shooters, straight-shot shooters, and forward laser units.",
          "**2 Boss Fights:** The first is casino-themed with independent left and right hands using vertical and horizontal attacks. The second has multiple phases, introducing new mechanics each time it shifts."
        ],
        challenges: [
          "This was my first group project, so I didn't lay out a clean system architecture upfront—we just jumped in and added whatever sounded cool.",
          "Because of that, pieces didn't fit together well: movement and combat felt off, AI behaved weirdly, stages lacked a shared structure, and character audio was inconsistent.",
          "I ended up going through each system one by one to find what broke and fix it until the whole game was playable."
        ],
        takeaways:
          "This taught me how much planning before coding actually matters. Now, before writing a system, I think through where it can break—both obvious edge cases and weird ones. Debugging the whole project also made me better at spotting problems early and writing cleaner code from the start. Being PM for the first time showed me that teamwork doesn't end after assigning tasks; you have to keep checking how each piece is actually progressing.",
        media: {
          youtubeCaption: "Game Trailer",
          gallery: [
            {
              label: "Trailer",
              badge: "TRAILER",
              caption: "Game Trailer"
            }
          ]
        },
        links: [
          { label: "View Code on GitHub" }
        ]
      },

      mypet: {
        status: "Completed",
        event: "1st ICT Game Jam (ICT, Silpakorn University) · 48 Hours",
        roles: ["Gameplay Programmer", "48h Game Jam", "Team of 8"],
        teamSize: "8",
        summary:
          "A pet-raising game where you feed your creature and see how far—and into what—it evolves. Built with a team of 8 in 48 hours at the 1st ICT Game Jam.",
        synopsis:
          "Inspired by Homegrown Pet. I teamed up with several younger students who loved drawing, so we kept the mechanics light and put the spotlight on their character art.",
        whatIDid: [
          "Built the full game loop from start to finish.",
          "Built the branching evolution system that decides which form your pet grows into based on what you feed it.",
          "Implemented random food drops, timer, and end-game conditions.",
          "The younger teammates handled all character art while I focused on the systems."
        ],
        highlights: [
          "**Branching Evolution:** Different foods affect each growth stage differently, so what your pet eats along the way changes its final form.",
          "**Random Food & Timer:** Each round pulls random food items from a pool, paired with a countdown timer and ending triggers."
        ],
        challenges: [
          "This was my first real project in Unity, so I didn't understand the engine very well yet.",
          "I hard-coded most of the logic without fancy architecture—the goal was simply to get a playable build done on time."
        ],
        takeaways:
          "If I went back to rework it, I'd balance the evolution rules to make more sense, give players more control over feeding instead of pure RNG, and add a Gallery so players can see which creatures and endings they've unlocked. Still, the best part of this project was definitely spending 48 hours building it with friends and younger teammates.",
        media: {
          youtubeCaption: "Gameplay clip",
          gallery: [
            {
              label: "Gameplay",
              badge: "GAMEPLAY",
              caption: "Gameplay clip"
            }
          ]
        },
        links: [
          { label: "Play on itch.io" },
          { label: "View Code on GitHub" }
        ]
      },

      daytimecontrol: {
        status: "Available on CurseForge",
        roles: ["Solo Dev", "Server Utility"],
        teamSize: "1",
        summary:
          "Lets you set daytime and nighttime lengths separately in the config—long peaceful days or brutally long nights. Also includes a pause command for admins waiting on players or running events.",
        highlights: [
          "**Split Day & Night Control:** Disables vanilla doDaylightCycle and advances time manually every tick via LevelTickEvent. It calculates speed as 12000 divided by your target tick length, keeping fractional remainders in an accumulator until they hit 1.",
          "**Why Events Instead of Mixins:** Using Forge Events means fewer conflicts with other mods, fewer breakages on minor updates, and an easy hook for Made In Sleep to build on.",
          "**/daytime pause Command:** Freezes the sun and moon in place immediately."
        ],
        challenges: [
          "**Time Ran at 2x Speed:** Setting a 10-minute day finished in 5 minutes. Turned out I had accidentally registered the tick listener twice—removing the duplicate registration fixed it.",
          "**Paused Time Resumed After Server Restart:** At first I kept the pause flag in memory, so restarting wiped it. I moved it into world SavedData so it persists.",
          "**Sleeping Still Skipped Night While Paused:** Vanilla sleep overrode my pause rule, so I intercepted SleepFinishedTimeEvent and canceled it. That same hook later became the bridge for Made In Sleep."
        ],
        links: [
          { label: "View on CurseForge" }
        ]
      },

      madeinsleep: {
        status: "Available on CurseForge",
        roles: ["Solo Dev", "DayTimeControl Add-on"],
        teamSize: "1",
        summary:
          "An add-on for DayTimeControl that replaces instant night-skipping with a smooth time-lapse where the sun gradually rises while sleeping players heal. The more players are in bed, the faster time speeds up.",
        highlights: [
          "**Speed Scaled by Sleeping Players:** Reuses DayTimeControl's clock—if 6 out of 10 players sleep, time runs at 60% of the max speed (default 10x). No more arguing about everyone sleeping at once.",
          "**Daytime Naps:** Sleeping during the day doesn't speed up time, but still regenerates health slowly (default: 1 HP every 10 seconds).",
          "**Full Clock Control:** Disables vanilla playersSleepingPercentage and hands sleep timing over to DayTimeControl so custom day/night lengths stay accurate."
        ],
        challenges: [
          "**Daytime Nappers Got Kicked Out at Dawn:** The morning wake-up logic didn't know who had just gone to bed, so it woke everyone. I added a wasNightSleeping flag to only wake players who actually slept through the night.",
          "**Spectator Admins Slowed Down Sleep:** Initially spectators counted as players who weren't sleeping. Filtered them out of the count.",
          "**Rain Didn't Clear After Sleeping:** Vanilla only clears weather when it warps straight to morning. Since my mod accelerates time instead, rain kept going—so I manually reset weather when waking players.",
          "**Uneven Healing Timers:** One player got healed after 1 second while another waited 10 because healing used the global world clock instead of each player's own sleep start. Switched to per-player timers keyed by UUID."
        ],
        links: [
          { label: "View on CurseForge" },
          { label: "Requires DayTimeControl" }
        ]
      },

      simplehorde: {
        status: "Available on CurseForge",
        roles: ["Solo Dev", "Survival / Difficulty"],
        teamSize: "1",
        summary:
          "Makes nights dangerous through sheer numbers instead of giant bosses. Facing 20 zombies and red-eyed skeletons instead of 2 puts pressure on you no matter how good your armor is.",
        highlights: [
          "**Customizable Horde Schedule:** Admins define which mobs spawn on which days in the config.",
          "**2 Day-Counting Modes:** Track days globally by server time or individually per player.",
          "**Modded Mob Support:** Works with mobs from other mods, not just vanilla.",
          "**Direct Group Spawning:** Spawns full hordes directly instead of waiting on vanilla's natural spawn cap."
        ],
        challenges: [
          "**Hordes Spawned Inside Houses or Right on Players:** Since spawning bypassed vanilla's normal rules, it ignored bedrooms. I added spawn checks—sky visibility, light level, and several other conditions—so hordes stop appearing inside homes and caves."
        ],
        links: [
          { label: "View on CurseForge" }
        ]
      },

      loadstep: {
        status: "Available on CurseForge",
        roles: ["Solo Dev", "Optimization"],
        teamSize: "1",
        summary:
          "Speeds up entering worlds and servers. It doesn't boost FPS—instead it loads only what's required to let you in first, then streams the remaining chunks in the background without changing gameplay.",
        highlights: [
          "**Reordered Loading Steps:** Splits world startup into tasks that must finish before joining and tasks that can wait.",
          "**Get In Faster:** Cuts down initial freeze time while surrounding chunks keep loading afterward."
        ],
        challenges: [
          "**Figuring Out What Was Safe to Defer:** Deferring anything the core game needed at join caused an instant hang. I had to test piece by piece to separate what could genuinely load in the background."
        ],
        links: [
          { label: "View on CurseForge" }
        ]
      },

      loadleak: {
        status: "Available on CurseForge",
        roles: ["Solo Dev", "Optimization"],
        teamSize: "1",
        summary:
          "Companion mod to LoadStep, focused on game launch instead of world join. It prioritizes what's needed to reach the main menu and loads the rest in the background. Once finished, the game behaves identically.",
        highlights: [
          "**Faster Main Menu:** Defers non-essential startup work until it's actually needed.",
          "**Zero Gameplay Changes:** Leaves world generation and mechanics untouched, designed to play nicely alongside other optimization mods."
        ],
        challenges: [
          "**Much Easier Than LoadStep:** Since I made this second, I already knew what could be deferred and what couldn't, and how to handle the bugs I ran into on LoadStep."
        ],
        links: [
          { label: "View on CurseForge" }
        ]
      },

      arcaneessence: {
        status: "Available on CurseForge",
        roles: ["Solo Dev", "Add-on"],
        teamSize: "1",
        summary:
          "An add-on for Iron's Spells 'n Spellbooks that lets you craft Arcane Essence using Lapis Lazuli with Amethyst Shard or Diamond. Pure JSON recipes—tiny mod, yet one of my top 3 most downloaded.",
        links: [
          { label: "View on CurseForge" }
        ]
      },

      craftablevillager: {
        status: "Available on CurseForge",
        roles: ["Solo Dev"],
        teamSize: "1",
        summary:
          "Lets you craft villager spawn eggs from emeralds and hay bales—handy for survival worlds where you just can't find a village. Pure JSON recipes.",
        links: [
          { label: "View on CurseForge" }
        ]
      },

      fixpotion: {
        status: "Available on CurseForge",
        roles: ["Solo Dev", "Quality of Life"],
        teamSize: "1",
        summary:
          "Allows potions to stack up to 16 per slot (configurable). Works with both vanilla potions and modded ones.",
        challenges: [
          "**Simple Idea, Tricky Edge Case:** Minecraft assumes each potion slot holds 1 bottle and swaps it for an empty glass bottle when drunk. With a stack of 16, it didn't know how to handle the remaining 15. I hooked the drink event to decrement the stack properly and return the right number of empty bottles."
        ],
        links: [
          { label: "View on CurseForge" }
        ]
      },

      hogpig: {
        status: "Available on CurseForge",
        roles: ["Solo Dev"],
        teamSize: "1",
        summary:
          "Lets Piglins and Hoglins spawn and stay in the Overworld without zombifying. They only spawn rarely at night (1–2 at a time).",
        challenges: [
          "**Piglins Still Zombified:** A mismatched Mod ID in a sub-file stopped Forge from loading that part of the code. Fixing the ID solved it, and I added data tags as an extra safeguard.",
          "**Config File Ignored:** I created a single folder with dots in its name instead of nested directories. Reorganizing the folder structure fixed it.",
          "**Too Many Spawns, Even During Daytime:** Lowered spawn rates to 1–2 at a time and added a check to block daytime spawning."
        ],
        links: [
          { label: "View on CurseForge" }
        ]
      },

      neonsword: {
        status: "Available on CurseForge",
        roles: ["Solo Dev", "Epic Fight Add-on"],
        teamSize: "1",
        summary:
          "Brightens sword swing trails in Epic Fight by calculating where the trail should emit based on each sword's hitbox.",
        challenges: [
          "**Off Colors:** The glow colors came out slightly shifted from what I configured, so I had to tweak them until they looked right."
        ],
        links: [
          { label: "View on CurseForge" }
        ]
      },

      offlineavatar: {
        status: "Available on CurseForge",
        roles: ["Solo Dev", "Multiplayer"],
        teamSize: "1",
        summary:
          "When you log out, a sleeping body stays behind carrying your inventory. If someone kills it, your items drop—friends can guard you, or loot you.",
        challenges: [
          "**Item Dupe Bug:** If someone was looting the body right as the owner logged back in, the entity disappeared while the looting UI stayed open, allowing item duping. Fixed by closing the UI immediately when the body vanishes or if the looter moves more than 8 blocks away.",
          "**Suffocating in Walls:** The lying pose shrank the hitbox so much it was hard to click, but expanding it made the body clip into nearby blocks and take suffocation damage. Locked a stable hitbox size and disabled wall suffocation damage for the clone.",
          "**Lost Items From Oversized Inventory:** The avatar originally had 54 slots while real players only have 36, so extra stored items vanished on relog. Trimmed it to 36 slots and kept armor on the real player.",
          "**Client Crash on Render:** The server spawned the body fine, but clients didn't know how to draw it. Wrote a Custom Renderer using the player's own model and skin."
        ],
        links: [
          { label: "View on CurseForge" }
        ]
      },

      "ai-game": {
        title: "Game AI: Tank Brawler",
        status: "Submitted · Scored 18/20",
        event: "802255 Artificial Intelligence for Games · ICT, Silpakorn University",
        roles: ["AI Programmer", "Behavior Tree", "Class Project", "18/20 Score"],
        teamSize: "Solo + Team of 3",
        summary:
          "A course project for Artificial Intelligence for Games. I built a fist-fighting tank AI controlled with Behavior Trees in UE5.4. For the team part, I built the Blackboard and messaging system so 3 AI teammates could track each other and coordinate who attacks.",
        synopsis:
          "Each team member built one AI character, then combined all 3 to fight together as a squad. Mine was a straightforward tank—rush in and punch. The video shows my solo portion.",
        whatIDid: [
          "Solo: Built the entire tank AI—chasing targets, scoring attacks, and choosing moves.",
          "Added 4 attack tiers: Light, Medium, Heavy, and Ultimate.",
          "Wrote the Ultimate system myself; downloaded the hammer model and textured it myself.",
          "Team: Built the Blackboard and communication layer shared by all 3 AI characters."
        ],
        highlights: [
          "**Utility Scoring for Attack Priority:** Combines Stamina, HP, and distance to target into a score—the highest-scoring AI steps in to attack.",
          "**Stamina-Based Move Selection:** Checks remaining Stamina before picking between Light, Medium, Heavy, or Ultimate attacks.",
          "**Teammate Awareness:** On start, each AI caches its teammates and maintains spacing so they don't bunch up."
        ],
        challenges: [
          "Ran into plenty of bugs: AIs failing to check each other's state, messy shared data, and broken Behavior Tree calculations.",
          "Worked through the Blueprints one node at a time over about a month until it behaved reliably."
        ],
        takeaways:
          "Scored 18/20. The professor liked it and pointed out a few weak spots. More importantly, I got much faster with Blueprints and actually learned how to use Behavior Trees properly—which lines up with the AI/NPC work I want to do next.",
        media: {
          youtubeCaption: "Solo portion: fist-fighting tank AI driven by a Behavior Tree",
          gallery: [
            {
              label: "Gameplay",
              badge: "AI DEMO",
              caption: "Solo portion: fist-fighting tank AI"
            }
          ]
        }
      }
    },

    skills: {
      Strongest: [
        "Roblox Studio · Lua (since middle school)",
        "Unreal Engine 5 · Blueprint",
        "Unity · C#",
        "Java"
      ],
      "Working Knowledge": [
        "Godot",
        "Ren'Py",
        "GameMaker",
        "C++",
        "Python"
      ],
      Tools: [
        "Autodesk Maya",
        "Git / GitHub",
        "Rojo",
        "Linux (Pop!_OS)"
      ]
    },

    awards: [
      {
        date: "2026",
        title: "Popular Vote #1 — \"So Good, Please Finish It\"",
        text: "XOII (Dorm 2) · ICTJam 2026 (48-Hour Game Jam · Internal ICT Faculty Event, Silpakorn University), with faculty support to develop it for Steam."
      }
    ]
  };

  /**
   * Merge base PORTFOLIO_DATA with English overlay when lang === "en".
   * Preserves all non-translatable assets (image paths, YouTube IDs, URLs, stats).
   */
  window.getLocalizedPortfolioData = function (lang) {
    const base = window.PORTFOLIO_DATA;
    if (!base) return null;
    if (lang !== "en" || !window.PORTFOLIO_DATA_EN) return base;

    const en = window.PORTFOLIO_DATA_EN;
    const baseProfile = base.profile || {};
    const enProfile = en.profile || {};

    const mergedProfile = Object.assign({}, baseProfile, enProfile, {
      availability: Object.assign({}, baseProfile.availability, enProfile.availability),
      education: Object.assign({}, baseProfile.education, enProfile.education),
      socials: Object.assign({}, baseProfile.socials)
    });

    const mergedCategories = {};
    Object.keys(base.categories || {}).forEach((k) => {
      mergedCategories[k] = Object.assign(
        {},
        base.categories[k],
        (en.categories && en.categories[k]) || {}
      );
    });

    const mergedProjects = (base.projects || []).map((proj) => {
      const ov = en.projects && en.projects[proj.id];
      if (!ov) return proj;

      const merged = Object.assign({}, proj, ov);

      if (proj.media || ov.media) {
        const bm = proj.media || {};
        const om = ov.media || {};
        merged.media = Object.assign({}, bm, om);
        if (Array.isArray(bm.gallery)) {
          merged.media.gallery = bm.gallery.map((item, idx) =>
            Object.assign({}, item, (om.gallery && om.gallery[idx]) || {})
          );
        }
      }

      if (Array.isArray(proj.technicalMedia)) {
        merged.technicalMedia = proj.technicalMedia.map((item, idx) =>
          Object.assign({}, item, (ov.technicalMedia && ov.technicalMedia[idx]) || {})
        );
      }

      if (Array.isArray(proj.links)) {
        merged.links = proj.links.map((item, idx) =>
          Object.assign({}, item, (ov.links && ov.links[idx]) || {})
        );
      }

      return merged;
    });

    return Object.assign({}, base, {
      profile: mergedProfile,
      categories: mergedCategories,
      projects: mergedProjects,
      skills: en.skills || base.skills,
      awards: en.awards || base.awards
    });
  };
})();
