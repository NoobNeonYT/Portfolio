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
    roleTag: "Game Programmer",
    pitch:
      "ผมเป็นสาย **Game Programmer** ที่ชอบวางระบบเกมให้มันส์และชอบคิดดักทางผู้เล่นล่วงหน้าว่าเขาจะเล่นยังไง (หรือจะปั่นหัวผู้เล่นยังไงดี) — เจ้าของผลงาน **XOII (หอ 2)** เกมสยองขวัญ UE5.8 ที่ลุยเดี่ยวทำคนเดียวใน 48 ชั่วโมงจน**คว้ารางวัลอันดับ 1**",
    bio: [
      "จริงๆ ผมสนใจงานสาย Game Developer โดยรวมนะ แต่ที่เลือกสมัครตำแหน่ง Game Programmer เพราะผมถนัดฝั่งเขียนโค้ดและวางระบบมากกว่า ผมออกแบบเกม (Game Design) เองได้ และเข้าใจเวิร์กโฟลว์ของฝั่ง Artist ดีว่าเขาต้องทำงานยังไง เพียงแต่ไม่ได้ถนัดลงมือปั้นหรือวาดเองเป็นหลัก",
      "เวลาว่างหรือเวลาเบื่อๆ ผมมักจะชอบคิดไอเดียเกมใหม่ๆ ขึ้นมาลองทำ พอได้เริ่มวางระบบเมื่อไหร่ ผมจะชอบคิดดักทางผู้เล่นล่วงหน้าว่าผู้เล่นน่าจะลองทำอะไร แล้วเขียนระบบมารองรับหรือแกล้งคนเล่นกลับ ส่วนตัวผมอินกับการทำระบบ AI / NPC และเกมแนวกองทัพที่ต้องจัดการ Performance หนักๆ เพราะงานที่ง่ายเกินไปมักจะไม่ค่อยท้าทายสำหรับผม",
      "จุดเปลี่ยนที่ทำให้หันมาเอาจริงเอาจังกับอาชีพทำเกม มาจากการที่ผมติดตาม YouTuber สาย Tech ชื่อ Techcast มาตั้งแต่สมัยมัธยม เห็นเขาเริ่มจากหัดทำเกมเล็กๆ ด้วยตัวเองจนขยับไปทำโปรเจกต์ใหญ่ลง Steam ได้ ผมเลยคิดกับตัวเองว่า \"เขาทำได้ ทำไมผมจะทำไม่ได้\" นั่นแหละครับ จุดเริ่มต้นทั้งหมด"
    ],
    avatar: "",
    availability: {
      status: "Seeking Summer Internship",
      statusTh: "กำลังหาที่ฝึกงานภาคฤดูร้อน",
      period: "มีนาคม – เมษายน (ขั้นต่ำ 320 ชั่วโมง)",
      type: "Summer Internship · min. 320 hours",
      typeTh: "ฝึกงานภาคฤดูร้อน · ขั้นต่ำ 320 ชั่วโมง ",
      workMode: ["Onsite", "Hybrid", "Remote"],
      location: "ไปได้ทุกจังหวัด (พร้อมย้ายที่อยู่) · สะดวกเป็นพิเศษในกรุงเทพฯ และปริมณฑลโซนเมืองทองธานี (ปี 4 จะย้ายไปอยู่แถวนั้น)"
    },
    education: {
      university: "Silpakorn University",
      universityTh: "มหาวิทยาลัยศิลปากร",
      faculty: "คณะเทคโนโลยีสารสนเทศและการสื่อสาร (ICT)",
      major: "Digital Technology for Design (Game Design)",
      majorTh: "สาขาเทคโนโลยีดิจิทัลเพื่อการออกแบบ (การออกแบบเกม)",
      year: "ชั้นปีที่ 3",
      expectedGraduation: "2028",
      gpa: null, // รอเกรดเทอมนี้ — ห้ามแสดงบนหน้าเว็บเมื่อเป็น null
      relevantCourses: []
    },
    languages: [
      { name: "ไทย", level: "เจ้าของภาษา (Native)" },
      { name: "English", level: "อ่าน Document / Tutorial ได้ดี · สื่อสารพื้นฐานพอคุยและฟังเข้าใจได้ (เคยคุยกับชาวต่างชาติจริงบ้าง)" }
    ],
    philosophy: "ถ้ามัวแต่รอทีมครบคงไม่ได้เริ่มสักที — บางโปรเจกต์เลยเลือกที่จะลุยเดี่ยวก่อน แล้วค่อยเรียนรู้จากคนที่เก่งกว่าในสนามจริง",
    favoriteGames: [],
    enginesHighlight: ["Unreal Engine 5", "Roblox Studio", "Unity"],
    resume: "", // เมื่อพร้อมใส่ไฟล์ ให้วางไว้ที่ assets/docs/weerapat-loungthong-resume.pdf แล้วกรอก path ตรงนี้
    email: "chalalaija123@gmail.com",
    socials: {
      github: "https://github.com/NoobNeonYT",
      youtube: "https://www.youtube.com/@NoobNeonYt",
      itchio: "https://nloobneon.itch.io/",
      curseforge: "https://www.curseforge.com/members/nloobneon_th/projects",
      steam: "",
      modrinth: "",
      discord: "save4774"
    }
  },

  categories: {
    unreal: {
      title: "Unreal Engine",
      desc: "โปรเจกต์ที่ทำจริง — เน้นวางระบบ Gameplay, Trigger และบรรยากาศ"
    },
    minecraft: {
      title: "Minecraft Mods",
      desc: "ม็อด Minecraft 1.20.1 Forge ที่ผมทำคนเดียวทุกตัว ยอดโหลดรวมกันกว่า 25,000 ครั้ง"
    },
    unity: {
      title: "Unity",
      desc: "งานที่ทำด้วย Unity และ C#"
    }
  },

  

  projects: [
    {
      id: "xo2",
      category: "unreal",
      tier: "flagship",
      featured: true,
      featuredOrder: 1,
      flagship: true,
      flagshipLabel: "FLAGSHIP PROJECT #1 · ชิ้นโบแดงที่ภูมิใจที่สุด",
      priority: "high",
      title: "XOII (หอ 2)",
      year: "2026",
      status: "In Development for Steam (เป้าต้นปี 2027)",
      event: "Game Jam ปีที่ 2 คณะ ICT มหาวิทยาลัยศิลปากร · ธีม: Parallel · ระยะเวลา: 48 ชั่วโมง",
      roles: ["Solo Developer", "1st Place Winner", "48h Game Jam", "Steam Rework"],
      tech: ["Unreal Engine 5.8", "Blueprint", "Horror Engine", "Autodesk Maya", "Windows"],
      teamSize: "Solo Developer (ทำคนเดียวทั้งโปรเจกต์)",
      soloContext:
        "ตอนนั้นรุ่นน้องยังไม่ได้เรียน UE5 ส่วนเพื่อนกับรุ่นพี่ก็ใช้กันจนเอียนแล้วเลยอยากทำอะไรชิลๆ มากกว่า แต่ผมตั้งใจแน่วแน่ว่าจะใช้ UE5 ให้ได้ (\"Techcast ทำได้ ทำไมผมจะทำไม่ได้\") เลยตัดสินใจลุยเดี่ยวตั้งแต่ต้นจนจบภายใน 48 ชั่วโมง",
      award: "1st Place · ของโคตรดีทำต่อเถอะ",
      awardFull:
        "คว้ารางวัลใหญ่ อันดับ 1 สาขา \"ของโคตรดีทำต่อเถอะ\" (จากการโหวต 4 สาขาในงาน: มันโดนเส้น, หน้าตาดีนะเนี่ย, ของโคตรดีทำต่อเถอะ และฝั่งแอนิเมชัน) พร้อมได้รับสิทธิ์การสนับสนุนจากคณะเพื่อพัฒนาต่อยอดลง Steam",
      summary:
        "เกมสยองขวัญ First-Person สไตล์ Chilla's Art (ค่ายเกมผีไอดอลของผม) ที่เน้นการบิ้วบรรยากาศและการเล่าเรื่อง — ทำคนเดียวทั้งเกมภายใน 48 ชั่วโมง",
      synopsis:
        "ตัวเอกติดอยู่ในห้องหอพัก (หอ 2) แล้วต้องเจอกับเรื่องประหลาดตอนพยายามเดินออกจากหอ ทั้งทางเดินและทุกอย่างรอบตัวค่อยๆ ผิดเพี้ยนไปหมด วิทยุในห้องแรกจะเล่าข่าวอุบัติเหตุรถบรรทุก 2 คันขนาบข้างอัดรถเก๋งจนบี้ ส่งผลให้คนในละแวกนั้นต้องเจอกับเรื่องหลอนทุกครั้งที่อยู่ท่ามกลางสิ่งที่ \"ขนาบข้างขนานกันสองฝั่ง\" — ซึ่งเป็นที่มาของการตีความโจทย์ Parallel ในแบบของผม",
      whatIDid: [
        "ออกแบบเนื้อเรื่องและออกแบบด่าน (Narrative & Level Design) เองทั้งหมด",
        "พากย์เสียงเอง และวางระบบเสียงประกอบเพื่อคุมจังหวะความกดดัน",
        "เขียนระบบ Gameplay ทั้งหมดใน Blueprint: ระบบมุดและจั๊มสแกร์, ระบบสวิตช์และเงื่อนไขเปิดด่าน, ระบบ Trigger ต่างๆ และระบบเปลี่ยนสภาพห้องหลังทำภารกิจ",
        "ปั้นโมเดลตัวละครบางตัว, ทำ UV และอนิเมชันเบื้องต้นที่ไม่ซับซ้อนใน Autodesk Maya รวมถึงคัดเลือกและดัดแปลง Asset สำเร็จรูปให้ทันเวลา 48 ชม."
      ],
      highlights: [
        "Dynamic Room Transformation: เมื่อผู้เล่นกรอกรหัสผ่านถูกต้อง ระบบจะซ่อน (Hide/Disable) โครงสร้างและพร็อพชุดเก่า แล้วเปิดแสดง (Show/Enable) ชุดใหม่ขึ้นมาแทนที่ในพื้นที่เดิม เพื่อเปลี่ยนหน้าตาห้องแบบทันที",
        "Claustrophobic Crawl & Camera-Lock Jumpscare: เมื่อเดินเข้า Trigger มุดที่แคบ ระบบจะย่อขนาด Capsule ของตัวละครลง พร้อมล็อกขอบเขตมุมกล้องไม่ให้หันหลังกลับได้เพื่อสร้างความอึดอัด จากนั้นเมื่อถึงจุดกลางทางจะมี Trigger สั่งเล่น Jumpscare พร้อมดึงมุมกล้องผู้เล่นเข้าไปเล็กน้อย",
        "Custom Blueprint Triggers on Horror Engine: ต่อยอดจากพื้นฐานโครงสร้างของ Horror Engine ที่ศึกษามาก่อนหน้า ร่วมกับเขียนระบบ Trigger และลำดับเหตุการณ์เฉพาะของเกมขึ้นมาเองใน Blueprint"
      ],
      challenges: null, // พื้นฐานแน่นและไม่เจอบั๊กใหญ่ระหว่างทำ จึงตัดหัวข้อนี้ออก
      steamPlan:
        "กำลังนำไปพัฒนาต่อยอดเพื่อวางขายบน Steam (เป้าช่วงต้นปี 2027) โดยจะลดการพึ่งพาระบบของ Horror Engine ให้เหลือน้อยที่สุด แล้วเขียนระบบของตัวเองขึ้นมาทดแทนทั้งหมด",
      takeaways:
        "แม้จะลุยงานคนเดียวจนจบได้ แต่การได้คุยกับรุ่นพี่ที่จบไปแล้วและเห็นไอเดียของทีมอื่นในงาน ทำให้ผมรู้ตัวเลยว่าเรายังอ่อนต่อโลกมาก ยังมีไอเดียและเทคนิคอีกมหาศาลที่ยังไปไม่ถึง ซึ่งมันกลายเป็นแรงผลักดันให้ผมพัฒนาตัวเองต่อไปได้อีกไม่รู้จบ",
      storyPhases: [
        {
          kicker: "ส่วนที่ 1 · 48h Game Jam",
          title: "Solo Prototype บน Unreal Engine 5.8",
          points: [
            "ลุยเดี่ยว 100% ในโจทย์ Parallel ตีความเป็นเหตุการณ์หลอนเมื่ออยู่ท่ามกลางสิ่งที่ขนาบข้างขนานกัน",
            "ทำตั้งแต่เนื้อเรื่อง, Level Design, พากย์เสียง, ปั้นโมเดล/UV/อนิเมชันเบื้องต้นใน Maya ไปจนถึงระบบ Blueprint ทั้งหมด",
            "คว้ารางวัลใหญ่ อันดับ 1 สาขา \"ของโคตรดีทำต่อเถอะ\" จากผลโหวตในงาน"
          ]
        },
        {
          kicker: "ส่วนที่ 2 · ก้าวต่อไป",
          title: "Steam Rework (เป้าช่วงต้นปี 2027)",
          points: [
            "ได้รับสิทธิ์การสนับสนุนจากคณะ ICT เพื่อพัฒนาต่อยอดวางขายบน Steam",
            "วางแผนลดการพึ่งพาระบบของ Horror Engine ให้เหลือน้อยที่สุด แล้วเขียนระบบเฉพาะของเกมขึ้นมาทดแทนเอง",
            "ยกเครื่องโครงสร้างด่านและเนื้อเรื่องให้สมบูรณ์พร้อมสำหรับผู้เล่นจริง"
          ]
        }
      ],
      media: {
        youtubeId: "-Sa64yMsRIU",
        youtubeCaption: "Gameplay — เวอร์ชัน Game Jam 48 ชั่วโมง (คลิปเต็ม 7 นาที เริ่มเกมจนจบเกม)",
        shortsId: "5vBscg22vjI",
        shortsCaption: "Winning Moment — บรรยากาศตอนประกาศรางวัลอันดับ 1 (ถ่ายโดยเพื่อน)",
        image: "assets/img/projects/xo2.png",
        gallery: [
          {
            type: "youtube",
            youtubeId: "-Sa64yMsRIU",
            label: "Gameplay 7 นาที",
            badge: "GAMEPLAY",
            caption: "Gameplay — เวอร์ชัน Game Jam 48 ชั่วโมง (คลิปเต็ม 7 นาที เริ่มเกมจนจบเกม)"
          },
          {
            type: "youtube",
            youtubeId: "5vBscg22vjI",
            label: "Winning Moment",
            badge: "SHORTS",
            isVertical: true,
            caption: "Winning Moment — บรรยากาศตอนประกาศรางวัลอันดับ 1 (ถ่ายโดยเพื่อน)"
          }
        ]
      },
      links: [
        { label: "เล่นบน itch.io", url: "https://nloobneon.itch.io/xoii" },
        { label: "ดูผลโหวต Game Jam", url: "https://zardokar.github.io/ICTJam2026Vote/" }
      ]
    },

//-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------

    {
      id: "splashx",
      category: "unity",
      tier: "pinned",
      featured: true,
      featuredOrder: 2,
      flagship: false,
      pinnedLabel: "PINNED PROJECT · โปรเจกต์ปักหมุด",
      priority: "normal",
      title: "SplashX",
      year: "2025",
      status: "ทำเสร็จแล้ว",
      event: "โปรเจกต์วิชาออกแบบเกม 2D · โจทย์: 2D Side-Scrolling Platformer · ระยะเวลา: ประมาณ 3 เดือน",
      roles: ["Lead Programmer", "Project Manager", "Gameplay Designer", "Team of 5"],
      tech: ["Unity", "C#", "PC"],
      teamSize: "5 คน",
      summary: "เกมแอ็กชัน 2D ที่ผู้เล่นรับบทเคียว ต้องฝ่ากรุงเทพฯ ในอนาคตเพื่อกู้โลกจากหุ่นยนต์ที่กำลังจะทำลายทุกอย่าง ได้แรงบันดาลใจจาก Metal Slug แต่ผมอยากให้เน้นการต่อสู้ระยะประชิด",
      synopsis: "กรุงเทพฯ ในอนาคตถูกหุ่นยนต์บุก ผู้เล่นรับบทเคียว ต้องฝ่าด่านไปจนถึงตัวการเพื่อกู้โลก ตัวเกมเน้นสีสันฉูดฉาดและตัวละครที่ดูโดดเด่น",
      whatIDid: [
        "เขียนโปรแกรมฝั่งเกมเพลย์: ระบบต่อสู้, Movement, ฟิสิกส์ของเกม, ระบบคัตซีน",
        "ทำระบบ AI ศัตรูทุกแบบและระบบบอสทั้ง 2 ตัว",
        "เป็น Project Manager ออกแบบ Core Loop และหาทางรวมไอเดียของเพื่อนในทีมให้อยู่ในเกมเดียวกันได้",
        "รับงานระบบเสียงมาทำเพิ่มในช่วงท้าย เพื่อให้เกมเสร็จทันส่ง",
        "ทุกอย่างในเกมทีมทำเองหมด ไม่ได้ใช้ Asset สำเร็จรูป ฝั่งภาพทำงานร่วมกับเพื่อนสาย Art"
      ],
      highlights: [
        "**ระบบต่อสู้:** เป็นเกมแนวนี้เกมแรกของผม แต่ใส่ท่าไปเยอะ มีคอมโบที่ใช้หลายปุ่ม, การโจมตีระยะไกล และคอมโบกลางอากาศ แล้วยังมีท่าไม้ตาย 3 แบบ คือ Berserker, Vampire และ Time Control",
        "**AI ศัตรูหลายแบบ:** ศัตรูบินมีทั้งตัวที่ตีใกล้และยิงไกล บางตัวโผล่มาเป็น Event เพื่อก่อกวน ส่วนศัตรูภาคพื้นก็แบ่งหน้าที่ต่างกัน มีตัวตีประชิดที่เลือดเยอะ, ตัวยิงกระสุนติดตาม, ตัวยิงกระสุนตรง และตัวยิงเลเซอร์ไปข้างหน้า",
        "**บอส 2 ตัว:** บอสตัวแรกเป็นธีมคาสิโน มือซ้ายกับมือขวาโจมตีแยกกัน มีทั้งท่าแนวตั้งและแนวนอน ส่วนบอสตัวที่สองมีหลายเฟส และจะเพิ่มลูกเล่นใหม่ทุกครั้งที่เปลี่ยนเฟส"
      ],
      challenges: [
        "นี่เป็นงานกลุ่มครั้งแรกของผม ตอนเริ่มผมไม่ได้วางรากฐานของระบบไว้ก่อน นึกอยากทำอะไรก็ทำเลย",
        "ผลคือหลายส่วนไม่เข้ากัน ทั้งการควบคุมกับการโจมตีที่ออกมาแปลกๆ, AI ที่ทำงานพิลึก, ระบบด่านที่ไม่มีโครงสร้างร่วมกัน และเสียงตัวละครที่ไม่ไปทางเดียวกัน",
        "สุดท้ายต้องไล่เช็กทีละส่วนว่าผิดตรงไหน แล้วค่อยๆ แก้จนเกมเล่นได้ครบทุกระบบ"
      ],
      takeaways: "งานนี้สอนผมว่าการวางแผนก่อนลงมือสำคัญกว่าที่คิด ตอนนี้ก่อนเริ่มเขียนระบบไหน ผมจะคิดก่อนว่าอะไรพังได้บ้าง ทั้งเรื่องที่พอเดาได้และเรื่องที่ไม่คาดคิด ส่วนเรื่องโค้ด การไล่แก้บั๊กทั้งโปรเจกต์ทำให้ผมมองปัญหาเป็นระบบขึ้น และรู้ว่าต้องเขียนยังไงให้บั๊กเกิดน้อยตั้งแต่แรก การเป็น PM ครั้งแรกก็ทำให้ผมเข้าใจว่า การทำงานเป็นทีมไม่ได้จบแค่แบ่งงานเสร็จ ต้องคอยดูด้วยว่าแต่ละส่วนเดินไปถึงไหนแล้ว",
      media: {
        youtubeId: "Fdgym5LvXF0",
        youtubeCaption: "ตัวอย่างเกม (Trailer)",
        image: "assets/img/projects/splashx.png",
        gallery: [
          {
            type: "youtube",
            youtubeId: "Fdgym5LvXF0",
            label: "Trailer",
            badge: "TRAILER",
            caption: "ตัวอย่างเกม (Trailer)"
          }
        ]
      },
      links: [
        { label: "ดูโค้ดบน GitHub", url: "https://github.com/NoobNeonYT/SplashX" }
      ]
    },

//-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------

    {
      id: "mypet",
      category: "unity",
      tier: "pinned",
      featured: true,
      featuredOrder: 3,
      flagship: false,
      pinnedLabel: "PINNED PROJECT · โปรเจกต์ปักหมุด",
      priority: "normal",
      title: "my PET is A VERY VERY normal pet",
      year: "2025",
      status: "ทำเสร็จแล้ว",
      event: "ICT Game Jam ครั้งที่ 1 (คณะ ICT ศิลปากร) · ระยะเวลา 48 ชั่วโมง",
      roles: ["Gameplay Programmer", "48h Game Jam", "Team of 8"],
      tech: ["Unity", "C#", "Windows", "Web (itch.io)"],
      teamSize: "8 คน",
      summary: "เกมเลี้ยงสัตว์ที่ให้เราป้อนอาหารแล้วลุ้นว่ามันจะวิวัฒนาการไปได้ไกลแค่ไหน และจะกลายเป็นตัวอะไรบ้าง ทำกันเป็นทีม 8 คนภายใน 48 ชั่วโมงที่ ICT Game Jam ครั้งที่ 1",
      synopsis: "ไอเดียมาจาก Homegrown Pet ตอนนั้นผมได้ทำกับรุ่นน้องหลายคนที่ชอบวาดรูป พวกเขาอยากวาดตัวละครกันสนุกๆ เกมเลยออกมาแบบระบบไม่เยอะแต่เน้นงานอาร์ต",
      whatIDid: [
        "เขียนระบบ Game Loop ตั้งแต่เริ่มเกมจนจบ",
        "ทำระบบวิวัฒนาการ ซึ่งกำหนดว่าให้อาหารแล้วสัตว์เลี้ยงจะโตเป็นร่างไหน และแตกสายออกไปเป็นตัวอะไรได้บ้าง",
        "ทำระบบสุ่มอาหาร ตัวนับเวลา และเงื่อนไขจบเกม",
        "งานอาร์ตตัวละครเป็นฝีมือรุ่นน้องในทีม ผมดูแลฝั่งระบบ"
      ],
      highlights: [
        "**วิวัฒนาการแบบแตกสาย:** อาหารแต่ละชนิดส่งผลต่อการโตในแต่ละขั้นไม่เหมือนกัน ระหว่างทางกินอะไรเข้าไป ร่างสุดท้ายก็จะออกมาต่างกัน",
        "**สุ่มอาหารกับจับเวลา:** อาหารที่ได้แต่ละรอบมาจากการสุ่มหลายชนิด มีตัวนับเวลา และมีเงื่อนไขจบเกม"
      ],
      challenges: [
        "นี่เป็นงานแรกที่ผมใช้ Unity แบบจริงจัง ตอนนั้นยังไม่ค่อยเข้าใจระบบของเอนจิน",
        "ผมเลยเขียนแบบ Hard Code ตรงๆ ไม่มี Logic ซับซ้อนอะไร ขอแค่ให้เกมเล่นได้ทันเวลา"
      ],
      takeaways: "ถ้าได้ทำใหม่ ผมจะปรับเงื่อนไขการโตให้สมดุลและสมเหตุสมผลกว่าเดิม แล้วหาวิธีให้อาหารที่ผู้เล่นควบคุมได้เองมากกว่ารอสุ่ม จะเพิ่มหน้า Gallery ด้วย คนเล่นจะได้เห็นว่าปลดล็อกตัวไหนกับฉากจบไหนไปแล้ว และยังเหลือตัวที่ไม่เคยเจออีกไหม โดยไม่ต้องงง สิ่งที่ผมจำได้แม่นที่สุดจากงานนี้คือ 48 ชั่วโมงที่ได้ทำกับรุ่นน้องและเพื่อนในทีม",
      media: {
        youtubeId: "v1xof-hmMcs",
        youtubeCaption: "คลิปเกมเพลย์",
        image: "assets/img/projects/mypet.png",
        imagePosition: "center 35%",
        gallery: [
          {
            type: "youtube",
            youtubeId: "v1xof-hmMcs",
            label: "Gameplay",
            badge: "GAMEPLAY",
            caption: "คลิปเกมเพลย์"
          }
        ]
      },
      links: [
        { label: "เล่นบน itch.io", url: "https://micaki.itch.io/my-pet-is-a-very-very-normal-pet" },
        { label: "ดูโค้ดบน GitHub", url: "https://github.com/NoobNeonYT/ICTGameJam" }
      ]
    },

    // ================= ระดับน่าสนใจ (notable) =================
    {
      id: "daytimecontrol",
      category: "minecraft",
      tier: "notable",
      title: "DayTimeControl",
      year: "2026",
      status: "เปิดให้โหลดบน CurseForge",
      roles: ["Solo Dev", "Server Utility"],
      tech: ["Java", "Minecraft Forge 1.20.1", "Forge Events"],
      teamSize: "1 คน",
      stats: { downloads: 8465 },
      curseforgeSlug: "daytimecontrol",
      summary: "ม็อดที่ให้ตั้งความยาวกลางวันกับกลางคืนแยกกันได้ อยากได้กลางวันยาวๆ หรือกลางคืนยาวจนหลอนก็ปรับใน config ได้เลย แล้วยังมีคำสั่งหยุดเวลาไว้ให้แอดมินใช้ตอนรอคนหรือจัดอีเวนต์ด้วย",
      highlights: [
        "**แยกกลางวันกับกลางคืน:** ผมปิดการเดินเวลาของเกม (doDaylightCycle) แล้วเดินเวลาเองทุก tick ผ่าน LevelTickEvent โดยคำนวณความเร็วจาก 12000 หารด้วยจำนวน tick ที่ตั้งไว้ เศษทศนิยมที่เหลือจะเก็บสะสมไว้ (Accumulator) จนครบ 1 แล้วค่อยขยับเวลา",
        "**ทำไมไม่ใช้ Mixin:** การใช้ Event ชนกับม็อดอื่นน้อยกว่า อัปเดตแพตช์ย่อยแล้วไม่พัง และเอาไปต่อยอดเป็น Made In Sleep ได้ง่าย",
        "**คำสั่ง /daytime pause:** หยุดดวงอาทิตย์กับดวงจันทร์ไว้กับที่ได้ทันที"
      ],
      challenges: [
        "**เวลาเดินเร็วเป็น 2 เท่า:** ตั้งให้กลางวันยาว 10 นาที แต่ในเกมหมดใน 5 นาที เหมือนมีคนสองคนช่วยกันไขลานนาฬิกาเรือนเดียว สาเหตุคือผมเผลอลงทะเบียนตัวเดินเวลาไว้สองที่ เลยลบที่ซ้ำออกให้เหลือที่เดียว (Double Event Registration)",
        "**สั่งหยุดเวลาแล้ว พอรีสตาร์ทเซิร์ฟเวอร์ เวลากลับมาเดินเอง:** ตอนแรกม็อดจำสถานะหยุดไว้ในหน่วยความจำ ปิดเครื่องแล้วก็ลืม ผมเลยให้มันบันทึกค่านี้ลงไฟล์เซฟของโลกแทน (SavedData)",
        "**สั่งหยุดเวลาไว้ แต่พอทุกคนนอน เกมก็ข้ามไปเช้าอยู่ดี:** ระบบนอนเดิมของเกมทำงานทับคำสั่งของผม ผมเลยดักจังหวะที่เกมกำลังจะข้ามเวลาแล้วยกเลิกมัน จุดนี้กลายเป็นทางเชื่อมให้ Made In Sleep มาคุมการนอนต่อด้วย (SleepFinishedTimeEvent)"
      ],
      media: { image: "assets/img/thumbnail/daytimecontrol.png", imageFit: "contain" },
      links: [
        { label: "โหลดบน CurseForge", url: "https://www.curseforge.com/minecraft/mc-mods/daytimecontrol" }
      ]
    },
    {
      id: "madeinsleep",
      category: "minecraft",
      tier: "notable",
      title: "Made In Sleep",
      year: "2026",
      status: "เปิดให้โหลดบน CurseForge",
      roles: ["Solo Dev", "Add-on ของ DayTimeControl"],
      tech: ["Java", "Minecraft Forge 1.20.1", "Forge Config"],
      teamSize: "1 คน",
      stats: { downloads: 6920 },
      curseforgeSlug: "made-in-sleep-smooth-sleep-time-lapse-and-health",
      summary: "ส่วนเสริมของ DayTimeControl ที่เปลี่ยนการนอนจากหลับปุ๊บเช้าปั๊บ เป็นการเร่งเวลาให้เห็นพระอาทิตย์ค่อยๆ ขึ้น นอนแล้วเลือดก็ค่อยๆ เพิ่ม และถ้าในเซิร์ฟมีคนนอนเยอะ เวลาก็ยิ่งเร่งเร็ว",
      highlights: [
        "**เร่งเวลาตามจำนวนคนนอน:** ใช้ตัวคำนวณเวลาของ DayTimeControl เช่น ออนไลน์อยู่ 10 คน นอน 6 คน เวลาจะเร่ง 60% ของความเร็วสูงสุด (ค่าเริ่มต้น 10 เท่า) ไม่ต้องเถียงกันแล้วว่าใครต้องไปนอน",
        "**งีบตอนกลางวันได้:** นอนกลางวันจะไม่เร่งเวลา แต่เลือดจะค่อยๆ ฟื้น (ค่าเริ่มต้นคือ 1 HP ทุก 10 วินาที)",
        "**คุมเวลาเองทั้งหมด:** ปิดกฎ playersSleepingPercentage ของเกม แล้วใช้ระบบของ DayTimeControl แทน ความยาวกลางวันกลางคืนที่ตั้งไว้เลยไม่เพี้ยน"
      ],
      challenges: [
        "**กดงีบตอนเช้า แล้วโดนดีดออกจากเตียงทันที:** ระบบปลุกตอนเช้าไม่รู้ว่าคนนี้เพิ่งล้มตัวลงนอน เลยปลุกทุกคนที่อยู่บนเตียง ผมแก้ให้ระบบจำไว้ว่าใครนอนข้ามคืนมาจริง แล้วปลุกเฉพาะคนกลุ่มนั้น (wasNightSleeping)",
        "**แอดมินที่บินดูอยู่ทำให้เวลาเร่งช้าลง:** ระบบนับแอดมินที่อยู่ในโหมดผู้ชม (Spectator) เป็นผู้เล่นที่ไม่ยอมนอน เหมือนนับคนดูเกมเป็นผู้เล่น ผมเลยตัดโหมดผู้ชมออกจากการนับ",
        "**นอนข้ามคืนแล้ว ตื่นมาฝนยังตกอยู่:** ปกติเกมจะล้างฝนให้ตอนวาร์ปไปเช้า แต่ม็อดผมใช้วิธีเร่งเวลาแทนการวาร์ป ฝนเลยไม่หยุด ผมแก้โดยสั่งรีเซ็ตสภาพอากาศตอนปลุกผู้เล่น",
        "**ฟื้นเลือดไม่เท่ากัน:** บางคนนอนแค่ 1 วินาทีก็ได้เลือด อีกคนต้องรอครบ 10 วินาที เพราะระบบไปนับตามนาฬิกาของโลก ไม่ได้นับจากตอนที่แต่ละคนเริ่มนอน ผมเลยเปลี่ยนให้จับเวลาแยกรายคน (นับตาม UUID)"
      ],
      media: { image: "assets/img/thumbnail/madeinsleep.png", imageFit: "contain" },
      links: [
        { label: "โหลดบน CurseForge", url: "https://www.curseforge.com/minecraft/mc-mods/made-in-sleep-smooth-sleep-time-lapse-and-health" },
        { label: "ต้องลง DayTimeControl ด้วย", url: "https://www.curseforge.com/minecraft/mc-mods/daytimecontrol" }
      ]
    },
    {
      id: "simplehorde",
      category: "minecraft",
      tier: "notable",
      title: "NLNZAO NloobNeon Simple Horde",
      year: "2026",
      status: "เปิดให้โหลดบน CurseForge",
      roles: ["Solo Dev", "Survival / Difficulty"],
      tech: ["Java", "Minecraft Forge 1.20.1", "Forge Config"],
      teamSize: "1 คน",
      stats: { downloads: 1170 },
      curseforgeSlug: "nlnzao-nloobneon-simple-horde",
      summary: "ม็อดที่ทำให้กลางคืนน่ากลัวขึ้นด้วยจำนวน ไม่ต้องมีบอสใหญ่ แค่ซอมบี้กับโครงกระดูกตาแดงมาเป็นฝูงก็พอ เจอ 20 ตัวแทนที่จะเจอแค่ 2 ตัว ใส่เกราะดีแค่ไหนก็โดนรุมได้",
      highlights: [
        "**แอดมินจัดตารางฝูงได้เอง:** ตั้งใน config ได้ว่าวันไหนจะมีมอนอะไรมาบ้าง",
        "**นับวันได้ 2 แบบ:** นับตามเวลาของเซิร์ฟเวอร์ หรือนับแยกตามเวลาของผู้เล่นแต่ละคนก็ได้",
        "**ใช้มอนจากม็อดอื่นได้:** ไม่ได้จำกัดแค่มอนของเกมเดิม",
        "**เสกขึ้นมาเป็นฝูง:** ฝูงไม่ได้เกิดตามกฎธรรมชาติของเกม แต่ม็อดเป็นคนเสกขึ้นมาเอง"
      ],
      challenges: [
        "**ฝูงไปเกิดในบ้านหรือโผล่ตรงหน้าผู้เล่น:** เพราะฝูงไม่ได้เกิดตามกฎธรรมชาติของเกม มันเลยไม่สนว่าตรงนั้นคือห้องนอนของใคร ผมเลยให้ม็อดตรวจจุดเกิดทุกครั้งก่อนเสก เช่น ตรงนั้นมองเห็นท้องฟ้าไหม มีแสงไฟไหม และเช็กเงื่อนไขอื่นอีกหลายข้อ ฝูงจะได้ไม่ไปโผล่ในถ้ำหรือในบ้าน"
      ],
      media: { image: "assets/img/thumbnail/simplehorde.png", imageFit: "contain" },
      links: [
        { label: "โหลดบน CurseForge", url: "https://www.curseforge.com/minecraft/mc-mods/nlnzao-nloobneon-simple-horde" }
      ]
    },
    {
      id: "loadstep",
      category: "minecraft",
      tier: "notable",
      title: "LoadStep",
      year: "2026",
      status: "เปิดให้โหลดบน CurseForge",
      roles: ["Solo Dev", "Optimization"],
      tech: ["Java", "Minecraft Forge 1.20.1"],
      teamSize: "1 คน",
      stats: { downloads: 937 },
      curseforgeSlug: "loadstep",
      summary: "ม็อดที่ช่วยให้เข้าโลกหรือเข้าเซิร์ฟได้เร็วขึ้น ไม่ได้เพิ่ม FPS แต่จะโหลดเฉพาะของที่จำเป็นก่อน ให้ผู้เล่นได้เข้าไปเล่นเลย ส่วน chunk ที่เหลือก็ค่อยๆ โหลดต่อในพื้นหลัง และไม่เปลี่ยนอะไรในเกมเพลย์",
      highlights: [
        "**จัดลำดับการโหลดใหม่:** แยกงานตอนสร้างโลกเป็นงานที่ต้องเสร็จก่อนเข้าเล่น กับงานที่รอได้",
        "**เล่นได้เร็วขึ้น:** ลดเวลาที่เกมค้างรอตอนเริ่ม แล้วให้ chunk รอบๆ ตัวโหลดตามมาทีหลัง"
      ],
      challenges: [
        "**ไม่รู้ว่าอะไรต้องโหลดก่อนหรือโหลดทีหลังได้:** ถ้าเลื่อนผิดอย่าง เกมจะค้าง เหมือนตอนจัดกระเป๋าแล้วเอากุญแจบ้านไว้ใบที่จะส่งตามไปทีหลัง ไปถึงหน้าบ้านก็เข้าไม่ได้ ผมเลยต้องลองไล่ทีละส่วนว่าส่วนไหนเลื่อนได้จริง"
      ],
      media: { image: "assets/img/thumbnail/loadstep.jpg", imageFit: "contain" },
      links: [
        { label: "โหลดบน CurseForge", url: "https://www.curseforge.com/minecraft/mc-mods/loadstep" }
      ]
    },
    {
      id: "loadleak",
      category: "minecraft",
      tier: "notable",
      title: "LoadLeak",
      year: "2026",
      status: "เปิดให้โหลดบน CurseForge",
      roles: ["Solo Dev", "Optimization"],
      tech: ["Java", "Minecraft Forge 1.20.1"],
      teamSize: "1 คน",
      stats: { downloads: 588 },
      curseforgeSlug: "loadleak",
      summary: "ม็อดคู่กับ LoadStep แต่ตัวนี้เน้นช่วงเปิดเกม จะโหลดเฉพาะของที่จำเป็นให้ถึงหน้าเมนูก่อน ส่วนที่ยังไม่ต้องใช้ก็ค่อยโหลดต่อในพื้นหลัง พอโหลดครบแล้ว เกมจะทำงานเหมือนเดิมทุกอย่าง",
      highlights: [
        "**ถึงหน้าเมนูเร็วขึ้น:** เลื่อนงานที่ยังไม่ต้องใช้ไปทำตอนที่ต้องใช้จริง",
        "**ไม่ยุ่งกับเกมเพลย์:** ไม่เปลี่ยนการสร้างโลกหรือกลไกในเกม และออกแบบให้ลงคู่กับม็อด optimize ตัวอื่นได้"
      ],
      challenges: [
        "**ทำง่ายกว่า LoadStep เยอะ:** เพราะทำทีหลัง ผมเลยรู้แล้วว่าอะไรเลื่อนได้และอะไรห้ามเลื่อน ปัญหาที่เคยเจอตอนทำ LoadStep ก็รู้วิธีแก้แล้ว"
      ],
      media: { image: "assets/img/thumbnail/loadleak.png", imageFit: "contain" },
      links: [
        { label: "โหลดบน CurseForge", url: "https://www.curseforge.com/minecraft/mc-mods/loadleak" }
      ]
    },

    // ================= ระดับธรรมดา (general) =================
    {
      id: "arcaneessence",
      category: "minecraft",
      tier: "general",
      title: "Craftable Arcane Essence",
      year: "2026",
      status: "เปิดให้โหลดบน CurseForge",
      roles: ["Solo Dev", "Add-on"],
      tech: ["JSON Recipe", "Minecraft Forge 1.20.1"],
      teamSize: "1 คน",
      stats: { downloads: 6388 },
      curseforgeSlug: "craftable-arcane-essence",
      summary: "ส่วนเสริมของ Iron's Spells 'n Spellbooks ที่เพิ่มสูตรคราฟต์ Arcane Essence จาก Lapis Lazuli คู่กับ Amethyst Shard หรือ Diamond ทำด้วย JSON ล้วน เป็นม็อดเล็กๆ แต่ยอดโหลดสูงเป็นอันดับ 2 ของผม",
      media: { image: "assets/img/thumbnail/arcaneessence.png" },
      links: [
        { label: "โหลดบน CurseForge", url: "https://www.curseforge.com/minecraft/mc-mods/craftable-arcane-essence" }
      ]
    },
    {
      id: "craftablevillager",
      category: "minecraft",
      tier: "general",
      title: "CraftableVillageregg",
      year: "2025",
      status: "เปิดให้โหลดบน CurseForge",
      roles: ["Solo Dev"],
      tech: ["JSON Recipe", "Minecraft Forge 1.20.1"],
      teamSize: "1 คน",
      stats: { downloads: 2656 },
      curseforgeSlug: "craftablevillageregg",
      summary: "คราฟต์ชาวบ้านได้จากมรกตกับฟางมัด เหมาะกับโลกเอาชีวิตรอดที่หาหมู่บ้านไม่เจอ ทำด้วย JSON ล้วน",
      media: { image: "assets/img/thumbnail/craftablevillager.png" },
      links: [
        { label: "โหลดบน CurseForge", url: "https://www.curseforge.com/minecraft/mc-mods/craftablevillageregg" }
      ]
    },
    {
      id: "fixpotion",
      category: "minecraft",
      tier: "general",
      title: "FixPotionInventory",
      year: "2026",
      status: "เปิดให้โหลดบน CurseForge",
      roles: ["Solo Dev", "Quality of Life"],
      tech: ["Java", "Minecraft Forge 1.20.1", "Forge Config"],
      teamSize: "1 คน",
      stats: { downloads: 2533 },
      curseforgeSlug: "fixpotioninventory",
      summary: "ให้น้ำยาซ้อนกันได้สูงสุด 16 ขวด ปรับจำนวนได้ใน config และใช้ได้ทั้งน้ำยาของเกมเดิมกับน้ำยาจากม็อดอื่น",
      challenges: [
        "**ดูง่ายแต่แก้ยาก:** เกมออกแบบมาให้น้ำยาอยู่ทีละขวด ดื่มแล้วก็แค่เปลี่ยนขวดนั้นเป็นขวดเปล่า พอซ้อนได้ 16 ขวด เกมเลยไม่รู้ว่าดื่มไปขวดเดียวแล้วต้องทำยังไงกับที่เหลือ ผมเลยดักจังหวะดื่มแล้วคำนวณใหม่เอง ให้กองน้ำยาลดลงทีละขวดและได้ขวดเปล่าออกมาถูกจำนวน"
      ],
      media: { image: "assets/img/thumbnail/fixpotion.png" },
      links: [
        { label: "โหลดบน CurseForge", url: "https://www.curseforge.com/minecraft/mc-mods/fixpotioninventory" }
      ]
    },
    {
      id: "hogpig",
      category: "minecraft",
      tier: "general",
      title: "Hog and Pig in Overworld",
      year: "2026",
      status: "เปิดให้โหลดบน CurseForge",
      roles: ["Solo Dev"],
      tech: ["Java", "Minecraft Forge 1.20.1", "Biome Modifier", "Data Tags"],
      teamSize: "1 คน",
      stats: { downloads: 1636 },
      curseforgeSlug: "hog-and-pig-in-overworld-hoglin-and-piglin-in",
      summary: "ให้ Piglin กับ Hoglin เกิดและอยู่ใน Overworld ได้โดยไม่กลายเป็นซอมบี้ เกิดเฉพาะกลางคืน คืนละ 1-2 ตัวแบบนานๆ เจอที",
      challenges: [
        "**หมูยังกลายเป็นซอมบี้อยู่ดี:** ชื่อม็อดที่ผมเขียนไว้ในไฟล์ย่อยไม่ตรงกับไฟล์หลัก เหมือนจ่าหน้าซองผิดบ้านเลขที่ Forge เลยไม่เรียกโค้ดนั้นมาใช้เลย ผมแก้ชื่อให้ตรงกัน แล้วเพิ่ม Tag กันกลายร่างไว้อีกชั้น",
        "**เกมไม่อ่านไฟล์ตั้งค่า:** ผมสร้างโฟลเดอร์เป็นชื่อเดียวยาวๆ คั่นด้วยจุด แต่เกมต้องการโฟลเดอร์ซ้อนกันทีละชั้น เลยแก้ให้ซ้อนกันให้ถูกต้อง",
        "**เกิดเยอะเกินไปและเกิดตอนกลางวันด้วย:** ผมลดอัตราการเกิดลงจนเหลือแค่ทีละ 1-2 ตัว แล้วเพิ่มโค้ดยกเลิกการเกิดตอนกลางวัน"
      ],
      media: { image: "assets/img/thumbnail/hogpig.png" },
      links: [
        { label: "โหลดบน CurseForge", url: "https://www.curseforge.com/minecraft/mc-mods/hog-and-pig-in-overworld-hoglin-and-piglin-in" }
      ]
    },
    {
      id: "neonsword",
      category: "minecraft",
      tier: "general",
      title: "NEpicloob NeonSword",
      year: "2025",
      status: "เปิดให้โหลดบน CurseForge",
      roles: ["Solo Dev", "Add-on ของ Epic Fight"],
      tech: ["Minecraft Forge 1.20.1", "Epic Fight"],
      teamSize: "1 คน",
      stats: { downloads: 962 },
      curseforgeSlug: "nepicloob-neonsword",
      summary: "ปรับเส้นแสงตอนฟันดาบ (Swing Trail) ใน Epic Fight ให้สว่างขึ้น โดยคำนวณจาก hitbox ของดาบแต่ละเล่มว่าเส้นแสงควรลากออกมาจากตรงไหน",
      challenges: [
        "**สีเพี้ยน:** สีของเส้นแสงออกมาไม่ตรงกับที่ตั้งไว้นิดหน่อย ผมต้องค่อยๆ จูนจนได้สีที่ต้องการ"
      ],
      media: { image: "assets/img/thumbnail/neonsword.png" },
      links: [
        { label: "โหลดบน CurseForge", url: "https://www.curseforge.com/minecraft/mc-mods/nepicloob-neonsword" }
      ]
    },
    {
      id: "offlineavatar",
      category: "minecraft",
      tier: "general",
      title: "Offline Avatar",
      year: "2026",
      status: "เปิดให้โหลดบน CurseForge",
      roles: ["Solo Dev", "Multiplayer"],
      tech: ["Java", "Minecraft Forge 1.20.1", "Custom Entity", "Custom Renderer"],
      teamSize: "1 คน",
      stats: { downloads: 335 },
      curseforgeSlug: "offline-avatar",
      summary: "ออกจากเกมเมื่อไหร่ จะมีร่างโคลนของเรานอนหลับอยู่ตรงนั้นพร้อมของในกระเป๋า ถ้ามีคนฆ่าร่างนี้ ของในกระเป๋าก็จะดรอป เพื่อนจะปกป้องหรือจะแอบปล้นก็ได้",
      challenges: [
        "**บั๊กปั๊มของ:** ถ้ามีคนกำลังค้นกระเป๋าร่างโคลนอยู่ แล้วเจ้าของล็อกอินกลับมาพอดี ร่างโคลนจะหายไป แต่หน้าต่างกระเป๋าของคนค้นไม่ปิดตาม เลยหยิบของออกมาได้อีกรอบ ผมแก้ให้หน้าต่างปิดเองทันทีเมื่อร่างหายไป หรือเมื่อคนค้นเดินออกห่างเกิน 8 บล็อก",
        "**ร่างโคลนตายเพราะติดกำแพง:** ท่านอนทำให้กล่องรับการชน (hitbox) เล็กเหลือแค่จุดเดียว คลิกโดนยากมาก แต่ถ้าขยายใหญ่ ร่างก็ไปเกยบล็อกข้างๆ จนโดนดาเมจจากการจมในกำแพง ผมเลยล็อกขนาด hitbox ให้คงที่ แล้วปิดดาเมจจากการติดกำแพงสำหรับร่างนี้โดยเฉพาะ",
        "**ของหายเพราะกระเป๋าใหญ่เกิน:** ตอนแรกผมทำกระเป๋าร่างโคลนไว้ 54 ช่อง แต่กระเป๋าผู้เล่นจริงมีแค่ 36 ช่อง ของที่คนอื่นยัดเพิ่มเข้าไปเลยหายตอนเจ้าของกลับมา ผมลดกระเป๋าเหลือ 36 ช่อง แล้วให้ชุดเกราะอยู่กับตัวผู้เล่นจริงแทน",
        "**เกมแครชตอนมองเห็นร่างโคลน:** ฝั่งเซิร์ฟเวอร์สร้างร่างได้แล้ว แต่ฝั่งผู้เล่นไม่มีคำสั่งวาดร่างนี้ขึ้นจอ ผมเลยเขียนตัววาดร่างเพิ่ม โดยใช้โมเดลกับสกินของผู้เล่น (Custom Renderer)"
      ],
      media: { image: "assets/img/thumbnail/offlineavatar.jpg" },
      links: [
        { label: "โหลดบน CurseForge", url: "https://www.curseforge.com/minecraft/mc-mods/offline-avatar" }
      ]
    },
    {
      id: "ai-game",
      category: "unreal",
      tier: "pinned",
      featured: true,
      featuredOrder: 4,
      flagship: false,
      pinnedLabel: "PINNED PROJECT · โปรเจกต์ปักหมุด",
      priority: "normal",
      title: "AI สำหรับเกม",
      year: "2025",
      status: "ส่งงานแล้ว · ได้ 18/20 คะแนน",
      event: "วิชา 802255 ปัญญาประดิษฐ์สำหรับเกม · คณะ ICT ศิลปากร",
      roles: ["AI Programmer", "Behavior Tree", "Class Project", "18/20 คะแนน"],
      tech: ["Unreal Engine 5.4", "Blueprint", "Behavior Tree", "Blackboard"],
      teamSize: "งานเดี่ยว + งานกลุ่ม 3 คน",
      summary: "งานวิชาปัญญาประดิษฐ์สำหรับเกม ผมทำ AI ตัวละครสายแทงค์ที่ต่อยด้วยหมัด พุ่งเข้าใส่ศัตรูตรงๆ ทั้งหมดคุมด้วย Behavior Tree ใน UE5.4 ส่วนงานกลุ่ม ผมรับหน้าที่เขียน Blackboard กับระบบส่งข้อมูล ให้ AI 3 ตัวรู้ว่าเพื่อนอยู่ตรงไหน แล้วตัดสินใจกันเองว่าใครจะได้เข้าตี",
      synopsis: "โจทย์ให้ทุกคนในทีมทำ AI ตัวละครของตัวเองคนละตัว แล้วเอามารวมกันเป็นทีม 3 ตัวที่ต้องช่วยกันสู้ ตัวของผมเป็นสายแทงค์ ไม่มีอะไรซับซ้อน วิ่งเข้าไปแล้วต่อยเลย คลิปนี้เป็นส่วนงานเดี่ยวของผม",
      whatIDid: [
        "งานเดี่ยว: ทำ AI ตัวละครสายแทงค์ใช้หมัดเองทั้งตัว ตั้งแต่วิ่งเข้าหาเป้า คำนวณว่าจะตียังไง ไปจนถึงเลือกท่าโจมตี",
        "ระบบท่าโจมตีมี 4 แบบ คือเบา กลาง หนัก และอัลติ",
        "ระบบอัลติเขียนเอง ส่วนโมเดลค้อนเป็น Asset ที่โหลดมา แล้วผมทำ Texture ใส่เอง",
        "งานกลุ่ม: เขียน Blackboard กับระบบส่งข้อมูลระหว่าง AI ทั้ง 3 ตัว"
      ],
      highlights: [
        "**คิดคะแนนว่าใครได้ตี:** เอา Stamina, HP และระยะห่างจากศัตรูมาคำนวณเป็นคะแนน ตัวไหนได้คะแนนสูงสุดจะได้เข้าโจมตี",
        "**เลือกท่าตาม Stamina:** AI ดูว่าตอนนี้เหลือ Stamina เท่าไหร่ แล้วค่อยเลือกว่าจะตีเบา กลาง หนัก หรือปล่อยอัลติ",
        "**AI จำเพื่อน:** ตอนเริ่มเกม AI แต่ละตัวจะจำเพื่อนในทีมไว้ แล้วแบ่งระยะกับตำแหน่งกันเอง จะได้ไม่ไปยืนเบียดกัน"
      ],
      challenges: [
        "เจอปัญหาเยอะพอสมควร ทั้ง AI ไม่ค่อยเช็กกันเอง ข้อมูลที่ส่งหากันออกมาแปลกๆ และ Behavior Tree ของผมคำนวณผิด",
        "สุดท้ายต้องนั่งไล่เขียน Blueprint แก้ทีละจุด ทั้งระบบใช้เวลาทำประมาณ 1 เดือน"
      ],
      takeaways: "ได้ 18 จาก 20 คะแนน อาจารย์ชม แต่ก็มีบางจุดที่ยังพลาดอยู่ ที่ได้มากกว่าคะแนนคือผมเขียน Blueprint คล่องขึ้นเยอะมาก และใช้ Behavior Tree เป็นจริงๆ ซึ่งสาย AI กับ NPC ก็เป็นสายที่ผมอยากไปต่ออยู่แล้ว",
      media: {
        youtubeId: "wkVSISHK7nA",
        youtubeCaption: "ส่วนงานเดี่ยว: AI สายแทงค์ใช้หมัด คุมด้วย Behavior Tree",
        image: "assets/img/projects/ai-game.webp",
        gallery: [
          {
            type: "youtube",
            youtubeId: "wkVSISHK7nA",
            label: "Gameplay",
            badge: "AI DEMO",
            caption: "ส่วนงานเดี่ยว: AI สายแทงค์ใช้หมัด"
          }
        ]
      },
      links: []
    }

//-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------

  ],

  skills: {
    "ถนัด": [
      "Roblox Studio · Lua (ทำมาตั้งแต่ ม.ต้น)",
      "Unreal Engine 5 · Blueprint",
      "Unity · C#",
      "Java"
    ],
    "ใช้งานได้": [
      "Godot",
      "Ren'Py",
      "GameMaker",
      "C++",
      "Python"
    ],

    "เครื่องมือ": [
      "Autodesk Maya",
      "Git / GitHub",
      "Rojo",
      "Linux (Pop!_OS)"
    ]
  },

  awards: [
    {
      date: "2026",
      title: "ชนะเลิศอันดับ 1 — สาขา \"ของโคตรดีทำต่อเถอะ\"",
      text: "XOII (หอ 2) · ICTJam 2026 (48-Hour Game Jam) พร้อมสิทธิ์สนับสนุนต่อยอดลง Steam"
    }
  ]
};
