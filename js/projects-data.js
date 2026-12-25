/**
 * Portfolio content data — single source of truth.
 * Edit values here to update projects, links, skills, awards, and profile info.
 *
 * Optional fields supported per project by js/app.js:
 * - media.previewVideo: string ("assets/video/clip.mp4") or { webm, mp4 } for muted autoplay/hover preview
 * - media.imageFit: "contain" (optional override when a non-standard image should not be cropped)
 * - media.imagePosition: CSS object-position string (e.g. "center 35%")
 * - technicalMedia: [{ src, title, caption }] — behind-the-scenes Blueprint / Behavior Tree gallery (opens Lightbox)
 * - codeSnippets: [{ title, language, file, caption, code }] — dark monospace code blocks with copy button
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: { en: "Weerapat Loungthong", th: "วีรภัทร เหลืองทอง" },
    nickname: "NloobNeon",
    alias: "",
    role: "Junior Game Developer / Game Programmer / Game Tester",
    roleTag: "Junior Game Developer · Programmer · Tester",
    pitch:
        "ถนัดทั้งการวางระบบ **Gameplay / AI** และการไล่ทดสอบเกมหาจุดผิดพลาด ทำมาแล้วทั้งเกมบน Unreal Engine 5, Unity และม็อด Minecraft ยอดโหลดรวมกว่า 32,000 ครั้ง เจ้าของเกม **XOII** ที่ทำคนเดียวใน 48 ชั่วโมง",
    bio: [
      "จริงๆ ผมสนใจงานสาย Game Developer ทั้งหมด และเปิดรับได้ทั้งตำแหน่ง Game Programmer และ Game Tester เพราะถนัดทั้งฝั่งเขียนโค้ด วางระบบ และชอบคิดเผื่อไล่ทดสอบเกมหาจุดผิดพลาด ออกแบบเกมเองได้และเข้าใจเวิร์กโฟลว์ฝั่ง Artist ดีว่าทำงานกันยังไง แค่ไม่ได้ถนัดลงมือปั้นหรือวาดเองเป็นหลัก",
      "เวลาว่างหรือเบื่อๆ ผมชอบคิดไอเดียเกมใหม่ๆ มาลองทำ พอเริ่มวางระบบก็มักคิดไว้ก่อนว่าคนเล่นจะลองทำอะไร แล้วเขียนระบบมารองรับหรือไม่ก็แกล้งกลับ ส่วนตัวอินกับระบบ AI / NPC และเกมแนวกองทัพที่ต้องคุม Performance หนักๆ",
      "จุดเปลี่ยนที่ทำให้หันมาเอาจริงกับสายทำเกม เริ่มจากที่ผมดู YouTuber สาย Tech ชื่อ Techcast มาตั้งแต่สมัยมัธยม เห็นเขาเริ่มจากหัดทำเกมเล็กๆ เองจนขยับไปทำโปรเจกต์ใหญ่ลง Steam ได้ เลยคิดในใจว่า \"เขาทำได้ ทำไมผมจะทำไม่ได้\" จุดเริ่มต้นทั้งหมดก็มาจากตรงนั้นแหละครับ",
      "ผมเป็นคนที่ชอบวางระบบทิ้งไว้ ปล่อยให้มันทำงาน แล้วคอยเทสต์ดูว่ามันเอาชนะหรือพังตรงไหน เวลาเห็นระบบที่วางไว้ทำงานจริงตรงหน้า หรือตอนได้ไล่แก้บั๊กยากๆ จนผ่าน มันสนุกจนลืมเวลาทุกครั้ง ส่วนเป้าหมายใหญ่ในอนาคต ผมอยากสร้างเกมล้อมเมืองที่ยิ่งใหญ่สักเกม อยากเห็นผู้เล่นหลายคนพูดถึงสิ่งที่ผมทำ และได้เติบโตอยู่ในระบบที่ผมวางไว้ครับ"
    ],
    avatar: "assets/img/save-portrait.jpg",
    avatarHover: "assets/img/save-portrait-frown.jpg",
    availability: {
      status: "Looking for an Internship",
      statusTh: "กำลังหาที่ฝึกงาน",
      period: "มีนาคม – มิถุนายน (ขั้นต่ำ 320 ชั่วโมง)",
      type: "Internship",
      typeTh: "ฝึกงาน · ขั้นต่ำ 320 ชั่วโมง",
      workMode: ["Onsite", "Hybrid", "Remote"],
      location: "สะดวกเป็นพิเศษในกรุงเทพฯ และปริมณฑลโซนเมืองทองธานี (ปี 4 ย้ายไปอยู่แถวนั้น)"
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
      { name: "ไทย", level: "เจ้าของภาษา" },
      { name: "English", level: "อ่าน Document กับ Tutorial ได้ · สื่อสารพื้นฐานพอคุยและฟังรู้เรื่อง" }
    ],
    philosophy: "ปลายทางอาจเป็นแค่เหตุผลให้ออกเรือ แต่สิ่งที่หล่อหลอมเราจริงๆ คือพายุระหว่างทาง",
    favoriteGames: [],
    enginesHighlight: ["Unreal Engine 5", "Unity", "Roblox Studio"],
    heroVideo: "assets/video/PortfolioClip.mp4", // วางคลิปที่ assets/video/hero-loop.mp4 แล้วใส่ path ตรงนี้
    resume: "", // เมื่อพร้อมใส่ไฟล์ ให้วางไว้ที่ assets/docs/weerapat-loungthong-resume.pdf แล้วกรอก path ตรงนี้
    email: "chalalaija123@gmail.com",
    socials: {
      facebook: "https://www.facebook.com/weerapat.loungthong?locale=th_TH",
      instagram: "https://www.instagram.com/nloobneon/",
      github: "https://github.com/NoobNeonYT",
      youtube: "https://www.youtube.com/@NoobNeonYt",
      itchio: "https://nloobneon.itch.io/",
      curseforge: "https://www.curseforge.com/members/nloobneon_th/projects",
      steam: "",
      modrinth: "",
      discord: "save4774"
    },
    // ช่องทางติดต่อหลักที่โชว์ในแผง "กำลังมองหาที่ฝึกงาน" บนหน้า About (ระบุ key จาก socials ด้านบน)
    // ช่องทางที่เหลือยังแสดงเป็นไอคอนท้ายเว็บอยู่
    contactChannels: ["facebook", "instagram"]
  },

  categories: {
    unreal: {
      title: "Unreal Engine",
      desc: "โปรเจกต์เกมและระบบ AI บน Unreal Engine 5"
    },
    unity: {
      title: "Unity",
      desc: "โปรเจกต์เกม 2D และ Game Jam ด้วย Unity และ C#"
    },
    minecraft: {
      title: "Minecraft Mods",
      desc: "ม็อด Minecraft 1.20.1 Forge ที่พัฒนาคนเดียวทั้งหมด"
    },
    tools: {
      title: "Tools & Bots",
      desc: "เครื่องมือ บอท Discord และระบบอัตโนมัติ"
    }
  },



  projects: [
    {
      id: "this-order",
      category: "unreal",
      tier: "flagship",
      featured: true,
      featuredOrder: 1,
      flagship: true,
      flagshipLabel: "งานที่ตรงสายผมที่สุด",
      title: "This Order",
      year: "2026",
      status: "ทำเสร็จแล้ว (เวอร์ชันส่งงาน)",
      event: "งานวิชาออกแบบเกม 3D · ได้คะแนนเต็ม",
      roles: ["AI & Gameplay Programmer", "Multiplayer / Replication", "Team of 5", "ได้คะแนนเต็ม"],
      tech: ["Unreal Engine 5", "Blueprint", "Behavior Tree", "Blackboard", "Enhanced Input", "Multiplayer", "PC (Windows)"],
      teamSize: "5 คน",
      summary:
          "เกมล้อมเมืองแบบออนไลน์ PvP ทีมละ 3 คน ที่ผมทำระบบ AI ทหารและระบบออนไลน์ ให้ผู้เล่นลงไปสู้ในสนามพร้อมสั่งกองทหาร AI ยึดธงและเก็บแต้มแข่งกับอีกทีม งานวิชาออกแบบเกม 3D ทีม 5 คน ได้คะแนนเต็ม",
      synopsis:
          "เกมล้อมเมืองแบบออนไลน์ PvP ทีมละ 3 คน บน PC (Windows) ผู้เล่นสามารถลงไปสู้เองในสนามพร้อมสั่งกองทหาร AI ไปพร้อมกันได้ เพื่อยึดธงและเก็บแต้มแข่งกับอีกทีม แรงบันดาลใจมาจาก Mount & Blade II: Bannerlord ส่วนระบบทั้งหมดในเกมทีมผมช่วยกันออกแบบกันเอง เป็นงานวิชาออกแบบเกม 3D ที่ทำกัน 5 คน และได้คะแนนเต็ม",
      whatIDid: [
        "ทำระบบ AI ทหารทั้งหมด ทั้งการวาง Blackboard, การรับคำสั่งจากผู้เล่น และการจัดขบวนทัพ",
        "ทำระบบนับเวลาในเกม",
        "ทำระบบออนไลน์ และการส่งข้อมูลระหว่าง Server กับ Client",
        "ทำ Flow ก่อนเข้ารบ ตั้งแต่หน้าเลือกกองทหาร, เลือกจุดเกิด ไปจนถึงการส่งข้อมูลข้ามฉาก"
      ],
      highlights: [
        "**สั่งทัพแบบเรียลไทม์:** กด X เพื่อจัดทัพ (กดค้างเพื่อเล็งจุดไกล), กด C ให้เดินตาม และกด V ให้บุกอิสระ โดย PlayerController รับปุ่มผ่าน Enhanced Input แล้วยิง Event Dispatcher (OnCommandIssued) ไปสองทาง ทางแรกไปไฮไลต์ไอคอนใน WBP_CommandUI ส่วนอีกทางไปอัปเดต CommandState กับ TargetLocation ใน Blackboard ฝั่ง Behavior Tree ตั้ง Observer aborts: Self ไว้ จึงตัดพฤติกรรมเดิมแล้วทำตามคำสั่งใหม่ทันทีโดยไม่ต้องเช็กค่าทุกเฟรมด้วย Tick",
        "**จัดขบวนทัพอัตโนมัติ:** ฟังก์ชัน CalculateFormationOffset ที่ผมเขียนเอง รับค่า SquadSize กับ Spacing แล้วใช้ Sqrt, Ceil, การหารจำนวนเต็ม และ Modulo คำนวณจำนวนแถวกับคอลัมน์ จากนั้นจัดตำแหน่งให้สมมาตรซ้ายขวา (Spartan 20 นาย = 5×4, HolyKnight 36 นาย = 6×6, Sniper 4 นาย = 2×2)",
        "**ทหารคลาสเดียวใช้ได้ทุกยุค:** BP_UnitCharacter รับชื่อยูนิตผ่าน Expose on Spawn แล้วดึงสเตตัสของตัวเองจาก DT_UnitStats ส่วนค่าที่ผู้เล่นเลือกก่อนรบเก็บไว้ใน GameInstance ซึ่งไม่ถูกล้างตอนเปลี่ยนด่าน แล้ว GameMode ดึงมาใช้ตามลำดับ Pre-Battle → Cinematic → Battle"
      ],
      technicalMedia: [
        {
          src: "assets/img/Code/ThisOrder/คำนวนการจัดจุดยืนกองทัพ.png",
          title: "Blueprint คำนวณการจัดขบวนทัพ",
          caption: "กราฟ Blueprint คำนวณตำแหน่งยืนของทหารแต่ละนายในขบวนทัพจากจำนวนยูนิตและระยะห่าง (Spacing)"
        },
        {
          src: "assets/img/Code/ThisOrder/ฟังก์ชันและบลูปริ้นท์การควาบคุมThisOrder.png",
          title: "Blueprint ฟังก์ชันและระบบควบคุม AI ทหาร",
          caption: "โครงสร้างฟังก์ชันและกราฟ Blueprint สำหรับควบคุมการทำงานและการสั่งการกองทหาร AI ในเกม This Order"
        }
      ],
      challenges: [
        "ขอบเขตงานใหญ่เกินทั้งทีมและเวลาที่มี ต้นเหตุคือวางแผนไม่ดีตั้งแต่แรก",
        "เคยเขียนคัตซีนกับ UI ไว้ใน GameMode ซึ่งรันบน Server อย่างเดียว ฝั่ง Client เลยไม่เห็นอะไรและเมาส์ค้าง ผมแก้โดยย้ายไปใช้ GameState คู่กับ RepNotify",
        "บางจุดใช้ Replicate ธรรมดาทั้งที่ควรใช้ RepNotify ทำให้ค่าไปถึง Client แต่ไม่มีอะไรทำงานตามมา",
        "ในฟังก์ชันจัดทัพเคยลืมเสียบพิน Index ทำให้ทหารทุกนายได้ตำแหน่งเดียวกันหมด",
        "TakeDamage เคยไปลด MaxHP ตรงๆ เลยต้องแยก HP ปัจจุบันออกจาก MaxHP",
        "สร้างตัวแปรซ้ำกันจนหยิบผิดตัวไปใช้",
        "ปัญหาหลัง Build: บางครั้งยูนิตไม่เกิดตามจุดเกิด, ไม่เกิดพร้อมผู้เล่น หรือเดินและสั่งทัพไม่ได้ ทั้งที่ใน Editor เล่นได้ปกติ ผมกับโปรแกรมเมอร์อีกคนผลัดกันไล่แก้ประมาณ 2 วันจนกลับมาใช้ได้"
      ],
      storyPhases: [
        {
          kicker: "ส่วนที่ 1 · เวอร์ชันส่งงาน",
          title: "ส่งงานวิชาออกแบบเกม 3D (ได้คะแนนเต็ม)",
          points: [
            "พัฒนาเกมล้อมเมือง PvP ออนไลน์ทีมละ 3 คน บน PC (Windows) ร่วมกับทีม 5 คน",
            "ทำระบบ AI ทหาร, การสั่งทัพแบบเรียลไทม์, การจัดขบวนทัพอัตโนมัติ, ระบบนับเวลา, ระบบออนไลน์ และ Flow ก่อนเข้ารบจนเล่นได้จริง",
            "ไล่แก้ปัญหาฝั่ง Server กับ Client รวมถึงบั๊กหลัง Build ร่วมกับโปรแกรมเมอร์อีกคนประมาณ 2 วันจนใช้งานได้"
          ]
        },
        {
          kicker: "ส่วนที่ 2 · ถ้าได้ทำต่อ (ออกแบบไว้ ยังไม่ได้ทำ)",
          title: "ระบบที่วางแผนไว้สำหรับการพัฒนาต่อ",
          points: [
            "เพิ่ม Hunter AI ที่มาเป็นระลอกเพื่อกดดันผู้เล่นสายตั้งแคมป์หรือยิงไกล คู่กับ Anchor AI ที่ตั้งทัพเฝ้าจุดสำคัญ",
            "เพิ่มระบบถอยร่น เมื่อเรียกทัพใหม่ที่จุดเติมเสบียง กองเก่าจะเลิกสู้ วิ่งออกจากจุดปะทะ แล้วหายไปตาม FleeDuration เพื่อคืนทรัพยากรเครื่อง",
            "ย้ายข้อมูลที่ผู้เล่นเลือกจาก GameInstance ไปไว้ที่ PlayerState เพราะ GameInstance ไม่ Replicate ข้ามเครื่อง",
            "เปลี่ยนจุดที่ตอนนี้แก้ขัดด้วย Delay 0.2 วินาที ไปใช้ Event OnPostLogin แทน"
          ]
        }
      ],
      takeaways:
          "เกมออนไลน์ต้องคิดตั้งแต่แรกว่าโค้ดแต่ละส่วนรันอยู่บนเครื่องไหน ถ้ามาคิดทีหลังแทบต้องรื้อเกือบหมด อีกอย่างคือไอเดียเยอะไม่ใช่ปัญหา แต่ต้องดูด้วยว่าทีมกับเวลาที่มีรับไหวแค่ไหน",
      media: {
        youtubeId: "0UIErUUaD3Y",
        previewVideo: "",
        youtubeCaption: "คลิปเกมเพลย์ This Order (เวอร์ชันส่งงาน)",
        image: "assets/img/projects/ThisOrder.png",
        gallery: [
          {
            type: "youtube",
            youtubeId: "0UIErUUaD3Y",
            label: "Gameplay",
            badge: "GAMEPLAY",
            caption: "คลิปเกมเพลย์ This Order (เวอร์ชันส่งงาน)"
          }
        ]
      }
    },

//-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------

    {
      id: "xo2",
      category: "unreal",
      tier: "flagship",
      featured: true,
      featuredOrder: 2,
      flagship: true,
      flagshipLabel: "Popular Vote อันดับ 1 · ICT Jam 2026",
      title: "XOII (หอ 2)",
      year: "2026",
      status: "In Development for Steam (เป้าต้นปี 2027)",
      event: "ICT Jam 2026 · กิจกรรม Game Jam ภายในคณะ ICT มหาวิทยาลัยศิลปากร · ธีม: Parallel · ระยะเวลา: 48 ชั่วโมง",
      roles: ["Solo Developer", "Popular Vote Winner", "48h Game Jam", "Steam Rework"],
      tech: ["Unreal Engine 5.8", "Blueprint", "Horror Engine", "Autodesk Maya", "Windows"],
      teamSize: "Solo Developer (ทำคนเดียว)",
      soloContext:
          "ตอนนั้นรุ่นน้องยังไม่ได้เรียน UE5 ส่วนเพื่อนกับรุ่นพี่ก็ใช้กันจนเอียนแล้วเลยอยากทำอะไรชิลๆ มากกว่า แต่ผมตั้งใจไว้แล้วว่าจะใช้ UE5 ให้ได้ (\"Techcast ทำได้ ทำไมผมจะทำไม่ได้\") เลยลุยเดี่ยวตั้งแต่ต้นจนจบใน 48 ชั่วโมง",
      award: "Popular Vote อันดับ 1 · สาขา \"ของโคตรดีทำต่อเถอะ\"",
      awardFull:
          "คว้าอันดับ 1 จากการโหวตในงาน (Popular Vote) สาขา \"ของโคตรดีทำต่อเถอะ\" หนึ่งใน 4 สาขาที่โหวตกัน (มันโดนเส้น หน้าตาดีนะเนี่ย ของโคตรดีทำต่อเถอะ และฝั่งแอนิเมชัน) ICT Jam เป็นกิจกรรมภายในคณะ ICT และผมได้สิทธิ์ให้คณะช่วยสนับสนุนทำต่อลง Steam ด้วย",
      summary:
          "เกมสยองขวัญ First-Person สไตล์ Chilla's Art (ค่ายเกมผีไอดอลของผม) เน้นปูบรรยากาศกับเล่าเรื่อง ทำคนเดียวทั้งเกมใน 48 ชั่วโมง",
      synopsis:
          "ตัวเอกติดอยู่ในห้องหอพัก (หอ 2) พอจะเดินออกจากหอกลับเจอเรื่องประหลาด ทั้งทางเดินและทุกอย่างรอบตัวค่อยๆ เพี้ยนไปหมด วิทยุในห้องแรกเล่าข่าวอุบัติเหตุรถบรรทุก 2 คันขนาบข้างอัดรถเก๋งจนบี้ หลังจากนั้นคนแถวนั้นเลยเจอเรื่องหลอนทุกครั้งที่อยู่ท่ามกลางสิ่งที่ \"ขนาบข้างขนานกันสองฝั่ง\" นี่คือวิธีที่ผมตีความโจทย์ Parallel ในแบบของตัวเอง",
      whatIDid: [
        "ออกแบบเนื้อเรื่องกับด่าน (Narrative & Level Design) เองทั้งหมด",
        "พากย์เสียงเอง และวางระบบเสียงประกอบคุมจังหวะความกดดัน",
        "เขียนระบบ Gameplay ด้วย Blueprint ทั้งระบบมุดกับจั๊มสแกร์ สวิตช์กับเงื่อนไขเปิดด่าน Trigger ต่าง ๆ ไปจนถึงระบบเปลี่ยนสภาพห้องหลังทำภารกิจเสร็จ",
        "ปั้นโมเดลตัวละครบางตัว ทำ UV กับแอนิเมชันง่ายๆ ใน Autodesk Maya แล้วก็เลือก Asset สำเร็จรูปมาดัดแปลงเพิ่มให้เสร็จทัน 48 ชม."
      ],
      highlights: [
        "**Dynamic Room Transformation:** พอกรอกรหัสผ่านถูก ระบบจะซ่อน (Hide/Disable) โครงสร้างกับพร็อพชุดเก่า แล้วเปิดชุดใหม่ (Show/Enable) ขึ้นมาแทนที่จุดเดิม ทำให้หน้าตาห้องเปลี่ยนทันที",
        "**Claustrophobic Crawl & Camera-Lock Jumpscare:** พอเดินเข้า Trigger มุดที่แคบ ระบบจะย่อขนาด Capsule ตัวละครลงแล้วล็อกมุมกล้องไม่ให้หันหลังกลับได้ คนเล่นจะได้รู้สึกอึดอัด พอคลานไปถึงกลางทางก็มี Trigger สั่งเล่น Jumpscare พร้อมดึงมุมกล้องเข้าไปหานิดหน่อย",
        "**Custom Blueprint Triggers on Horror Engine:** เอาโครงสร้าง Horror Engine ที่ศึกษามาก่อนหน้ามาต่อยอด แล้วเขียนระบบ Trigger กับลำดับเหตุการณ์เฉพาะของเกมนี้เพิ่มเองใน Blueprint"
      ],
      challenges: null, // พื้นฐานแน่นและไม่เจอบั๊กใหญ่ระหว่างทำ จึงตัดหัวข้อนี้ออก
      steamPlan:
          "กำลังทำต่อเพื่อเอาลงขายบน Steam (เป้าต้นปี 2027) ตั้งใจจะลดการพึ่ง Horror Engine ให้เหลือน้อยที่สุด แล้วเขียนระบบของเกมนี้ขึ้นมาแทนเอง",
      takeaways:
          "ถึงจะทำคนเดียวจนจบได้ แต่พอได้คุยกับรุ่นพี่ที่จบไปแล้วกับเห็นไอเดียทีมอื่นในงาน ผมรู้ตัวเลยว่ายังอ่อนประสบการณ์อีกเยอะ ยังมีไอเดียกับเทคนิคอีกมากที่ยังไปไม่ถึง ตรงนี้แหละที่กลายเป็นแรงผลักดันให้ต้องพัฒนาตัวเองต่อไปอีก",
      storyPhases: [
        {
          kicker: "ส่วนที่ 1 · 48h Game Jam",
          title: "Solo Prototype บน Unreal Engine 5.8",
          points: [
            "ลุยเดี่ยว 100% กับโจทย์ Parallel ตีความเป็นเรื่องหลอนเวลาอยู่ตรงกลางระหว่างสิ่งที่ขนาบข้างขนานกัน",
            "ทำเองตั้งแต่เนื้อเรื่อง Level Design พากย์เสียง ปั้นโมเดลกับทำ UV และแอนิเมชันเบื้องต้นใน Maya ไปจนถึงระบบ Blueprint ทั้งหมด",
            "คว้า Popular Vote อันดับ 1 สาขา \"ของโคตรดีทำต่อเถอะ\" จากผลโหวตในงาน"
          ]
        },
        {
          kicker: "ส่วนที่ 2 · ก้าวต่อไป",
          title: "Steam Rework (เป้าต้นปี 2027)",
          points: [
            "ได้สิทธิ์ให้คณะ ICT ช่วยสนับสนุนทำต่อเพื่อลงขายบน Steam",
            "ลดการพึ่ง Horror Engine ให้เหลือน้อยที่สุด แล้วเขียนระบบเฉพาะของเกมขึ้นมาแทนเอง",
            "ยกเครื่องโครงสร้างด่านกับเนื้อเรื่องใหม่ให้สมบูรณ์พร้อมวางขายจริง"
          ]
        }
      ],
      media: {
        youtubeId: "-Sa64yMsRIU",
        previewVideo: "", // วางคลิปที่ assets/video/xo2-preview.mp4 แล้วใส่ path ตรงนี้
        youtubeCaption: "Gameplay: เวอร์ชัน Game Jam 48 ชั่วโมง (คลิปเต็ม 7 นาที ตั้งแต่เริ่มจนจบเกม)",
        shortsId: "5vBscg22vjI",
        shortsCaption: "Winning Moment: บรรยากาศตอนประกาศรางวัลอันดับ 1 (เพื่อนถ่ายให้)",
        image: "assets/img/projects/xo2.png",
        gallery: [
          {
            type: "youtube",
            youtubeId: "-Sa64yMsRIU",
            label: "Gameplay 7 นาที",
            badge: "GAMEPLAY",
            caption: "Gameplay: เวอร์ชัน Game Jam 48 ชั่วโมง (คลิปเต็ม 7 นาที ตั้งแต่เริ่มจนจบเกม)"
          },
          {
            type: "youtube",
            youtubeId: "5vBscg22vjI",
            label: "Winning Moment",
            badge: "SHORTS",
            isVertical: true,
            caption: "Winning Moment: บรรยากาศตอนประกาศรางวัลอันดับ 1 (เพื่อนถ่ายให้)"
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
      featuredOrder: 3,
      flagship: false,
      title: "SplashX",
      year: "2025",
      status: "ทำเสร็จแล้ว",
      event: "โปรเจกต์วิชาออกแบบเกม 2D · โจทย์: 2D Side-Scrolling Platformer · ระยะเวลา: ประมาณ 3 เดือน",
      roles: ["Lead Programmer", "Project Manager", "Gameplay Designer", "Team of 5"],
      tech: ["Unity", "C#", "PC"],
      teamSize: "5 คน",
      summary: "เกมแอ็กชัน 2D ที่ผู้เล่นรับบทเป็นเคียว ฝ่ากรุงเทพฯ ยุคอนาคตเพื่อกู้โลกจากหุ่นยนต์ที่กำลังจะทำลายทุกอย่าง ได้แรงบันดาลใจจาก Metal Slug แต่ผมอยากให้เน้นสู้ระยะประชิดมากกว่า",
      synopsis: "กรุงเทพฯ ยุคอนาคตโดนหุ่นยนต์บุก ผู้เล่นรับบทเป็นเคียวที่ต้องฝ่าด่านไปถึงตัวการเพื่อกู้โลก เกมนี้เน้นสีสันฉูดฉาดกับคาแรกเตอร์ตัวละครที่โดดเด่น",
      whatIDid: [
        "เขียนระบบฝั่งเกมเพลย์ ทั้งระบบต่อสู้ Movement ฟิสิกส์ของเกม และระบบคัตซีน",
        "ทำ AI ศัตรูทุกแบบกับระบบบอสทั้ง 2 ตัว",
        "เป็น Project Manager ออกแบบ Core Loop แล้วคอยจับไอเดียของเพื่อนในทีมมารวมให้อยู่ในเกมเดียวกัน",
        "รับงานระบบเสียงมาทำเพิ่มช่วงท้ายเพื่อให้เกมเสร็จทันส่ง",
        "ของทุกอย่างในเกมทีมทำเองหมด ไม่ใช้ Asset สำเร็จรูป ส่วนงานภาพทำร่วมกับเพื่อนสาย Art"
      ],
      highlights: [
        "**ระบบต่อสู้:** ถึงจะเป็นเกมแนวนี้เกมแรกของผม แต่ใส่ท่าไปเยอะ มีทั้งคอมโบหลายปุ่ม โจมตีระยะไกล และคอมโบกลางอากาศ แถมมีท่าไม้ตายอีก 3 แบบ คือ Berserker, Vampire และ Time Control",
        "**AI ศัตรูหลายแบบ:** ศัตรูบินมีทั้งตัวตีใกล้กับตัวยิงไกล บางตัวโผล่มาเป็น Event ก่อกวน ส่วนศัตรูบนพื้นก็แบ่งหน้าที่กันชัด มีตัวตีประชิดเลือดเยอะ ตัวยิงกระสุนติดตาม ตัวยิงกระสุนตรง และตัวยิงเลเซอร์ไปข้างหน้า",
        "**บอส 2 ตัว:** ตัวแรกเป็นธีมคาสิโน มือซ้ายกับมือขวาตีแยกกัน มีทั้งท่าแนวตั้งกับแนวนอน ส่วนตัวที่สองมีหลายเฟส พอเปลี่ยนเฟสก็จะมีลูกเล่นใหม่โผล่มาเพิ่ม"
      ],
      challenges: [
        "นี่เป็นงานกลุ่มครั้งแรกของผม ตอนเริ่มไม่ได้วางรากฐานระบบไว้ก่อน นึกอยากทำอะไรก็ใส่เลย",
        "ผลคือหลายส่วนไม่เข้ากัน ทั้งบังคับกับตีแล้วออกมาแปลกๆ AI ทำงานพิลึก ระบบด่านไม่มีโครงสร้างร่วมกัน แถมเสียงตัวละครก็ไปคนละทาง",
        "สุดท้ายต้องไล่เช็กทีละส่วนว่าผิดตรงไหน แล้วค่อยๆ แก้จนเกมเล่นได้ครบทุกระบบ"
      ],
      takeaways: "งานนี้สอนให้รู้เลยว่าวางแผนก่อนลงมือสำคัญกว่าที่คิด ทุกวันนี้ก่อนเริ่มเขียนระบบไหน ผมจะไล่คิดก่อนว่าตรงไหนพังได้บ้าง ทั้งเคสที่พอเดาได้กับเคสที่ไม่คาดคิด พอได้ไล่แก้บั๊กทั้งโปรเจกต์ก็มองปัญหาเป็นระบบขึ้น รู้ว่าจะเขียนโค้ดยังไงให้บั๊กเกิดน้อยตั้งแต่แรก ส่วนตอนเป็น PM ครั้งแรกก็เข้าใจเลยว่าทำงานเป็นทีมไม่ได้จบแค่แบ่งงานเสร็จ แต่ต้องคอยตามดูด้วยว่าแต่ละส่วนเดินไปถึงไหนแล้ว",
      media: {
        youtubeId: "Fdgym5LvXF0",
        previewVideo: "", // วางคลิปที่ assets/video/splashx-preview.mp4 แล้วใส่ path ตรงนี้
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
      featuredOrder: 4,
      flagship: false,
      title: "my PET is A VERY VERY normal pet",
      year: "2025",
      status: "ทำเสร็จแล้ว",
      event: "ICT Game Jam ครั้งที่ 1 (คณะ ICT ศิลปากร) · ระยะเวลา 48 ชั่วโมง",
      roles: ["Gameplay Programmer", "48h Game Jam", "Team of 8"],
      tech: ["Unity", "C#", "Windows", "Web (itch.io)"],
      teamSize: "8 คน",
      summary: "เกมเลี้ยงสัตว์ที่ให้เราป้อนอาหารแล้วลุ้นว่าจะวิวัฒนาการไปได้ไกลแค่ไหน และจะกลายเป็นตัวอะไร ทำกันเป็นทีม 8 คนใน 48 ชั่วโมงที่งาน ICT Game Jam ครั้งที่ 1",
      synopsis: "ไอเดียมาจาก Homegrown Pet ตอนนั้นได้ทำกับรุ่นน้องหลายคนที่ชอบวาดรูป น้องๆ อยากวาดตัวละครกันสนุกๆ เกมเลยออกมาแบบระบบไม่เยอะแต่เน้นงานอาร์ต",
      whatIDid: [
        "เขียนระบบ Game Loop ตั้งแต่เริ่มเกมจนจบ",
        "ทำระบบวิวัฒนาการ กำหนดว่าให้อาหารแบบไหนแล้วสัตว์เลี้ยงจะโตเป็นร่างไหน และแตกสายไปเป็นตัวอะไรได้บ้าง",
        "ทำระบบสุ่มอาหาร ตัวนับเวลา และเงื่อนไขจบเกม",
        "งานอาร์ตตัวละครเป็นฝีมือรุ่นน้องในทีม ผมดูแลฝั่งระบบ"
      ],
      highlights: [
        "**วิวัฒนาการแบบแตกสาย:** อาหารแต่ละอย่างมีผลต่อร่างในแต่ละขั้นไม่เหมือนกัน ระหว่างทางกินอะไรเข้าไป ร่างสุดท้ายก็ออกมาต่างกัน",
        "**สุ่มอาหารกับจับเวลา:** อาหารแต่ละรอบสุ่มมาจากหลายชนิด มีตัวนับเวลาและเงื่อนไขจบเกม"
      ],
      challenges: [
        "นี่เป็นงานแรกที่ผมใช้ Unity จริงจัง ตอนนั้นยังไม่ค่อยเข้าใจระบบเอนจินเท่าไหร่",
        "เลยเขียนแบบ Hard Code ตรงๆ ไม่ได้วาง Logic ซับซ้อนอะไร ขอแค่ให้เกมเล่นได้ทันส่ง"
      ],
      takeaways: "ถ้าได้กลับไปทำใหม่ ผมจะปรับเงื่อนไขวิวัฒนาการให้สมดุลและสมเหตุสมผลกว่าเดิม แล้วหาวิธีให้อาหารที่คนเล่นคุมเองได้มากกว่ารอสุ่มอย่างเดียว จะเพิ่มหน้า Gallery ด้วย คนเล่นจะได้เห็นชัดๆ ว่าปลดล็อกตัวไหนกับฉากจบไหนไปแล้ว ยังเหลือตัวไหนที่ยังไม่เคยเจออีก แต่สิ่งที่ผมจำได้แม่นที่สุดจากงานนี้คือ 48 ชั่วโมงที่ได้ลุยกับรุ่นน้องและเพื่อนในทีม",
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
      summary: "ม็อดที่ตั้งความยาวกลางวันกับกลางคืนแยกกันได้ อยากได้กลางวันยาวๆ หรือกลางคืนยาวจนหลอนก็ปรับใน config ได้เลย แล้วยังมีคำสั่งหยุดเวลาไว้ให้แอดมินใช้ตอนรอคนหรือจัดอีเวนต์ด้วย",
      highlights: [
        "**แยกกลางวันกับกลางคืน:** ผมปิดระบบเดินเวลาเดิมของเกม (doDaylightCycle) แล้วเดินเวลาเองทุก tick ผ่าน LevelTickEvent โดยคำนวณความเร็วจาก 12000 หารด้วยจำนวน tick ที่ตั้งไว้ เศษทศนิยมที่เหลือจะเก็บสะสมไว้ (Accumulator) จนครบ 1 แล้วค่อยขยับเวลา",
        "**ทำไมไม่ใช้ Mixin:** ใช้ Event แล้วชนกับม็อดอื่นน้อยกว่า อัปเดตแพตช์ย่อยก็ไม่พัง แถมเอาไปต่อยอดเป็น Made In Sleep ได้ง่ายด้วย",
        "**คำสั่ง /daytime pause:** หยุดดวงอาทิตย์กับดวงจันทร์ไว้กับที่ได้ทันที"
      ],
      challenges: [
        "**เวลาเดินเร็วเป็น 2 เท่า:** ตั้งให้กลางวันยาว 10 นาที แต่ในเกมผ่านไปหมดใน 5 นาที ไล่ดูแล้วพบว่าเผลอลงทะเบียนตัวเดินเวลาซ้ำสองที่ เลยลบตัวที่ซ้ำออกให้เหลือที่เดียว (Double Event Registration)",
        "**สั่งหยุดเวลาแล้ว พอรีสตาร์ทเซิร์ฟเวอร์ เวลากลับมาเดินเอง:** ตอนแรกม็อดจำสถานะหยุดไว้ในหน่วยความจำ ปิดเครื่องแล้วก็ลืม ผมเลยให้บันทึกค่านี้ลงไฟล์เซฟของโลกแทน (SavedData)",
        "**สั่งหยุดเวลาไว้ แต่พอทุกคนนอน เกมก็ข้ามไปเช้าอยู่ดี:** ระบบนอนเดิมของเกมทำงานทับคำสั่งที่ตั้งไว้ ผมเลยดักจังหวะที่เกมกำลังจะข้ามเวลาแล้วยกเลิกไป จุดนี้เลยกลายเป็นทางเชื่อมให้ Made In Sleep มาคุมการนอนต่อได้ด้วย (SleepFinishedTimeEvent)"
      ],
      media: { image: "assets/img/thumbnail/daytimecontrol.png", imageFit: "contain" },
      links: [
        { label: "ดูบน CurseForge", url: "https://www.curseforge.com/minecraft/mc-mods/daytimecontrol" }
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
      summary: "ส่วนเสริมของ DayTimeControl เปลี่ยนการนอนจากหลับปุ๊บเช้าปั๊บ มาเป็นเร่งเวลาให้เห็นพระอาทิตย์ค่อยๆ ขึ้น ระหว่างนอนเลือดก็ค่อยๆ ฟื้น ยิ่งในเซิร์ฟมีคนนอนเยอะ เวลาก็ยิ่งเร่งเร็ว",
      highlights: [
        "**เร่งเวลาตามจำนวนคนนอน:** ใช้ตัวคำนวณเวลาของ DayTimeControl เช่น ออนไลน์อยู่ 10 คน นอน 6 คน เวลาจะเร่ง 60% ของความเร็วสูงสุด (ค่าเริ่มต้น 10 เท่า) ไม่ต้องเถียงกันแล้วว่าใครต้องไปนอน",
        "**งีบตอนกลางวันได้:** นอนกลางวันจะไม่เร่งเวลา แต่เลือดจะค่อยๆ ฟื้น (ค่าเริ่มต้นคือ 1 HP ทุก 10 วินาที)",
        "**คุมเวลาเองทั้งหมด:** ปิดกฎ playersSleepingPercentage ของเกม แล้วใช้ระบบของ DayTimeControl แทน ความยาวกลางวันกลางคืนที่ตั้งไว้เลยไม่เพี้ยน"
      ],
      challenges: [
        "**กดงีบตอนเช้า แล้วโดนดีดออกจากเตียงทันที:** ระบบปลุกตอนเช้าไม่รู้ว่าคนนี้เพิ่งล้มตัวลงนอน เลยปลุกทุกคนที่อยู่บนเตียง ผมแก้ให้ระบบจำไว้ว่าใครนอนข้ามคืนมาจริง แล้วปลุกเฉพาะคนกลุ่มนั้น (wasNightSleeping)",
        "**แอดมินที่บินดูอยู่ทำให้เวลาเร่งช้าลง:** ตอนแรกม็อดนับผู้เล่นโหมดผู้ชม (Spectator) รวมเป็นคนที่ไม่ยอมนอนด้วย ผมเลยแก้ให้กรองโหมดผู้ชมออกจากการนับ",
        "**นอนข้ามคืนแล้ว ตื่นมาฝนยังตกอยู่:** ปกติเกมจะล้างฝนให้ตอนวาร์ปไปเช้า แต่ม็อดผมใช้วิธีเร่งเวลาแทนที่จะวาร์ป ฝนเลยไม่หยุด เลยแก้ให้สั่งรีเซ็ตสภาพอากาศตอนปลุกผู้เล่นแทน",
        "**ฟื้นเลือดไม่เท่ากัน:** บางคนนอนแค่ 1 วินาทีก็ได้เลือด อีกคนต้องรอครบ 10 วินาที เพราะระบบไปนับตามนาฬิกาของโลก ไม่ได้นับจากตอนที่แต่ละคนเริ่มนอน ผมเลยเปลี่ยนให้จับเวลาแยกรายคน (นับตาม UUID)"
      ],
      media: { image: "assets/img/thumbnail/madeinsleep.png", imageFit: "contain" },
      links: [
        { label: "ดูบน CurseForge", url: "https://www.curseforge.com/minecraft/mc-mods/made-in-sleep-smooth-sleep-time-lapse-and-health" },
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
      summary: "ม็อดที่ทำให้กลางคืนน่ากลัวขึ้นด้วยจำนวน ไม่ต้องพึ่งบอสใหญ่ แค่ซอมบี้กับโครงกระดูกตาแดงมาเป็นฝูงก็พอ เจอ 20 ตัวแทนที่จะเจอแค่ 2 ตัว ใส่เกราะดีแค่ไหนก็โดนรุมได้",
      highlights: [
        "**แอดมินจัดตารางฝูงได้เอง:** ตั้งใน config ได้ว่าวันไหนจะมีมอนอะไรมาบ้าง",
        "**นับวันได้ 2 แบบ:** จะนับตามเวลาเซิร์ฟเวอร์ หรือนับแยกตามเวลาผู้เล่นแต่ละคนก็ได้",
        "**ใช้มอนจากม็อดอื่นได้:** ไม่จำกัดแค่มอนในเกมเดิม",
        "**เสกขึ้นมาเป็นฝูง:** ไม่ได้รอให้เกิดตามระบบปกติของเกม แต่ม็อดเสกขึ้นมาเองเลย"
      ],
      challenges: [
        "**ฝูงไปเกิดในบ้านหรือโผล่ตรงหน้าผู้เล่น:** เพราะไม่ได้เกิดตามระบบปกติของเกม เลยไม่สนว่าตรงนั้นคือห้องนอนใคร ผมเลยเขียนให้ม็อดเช็กจุดเกิดก่อนเสกทุกครั้ง เช่น ตรงนั้นเห็นท้องฟ้าไหม มีแสงไฟไหม รวมกับเงื่อนไขอื่นอีกหลายข้อ ฝูงจะได้ไม่ไปโผล่ในถ้ำหรือในบ้าน"
      ],
      media: { image: "assets/img/thumbnail/simplehorde.png", imageFit: "contain" },
      links: [
        { label: "ดูบน CurseForge", url: "https://www.curseforge.com/minecraft/mc-mods/nlnzao-nloobneon-simple-horde" }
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
      summary: "ม็อดช่วยให้เข้าโลกหรือเข้าเซิร์ฟเร็วขึ้น ไม่ได้เพิ่ม FPS แต่จะโหลดเฉพาะของที่จำเป็นก่อนให้เข้าไปเล่นได้เลย ส่วน chunk ที่เหลือค่อยๆ โหลดตามมาในเบื้องหลัง และไม่เปลี่ยนอะไรในเกมเพลย์",
      highlights: [
        "**จัดลำดับการโหลดใหม่:** แยกงานตอนสร้างโลกเป็นงานที่ต้องเสร็จก่อนเข้าเล่น กับงานที่รอได้",
        "**เล่นได้เร็วขึ้น:** ลดเวลาที่เกมค้างรอตอนเริ่ม แล้วให้ chunk รอบๆ ตัวโหลดตามมาทีหลัง"
      ],
      challenges: [
        "**ไม่รู้ว่าอะไรต้องโหลดก่อนหรือเลื่อนไปทีหลังได้:** ถ้าเผลอเลื่อนงานที่ระบบหลักต้องใช้ตอนเข้าโลก เกมจะค้างทันที ผมเลยต้องไล่ทดสอบทีละส่วนเพื่อแยกให้ชัดว่าส่วนไหนเลื่อนไปโหลดเบื้องหลังได้จริง"
      ],
      media: { image: "assets/img/thumbnail/loadstep.jpg", imageFit: "contain" },
      links: [
        { label: "ดูบน CurseForge", url: "https://www.curseforge.com/minecraft/mc-mods/loadstep" }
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
      summary: "ม็อดคู่กับ LoadStep แต่ตัวนี้เน้นตอนเปิดเกม จะโหลดเฉพาะของที่จำเป็นให้เข้าหน้าเมนูก่อน ส่วนที่ยังไม่ใช้ค่อยโหลดตามมาในเบื้องหลัง พอโหลดครบแล้ว เกมก็ทำงานเหมือนเดิมทุกอย่าง",
      highlights: [
        "**ถึงหน้าเมนูเร็วขึ้น:** เลื่อนงานที่ยังไม่ต้องใช้ไปทำตอนที่ต้องใช้จริง",
        "**ไม่ยุ่งกับเกมเพลย์:** ไม่แก้ระบบสร้างโลกหรือกลไกในเกม ออกแบบมาให้ลงคู่กับม็อด optimize ตัวอื่นได้ด้วย"
      ],
      challenges: [
        "**ทำง่ายกว่า LoadStep เยอะ:** เพราะทำทีหลัง เลยรู้แล้วว่าอะไรเลื่อนได้อะไรห้ามเลื่อน ปัญหาที่เคยเจอตอนทำ LoadStep ก็รู้วิธีแก้หมดแล้ว"
      ],
      media: { image: "assets/img/thumbnail/loadleak.png", imageFit: "contain" },
      links: [
        { label: "ดูบน CurseForge", url: "https://www.curseforge.com/minecraft/mc-mods/loadleak" }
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
      summary: "ส่วนเสริมของ Iron's Spells 'n Spellbooks ที่เพิ่มสูตรคราฟต์ Arcane Essence จาก Lapis Lazuli คู่กับ Amethyst Shard หรือ Diamond ทำด้วย JSON ล้วน เป็นม็อดเล็กๆ แต่ยอดโหลดสูงติดอันดับ Top 3 ของผม",
      media: { image: "assets/img/thumbnail/arcaneessence.png" },
      links: [
        { label: "ดูบน CurseForge", url: "https://www.curseforge.com/minecraft/mc-mods/craftable-arcane-essence" }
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
        { label: "ดูบน CurseForge", url: "https://www.curseforge.com/minecraft/mc-mods/craftablevillageregg" }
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
      summary: "ทำให้น้ำยาซ้อนกันได้สูงสุด 16 ขวด ปรับจำนวนใน config ได้ ใช้ได้ทั้งน้ำยาเกมเดิมกับน้ำยาจากม็อดอื่น",
      challenges: [
        "**ดูง่ายแต่แก้ยาก:** เกมออกแบบมาให้น้ำยาอยู่ทีละขวด ดื่มแล้วก็แค่เปลี่ยนขวดนั้นเป็นขวดเปล่า พอซ้อนได้ 16 ขวด เกมเลยไม่รู้ว่าดื่มไปขวดเดียวแล้วต้องทำยังไงกับที่เหลือ ผมเลยดักจังหวะดื่มแล้วคำนวณใหม่เอง ให้กองน้ำยาลดลงทีละขวดและได้ขวดเปล่าออกมาถูกจำนวน"
      ],
      media: { image: "assets/img/thumbnail/fixpotion.png" },
      links: [
        { label: "ดูบน CurseForge", url: "https://www.curseforge.com/minecraft/mc-mods/fixpotioninventory" }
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
        "**หมูยังกลายเป็นซอมบี้อยู่ดี:** ใส่ Mod ID ในไฟล์ย่อยไม่ตรงกับไฟล์หลัก ทำให้ Forge ไม่โหลดโค้ดส่วนนั้นมาทำงาน พอแก้ชื่อให้ตรงกันก็ทำงานปกติ แล้วผมเพิ่ม Tag กันกลายร่างไว้กันพลาดอีกชั้น",
        "**เกมไม่อ่านไฟล์ตั้งค่า:** ผมสร้างโฟลเดอร์เป็นชื่อเดียวยาวๆ คั่นด้วยจุด แต่เกมต้องการโฟลเดอร์ซ้อนกันทีละชั้น เลยแก้ให้ซ้อนกันถูกชั้น",
        "**เกิดเยอะเกินไป แถมเกิดตอนกลางวันด้วย:** ผมลดอัตราการเกิดลงให้เหลือทีละ 1-2 ตัว แล้วเขียนโค้ดดักไม่ให้เกิดตอนกลางวัน"
      ],
      media: { image: "assets/img/thumbnail/hogpig.png" },
      links: [
        { label: "ดูบน CurseForge", url: "https://www.curseforge.com/minecraft/mc-mods/hog-and-pig-in-overworld-hoglin-and-piglin-in" }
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
        "**สีเพี้ยน:** สีเส้นแสงออกมาเพี้ยนจากที่ตั้งไว้นิดหน่อย เลยต้องค่อยๆ จูนจนได้สีที่ต้องการ"
      ],
      media: { image: "assets/img/thumbnail/neonsword.png" },
      links: [
        { label: "ดูบน CurseForge", url: "https://www.curseforge.com/minecraft/mc-mods/nepicloob-neonsword" }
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
      summary: "พอออกจากเกม ร่างโคลนของเราจะนอนหลับอยู่ตรงนั้นพร้อมของในกระเป๋า ถ้ามีคนฆ่าร่างนี้ ของข้างในก็จะดรอป เพื่อนจะช่วยปกป้องหรือแอบปล้นก็ได้",
      challenges: [
        "**บั๊กปั๊มของ:** ถ้ามีคนกำลังค้นกระเป๋าร่างโคลนอยู่แล้วเจ้าของล็อกอินกลับมาพอดี ร่างโคลนจะหายไปแต่หน้าต่างกระเป๋าของคนค้นไม่ปิดตาม เลยหยิบของซ้ำออกมาได้ ผมแก้ให้หน้าต่างปิดเองทันทีตอนร่างหายไป หรือตอนคนค้นเดินห่างออกไปเกิน 8 บล็อก",
        "**ร่างโคลนตายเพราะติดกำแพง:** ท่านอนทำให้ hitbox เล็กเหลือแค่จุดเดียว คลิกโดนยากมาก แต่พอขยายให้ใหญ่ขึ้น ร่างก็ไปเกยบล็อกข้างๆ จนโดนดาเมจจมกำแพง ผมเลยล็อกขนาด hitbox ไว้ให้คงที่ แล้วปิดดาเมจติดกำแพงให้ร่างนี้โดยเฉพาะ",
        "**ของหายเพราะกระเป๋าใหญ่เกิน:** ตอนแรกผมทำกระเป๋าร่างโคลนไว้ 54 ช่อง แต่กระเป๋าผู้เล่นจริงมีแค่ 36 ช่อง ของที่คนอื่นยัดเพิ่มเข้าไปเลยหายตอนเจ้าของกลับมา เลยลดกระเป๋าเหลือ 36 ช่อง แล้วให้ชุดเกราะอยู่กับตัวผู้เล่นจริงแทน",
        "**เกมแครชตอนมองเห็นร่างโคลน:** ฝั่งเซิร์ฟเวอร์สร้างร่างได้แล้ว แต่ฝั่งผู้เล่นไม่มีคำสั่งวาดร่างนี้ขึ้นจอ เลยเขียนตัววาดร่างเพิ่มโดยใช้โมเดลกับสกินของผู้เล่น (Custom Renderer)"
      ],
      media: { image: "assets/img/thumbnail/offlineavatar.jpg" },
      links: [
        { label: "ดูบน CurseForge", url: "https://www.curseforge.com/minecraft/mc-mods/offline-avatar" }
      ]
    },
    {
      id: "ai-game",
      category: "unreal",
      tier: "pinned",
      featured: true,
      featuredOrder: 5,
      flagship: false,
      title: "AI สำหรับเกม",
      year: "2025",
      status: "ส่งงานแล้ว · ได้ 18/20 คะแนน",
      event: "วิชา 802255 ปัญญาประดิษฐ์สำหรับเกม · คณะ ICT ศิลปากร",
      roles: ["AI Programmer", "Behavior Tree", "Class Project", "18/20 คะแนน"],
      tech: ["Unreal Engine 5.4", "Blueprint", "Behavior Tree", "Blackboard"],
      teamSize: "งานเดี่ยว + งานกลุ่ม 3 คน",
      summary: "งานวิชาปัญญาประดิษฐ์สำหรับเกม ผมทำ AI สายแทงค์ใช้หมัดที่พุ่งเข้าใส่ศัตรูตรงๆ คุมทั้งหมดด้วย Behavior Tree ใน UE5.4 ส่วนงานกลุ่มรับหน้าที่เขียน Blackboard กับระบบส่งข้อมูล ให้ AI 3 ตัวรู้ว่าเพื่อนอยู่ตรงไหนแล้วตัดสินใจกันเองว่าใครจะได้เข้าตี",
      synopsis: "โจทย์ให้ทุกคนในทีมทำ AI คนละตัว แล้วเอามารวมเป็นทีม 3 ตัวที่ต้องช่วยกันสู้ ตัวผมเป็นสายแทงค์ ไม่มีอะไรซับซ้อน วิ่งเข้าไปต่อยเลย คลิปนี้เป็นส่วนงานเดี่ยวที่ผมทำ",
      whatIDid: [
        "งานเดี่ยว: ทำ AI ตัวละครสายแทงค์ใช้หมัดเองทั้งตัว ตั้งแต่วิ่งเข้าหาเป้า คำนวณว่าจะตียังไง ไปจนถึงเลือกท่าโจมตี",
        "ระบบท่าโจมตีมี 4 แบบ คือ เบา กลาง หนัก และอัลติ",
        "ระบบอัลติเขียนเอง ส่วนโมเดลค้อนเป็น Asset ที่โหลดมา แล้วผมทำ Texture ใส่เอง",
        "งานกลุ่ม: เขียน Blackboard กับระบบส่งข้อมูลระหว่าง AI ทั้ง 3 ตัว"
      ],
      highlights: [
        "**คิดคะแนนว่าใครได้ตี:** เอา Stamina, HP และระยะห่างจากศัตรูมาคำนวณเป็นคะแนน ตัวไหนได้คะแนนสูงสุดจะได้เข้าโจมตี",
        "**เลือกท่าตาม Stamina:** AI ดูว่าตอนนี้เหลือ Stamina เท่าไหร่ แล้วค่อยเลือกว่าจะตีเบา กลาง หนัก หรือปล่อยอัลติ",
        "**AI จำเพื่อน:** ตอนเริ่มเกม AI แต่ละตัวจะจำเพื่อนในทีมไว้ แล้วแบ่งระยะกับตำแหน่งกันเอง จะได้ไม่ไปยืนเบียดกัน"
      ],
      challenges: [
        "เจอปัญหาเยอะพอสมควร ทั้ง AI ไม่ค่อยเช็กกันเอง ข้อมูลที่ส่งหากันออกมาแปลกๆ และ Behavior Tree คำนวณผิด",
        "สุดท้ายต้องนั่งไล่เขียน Blueprint แก้ทีละจุด ทั้งระบบใช้เวลาทำประมาณ 1 เดือน"
      ],
      takeaways: "ได้ 18 เต็ม 20 คะแนน อาจารย์ชมแต่ก็มีบางจุดที่ยังพลาดอยู่ สิ่งที่ได้มากกว่าคะแนนคือผมเขียน Blueprint คล่องขึ้นเยอะและใช้ Behavior Tree เป็นจริงๆ และงานสาย AI กับ NPC ก็เป็นทางที่อยากไปต่ออยู่แล้วด้วย",
      media: {
        youtubeId: "wkVSISHK7nA",
        previewVideo: "", // วางคลิปที่ assets/video/ai-game-preview.mp4 แล้วใส่ path ตรงนี้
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

  // ทักษะ — ระบุ icon จาก window.TOOL_ICONS (js/tool-icons.js) เพื่อโชว์โลโก้หน้าชื่อ
  // ถ้าไม่มีโลโก้ของเครื่องมือนั้น ใส่แค่ name ได้เลย
  skills: {
    "ถนัด": [
      { name: "Roblox Studio", icon: "roblox", note: "" },
      { name: "Lua", icon: "lua" },
      { name: "Unreal Engine 5 · Blueprint", icon: "unrealengine" },
      { name: "Unity · C#", icon: "unity" },
      { name: "Java", icon: "openjdk" }
    ],
    "ใช้งานได้": [
      { name: "Godot", icon: "godotengine" },
      { name: "Ren'Py", icon: "renpy" },
      { name: "GameMaker", icon: "gamemaker" },
      { name: "C++", icon: "cplusplus" },
      { name: "Python", icon: "python" }
    ],
    "เครื่องมือ": [
      { name: "Autodesk Maya", icon: "autodesk" },
      { name: "Git / GitHub", icon: "git" },
      { name: "Rojo" },
      { name: "Linux (Pop!_OS)", icon: "linux" }
    ]
  },

  awards: [
    {
      date: "2026",
      title: "Popular Vote อันดับ 1 สาขา \"ของโคตรดีทำต่อเถอะ\"",
      text: "XOII (หอ 2) · ICT Jam 2026 (48-Hour Game Jam · กิจกรรมภายในคณะ ICT) จากผลโหวตในงาน พร้อมสิทธิ์ให้คณะสนับสนุนทำต่อลง Steam"
    }
  ]
};