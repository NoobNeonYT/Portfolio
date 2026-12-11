/**
 * Portfolio SPA — Hash Router, View Renderer, YouTube Facade & Modrinth Stats.
 * Reads all content exclusively from window.PORTFOLIO_DATA.
 */
(function () {
  "use strict";

  let currentRoute = null;
  const modrinthCache = new Map();

  /**
   * Compute category keys that actually have at least one project.
   * @param {object} data
   * @returns {string[]}
   */
  function getActiveCategoryKeys(data) {
    const categories = (data && data.categories) || {};
    const projects = (data && data.projects) || [];
    return Object.keys(categories).filter((key) =>
      projects.some((p) => p.category === key)
    );
  }

  /**
   * Compute valid SPA routes dynamically from active categories.
   * @param {object} data
   * @returns {string[]}
   */
  function getValidRoutes(data) {
    return ["home", ...getActiveCategoryKeys(data), "about"];
  }

  const ROLE_COLOR_RULES = [
    {
      cls: "role-badge--red",
      match: ["solo", "programmer", "java mod"]
    },
    {
      cls: "role-badge--cyan",
      match: ["design", "systems", "modpack", "steam", "coming"]
    },
    {
      cls: "role-badge--amber",
      match: ["level", "tools", "live ops", "server ops", "3d artist", "winner", "1st", "game jam", "48h"]
    }
  ];

  /**
   * Check whether a value is missing or an explicit TODO placeholder.
   * @param {string|number|undefined|null} val
   * @returns {boolean}
   */
  function isTodo(val) {
    if (val === undefined || val === null) return true;
    const str = String(val).trim();
    return str === "" || str.toUpperCase().startsWith("TODO");
  }

  /**
   * Resolve localized profile name safely whether profile.name is string or { en, th }.
   * @param {object} profile
   * @param {"en"|"th"} [lang]
   * @returns {string}
   */
  function getProfileName(profile, lang = "en") {
    if (!profile || !profile.name) return "";
    if (typeof profile.name === "string") return profile.name;
    return profile.name[lang] || profile.name.en || profile.name.th || "";
  }

  /**
   * Escape HTML special characters for safe string interpolation.
   * @param {string} str
   * @returns {string}
   */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /**
   * Resolve role badge color class based on role label.
   * @param {string} role
   * @returns {string}
   */
  function getRoleBadgeClass(role) {
    const lower = String(role).toLowerCase();
    for (const rule of ROLE_COLOR_RULES) {
      if (rule.match.some((kw) => lower.includes(kw))) {
        return rule.cls;
      }
    }
    return "role-badge--red";
  }

  /**
   * Prefix relative asset paths cleanly with "./".
   * @param {string} path
   * @returns {string}
   */
  function toRelativeAsset(path) {
    if (!path) return "";
    if (/^(https?:)?\/\//i.test(path) || path.startsWith("./")) return path;
    return `./${path.replace(/^\/+/, "")}`;
  }

  /**
   * Create a guide-image fallback for missing video/image media,
   * with a final HUD/parchment fallback if even the guide image is unavailable.
   * @param {string} title
   * @param {"video"|"image"} [kind="video"]
   * @returns {HTMLElement}
   */
  function createMediaPlaceholder(title, kind = "video") {
    const wrap = document.createElement("div");
    wrap.className = "media-guide";

    const guideImg = document.createElement("img");
    guideImg.className = "media-box__img";
    guideImg.src = kind === "image" ? "./assets/img/guide-image.png" : "./assets/img/guide-video.png";
    guideImg.alt = `${title} temporary ${kind} placement guide`;
    guideImg.width = 640;
    guideImg.height = 360;
    guideImg.loading = "lazy";
    guideImg.decoding = "async";

    const caption = document.createElement("span");
    caption.className = "media-guide__caption";
    caption.textContent = `${kind === "image" ? "IMAGE" : "VIDEO"} GUIDE · ${title}`;

    guideImg.addEventListener("error", () => {
      const fallback = document.createElement("div");
      fallback.className = "media-placeholder";
      fallback.innerHTML =
        `<span class="media-placeholder__tag">CLIP INCOMING</span>` +
        `<span class="media-placeholder__sub">${escapeHtml(title)}</span>`;
      wrap.replaceWith(fallback);
    });

    wrap.appendChild(guideImg);
    wrap.appendChild(caption);
    return wrap;
  }

  /**
   * Build a media container (16:9 or 9:16) with YouTube facade or graceful image/HUD fallback.
   * @param {object} project
   * @param {object} [options]
   * @param {string} [options.youtubeId]
   * @param {boolean} [options.isVertical]
   * @param {boolean} [options.hideAward]
   * @param {string} [options.ariaLabel]
   * @returns {HTMLElement}
   */
  function createMediaBox(project, options = {}) {
    const box = document.createElement("div");
    box.className = options.isVertical ? "media-box media-box--vertical" : "media-box";

    if (project.award && !options.hideAward) {
      const ribbon = document.createElement("span");
      ribbon.className = "award-ribbon";
      ribbon.textContent = project.award;
      box.appendChild(ribbon);
    }

    const ytId = options.youtubeId !== undefined
      ? options.youtubeId
      : (project.media && project.media.youtubeId);
    const imgPath = project.media && project.media.image;

    if (!isTodo(ytId)) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "yt-facade";
      btn.setAttribute(
        "aria-label",
        options.ariaLabel || `Play gameplay video for ${project.title}`
      );

      const thumb = document.createElement("img");
      thumb.className = "media-box__img";
      thumb.src = `https://i.ytimg.com/vi/${encodeURIComponent(ytId)}/hqdefault.jpg`;
      thumb.alt = `${project.title} video thumbnail`;
      thumb.width = options.isVertical ? 360 : 480;
      thumb.height = options.isVertical ? 640 : 360;
      thumb.loading = "lazy";
      thumb.decoding = "async";

      const playBadge = document.createElement("span");
      playBadge.className = "yt-facade__play";
      playBadge.setAttribute("aria-hidden", "true");
      playBadge.innerHTML = `<span class="yt-facade__play-icon"></span>`;

      btn.appendChild(thumb);
      btn.appendChild(playBadge);

      btn.addEventListener("click", () => {
        const iframe = document.createElement("iframe");
        iframe.src = `https://www.youtube.com/embed/${encodeURIComponent(ytId)}?autoplay=1&rel=0`;
        iframe.title = options.ariaLabel || `${project.title} video`;
        iframe.loading = "lazy";
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        iframe.allowFullscreen = true;

        btn.replaceWith(iframe);
        const ribbonEl = box.querySelector(".award-ribbon");
        if (ribbonEl) ribbonEl.remove();
        window.dispatchEvent(
          new CustomEvent("video:play", { detail: { projectId: project.id } })
        );
      });

      box.appendChild(btn);
      return box;
    }

    if (!isTodo(imgPath)) {
      const img = document.createElement("img");
      img.className = "media-box__img";
      img.src = toRelativeAsset(imgPath);
      img.alt = `${project.title} screenshot`;
      img.width = 640;
      img.height = 360;
      img.loading = "lazy";
      img.decoding = "async";
      img.addEventListener("error", () => {
        img.replaceWith(createMediaPlaceholder(project.title));
      });
      box.appendChild(img);
      return box;
    }

    box.appendChild(createMediaPlaceholder(project.title));
    return box;
  }

  /**
   * Build role badges and tech tags.
   * @param {string[]} roles
   * @param {string[]} tech
   * @returns {DocumentFragment}
   */
  function createBadgesFragment(roles, tech) {
    const frag = document.createDocumentFragment();

    if (roles && roles.length) {
      const roleRow = document.createElement("div");
      roleRow.className = "badge-row";
      roles.forEach((r) => {
        const span = document.createElement("span");
        span.className = `role-badge ${getRoleBadgeClass(r)}`;
        span.textContent = r;
        roleRow.appendChild(span);
      });
      frag.appendChild(roleRow);
    }

    if (tech && tech.length) {
      const techRow = document.createElement("div");
      techRow.className = "badge-row";
      tech.forEach((t) => {
        const span = document.createElement("span");
        span.className = "tech-chip";
        span.textContent = t;
        techRow.appendChild(span);
      });
      frag.appendChild(techRow);
    }

    return frag;
  }

  /**
   * Fetch live download count from public Modrinth API (optional, graceful fallback).
   * @param {string} slug
   * @param {HTMLElement} valueEl
   */
  async function hydrateModrinthDownloads(slug, valueEl) {
    if (isTodo(slug)) return;
    const compact = new Intl.NumberFormat("en", { notation: "compact" });

    if (modrinthCache.has(slug)) {
      valueEl.textContent = compact.format(modrinthCache.get(slug));
      return;
    }

    try {
      const res = await fetch(
        `https://api.modrinth.com/v2/project/${encodeURIComponent(slug)}`
      );
      if (!res.ok) return;
      const json = await res.json();
      if (typeof json.downloads === "number") {
        modrinthCache.set(slug, json.downloads);
        valueEl.textContent = compact.format(json.downloads);
      }
    } catch (_err) {
      // Silently keep manual fallback value on network or offline error.
    }
  }

  /**
   * Render a full zig-zag project card for category tabs.
   * @param {object} project
   * @param {boolean} isMinecraft
   * @returns {HTMLElement}
   */
  function createProjectCard(project, isMinecraft) {
    const card = document.createElement("article");
    card.className = "project-card hud-card";
    card.id = `project-${project.id}`;
    card.dataset.projectId = project.id;
    card.dataset.projectTitle = project.title;
    card.dataset.priority = project.priority || "normal";

    // Media Column
    const mediaCol = document.createElement("div");
    mediaCol.className = "project-card__media-col";
    mediaCol.appendChild(createMediaBox(project));

    if (isMinecraft && project.stats) {
      const strip = document.createElement("div");
      strip.className = "stats-strip";

      const dlItem = document.createElement("div");
      dlItem.className = "stats-strip__item";
      const dlLabel = document.createElement("span");
      dlLabel.className = "stats-strip__label";
      dlLabel.textContent = "Downloads";
      const dlValue = document.createElement("span");
      dlValue.className = "stats-strip__value";
      dlValue.textContent = isTodo(project.stats.downloads)
        ? "TBD"
        : String(project.stats.downloads);
      dlItem.appendChild(dlLabel);
      dlItem.appendChild(dlValue);
      strip.appendChild(dlItem);

      if (project.stats.platforms && project.stats.platforms.length) {
        const platItem = document.createElement("div");
        platItem.className = "stats-strip__item";
        platItem.innerHTML =
          `<span class="stats-strip__label">Platforms</span>` +
          `<span class="stats-strip__value">${escapeHtml(project.stats.platforms.join(" · "))}</span>`;
        strip.appendChild(platItem);
      }

      mediaCol.appendChild(strip);

      if (!isTodo(project.stats.modrinthSlug)) {
        hydrateModrinthDownloads(project.stats.modrinthSlug, dlValue);
      }
    }

    // Info Column — reading order: title → meta → roles → summary → highlights → tech → links
    const infoCol = document.createElement("div");
    infoCol.className = "project-card__info-col";

    const head = document.createElement("div");
    head.className = "project-card__head";
    const metaParts = [project.status, project.year].filter((v) => !isTodo(v));
    if (!isTodo(project.teamSize)) {
      const n = Number(project.teamSize);
      metaParts.push(n === 1 ? "Solo" : Number.isFinite(n) ? `ทีม ${n} คน` : String(project.teamSize));
    }
    head.innerHTML =
      `<h2 class="project-card__title">${escapeHtml(project.title)}</h2>` +
      (metaParts.length
        ? `<span class="project-card__meta">${escapeHtml(metaParts.join(" · "))}</span>`
        : "");
    infoCol.appendChild(head);

    infoCol.appendChild(createBadgesFragment(project.roles, null));

    const summary = document.createElement("p");
    summary.className = "project-card__summary";
    summary.textContent = project.summary;
    infoCol.appendChild(summary);

    if (project.highlights && project.highlights.length) {
      const hlWrap = document.createElement("div");
      const hlTitle = document.createElement("h3");
      hlTitle.className = "project-card__highlights-title";
      hlTitle.textContent = "Key Technical Highlights";
      const ul = document.createElement("ul");
      ul.className = "project-card__highlights";
      project.highlights.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        ul.appendChild(li);
      });
      hlWrap.appendChild(hlTitle);
      hlWrap.appendChild(ul);
      infoCol.appendChild(hlWrap);
    }

    if (project.tech && project.tech.length) {
      const techWrap = document.createElement("div");
      techWrap.className = "project-card__tech";
      techWrap.appendChild(createBadgesFragment(null, project.tech));
      infoCol.appendChild(techWrap);
    }

    // Hide any link whose URL starts with TODO
    const validLinks = (project.links || []).filter((l) => !isTodo(l.url));
    if (validLinks.length) {
      const linkRow = document.createElement("div");
      linkRow.className = "project-card__links";
      validLinks.forEach((link, idx) => {
        const a = document.createElement("a");
        const isPrimary = idx === 0;
        const sizeCls = isMinecraft ? " btn--lg" : "";
        a.className = `btn ${isPrimary ? "btn--primary" : "btn--secondary"}${sizeCls}`;
        a.href = link.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = link.label;
        linkRow.appendChild(a);
      });
      infoCol.appendChild(linkRow);
    }

    card.appendChild(mediaCol);
    card.appendChild(infoCol);
    return card;
  }

  /**
   * Render the Flagship Project #1 spotlight card (used on Home & Unreal tab).
   * @param {object} project
   * @param {object} [options]
   * @param {string} [options.id]
   * @param {boolean} [options.showDetailLink]
   * @returns {HTMLElement}
   */
  function createFlagshipCard(project, options = {}) {
    const card = document.createElement("article");
    card.className = "flagship-card hud-card";
    if (options.id) {
      card.id = options.id;
    }
    card.dataset.projectId = project.id;
    card.dataset.projectTitle = project.title;
    card.dataset.priority = project.priority || "high";

    // Top Flagship Banner
    const banner = document.createElement("div");
    banner.className = "flagship-card__banner";
    const yearText = isTodo(project.year) ? "" : ` · ${project.year}`;
    const kickerText = project.flagshipLabel || "FLAGSHIP PROJECT #1";
    banner.innerHTML =
      `<div class="flagship-card__banner-left">` +
      `<span class="flagship-card__kicker">${escapeHtml(kickerText)}</span>` +
      `<h2 class="flagship-card__title">${escapeHtml(project.title)}</h2>` +
      `</div>` +
      `<span class="flagship-card__status">${escapeHtml(project.status || "")}${escapeHtml(yearText)}</span>`;
    card.appendChild(banner);

    if (!isTodo(project.summary)) {
      const summary = document.createElement("p");
      summary.className = "flagship-card__summary";
      summary.textContent = project.summary;
      card.appendChild(summary);
    }

    // Dual Media Row: 16:9 Gameplay + 9:16 Winning Moment
    const mediaRow = document.createElement("div");
    mediaRow.className = "flagship-media-row";

    const gameplayItem = document.createElement("div");
    gameplayItem.className = "flagship-media-item";
    gameplayItem.appendChild(
      createMediaBox(project, {
        youtubeId: project.media && project.media.youtubeId,
        ariaLabel: `Play ${project.title} Game Jam gameplay video`
      })
    );
    if (project.media && project.media.youtubeCaption) {
      const cap1 = document.createElement("p");
      cap1.className = "media-caption";
      cap1.textContent = project.media.youtubeCaption;
      gameplayItem.appendChild(cap1);
    }
    mediaRow.appendChild(gameplayItem);

    if (project.media && !isTodo(project.media.shortsId)) {
      const shortsItem = document.createElement("div");
      shortsItem.className = "flagship-media-item flagship-media-item--vertical";
      shortsItem.appendChild(
        createMediaBox(project, {
          youtubeId: project.media.shortsId,
          isVertical: true,
          hideAward: true,
          ariaLabel: `Play ${project.title} winning moment video`
        })
      );
      if (project.media.shortsCaption) {
        const cap2 = document.createElement("p");
        cap2.className = "media-caption";
        cap2.textContent = project.media.shortsCaption;
        shortsItem.appendChild(cap2);
      }
      mediaRow.appendChild(shortsItem);
    }

    card.appendChild(mediaRow);

    // Badges & Tech Chips
    const badgesWrap = document.createElement("div");
    badgesWrap.className = "flagship-card__badges";
    badgesWrap.appendChild(createBadgesFragment(project.roles, project.tech));
    card.appendChild(badgesWrap);

    // Quick Summary Card / Key Facts Grid
    const metaGrid = document.createElement("div");
    metaGrid.className = "flagship-meta-grid";
    const metaItems = [
      { label: "บทบาท (Role)", value: project.teamSize || "Solo Developer" },
      { label: "งานที่ส่งประกวด", value: project.event || "48 ชั่วโมง (Game Jam)" },
      {
        label: "รางวัลที่ได้รับ",
        value: project.awardFull || project.award || "1st Place Winner"
      },
      {
        label: "สถานะปัจจุบัน",
        value: project.status || "กำลังพัฒนาต่อเพื่อวางจำหน่ายบน Steam"
      }
    ];
    metaGrid.innerHTML = metaItems
      .map(
        (m) =>
          `<div class="flagship-meta-item">` +
          `<span class="flagship-meta-item__label">${escapeHtml(m.label)}</span>` +
          `<span class="flagship-meta-item__value">${escapeHtml(m.value)}</span>` +
          `</div>`
      )
      .join("");
    card.appendChild(metaGrid);

    // 2-Part Narrative Phases (Game Jam Prototype vs Steam Major Rework)
    if (Array.isArray(project.storyPhases) && project.storyPhases.length) {
      const phasesGrid = document.createElement("div");
      phasesGrid.className = "flagship-phases";

      project.storyPhases.forEach((phase, idx) => {
        const phaseBox = document.createElement("section");
        phaseBox.className = `flagship-phase ${
          idx === 1 ? "flagship-phase--next" : "flagship-phase--origin"
        }`;

        const pointsHtml = (phase.points || [])
          .map((pt) => `<li>${escapeHtml(pt)}</li>`)
          .join("");

        phaseBox.innerHTML =
          `<span class="flagship-phase__kicker">${escapeHtml(phase.kicker || "")}</span>` +
          `<h3 class="flagship-phase__title">${escapeHtml(phase.title || "")}</h3>` +
          `<ul class="flagship-phase__list">${pointsHtml}</ul>`;

        phasesGrid.appendChild(phaseBox);
      });

      card.appendChild(phasesGrid);
    }

    // Detailed Breakdown Blocks (Synopsis, Solo Context, What I Did, Technical Highlights, Steam Plan & Takeaways)
    const detailBlocks = [];
    if (!isTodo(project.synopsis) || !isTodo(project.soloContext)) {
      const storyPoints = [];
      if (!isTodo(project.synopsis)) storyPoints.push(project.synopsis);
      if (!isTodo(project.soloContext)) storyPoints.push(`เหตุผลที่ลุยเดี่ยว: ${project.soloContext}`);
      detailBlocks.push({
        kicker: "เรื่องย่อ & เบื้องหลัง · Parallel",
        title: "แนวคิดและที่มาของโปรเจกต์",
        isNext: false,
        points: storyPoints
      });
    }
    if (Array.isArray(project.whatIDid) && project.whatIDid.length) {
      detailBlocks.push({
        kicker: "ขอบเขตงาน · Solo 100%",
        title: "สิ่งที่ลงมือทำเองทั้งหมด",
        isNext: false,
        points: project.whatIDid
      });
    }
    if (Array.isArray(project.highlights) && project.highlights.length) {
      detailBlocks.push({
        kicker: "Technical Highlights",
        title: "จุดเด่นทางเทคนิค",
        isNext: true,
        points: project.highlights
      });
    }
    if (!isTodo(project.steamPlan) || !isTodo(project.takeaways)) {
      const nextPoints = [];
      if (!isTodo(project.steamPlan)) nextPoints.push(`แผนพัฒนาต่อ (Steam Rework): ${project.steamPlan}`);
      if (!isTodo(project.takeaways)) nextPoints.push(`สิ่งที่ได้เรียนรู้: ${project.takeaways}`);
      detailBlocks.push({
        kicker: "Roadmap & Takeaways",
        title: "ก้าวต่อไปและบทเรียนจากสนามจริง",
        isNext: true,
        points: nextPoints
      });
    }
    if (Array.isArray(project.challenges) && project.challenges.length) {
      detailBlocks.push({
        kicker: "Challenges & Solutions",
        title: "ปัญหาและวิธีแก้",
        isNext: false,
        points: project.challenges
      });
    }

    if (detailBlocks.length) {
      const detailGrid = document.createElement("div");
      detailGrid.className = "flagship-phases";
      detailBlocks.forEach((blk) => {
        const box = document.createElement("section");
        box.className = `flagship-phase ${
          blk.isNext ? "flagship-phase--next" : "flagship-phase--origin"
        }`;
        const pointsHtml = blk.points
          .map((pt) => `<li>${escapeHtml(pt)}</li>`)
          .join("");
        box.innerHTML =
          `<span class="flagship-phase__kicker">${escapeHtml(blk.kicker)}</span>` +
          `<h3 class="flagship-phase__title">${escapeHtml(blk.title)}</h3>` +
          `<ul class="flagship-phase__list">${pointsHtml}</ul>`;
        detailGrid.appendChild(box);
      });
      card.appendChild(detailGrid);
    }

    // Action Links (Voting Results + Optional Detail Jump)
    const validLinks = (project.links || []).filter((l) => !isTodo(l.url));
    if (validLinks.length || options.showDetailLink) {
      const linkRow = document.createElement("div");
      linkRow.className = "project-card__links flagship-card__links";

      validLinks.forEach((link, idx) => {
        const a = document.createElement("a");
        a.className = `btn ${idx === 0 ? "btn--primary" : "btn--secondary"}`;
        a.href = link.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = link.label;
        linkRow.appendChild(a);
      });

      if (options.showDetailLink) {
        const detailLink = document.createElement("a");
        detailLink.className = "btn btn--secondary";
        detailLink.href = `#/${project.category}?project=${encodeURIComponent(project.id)}`;
        detailLink.textContent = "ดูในหมวด Unreal Engine";
        linkRow.appendChild(detailLink);
      }

      card.appendChild(linkRow);
    }

    return card;
  }

  /**
   * Render Home route: Hero + Featured Showcase.
   * @param {HTMLElement} section
   * @param {object} data
   */
  function renderHome(section, data) {
    const { profile, projects } = data;
    section.innerHTML = "";

    // ---------- Hero (primary focal point) ----------
    const hero = document.createElement("div");
    hero.className = "hero";

    const profileNameEn = getProfileName(profile, "en");
    const profileNameTh = getProfileName(profile, "th");
    const initials = profileNameEn
      .split(/\s+/)
      .filter(Boolean)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

    // Left: status → alias → name → role → pitch → CTAs
    const main = document.createElement("div");
    main.className = "hero__main";

    const avail = profile.availability || {};
    const statusText = [avail.statusTh, avail.status].filter((v) => !isTodo(v)).join(" · ");
    const aliasParts = [profile.nickname, profile.alias].filter((v) => !isTodo(v));
    const roleDisplay = !isTodo(profile.roleTag) ? profile.roleTag : profile.role;

    const introLines = (profile.intro || []).filter((line) => !isTodo(line));
    let leadHtml = "";
    if (introLines.length) {
      leadHtml = `<div class="hero__intro">${introLines.map((l) => `<p>${escapeHtml(l)}</p>`).join("")}</div>`;
    } else if (!isTodo(profile.pitch)) {
      // Allow **bold** emphasis in pitch text (escaped first, then marked up)
      const pitchHtml = escapeHtml(profile.pitch).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
      leadHtml = `<p class="hero__pitch">${pitchHtml}</p>`;
    }

    main.innerHTML =
      (statusText
        ? `<p class="hero__status"><span class="hero__status-dot" aria-hidden="true"></span>${escapeHtml(statusText)}</p>`
        : "") +
      (aliasParts.length ? `<p class="hero__alias">${escapeHtml(aliasParts.join(" · "))}</p>` : "") +
      `<h1 class="hero__title" tabindex="-1">${escapeHtml(profileNameEn)}</h1>` +
      (!isTodo(roleDisplay) ? `<p class="hero__role">${escapeHtml(roleDisplay)}</p>` : "") +
      leadHtml;

    const actions = document.createElement("div");
    actions.className = "hero__actions";

    const flagship = projects.find((p) => p.flagship);
    const viewBtn = document.createElement("a");
    viewBtn.className = "btn btn--primary btn--lg";
    viewBtn.href = "#/unreal";
    viewBtn.innerHTML = `ดูผลงานทั้งหมด <span class="btn__arrow" aria-hidden="true">→</span>`;
    if (flagship) {
      viewBtn.addEventListener("click", (e) => {
        const target = document.getElementById(`flagship-${flagship.id}`);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }

    const resumeBtn = document.createElement("a");
    resumeBtn.className = "btn btn--secondary btn--lg";
    resumeBtn.href = toRelativeAsset(profile.resume);
    resumeBtn.target = "_blank";
    resumeBtn.rel = "noopener noreferrer";
    resumeBtn.dataset.mascotHover = "resume";
    resumeBtn.textContent = "Resume (PDF)";

    const githubBtn = document.createElement("a");
    githubBtn.className = "btn btn--ghost btn--lg";
    githubBtn.dataset.mascotHover = "github";
    githubBtn.textContent = "GitHub ↗";
    if (!isTodo(profile.socials && profile.socials.github)) {
      githubBtn.href = profile.socials.github;
      githubBtn.target = "_blank";
      githubBtn.rel = "noopener noreferrer";
    } else {
      githubBtn.href = "#/about";
    }

    actions.appendChild(viewBtn);
    actions.appendChild(resumeBtn);
    actions.appendChild(githubBtn);
    main.appendChild(actions);

    // Right: quick-facts card (what a recruiter scans first)
    const facts = document.createElement("aside");
    facts.className = "hero-facts hud-card";
    facts.setAttribute("aria-label", "Quick facts");

    const factsHead = document.createElement("div");
    factsHead.className = "hero-facts__head";

    const avatarWrap = document.createElement("div");
    avatarWrap.className = "hero__avatar-wrap";
    const avatarInner = document.createElement("div");
    avatarInner.className = "hero__avatar-inner";
    const makeAvatarFallback = () => {
      const fb = document.createElement("span");
      fb.className = "hero__avatar-fallback";
      fb.setAttribute("aria-hidden", "true");
      fb.textContent = initials;
      return fb;
    };
    if (!isTodo(profile.avatar)) {
      const img = document.createElement("img");
      img.className = "hero__avatar";
      img.src = toRelativeAsset(profile.avatar);
      img.alt = `${profileNameEn} avatar`;
      img.width = 64;
      img.height = 64;
      img.decoding = "async";
      img.addEventListener("error", () => img.replaceWith(makeAvatarFallback()));
      avatarInner.appendChild(img);
    } else {
      avatarInner.appendChild(makeAvatarFallback());
    }
    avatarWrap.appendChild(avatarInner);

    const factsId = document.createElement("div");
    factsId.innerHTML =
      `<p class="hero-facts__name">${escapeHtml(profileNameTh || profileNameEn)}</p>` +
      (!isTodo(profile.nickname) ? `<p class="hero-facts__sub">${escapeHtml(profile.nickname)}</p>` : "");
    factsHead.appendChild(avatarWrap);
    factsHead.appendChild(factsId);
    facts.appendChild(factsHead);

    const edu = profile.education || {};
    const topAward = (data.awards || [])[0];
    const engines =
      (Array.isArray(profile.enginesHighlight) && profile.enginesHighlight.length && profile.enginesHighlight) ||
      (data.skills && data.skills["Game Engines"]) ||
      [];
    const workMode = Array.isArray(avail.workMode) ? avail.workMode.filter((m) => !isTodo(m)) : [];
    const factRows = [
      topAward && { icon: "🏆", label: "รางวัลล่าสุด", value: `${topAward.title}${isTodo(topAward.text) ? "" : ` — ${topAward.text}`}` },
      (!isTodo(edu.universityTh) || !isTodo(edu.university)) && {
        icon: "🎓",
        label: "การศึกษา",
        value: [isTodo(edu.universityTh) ? edu.university : edu.universityTh, isTodo(edu.year) ? "" : edu.year]
          .filter(Boolean)
          .join(" · ")
      },
      engines.length && { icon: "🎮", label: "เอนจินที่ใช้", value: engines.join(" · ") },
      workMode.length && {
        icon: "📍",
        label: "รูปแบบการทำงาน",
        value: [workMode.join(" / "), isTodo(avail.location) ? "" : avail.location].filter(Boolean).join(" · ")
      }
    ].filter(Boolean);

    const list = document.createElement("ul");
    list.className = "hero-facts__list";
    list.innerHTML = factRows
      .map(
        (f) =>
          `<li class="hero-facts__item">` +
          `<span class="hero-facts__icon" aria-hidden="true">${f.icon}</span>` +
          `<span><span class="hero-facts__label">${escapeHtml(f.label)}</span>` +
          `<span class="hero-facts__value">${escapeHtml(f.value)}</span></span>` +
          `</li>`
      )
      .join("");
    facts.appendChild(list);

    hero.appendChild(main);
    hero.appendChild(facts);
    section.appendChild(hero);

    // ---------- Featured Work ----------
    const featHead = document.createElement("div");
    featHead.className = "featured-header";
    featHead.innerHTML =
      `<div><span class="eyebrow">ผลงานเด่น · Featured Work</span>` +
      `<h2 class="featured-header__title">โปรเจกต์ที่ภูมิใจที่สุด</h2></div>` +
      `<span class="featured-header__hint">เริ่มอ่านจากตรงนี้ได้เลย</span>`;
    section.appendChild(featHead);

    const flagshipProjects = projects.filter((p) => p.flagship);
    flagshipProjects.forEach((project) => {
      section.appendChild(
        createFlagshipCard(project, {
          id: `flagship-${project.id}`,
          showDetailLink: true
        })
      );
    });

    const otherFeatured = projects.filter((p) => p.featured && !p.flagship);
    if (otherFeatured.length) {
      const subhead = document.createElement("h3");
      subhead.className = "home-subhead";
      subhead.textContent = "ผลงานเด่นอื่น ๆ";
      section.appendChild(subhead);

      const grid = document.createElement("div");
      grid.className =
        otherFeatured.length === 2
          ? "featured-grid featured-grid--two"
          : "featured-grid";

      otherFeatured.forEach((project) => {
        const card = document.createElement("article");
        card.className = "featured-card hud-card project-card-mini";
        card.dataset.projectId = project.id;
        card.dataset.projectTitle = project.title;
        card.dataset.priority = project.priority || "normal";

        card.appendChild(createMediaBox(project));

        const body = document.createElement("div");
        body.className = "featured-card__body";

        const title = document.createElement("h3");
        title.className = "featured-card__title";
        title.textContent = project.title;
        body.appendChild(title);

        body.appendChild(createBadgesFragment(project.roles, null));

        const summary = document.createElement("p");
        summary.className = "featured-card__summary";
        summary.textContent = project.summary;
        body.appendChild(summary);

        const footer = document.createElement("div");
        footer.className = "featured-card__footer";
        const detailLink = document.createElement("a");
        detailLink.className = "btn btn--secondary";
        detailLink.href = `#/${project.category}?project=${encodeURIComponent(project.id)}`;
        detailLink.innerHTML = `ดูรายละเอียด <span class="btn__arrow" aria-hidden="true">→</span>`;
        footer.appendChild(detailLink);
        body.appendChild(footer);

        card.appendChild(body);
        grid.appendChild(card);
      });

      section.appendChild(grid);
    }
  }

  /**
   * Render a category tab (Unreal Engine, Minecraft Mods, Unity & Tools).
   * @param {HTMLElement} section
   * @param {string} categoryKey
   * @param {object} data
   */
  function renderCategory(section, categoryKey, data) {
    const cat = data.categories[categoryKey];
    const items = data.projects.filter((p) => p.category === categoryKey);
    const isMinecraft = categoryKey === "minecraft";

    section.innerHTML = "";

    const header = document.createElement("header");
    header.className = "section-header";
    header.innerHTML =
      `<span class="section-header__kicker">ผลงาน · Projects</span>` +
      `<h1 class="section-header__title" tabindex="-1">${escapeHtml(cat.title)}</h1>` +
      `<p class="section-header__desc">${escapeHtml(cat.desc)}</p>` +
      `<span class="section-header__count">${items.length} โปรเจกต์</span>`;
    section.appendChild(header);

    const list = document.createElement("div");
    list.className = "projects-list";
    items.forEach((project) => {
      if (project.flagship) {
        list.appendChild(
          createFlagshipCard(project, {
            id: `project-${project.id}`,
            showDetailLink: false
          })
        );
      } else {
        list.appendChild(createProjectCard(project, isMinecraft));
      }
    });
    section.appendChild(list);
  }

  /**
   * Render About & Resume route.
   * @param {HTMLElement} section
   * @param {object} data
   */
  function renderAbout(section, data) {
    const { profile, skills, awards } = data;
    section.innerHTML = "";

    const profileNameEn = getProfileName(profile, "en");
    const profileNameTh = getProfileName(profile, "th");
    const headerParts = [
      profileNameEn,
      profileNameTh && profileNameTh !== profileNameEn ? profileNameTh : "",
      !isTodo(profile.nickname) ? profile.nickname : "",
      !isTodo(profile.roleTag) ? profile.roleTag : profile.role
    ].filter(Boolean);

    const header = document.createElement("header");
    header.className = "section-header";
    header.innerHTML =
      `<span class="section-header__kicker">โปรไฟล์ · Profile</span>` +
      `<h1 class="section-header__title" tabindex="-1">About &amp; Resume</h1>` +
      `<p class="section-header__desc">${escapeHtml(headerParts.join(" · "))}</p>`;
    section.appendChild(header);

    // Availability Block (must appear at the top of Tab 5)
    const avail = profile.availability;
    if (avail && typeof avail === "object") {
      const availPanel = document.createElement("div");
      availPanel.className = "availability-banner hud-card";

      const statusText = [avail.status, avail.statusTh].filter((v) => !isTodo(v)).join(" · ");
      const typeText = [avail.type, avail.typeTh].filter((v) => !isTodo(v)).join(" · ");
      const periodText = isTodo(avail.period) ? "TBD" : avail.period;
      const workModeList = Array.isArray(avail.workMode)
        ? avail.workMode.filter((m) => !isTodo(m))
        : [];
      const workModeText = workModeList.join(" · ");
      const locationText = !isTodo(avail.location) ? avail.location : "";

      const items = [
        statusText ? { label: "Status", value: statusText } : null,
        { label: "Period", value: periodText },
        workModeText ? { label: "Work Mode", value: workModeText } : null,
        locationText ? { label: "Location", value: locationText } : null
      ].filter(Boolean);

      const itemsHtml = items
        .map(
          (item) =>
            `<div class="availability-item">` +
            `<span class="availability-item__label">${escapeHtml(item.label)}</span>` +
            `<span class="availability-item__value">${escapeHtml(item.value)}</span>` +
            `</div>`
        )
        .join("");

      availPanel.innerHTML =
        `<div class="availability-banner__head">` +
        `<h2 class="about-panel__title">Availability</h2>` +
        (typeText
          ? `<span class="availability-banner__type">${escapeHtml(typeText)}</span>`
          : "") +
        `</div>` +
        `<div class="availability-grid">${itemsHtml}</div>`;

      section.appendChild(availPanel);
    }

    // Bio + Resume & Timeline Grid
    const aboutGrid = document.createElement("div");
    aboutGrid.className = "about-grid";

    const bioPanel = document.createElement("div");
    bioPanel.className = "about-panel hud-card";
    const bioLines = (profile.bio || profile.intro || []).filter((p) => !isTodo(p));
    const bioParagraphs = bioLines
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");
    const philosophyHtml = !isTodo(profile.philosophy)
      ? `<blockquote class="about-philosophy">${escapeHtml(profile.philosophy)}</blockquote>`
      : "";

    // Education block (hide empty / TODO fields)
    let eduHtml = "";
    const edu = profile.education;
    if (edu && typeof edu === "object") {
      const uniParts = [edu.university, edu.universityTh].filter((v) => !isTodo(v));
      const majorParts = [edu.major, edu.majorTh].filter((v) => !isTodo(v));
      const metaParts = [
        !isTodo(edu.faculty) ? edu.faculty : "",
        !isTodo(edu.year) ? edu.year : "",
        !isTodo(edu.expectedGraduation) ? `คาดว่าจะจบปี ${edu.expectedGraduation}` : "",
        !isTodo(edu.gpa) ? `GPA ${edu.gpa}` : ""
      ].filter(Boolean);
      const courses = Array.isArray(edu.relevantCourses)
        ? edu.relevantCourses.filter((c) => !isTodo(c))
        : [];

      if (uniParts.length || majorParts.length || metaParts.length || courses.length) {
        eduHtml =
          `<div class="about-subblock">` +
          `<h3 class="about-subblock__title">Education</h3>` +
          (uniParts.length ? `<p class="about-edu__uni">${escapeHtml(uniParts.join(" · "))}</p>` : "") +
          (majorParts.length ? `<p class="about-edu__major">${escapeHtml(majorParts.join(" · "))}</p>` : "") +
          (metaParts.length ? `<p class="about-edu__meta">${escapeHtml(metaParts.join(" · "))}</p>` : "") +
          (courses.length
            ? `<div class="skill-chips">${courses.map((c) => `<span class="skill-chip">${escapeHtml(c)}</span>`).join("")}</div>`
            : "") +
          `</div>`;
      }
    }

    // Languages block
    const langs = (profile.languages || []).filter((l) => l && !isTodo(l.name));
    const langsHtml = langs.length
      ? `<div class="about-subblock">` +
        `<h3 class="about-subblock__title">Languages</h3>` +
        `<div class="skill-chips">` +
        langs
          .map((l) => {
            const label = !isTodo(l.level) ? `${l.name} (${l.level})` : l.name;
            return `<span class="skill-chip">${escapeHtml(label)}</span>`;
          })
          .join("") +
        `</div></div>`
      : "";

    // Favorite Games block (hidden when empty)
    const favGames = (profile.favoriteGames || []).filter((g) => !isTodo(g));
    const favHtml = favGames.length
      ? `<div class="about-subblock">` +
        `<h3 class="about-subblock__title">Favorite Games</h3>` +
        `<div class="skill-chips">${favGames.map((g) => `<span class="skill-chip">${escapeHtml(g)}</span>`).join("")}</div>` +
        `</div>`
      : "";

    bioPanel.innerHTML =
      `<h2 class="about-panel__title">Profile &amp; Education</h2>` +
      (philosophyHtml || bioParagraphs
        ? `<div class="about-bio">${philosophyHtml}${bioParagraphs}</div>`
        : "") +
      eduHtml +
      langsHtml +
      favHtml;

    if (!isTodo(profile.resume)) {
      const resumeActions = document.createElement("div");
      resumeActions.className = "resume-actions";

      const viewResume = document.createElement("a");
      viewResume.className = "btn btn--primary";
      viewResume.href = toRelativeAsset(profile.resume);
      viewResume.target = "_blank";
      viewResume.rel = "noopener noreferrer";
      viewResume.dataset.mascotHover = "resume";
      viewResume.textContent = "View Resume PDF";

      const dlResume = document.createElement("a");
      dlResume.className = "btn btn--secondary";
      dlResume.href = toRelativeAsset(profile.resume);
      dlResume.setAttribute("download", "weerapat-loungthong-resume.pdf");
      dlResume.dataset.mascotHover = "resume";
      dlResume.textContent = "Download PDF";

      resumeActions.appendChild(viewResume);
      resumeActions.appendChild(dlResume);
      bioPanel.appendChild(resumeActions);
    }

    const awardsPanel = document.createElement("div");
    awardsPanel.className = "about-panel hud-card";
    const timelineItems = (awards || [])
      .map(
        (a) =>
          `<li class="timeline__item">` +
          `<div class="timeline__date">${escapeHtml(isTodo(a.date) ? "Date TBD" : a.date)}</div>` +
          `<h3 class="timeline__title">${escapeHtml(a.title)}</h3>` +
          `<p class="timeline__text">${escapeHtml(isTodo(a.text) ? "Event details pending" : a.text)}</p>` +
          `</li>`
      )
      .join("");
    awardsPanel.innerHTML =
      `<h2 class="about-panel__title">Awards &amp; Activities</h2>` +
      `<ul class="timeline">${timelineItems}</ul>`;

    aboutGrid.appendChild(bioPanel);
    aboutGrid.appendChild(awardsPanel);
    section.appendChild(aboutGrid);

    // Skills (chips only, NO percentage bars)
    const skillsGrid = document.createElement("div");
    skillsGrid.className = "skills-groups";
    Object.entries(skills || {}).forEach(([groupName, list]) => {
      const group = document.createElement("div");
      group.className = "skill-group hud-card";
      const chips = list
        .map((skill) => `<span class="skill-chip">${escapeHtml(skill)}</span>`)
        .join("");
      group.innerHTML =
        `<h2 class="skill-group__title">${escapeHtml(groupName)}</h2>` +
        `<div class="skill-chips">${chips}</div>`;
      skillsGrid.appendChild(group);
    });
    section.appendChild(skillsGrid);

    // Contact Grid
    const contactPanel = document.createElement("div");
    contactPanel.className = "about-panel hud-card";
    contactPanel.innerHTML = `<h2 class="about-panel__title">Contact &amp; Links</h2>`;

    const contactGrid = document.createElement("div");
    contactGrid.className = "contact-grid";

    const socials = profile.socials || {};
    const socialMeta = [
      { key: "github", label: "GitHub", display: "Open GitHub", mascotHover: "github" },
      { key: "youtube", label: "YouTube", display: "Watch Channel" },
      { key: "itchio", label: "Itch.io", display: "Itch.io Profile" },
      { key: "curseforge", label: "CurseForge", display: "CurseForge Profile" },
      { key: "steam", label: "Steam", display: "Steam Profile" },
      { key: "modrinth", label: "Modrinth", display: "Modrinth Profile" },
      { key: "discord", label: "Discord" }
    ];

    const contacts = [];
    if (!isTodo(profile.email)) {
      const isEmailAddr = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(profile.email).trim());
      contacts.push({
        label: "Email",
        href: isEmailAddr ? `mailto:${profile.email}` : null,
        display: profile.email
      });
    }

    socialMeta.forEach((item) => {
      const raw = socials[item.key];
      if (isTodo(raw)) return; // Empty or TODO fields must be hidden
      const isUrl = /^https?:\/\//i.test(String(raw).trim());
      contacts.push({
        label: item.label,
        href: isUrl ? raw : null,
        display: isUrl ? (item.display || raw) : raw,
        mascotHover: item.mascotHover
      });
    });

    contacts.forEach((c) => {
      const el = document.createElement(c.href ? "a" : "div");
      el.className = "contact-card";
      if (c.href) {
        el.href = c.href;
        if (!c.href.startsWith("mailto:")) {
          el.target = "_blank";
          el.rel = "noopener noreferrer";
        }
      }
      if (c.mascotHover) {
        el.dataset.mascotHover = c.mascotHover;
      }
      el.innerHTML =
        `<span class="contact-card__label">${escapeHtml(c.label)}</span>` +
        `<span class="contact-card__value">${escapeHtml(c.display)}</span>`;
      contactGrid.appendChild(el);
    });

    contactPanel.appendChild(contactGrid);
    section.appendChild(contactPanel);
  }

  /**
   * Render footer from PORTFOLIO_DATA.
   * @param {object} data
   */
  function renderFooter(data) {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    const { profile } = data;
    const year = new Date().getFullYear();

    const links = [];
    if (!isTodo(profile.email)) {
      const isEmailAddr = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(profile.email).trim());
      if (isEmailAddr) {
        links.push(`<a href="mailto:${escapeHtml(profile.email)}">${escapeHtml(profile.email)}</a>`);
      } else {
        links.push(`<span>Email: ${escapeHtml(profile.email)}</span>`);
      }
    }
    const socials = profile.socials || {};
    Object.entries(socials).forEach(([key, val]) => {
      if (!isTodo(val)) {
        const label = key.charAt(0).toUpperCase() + key.slice(1);
        if (/^https?:\/\//i.test(String(val).trim())) {
          links.push(
            `<a href="${escapeHtml(val)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>`
          );
        } else {
          links.push(`<span>${escapeHtml(label)}: ${escapeHtml(val)}</span>`);
        }
      }
    });

    const linksHtml = links.length
      ? `<div class="site-footer__links">${links.join("")}</div>`
      : `<div class="site-footer__links"><span>${escapeHtml(profile.alias)}</span></div>`;

    footer.innerHTML =
      `<div class="site-footer__inner">` +
      linksHtml +
      `<span>Built with vanilla HTML/CSS/JS · ${year}</span>` +
      `</div>`;
  }

  /**
   * Parse location.hash into { route, projectId }.
   * @returns {{ route: string, projectId: string|null }}
   */
  function parseHash(validRoutes) {
    const raw = (window.location.hash || "#/home").replace(/^#\/?/, "");
    const [routePart, queryPart] = raw.split("?");
    const normalized = (routePart || "home").toLowerCase();
    const routes = Array.isArray(validRoutes) ? validRoutes : ["home", "unreal", "about"];
    const route = routes.includes(normalized) ? normalized : "home";

    let projectId = null;
    if (queryPart) {
      const params = new URLSearchParams(queryPart);
      projectId = params.get("project");
    }

    return { route, projectId };
  }

  /**
   * Switch active SPA route section, update nav state, title, focus, and emit route:change.
   * @param {boolean} isInitial
   */
  function applyRoute(isInitial) {
    const data = window.PORTFOLIO_DATA;
    const validRoutes = getValidRoutes(data);
    const { route, projectId } = parseHash(validRoutes);
    const prev = currentRoute;
    currentRoute = route;

    // Normalize invalid hashes to #/home
    const expectedPrefix = `#/${route}`;
    if (!window.location.hash.toLowerCase().startsWith(expectedPrefix)) {
      window.history.replaceState(null, "", expectedPrefix);
    }

    // Toggle sections
    const sections = document.querySelectorAll(".route-section");
    let activeSection = null;
    sections.forEach((sec) => {
      const isTarget = sec.dataset.route === route;
      sec.hidden = !isTarget;
      sec.classList.remove("is-entering");
      if (isTarget) {
        activeSection = sec;
        // Force reflow to restart animation
        void sec.offsetWidth;
        sec.classList.add("is-entering");
      }
    });

    // Update nav aria-current
    document.querySelectorAll(".site-nav__link").forEach((link) => {
      if (link.dataset.nav === route) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    // Update document.title dynamically
    const titleMap = {
      home: "Home",
      about: "About & Resume"
    };
    Object.entries(data.categories || {}).forEach(([key, cat]) => {
      titleMap[key] = cat.title;
    });
    document.title = `${titleMap[route] || "Portfolio"} · ${getProfileName(data.profile, "en")} (${data.profile.alias})`;

    // Scroll & Focus management
    if (projectId) {
      const targetCard = document.getElementById(`project-${projectId}`);
      if (targetCard) {
        targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        window.scrollTo(0, 0);
      }
    } else {
      window.scrollTo(0, 0);
    }

    if (activeSection && !isInitial) {
      const h1 = activeSection.querySelector("h1");
      if (h1) {
        h1.focus({ preventScroll: true });
      }
    }

    // Dispatch route:change for MascotManager
    if (!isInitial && prev !== route) {
      window.dispatchEvent(
        new CustomEvent("route:change", { detail: { route, prev } })
      );
    }
  }

  /**
   * Initialize the portfolio app.
   */
  function initApp() {
    const data = window.PORTFOLIO_DATA;
    if (!data) return;

    renderHome(document.getElementById("route-home"), data);
    getActiveCategoryKeys(data).forEach((catKey) => {
      const sec = document.getElementById(`route-${catKey}`);
      if (sec) {
        renderCategory(sec, catKey, data);
      }
    });
    renderAbout(document.getElementById("route-about"), data);
    renderFooter(data);

    applyRoute(true);
    window.addEventListener("hashchange", () => applyRoute(false));
  }

  document.addEventListener("DOMContentLoaded", initApp);
})();
