/**
 * Portfolio content data — single source of truth.
 * Edit values here to update projects, links, skills, awards, and profile info.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: { en: "Weerapat Loungthong", th: "วีรภัทร เหลืองทอง" },
    nickname: "Save (เซฟ)",
    alias: "Josave / nloobneon",
    role: "Game Programmer",
    roleTag: "Game Programmer Intern",
    intro: ["TODO_INTRO_LINE_1", "TODO_INTRO_LINE_2"],
    // ประโยคแนะนำตัวสั้น ๆ บนหน้าแรก (ใช้เมื่อ intro ยังเป็น TODO) — ใส่ **คำ** เพื่อทำตัวหนา
    pitch: "นักพัฒนาเกมสาย Gameplay & Systems ที่ลงมือทำเองตั้งแต่ระบบ AI, Multiplayer จนถึงม็อดที่มีผู้เล่นจริง — เจ้าของผลงาน **XOII (หอ 2)** เกมสยองขวัญที่ทำคนเดียวใน 48 ชั่วโมงและ**คว้าชนะเลิศอันดับ 1**",
    avatar: "",                       // ยังไม่มีรูป → ระบบใช้กรอบ placeholder แทน
    availability: {
      status: "Seeking Internship",
      statusTh: "กำลังหาที่ฝึกงาน",
      period: "TODO_INTERNSHIP_PERIOD", // เช่น "Apr–Jul 2027"
      type: "General Internship · min. 320 hours",
      typeTh: "ฝึกงานทั่วไป ขั้นต่ำ 320 ชั่วโมง",
      workMode: ["Onsite", "Hybrid", "Remote"],
      location: "Thailand · Flexible"   // ยังไม่ระบุเมือง ระหว่างย้ายวิทยาเขต
    },
    education: {
      university: "Silpakorn University",
      universityTh: "มหาวิทยาลัยศิลปากร",
      faculty: "TODO_FACULTY",
      major: "Digital Technology for Design (Game Design)",
      majorTh: "เทคโนโลยีดิจิทัลเพื่อการออกแบบ (การออกแบบเกม)",
      year: "3rd Year",
      expectedGraduation: "TODO_GRAD_YEAR", // น่าจะเป็น 2028 ตรวจอีกครั้ง
      gpa: "",
      relevantCourses: []
    },
    languages: [
      { name: "Thai", level: "Native" },
      { name: "English", level: "TODO_ENGLISH_LEVEL" }
    ],
    philosophy: "TODO_PHILOSOPHY",
    favoriteGames: [],
    resume: "assets/docs/weerapat-loungthong-resume.pdf",
    email: "TODO_EMAIL",
    socials: {
      github: "https://github.com/NoobNeonYT",
      youtube: "https://www.youtube.com/@NoobNeonYt",
      itchio: "https://nloobneon.itch.io/",
      curseforge: "https://www.curseforge.com/members/nloobneon_th/projects",
      steam: "",                       // จะมีเดือน ก.พ. 2027 เว้นว่างไว้ก่อน ปุ่มจะไม่แสดง
      modrinth: "",
      linkedin: "",
      discord: "save4774"
    }
  },

  categories: {
    unreal: {
      title: "Unreal Engine",
      desc: "งานหลัก — Horror, AI Systems, Multiplayer Prototypes"
    },
    minecraft: {
      title: "Minecraft Mods",
      desc: "Live Product ที่มีผู้เล่นจริง — Modpack, Java Mods, Server Ops"
    },
    unity: {
      title: "Unity & Tools",
      desc: "ความยืดหยุ่นข้ามเอนจินและภาษา"
    }
  },

  projects: [
    {
      id: "xo2",
      category: "unreal",
      featured: true,
      flagship: true,
      flagshipLabel: "FLAGSHIP PROJECT #1 · โปรเจกต์ที่ภูมิใจที่สุด",
      priority: "high",
      title: "XOII (หอ 2)",
      year: "2026",
      status: "In Development for Steam",
      roles: ["Solo Dev", "1st Place Winner", "48h Game Jam", "Coming to Steam"],
      tech: ["Unreal Engine", "Horror Engine", "Unreal Engine Asset Store (Fab)"],
      teamSize: "1 (Solo Developer 100%)",
      award: "1st Place · ของโคตรดีทำต่อเถอะ",
      awardFull: "ชนะเลิศอันดับ 1 รางวัลใหญ่ สาขา \"ของโคตรดีทำต่อเถอะ\"",
      summary: "เกมสยองขวัญที่พัฒนาคนเดียวทั้งหมด 100% ภายใน 48 ชั่วโมง คว้ารางวัลชนะเลิศอันดับ 1 สาขาใหญ่ \"ของโคตรดีทำต่อเถอะ\" และกำลังยกเครื่องใหม่เพื่อวางจำหน่ายบน Steam",
      storyPhases: [
        {
          kicker: "ส่วนที่ 1 · จุดเริ่มต้น",
          title: "48-Hour Game Jam Prototype",
          points: [
            "พัฒนาขึ้นด้วยตัวคนเดียวทั้งหมด 100% ภายในเวลา 48 ชั่วโมง",
            "สร้างบน Unreal Engine ร่วมกับระบบพื้นฐานจาก Horror Engine และ Asset/3D Models บางส่วนจาก Unreal Engine Asset Store (Fab)",
            "คว้ารางวัลชนะเลิศอันดับ 1 รางวัลใหญ่ สาขา \"ของโคตรดีทำต่อเถอะ\" จากผลโหวตในงานแจม"
          ]
        },
        {
          kicker: "ส่วนที่ 2 · ก้าวต่อไป",
          title: "Steam Full Release — Major Rework",
          points: [
            "จากกระแสตอบรับในงานแจม ปัจจุบันกำลังพัฒนาต่อเพื่อวางจำหน่ายบน Steam",
            "ไม่ได้แค่นำตัว Game Jam มาขยายต่อตรง ๆ แต่กำลังยกเครื่องโครงสร้างใหม่หลายส่วน (Major Rework)",
            "ปรับปรุงทั้งการออกแบบเกมเพลย์หลัก โครงสร้างด่าน และเนื้อเรื่องใหม่ เพื่อให้สมบูรณ์ในระดับเกมวางจำหน่ายจริง"
          ]
        }
      ],
      highlights: [
        "Solo Developer 100% — ออกแบบ ระบบเกมเพลย์ ด่าน และการนำเสนอครบวงจร",
        "48-Hour Prototype สู่ Major Rework สำหรับเวอร์ชันวางจำหน่ายบน Steam",
        "ชนะเลิศอันดับ 1 รางวัลใหญ่ สาขา \"ของโคตรดีทำต่อเถอะ\" จากผลโหวต"
      ],
      media: {
        youtubeId: "-Sa64yMsRIU",
        youtubeCaption: "Gameplay — เวอร์ชัน Game Jam 48 ชั่วโมง",
        shortsId: "5vBscg22vjI",
        shortsCaption: "Winning Moment — บรรยากาศตอนประกาศรางวัลอันดับ 1 (ถ่ายโดยเพื่อน)",
        image: "assets/img/projects/xo2.webp"
      },
      links: [
        { label: "ดูผลโหวต Game Jam", url: "https://zardokar.github.io/ICTJam2026Vote/" }
      ]
    },
    {
      id: "boss-fight",
      category: "unreal",
      featured: true,
      priority: "high",
      title: "3-AI Co-op Boss Fight",
      year: "TODO_YEAR",
      status: "Technical Showcase",
      roles: ["Game Programmer"],
      tech: ["Unreal Engine", "Behavior Tree", "Blueprint"],
      teamSize: 1,
      summary: "ระบบ AI 3 ตัวที่ประสานงานกันสู้บอส พร้อมระบบสลับ Commander แบบ Token-based",
      highlights: [
        "Token-based commander handoff between 3 AI agents",
        "Coordinated attack roles to prevent ability overlap",
        "Gameplay clip shown side-by-side with live AI debug view"
      ],
      media: {
        youtubeId: "TODO_YOUTUBE_ID",
        image: "assets/img/projects/boss-fight.webp"
      },
      links: [
        { label: "Source / Breakdown", url: "TODO_URL" }
      ]
    },
    {
      id: "this-order",
      category: "unreal",
      priority: "normal",
      title: "THIS ORDER",
      year: "TODO_YEAR",
      status: "System Prototype",
      roles: ["Systems Designer", "Game Programmer"],
      tech: ["Unreal Engine", "Blueprint"],
      teamSize: "TODO",
      summary: "Prototype แนวสั่งการหน่วยรบและการปิดล้อม (Tactical Squad & Siege)",
      highlights: [
        "Core systems & Blueprint architecture for squad command",
        "Siege-oriented unit orders and state handling"
      ],
      media: {
        youtubeId: "TODO_YOUTUBE_ID",
        image: "assets/img/projects/this-order.webp"
      },
      links: []
    },
    {
      id: "smackdog",
      category: "unreal",
      priority: "normal",
      title: "Smackdog",
      year: "TODO_YEAR",
      status: "Prototype",
      roles: ["Game Programmer", "3D Artist"],
      tech: ["Unreal Engine", "Autodesk Maya", "Multiplayer"],
      teamSize: "TODO",
      summary: "เกมยิงปืนใหญ่ผลัดตา 3D แบบ Multiplayer พร้อมพื้นที่ทำลายได้",
      highlights: [
        "Voxel / destructible terrain system",
        "Self-made character models and rigs in Maya"
      ],
      media: {
        youtubeId: "TODO_YOUTUBE_ID",
        image: "assets/img/projects/smackdog.webp"
      },
      links: []
    },
    {
      id: "case",
      category: "unreal",
      priority: "normal",
      title: "C.A.S.E.",
      year: "TODO_YEAR",
      status: "Prototype",
      roles: ["Game Designer", "Game Programmer"],
      tech: ["Unreal Engine", "Multiplayer", "Blueprint"],
      teamSize: "TODO",
      summary: "เกมล่าผีแบบ Multiplayer ที่ผีแต่ละตัวมีบุคลิกต่างกันตามหลัก MBTI",
      highlights: [
        "16 ghost classes driven by MBTI-based behavior profiles",
        "Detection equipment system for evidence gathering"
      ],
      media: {
        youtubeId: "TODO_YOUTUBE_ID",
        image: "assets/img/projects/case.webp"
      },
      links: []
    },
    {
      id: "apocalypse-outbreak",
      category: "minecraft",
      featured: true,
      priority: "high",
      title: "Apocalypse Outbreak",
      year: "TODO_YEAR",
      status: "Live — Public Modpack",
      roles: ["Modpack Developer", "Live Ops"],
      tech: ["Minecraft", "CurseForge", "Modrinth", "Server Pack"],
      teamSize: 1,
      summary: "Modpack แนว Zombie Apocalypse พร้อม Dedicated Server Pack เผยแพร่บน CurseForge และ Modrinth",
      highlights: [
        "Curated + balanced modpack with custom in-house mods",
        "Dedicated ServerPack release pipeline",
        "Ongoing updates based on player feedback"
      ],
      stats: {
        downloads: "TODO_DOWNLOADS",
        platforms: ["CurseForge", "Modrinth"],
        modrinthSlug: "TODO_MODRINTH_SLUG"
      },
      media: {
        youtubeId: "TODO_YOUTUBE_ID",
        image: "assets/img/projects/apocalypse-outbreak.webp"
      },
      links: [
        { label: "CurseForge", url: "TODO_CURSEFORGE_URL" },
        { label: "Modrinth", url: "TODO_MODRINTH_URL" }
      ]
    },
    {
      id: "custom-mods",
      category: "minecraft",
      priority: "normal",
      title: "Custom Java Mods",
      year: "TODO_YEAR",
      status: "Live",
      roles: ["Java Mod Developer"],
      tech: ["Java", "Forge 1.20.1", "NeoForge 1.21.1"],
      teamSize: 1,
      summary: "ม็อดเฉพาะทาง เช่น SimpleHorde, DayTimeControl, Made In Sleep, FarmlandProtection",
      highlights: [
        "Gameplay mods across Forge 1.20.1 and NeoForge 1.21.1",
        "Config-driven design for server admins"
      ],
      stats: {
        downloads: "TODO_DOWNLOADS",
        platforms: ["Modrinth", "GitHub"],
        modrinthSlug: ""
      },
      media: {
        youtubeId: "TODO_YOUTUBE_ID",
        image: "assets/img/projects/custom-mods.webp"
      },
      links: [
        { label: "GitHub", url: "TODO_URL" },
        { label: "Modrinth", url: "TODO_URL" }
      ]
    },
    {
      id: "server-pipeline",
      category: "minecraft",
      priority: "normal",
      title: "Linux Dedicated Server Pipeline",
      year: "TODO_YEAR",
      status: "Production",
      roles: ["Server Ops"],
      tech: ["Linux (Pop!_OS)", "Tunneling", "Shell"],
      teamSize: 1,
      summary: "วางระบบเซิร์ฟเวอร์ Minecraft จริงบน Pop!_OS พร้อม Tunneling ให้ผู้เล่นภายนอกเข้าได้",
      highlights: [
        "Self-hosted dedicated server on Pop!_OS",
        "Tunneling setup for public access without port forwarding"
      ],
      media: {
        youtubeId: "TODO_YOUTUBE_ID",
        image: "assets/img/projects/server-pipeline.webp"
      },
      links: []
    },
    {
      id: "splash-x",
      category: "unity",
      priority: "normal",
      title: "Splash X",
      year: "TODO_YEAR",
      status: "Game",
      roles: ["Game Programmer"],
      tech: ["Unity", "C#", "2D Action Platformer"],
      teamSize: "TODO",
      summary: "เกม 2D Action Platformer พร้อมระบบคอมโบ, Perk และบอสหลายเฟส",
      highlights: [
        "Combo system",
        "Perk progression",
        "Multi-phase boss state machine"
      ],
      media: {
        youtubeId: "TODO_YOUTUBE_ID",
        image: "assets/img/projects/splash-x.webp"
      },
      links: []
    },
    {
      id: "steering-lab",
      category: "unity",
      priority: "normal",
      title: "Steering Behaviors AI Lab",
      year: "TODO_YEAR",
      status: "AI Study",
      roles: ["AI Programmer"],
      tech: ["Unity", "C#"],
      teamSize: 1,
      summary: "ห้องทดลอง Steering Behaviors สำหรับ AI การเคลื่อนที่",
      highlights: [
        "Arrive, Wander, Collision Avoidance implementations",
        "Tunable parameters for live comparison"
      ],
      media: {
        youtubeId: "TODO_YOUTUBE_ID",
        image: "assets/img/projects/steering-lab.webp"
      },
      links: []
    },
    {
      id: "boardgamebot",
      category: "unity",
      priority: "normal",
      title: "BoardGameBot",
      year: "TODO_YEAR",
      status: "In production use",
      roles: ["Tools Developer"],
      tech: ["Python", "discord.py", "Google Sheets API"],
      teamSize: 1,
      summary: "Discord bot จัดการแคมเปญ D&D ที่ร้านบอร์ดเกมใช้งานจริง",
      highlights: [
        "Campaign management commands on Discord",
        "Google Sheets as a live data backend"
      ],
      media: {
        youtubeId: "TODO_YOUTUBE_ID",
        image: "assets/img/projects/boardgamebot.webp"
      },
      links: []
    },
    {
      id: "quiz-engine",
      category: "unity",
      priority: "normal",
      title: "Quiz Engine",
      year: "TODO_YEAR",
      status: "Roblox",
      roles: ["Game Programmer"],
      tech: ["Roblox Studio", "Luau", "Rojo"],
      teamSize: "TODO",
      summary: "ระบบเกมตอบคำถามบน Roblox ที่มีคลังคำถามมากกว่า 12,000 ข้อ",
      highlights: [
        "12,000+ question bank",
        "Fisher-Yates shuffle anti-repeat system",
        "Rojo-based external code workflow"
      ],
      media: {
        youtubeId: "TODO_YOUTUBE_ID",
        image: "assets/img/projects/quiz-engine.webp"
      },
      links: []
    }
  ],

  skills: {
    "Game Engines": [
      "Unreal Engine 5",
      "Unity",
      "Roblox Studio",
      "Minecraft Forge / NeoForge"
    ],
    "Programming": [
      "Blueprint",
      "C#",
      "Java",
      "Python",
      "Luau"
    ],
    "3D & Tools": [
      "Autodesk Maya",
      "Git / GitHub",
      "Rojo",
      "Linux (Pop!_OS)",
      "Google Sheets API"
    ]
  },

  awards: [
    {
      date: "2026",
      title: "ชนะเลิศอันดับ 1 — สาขา \"ของโคตรดีทำต่อเถอะ\"",
      text: "XOII (หอ 2) · ICTJam 2026 (48-Hour Game Jam)"
    },
    {
      date: "Ongoing",
      title: "Game Dev YouTube Channel",
      text: "Devlogs & showcases"
    }
  ]
};
