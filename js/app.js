/**
 * Portfolio SPA — Hash Router, 3-Tier Curated Storefront, Case Study Detail View,
 * Sticky Table of Contents, YouTube Facade & Modrinth Stats.
 * Reads all content exclusively from window.PORTFOLIO_DATA.
 */
(function () {
  "use strict";

  let currentRoute = null;
  let currentProjectId = null;
  let activeTocObserver = null;
  const modrinthCache = new Map();
  const curseforgePending = new Map();
  const CF_CACHE_PREFIX = "webport_cf_dl_";
  const CF_CACHE_TTL_MS = 6 * 60 * 60 * 1000;
  const CF_FETCH_TIMEOUT_MS = 6000;

  const ROLE_COLOR_RULES = [
    {
      cls: "role-badge--red",
      match: ["solo", "programmer", "java mod", "lead"]
    },
    {
      cls: "role-badge--cyan",
      match: ["design", "systems", "modpack", "steam", "coming", "manager", "team"]
    },
    {
      cls: "role-badge--amber",
      match: ["level", "tools", "live ops", "server ops", "3d artist", "winner", "1st", "game jam", "48h"]
    }
  ];

  /* ========================================================================
     Utilities
     ======================================================================== */

  function isTodo(val) {
    if (val === undefined || val === null) return true;
    const str = String(val).trim();
    return str === "" || str.toUpperCase().startsWith("TODO");
  }

  function getProfileName(profile, lang = "en") {
    if (!profile || !profile.name) return "";
    if (typeof profile.name === "string") return profile.name;
    return profile.name[lang] || profile.name.en || profile.name.th || "";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /**
   * Safely format inline **bold** emphasis after escaping HTML.
   * @param {string} str
   * @returns {string}
   */
  function formatInlineMarkdown(str) {
    return escapeHtml(str).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  }

  function getRoleBadgeClass(role) {
    const lower = String(role).toLowerCase();
    for (const rule of ROLE_COLOR_RULES) {
      if (rule.match.some((kw) => lower.includes(kw))) {
        return rule.cls;
      }
    }
    return "role-badge--red";
  }

  function toRelativeAsset(path) {
    if (!path) return "";
    if (/^(https?:)?\/\//i.test(path) || path.startsWith("./")) return path;
    return `./${path.replace(/^\/+/, "")}`;
  }

  /**
   * Normalize project tier: "flagship" | "pinned" | "notable" | "general".
   * @param {object} project
   * @returns {"flagship"|"pinned"|"notable"|"general"}
   */
  function getProjectTier(project) {
    const raw = project && typeof project.tier === "string" ? project.tier.toLowerCase().trim() : "";
    if (raw === "flagship" || raw === "pinned" || raw === "notable" || raw === "general") {
      return raw;
    }
    if (project && project.flagship) return "flagship";
    if (project && project.featured) return "pinned";
    return "general";
  }

  function sortProjectsByOrder(list) {
    return [...list].sort((a, b) => {
      const ao = typeof a.featuredOrder === "number" ? a.featuredOrder : 999;
      const bo = typeof b.featuredOrder === "number" ? b.featuredOrder : 999;
      return ao - bo;
    });
  }

  function getCategoryLabel(data, catKey) {
    if (!catKey) return "";
    const cat = data && data.categories && data.categories[catKey];
    if (cat && !isTodo(cat.title)) return cat.title;
    return String(catKey)
      .replace(/[-_]+/g, " ")
      .replace(/\b\w/g, (m) => m.toUpperCase());
  }

  function formatTeamSize(teamSize) {
    if (isTodo(teamSize)) return "";
    const str = String(teamSize).trim();
    const numMatch = str.match(/^(\d+)(?:\s*คน)?$/);
    if (numMatch) {
      const n = Number(numMatch[1]);
      if (n === 1) return "Solo";
      if (Number.isFinite(n)) return `ทีม ${n} คน`;
    }
    return str;
  }

  /**
   * Build normalized gallery array for Steam-style media switcher.
   * Supports explicit media.gallery or falls back to youtubeId / shortsId / image.
   * @param {object} project
   * @returns {Array<object>}
   */
  function getProjectGallery(project) {
    const media = (project && project.media) || {};
    if (Array.isArray(media.gallery) && media.gallery.length) {
      return media.gallery.filter((item) => {
        if (!item) return false;
        if (item.type === "youtube") return !isTodo(item.youtubeId);
        return !isTodo(item.src);
      });
    }

    const items = [];
    if (!isTodo(media.youtubeId)) {
      items.push({
        type: "youtube",
        youtubeId: media.youtubeId,
        label: "Gameplay / Trailer",
        badge: "VIDEO",
        caption: media.youtubeCaption || ""
      });
    }
    if (!isTodo(media.shortsId)) {
      items.push({
        type: "youtube",
        youtubeId: media.shortsId,
        label: "Highlights",
        badge: "SHORTS",
        isVertical: true,
        caption: media.shortsCaption || ""
      });
    }
    if (!items.length && !isTodo(media.image)) {
      items.push({
        type: "image",
        src: media.image,
        label: "Screenshot",
        badge: "IMAGE",
        caption: ""
      });
    }
    return items;
  }

  function getYoutubeThumbUrl(ytId, quality = "hqdefault") {
    return `https://i.ytimg.com/vi/${encodeURIComponent(ytId)}/${quality}.jpg`;
  }

  /**
   * Apply non-distorting thumbnail framing (crop by default, contain if explicitly requested,
   * and optional square/landscape detection for mixed-aspect catalog icons such as Minecraft mods).
   * @param {HTMLImageElement} img
   * @param {object} [media]
   * @param {HTMLElement|null} [containerEl]
   * @param {object} [opts]
   */
  function applyThumbnailFraming(img, media = {}, containerEl = null, opts = {}) {
    if (media && media.imageFit === "contain") {
      img.classList.add("is-contain");
      if (containerEl) containerEl.classList.add("is-contain");
    }
    if (media && media.imagePosition) {
      img.style.objectPosition = media.imagePosition;
    }

    if (opts.detectAspect && containerEl) {
      const checkRatio = () => {
        if (!img.naturalWidth || !img.naturalHeight) return;
        const ratio = img.naturalWidth / img.naturalHeight;
        containerEl.classList.toggle("is-square", ratio <= 1.2);
      };
      if (img.complete && img.naturalWidth > 0) {
        checkRatio();
      } else {
        img.addEventListener("load", checkRatio, { once: true });
      }
    }
  }

  /**
   * Create a framed portrait figure for Home Hero and About Hero.
   * Falls back to an initial monogram if avatar is missing or fails to load.
   * @param {object} profile
   * @param {object} [opts]
   * @returns {HTMLElement}
   */
  function createPortraitFigure(profile, opts = {}) {
    const variant = opts.variant || "hero";
    const eager = Boolean(opts.eager);
    const caption = opts.caption || "";
    const subcaption = opts.subcaption || "";

    const figure = document.createElement("figure");
    figure.className = `portrait-frame portrait-frame--${variant}`;

    const media = document.createElement("div");
    media.className = "portrait-frame__media";

    const nameEn = getProfileName(profile, "en") || "Save";
    const nameTh = getProfileName(profile, "th") || nameEn;
    const nickname = !isTodo(profile && profile.nickname) ? ` (${profile.nickname})` : "";
    const fallbackInitial = (nameEn.trim().charAt(0) || "S").toUpperCase();

    const makeFallback = () => {
      const fb = document.createElement("div");
      fb.className = "portrait-frame__fallback";
      fb.setAttribute("aria-hidden", "true");
      fb.textContent = fallbackInitial;
      return fb;
    };

    if (profile && !isTodo(profile.avatar)) {
      const img = document.createElement("img");
      img.className = "portrait-frame__img";
      img.src = toRelativeAsset(profile.avatar);
      img.alt = `ภาพพอร์ตเทรตของ ${nameTh}${nickname}`;
      img.loading = eager ? "eager" : "lazy";
      img.decoding = "async";
      img.addEventListener("error", () => {
        img.replaceWith(makeFallback());
      });
      media.appendChild(img);

      if (!isTodo(profile.avatarHover)) {
        const hoverImg = document.createElement("img");
        hoverImg.className = "portrait-frame__img portrait-frame__img--hover";
        hoverImg.src = toRelativeAsset(profile.avatarHover);
        hoverImg.alt = "";
        hoverImg.setAttribute("aria-hidden", "true");
        hoverImg.loading = eager ? "eager" : "lazy";
        hoverImg.decoding = "async";
        hoverImg.addEventListener("error", () => {
          hoverImg.remove();
        });
        media.appendChild(hoverImg);
      }
    } else {
      media.appendChild(makeFallback());
    }

    figure.appendChild(media);

    if (!isTodo(caption) || !isTodo(subcaption)) {
      const figcaption = document.createElement("figcaption");
      figcaption.className = "portrait-frame__caption";
      if (!isTodo(caption)) {
        const capName = document.createElement("span");
        capName.className = "portrait-frame__caption-name";
        capName.textContent = caption;
        figcaption.appendChild(capName);
      }
      if (!isTodo(subcaption)) {
        const capSub = document.createElement("span");
        capSub.className = "portrait-frame__caption-sub";
        capSub.textContent = subcaption;
        figcaption.appendChild(capSub);
      }
      figure.appendChild(figcaption);
    }

    return figure;
  }

  /**
   * Create a cover thumbnail image (for teaser banners, catalog cards, thumbnails).
   * Prioritizes custom project thumbnail (media.image) before YouTube thumbnail.
   * @param {object} project
   * @param {object} [opts]
   * @returns {HTMLElement}
   */
  function createCoverImage(project, opts = {}) {
    const media = (project && project.media) || {};
    const preferHd = Boolean(opts.preferHd);
    const img = document.createElement("img");
    img.className = opts.className || "media-box__img";
    img.alt = opts.alt || `${project.title} cover`;
    img.loading = opts.eager ? "eager" : "lazy";
    img.decoding = "async";

    applyThumbnailFraming(img, media, opts.containerEl || null, opts);

    if (!isTodo(media.image)) {
      img.src = toRelativeAsset(media.image);
      img.addEventListener("error", () => {
        if (!isTodo(media.youtubeId) && img.dataset.fallbackStep !== "yt-max" && img.dataset.fallbackStep !== "yt-hq") {
          img.dataset.fallbackStep = preferHd ? "yt-max" : "yt-hq";
          img.src = getYoutubeThumbUrl(media.youtubeId, preferHd ? "maxresdefault" : "hqdefault");
        } else if (!isTodo(media.youtubeId) && img.dataset.fallbackStep === "yt-max") {
          img.dataset.fallbackStep = "yt-hq";
          img.src = getYoutubeThumbUrl(media.youtubeId, "hqdefault");
        } else {
          img.replaceWith(createMediaPlaceholder(project.title, "image"));
        }
      });
      return img;
    }

    if (!isTodo(media.youtubeId)) {
      img.src = getYoutubeThumbUrl(media.youtubeId, preferHd ? "maxresdefault" : "hqdefault");
      img.addEventListener("error", () => {
        if (img.dataset.fallbackStep !== "hq") {
          img.dataset.fallbackStep = "hq";
          img.src = getYoutubeThumbUrl(media.youtubeId, "hqdefault");
        } else {
          img.replaceWith(createMediaPlaceholder(project.title, "image"));
        }
      });
      return img;
    }

    return createMediaPlaceholder(project.title, "image");
  }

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
   * Build a media container (16:9 or 9:16) with YouTube facade or image/HUD fallback.
   * @param {object} project
   * @param {object} [options]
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

    const ytId =
      options.youtubeId !== undefined
        ? options.youtubeId
        : project.media && project.media.youtubeId;
    const imgPath =
      options.imageSrc !== undefined
        ? options.imageSrc
        : project.media && project.media.image;

    if (!isTodo(ytId)) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "yt-facade";
      btn.setAttribute(
        "aria-label",
        options.ariaLabel || `เล่นวิดีโอตัวอย่าง ${project.title}`
      );

      const thumb = document.createElement("img");
      thumb.className = "media-box__img";
      const useCustomPoster =
        !options.isVertical &&
        options.usePosterImage !== false &&
        !isTodo(imgPath) &&
        ytId === (project.media && project.media.youtubeId);

      thumb.src = useCustomPoster
        ? toRelativeAsset(imgPath)
        : getYoutubeThumbUrl(ytId, options.preferHd && !options.isVertical ? "maxresdefault" : "hqdefault");
      thumb.alt = `${project.title} video thumbnail`;
      thumb.width = options.isVertical ? 360 : 640;
      thumb.height = options.isVertical ? 640 : 360;
      thumb.loading = "lazy";
      thumb.decoding = "async";
      applyThumbnailFraming(thumb, project.media || {}, box);

      thumb.addEventListener("error", () => {
        if (useCustomPoster && thumb.dataset.fb !== "yt" && thumb.dataset.fb !== "hq") {
          thumb.dataset.fb = "yt";
          thumb.src = getYoutubeThumbUrl(ytId, options.preferHd ? "maxresdefault" : "hqdefault");
        } else if (thumb.dataset.fb !== "hq") {
          thumb.dataset.fb = "hq";
          thumb.src = getYoutubeThumbUrl(ytId, "hqdefault");
        }
      });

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
        iframe.allow =
          "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        iframe.allowFullscreen = true;

        btn.replaceWith(iframe);
        box.dataset.playing = "true";
        const ribbonEl = box.querySelector(".award-ribbon");
        if (ribbonEl) ribbonEl.remove();
        if (typeof options.onPlay === "function") {
          options.onPlay();
        }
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
      applyThumbnailFraming(img, project.media || {}, box);
      img.addEventListener("error", () => {
        img.replaceWith(createMediaPlaceholder(project.title, "image"));
      });
      box.appendChild(img);
      return box;
    }

    box.appendChild(createMediaPlaceholder(project.title));
    return box;
  }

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

  function formatDownloadCount(val) {
    if (typeof val === "number" && Number.isFinite(val)) {
      return val.toLocaleString("en-US");
    }
    const num = Number(String(val).replace(/,/g, "").trim());
    if (String(val).trim() !== "" && Number.isFinite(num)) {
      return num.toLocaleString("en-US");
    }
    return String(val);
  }

  function readCurseForgeCache(slug) {
    try {
      const raw = window.localStorage.getItem(CF_CACHE_PREFIX + slug);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (
        parsed &&
        typeof parsed.total === "number" &&
        typeof parsed.ts === "number" &&
        Date.now() - parsed.ts < CF_CACHE_TTL_MS
      ) {
        return parsed.total;
      }
    } catch (_err) {
      // Ignore storage errors (private mode / quota / file://).
    }
    return null;
  }

  function writeCurseForgeCache(slug, total) {
    try {
      window.localStorage.setItem(
        CF_CACHE_PREFIX + slug,
        JSON.stringify({ total, ts: Date.now() })
      );
    } catch (_err) {
      // Ignore storage errors.
    }
  }

  function fetchCurseForgeDownloads(slug) {
    const cached = readCurseForgeCache(slug);
    if (cached !== null) {
      return Promise.resolve(cached);
    }
    if (curseforgePending.has(slug)) {
      return curseforgePending.get(slug);
    }

    const req = (async () => {
      const controller = typeof AbortController === "function" ? new AbortController() : null;
      const timer = controller
        ? setTimeout(() => controller.abort(), CF_FETCH_TIMEOUT_MS)
        : null;
      try {
        const res = await fetch(
          `https://api.cfwidget.com/minecraft/mc-mods/${encodeURIComponent(slug)}`,
          controller ? { signal: controller.signal } : undefined
        );
        // 202 = cfwidget is queuing/preparing data; keep fallback silently.
        if (res.status === 202 || !res.ok) return null;
        const json = await res.json();
        const total = json && json.downloads && json.downloads.total;
        if (typeof total === "number" && Number.isFinite(total)) {
          writeCurseForgeCache(slug, total);
          return total;
        }
        return null;
      } catch (_err) {
        return null;
      } finally {
        if (timer) clearTimeout(timer);
        curseforgePending.delete(slug);
      }
    })();

    curseforgePending.set(slug, req);
    return req;
  }

  async function hydrateCurseForgeDownloads(slug, valueEl, containerEl, opts = {}) {
    if (isTodo(slug) || !valueEl) return;
    const total = await fetchCurseForgeDownloads(slug);
    if (typeof total === "number") {
      const formatted = formatDownloadCount(total);
      valueEl.textContent = opts.withSuffix ? `${formatted} ดาวน์โหลด` : formatted;
      if (containerEl) containerEl.hidden = false;
      if (opts.stripEl) opts.stripEl.hidden = false;
    }
  }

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
      // Keep manual fallback silently when offline.
    }
  }

  /* ========================================================================
     1. HOME VIEW (#/home) — 0.5-Second Impact Hero + Single Flagship Teaser
     ======================================================================== */

  function renderHome(section, data) {
    const { profile, projects } = data;
    section.innerHTML = "";

    const flagship =
      sortProjectsByOrder(projects.filter((p) => getProjectTier(p) === "flagship"))[0] ||
      projects[0];

    const profileNameEn = getProfileName(profile, "en");
    const avail = profile.availability || {};
    const statusText = [avail.statusTh, avail.status].filter((v) => !isTodo(v)).join(" · ");
    const aliasParts = [profile.nickname, profile.alias].filter((v) => !isTodo(v));

    // ---------- Atmospheric Hero ----------
    const hero = document.createElement("section");
    hero.className = "home-hero hud-card";
    hero.setAttribute("aria-label", "แนะนำตัว");

    // Background slideshow pulled from project covers (faint ambient Ken Burns crossfade)
    const slideProjects = [
      ...sortProjectsByOrder(projects.filter((p) => getProjectTier(p) === "flagship")),
      ...sortProjectsByOrder(projects.filter((p) => getProjectTier(p) === "pinned")),
      ...sortProjectsByOrder(projects.filter((p) => getProjectTier(p) === "notable"))
    ]
      .filter((p) => p && p.media && !isTodo(p.media.image))
      .slice(0, 6);

    if (!slideProjects.length && flagship) {
      slideProjects.push(flagship);
    }

    if (slideProjects.length) {
      const bgWrap = document.createElement("div");
      bgWrap.className = "home-hero__backdrop";
      bgWrap.setAttribute("aria-hidden", "true");

      const slideImgs = slideProjects.map((proj, idx) => {
        const bgImg = createCoverImage(proj, {
          preferHd: idx === 0,
          eager: idx === 0,
          className: idx === 0 ? "home-hero__bg-img is-active" : "home-hero__bg-img",
          alt: ""
        });
        bgWrap.appendChild(bgImg);
        return bgImg;
      });

      hero.appendChild(bgWrap);

      const prefersReducedMotion =
        window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (slideImgs.length > 1 && !prefersReducedMotion) {
        let currentSlide = 0;
        if (window.__homeHeroSlideTimer) {
          clearInterval(window.__homeHeroSlideTimer);
        }
        window.__homeHeroSlideTimer = window.setInterval(() => {
          if (!document.body.contains(bgWrap)) {
            clearInterval(window.__homeHeroSlideTimer);
            return;
          }
          slideImgs[currentSlide].classList.remove("is-active");
          currentSlide = (currentSlide + 1) % slideImgs.length;
          slideImgs[currentSlide].classList.add("is-active");
        }, 5500);
      }
    }

    const heroGrid = document.createElement("div");
    heroGrid.className = "home-hero__grid";

    const heroContent = document.createElement("div");
    heroContent.className = "home-hero__content";

    const roleDisplay = !isTodo(profile.roleTag) ? profile.roleTag : profile.role;

    heroContent.innerHTML =
      (statusText
        ? `<p class="hero__status"><span class="hero__status-dot" aria-hidden="true"></span>${escapeHtml(statusText)}</p>`
        : "") +
      `<h1 class="home-hero__headline" tabindex="-1">${escapeHtml(profileNameEn)}</h1>` +
      (aliasParts.length || roleDisplay
        ? `<p class="home-hero__identity">` +
          (aliasParts.length ? `<span>${escapeHtml(aliasParts.join(" · "))}</span>` : "") +
          (aliasParts.length && roleDisplay ? ` <span class="home-hero__sep" aria-hidden="true">·</span> ` : "") +
          (roleDisplay ? `<span class="home-hero__role-tag">${escapeHtml(roleDisplay)}</span>` : "") +
          `</p>`
        : "") +
      (!isTodo(profile.pitch)
        ? `<p class="home-hero__pitch">${formatInlineMarkdown(profile.pitch)}</p>`
        : "");

    // Proof Bar (1 compact scannable row)
    const edu = profile.education || {};
    const engines =
      (Array.isArray(profile.enginesHighlight) && profile.enginesHighlight.length && profile.enginesHighlight) ||
      [];
    const proofItems = [
      flagship && flagship.award
        ? { text: `อันดับ 1 ICTJam 2026 (${flagship.title} · 48h Solo)` }
        : null,
      engines.length ? { text: engines.join(" · ") } : null,
      !isTodo(edu.universityTh)
        ? { text: `${edu.universityTh} · ${edu.year || "ICT"}` }
        : null,
      !isTodo(avail.period) ? { text: `ฝึกงาน ${avail.period}` } : null
    ].filter(Boolean);

    if (proofItems.length) {
      const proofBar = document.createElement("ul");
      proofBar.className = "proof-bar";
      proofBar.setAttribute("aria-label", "จุดเด่นสำคัญ");
      proofBar.innerHTML = proofItems
        .map(
          (item) =>
            `<li class="proof-bar__item">` +
            `<span class="proof-bar__text">${escapeHtml(item.text)}</span>` +
            `</li>`
        )
        .join("");
      heroContent.appendChild(proofBar);
    }

    // Primary & Secondary CTAs
    const actions = document.createElement("div");
    actions.className = "hero__actions home-hero__actions";

    const projectsBtn = document.createElement("a");
    projectsBtn.className = "btn btn--primary btn--lg";
    projectsBtn.href = "#/projects";
    projectsBtn.innerHTML = `ดูผลงานทั้งหมด <span class="btn__arrow" aria-hidden="true">→</span>`;

    const aboutBtn = document.createElement("a");
    aboutBtn.className = "btn btn--secondary btn--lg";
    aboutBtn.href = "#/about";
    aboutBtn.textContent = !isTodo(profile.resume) ? "เกี่ยวกับฉัน & เรซูเม่" : "เกี่ยวกับฉัน";

    actions.appendChild(projectsBtn);
    actions.appendChild(aboutBtn);

    if (!isTodo(profile.resume)) {
      const resumeLink = document.createElement("a");
      resumeLink.className = "btn btn--ghost btn--lg";
      resumeLink.href = toRelativeAsset(profile.resume);
      resumeLink.target = "_blank";
      resumeLink.rel = "noopener noreferrer";
      resumeLink.dataset.mascotHover = "resume";
      resumeLink.textContent = "Resume PDF ↗";
      actions.appendChild(resumeLink);
    }

    heroContent.appendChild(actions);

    const heroPortrait = document.createElement("div");
    heroPortrait.className = "home-hero__portrait";
    heroPortrait.appendChild(
      createPortraitFigure(profile, {
        variant: "hero",
        eager: true,
        caption: !isTodo(profile.nickname) ? profile.nickname : "Save",
        subcaption: !isTodo(roleDisplay) ? roleDisplay : "Junior Game Developer"
      })
    );

    heroGrid.appendChild(heroContent);
    heroGrid.appendChild(heroPortrait);
    hero.appendChild(heroGrid);
    section.appendChild(hero);

    // ---------- Single Flagship Teaser Banner ----------
    if (flagship) {
      const teaserSection = document.createElement("section");
      teaserSection.className = "home-teaser";
      teaserSection.setAttribute("aria-label", "ผลงานชิ้นโบแดง");

      const teaserCard = document.createElement("article");
      teaserCard.className = "teaser-card hud-card";
      teaserCard.id = `flagship-${flagship.id}`;
      teaserCard.dataset.projectId = flagship.id;
      teaserCard.dataset.projectTitle = flagship.title;
      teaserCard.dataset.priority = flagship.priority || "high";

      // Left thumbnail link
      const mediaLink = document.createElement("a");
      mediaLink.className = "teaser-card__media";
      mediaLink.href = `#/projects/${encodeURIComponent(flagship.id)}`;
      mediaLink.setAttribute("aria-label", `ดูรายละเอียดโปรเจกต์ ${flagship.title}`);

      const mediaBox = document.createElement("div");
      mediaBox.className = "media-box";
      if (flagship.award) {
        const ribbon = document.createElement("span");
        ribbon.className = "award-ribbon";
        ribbon.textContent = flagship.award;
        mediaBox.appendChild(ribbon);
      }
      mediaBox.appendChild(createCoverImage(flagship, { preferHd: true }));

      const playHint = document.createElement("span");
      playHint.className = "teaser-card__overlay-tag";
      playHint.textContent = "อ่าน Case Study →";
      mediaBox.appendChild(playHint);

      mediaLink.appendChild(mediaBox);
      teaserCard.appendChild(mediaLink);

      // Right compact teaser info
      const info = document.createElement("div");
      info.className = "teaser-card__info";

      const kicker = document.createElement("span");
      kicker.className = "flagship-card__kicker";
      kicker.textContent = flagship.flagshipLabel || "FLAGSHIP #1 · ชิ้นโบแดง";
      info.appendChild(kicker);

      const titleRow = document.createElement("div");
      titleRow.className = "teaser-card__head";
      titleRow.innerHTML =
        `<h2 class="teaser-card__title">${escapeHtml(flagship.title)}</h2>` +
        (!isTodo(flagship.year)
          ? `<span class="teaser-card__meta">${escapeHtml(getCategoryLabel(data, flagship.category))} · ${escapeHtml(flagship.year)}</span>`
          : "");
      info.appendChild(titleRow);

      if (!isTodo(flagship.summary)) {
        const summary = document.createElement("p");
        summary.className = "teaser-card__summary";
        summary.textContent = flagship.summary;
        info.appendChild(summary);
      }

      const techPreview = (flagship.tech || []).slice(0, 4);
      if (techPreview.length) {
        info.appendChild(createBadgesFragment(null, techPreview));
      }

      const ctaRow = document.createElement("div");
      ctaRow.className = "teaser-card__actions";

      const detailBtn = document.createElement("a");
      detailBtn.className = "btn btn--primary";
      detailBtn.href = `#/projects/${encodeURIComponent(flagship.id)}`;
      detailBtn.innerHTML = `ดูรายละเอียด ${escapeHtml(flagship.title)} <span class="btn__arrow" aria-hidden="true">→</span>`;

      const allBtn = document.createElement("a");
      allBtn.className = "btn btn--secondary";
      allBtn.href = "#/projects";
      allBtn.textContent = `ดูผลงานทั้งหมด (${projects.length})`;

      ctaRow.appendChild(detailBtn);
      ctaRow.appendChild(allBtn);
      info.appendChild(ctaRow);

      teaserCard.appendChild(info);
      teaserSection.appendChild(teaserCard);
      section.appendChild(teaserSection);
    }

    // ---------- Selected Works Visual Strip ----------
    const pinnedWorks = sortProjectsByOrder(
      projects.filter((p) => getProjectTier(p) === "pinned")
    ).slice(0, 3);

    if (pinnedWorks.length) {
      const showcaseSection = document.createElement("section");
      showcaseSection.className = "home-showcase";
      showcaseSection.setAttribute("aria-label", "ผลงานคัดสรร");

      const showcaseHead = document.createElement("div");
      showcaseHead.className = "home-showcase__head";
      showcaseHead.innerHTML =
        `<div>` +
        `<span class="section-header__kicker">ผลงานคัดสรร · Selected Works</span>` +
        `<h2 class="home-showcase__title">โปรเจกต์ที่อยากให้ดูต่อ</h2>` +
        `</div>` +
        `<a class="home-showcase__all" href="#/projects">ดูทั้งหมด (${projects.length}) <span aria-hidden="true">→</span></a>`;
      showcaseSection.appendChild(showcaseHead);

      const showcaseGrid = document.createElement("div");
      showcaseGrid.className = "home-showcase__grid";

      pinnedWorks.forEach((p) => {
        const card = document.createElement("a");
        card.className = "showcase-card hud-card";
        card.href = `#/projects/${encodeURIComponent(p.id)}`;
        card.dataset.projectId = p.id;
        card.dataset.projectTitle = p.title;

        const mediaWrap = document.createElement("div");
        mediaWrap.className = "showcase-card__media";
        const mediaBox = document.createElement("div");
        mediaBox.className = "media-box";
        if (p.award) {
          const ribbon = document.createElement("span");
          ribbon.className = "award-ribbon";
          ribbon.textContent = p.award;
          mediaBox.appendChild(ribbon);
        }
        mediaBox.appendChild(createCoverImage(p, { preferHd: false, containerEl: mediaBox }));
        mediaWrap.appendChild(mediaBox);
        card.appendChild(mediaWrap);

        const body = document.createElement("div");
        body.className = "showcase-card__body";

        const metaParts = [getCategoryLabel(data, p.category), !isTodo(p.year) ? p.year : ""].filter(Boolean);
        body.innerHTML =
          (metaParts.length
            ? `<span class="showcase-card__meta">${escapeHtml(metaParts.join(" · "))}</span>`
            : "") +
          `<h3 class="showcase-card__title">${escapeHtml(p.title)}</h3>` +
          (!isTodo(p.summary)
            ? `<p class="showcase-card__summary">${escapeHtml(p.summary)}</p>`
            : "");

        card.appendChild(body);
        showcaseGrid.appendChild(card);
      });

      showcaseSection.appendChild(showcaseGrid);
      section.appendChild(showcaseSection);
    }
  }

  /* ========================================================================
     2. PROJECTS STOREFRONT (#/projects) — 3 Tiers: Flagship / Pinned / General
     ======================================================================== */

  /**
   * Build the Steam-style Flagship Spotlight card with interactive media thumbnail strip.
   * @param {object} project
   * @param {object} data
   * @returns {HTMLElement}
   */
  function createFlagshipSpotlight(project, data) {
    const card = document.createElement("article");
    card.className = "spotlight-card hud-card";
    card.id = `project-${project.id}`;
    card.dataset.projectId = project.id;
    card.dataset.projectTitle = project.title;
    card.dataset.priority = project.priority || "high";

    // ----- Left: Steam-style Media Stage + Thumbnail Switcher -----
    const mediaCol = document.createElement("div");
    mediaCol.className = "spotlight-card__media";

    const gallery = getProjectGallery(project);
    let activeIdx = 0;
    let isPlayingStageVideo = false;

    const stageWrap = document.createElement("div");
    stageWrap.className = "spotlight-stage";

    const captionEl = document.createElement("p");
    captionEl.className = "spotlight-caption media-caption";

    const thumbsWrap = document.createElement("div");
    thumbsWrap.className = "spotlight-thumbs";
    thumbsWrap.setAttribute("role", "tablist");
    thumbsWrap.setAttribute("aria-label", `เลือกสื่อของ ${project.title}`);

    const renderStageItem = (idx) => {
      activeIdx = idx;
      isPlayingStageVideo = false;
      const item = gallery[idx];
      stageWrap.innerHTML = "";
      stageWrap.classList.toggle("is-vertical-item", Boolean(item && item.isVertical));

      if (!item) {
        stageWrap.appendChild(createMediaBox(project, { preferHd: true }));
        captionEl.textContent = "";
        captionEl.hidden = true;
      } else if (item.type === "youtube") {
        const box = createMediaBox(project, {
          youtubeId: item.youtubeId,
          isVertical: Boolean(item.isVertical),
          preferHd: !item.isVertical,
          hideAward: idx > 0,
          ariaLabel: item.caption || `เล่นวิดีโอ ${item.label || project.title}`,
          onPlay: () => {
            isPlayingStageVideo = true;
          }
        });
        stageWrap.appendChild(box);
        captionEl.textContent = item.caption || "";
        captionEl.hidden = !item.caption;
      } else {
        const box = createMediaBox(project, {
          youtubeId: "",
          imageSrc: item.src,
          hideAward: idx > 0
        });
        stageWrap.appendChild(box);
        captionEl.textContent = item.caption || "";
        captionEl.hidden = !item.caption;
      }

      thumbsWrap.querySelectorAll(".spotlight-thumb").forEach((btn, i) => {
        const active = i === idx;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });
    };

    mediaCol.appendChild(stageWrap);
    mediaCol.appendChild(captionEl);

    if (gallery.length > 1) {
      gallery.forEach((item, idx) => {
        const thumbBtn = document.createElement("button");
        thumbBtn.type = "button";
        thumbBtn.className = "spotlight-thumb";
        thumbBtn.setAttribute("role", "tab");
        thumbBtn.setAttribute("aria-selected", idx === 0 ? "true" : "false");

        const previewWrap = document.createElement("span");
        previewWrap.className = "spotlight-thumb__preview";

        const img = document.createElement("img");
        img.className = "spotlight-thumb__img";
        img.alt = "";
        img.loading = "lazy";
        img.decoding = "async";
        if (item.type === "youtube") {
          const useCustomThumb =
            idx === 0 &&
            !item.isVertical &&
            project.media &&
            !isTodo(project.media.image) &&
            item.youtubeId === project.media.youtubeId;
          img.src = useCustomThumb
            ? toRelativeAsset(project.media.image)
            : getYoutubeThumbUrl(item.youtubeId, "mqdefault");
          if (useCustomThumb) {
            img.addEventListener("error", () => {
              img.src = getYoutubeThumbUrl(item.youtubeId, "mqdefault");
            }, { once: true });
          }
        } else {
          img.src = toRelativeAsset(item.src);
        }
        previewWrap.appendChild(img);

        if (item.type === "youtube") {
          const playIcon = document.createElement("span");
          playIcon.className = "spotlight-thumb__play";
          playIcon.setAttribute("aria-hidden", "true");
          playIcon.textContent = "▶";
          previewWrap.appendChild(playIcon);
        }

        const meta = document.createElement("span");
        meta.className = "spotlight-thumb__meta";
        meta.innerHTML =
          (item.badge ? `<span class="spotlight-thumb__badge">${escapeHtml(item.badge)}</span>` : "") +
          `<span class="spotlight-thumb__label">${escapeHtml(item.label || `สื่อ #${idx + 1}`)}</span>`;

        thumbBtn.appendChild(previewWrap);
        thumbBtn.appendChild(meta);

        thumbBtn.addEventListener("click", () => renderStageItem(idx));
        // Steam-like hover switch — only when a video is NOT actively playing so playback is never interrupted
        thumbBtn.addEventListener("mouseenter", () => {
          if (!isPlayingStageVideo && activeIdx !== idx) {
            renderStageItem(idx);
          }
        });

        thumbsWrap.appendChild(thumbBtn);
      });
      mediaCol.appendChild(thumbsWrap);
    }

    renderStageItem(0);

    // ----- Right: Flagship Info & Prominent CTA -----
    const infoCol = document.createElement("div");
    infoCol.className = "spotlight-card__info";

    const topBadges = document.createElement("div");
    topBadges.className = "spotlight-card__badges-top";
    topBadges.innerHTML =
      `<span class="tier-badge tier-badge--flagship">${escapeHtml(project.flagshipLabel || "FLAGSHIP #1 · ชิ้นโบแดง")}</span>` +
      `<span class="category-pill">${escapeHtml(getCategoryLabel(data, project.category))}</span>`;
    infoCol.appendChild(topBadges);

    const titleEl = document.createElement("h2");
    titleEl.className = "spotlight-card__title";
    titleEl.textContent = project.title;
    infoCol.appendChild(titleEl);

    const metaBits = [
      !isTodo(project.status) ? project.status : "",
      !isTodo(project.year) ? project.year : "",
      formatTeamSize(project.teamSize)
    ].filter(Boolean);
    if (metaBits.length) {
      const metaEl = document.createElement("p");
      metaEl.className = "spotlight-card__meta";
      metaEl.textContent = metaBits.join(" · ");
      infoCol.appendChild(metaEl);
    }

    if (!isTodo(project.award)) {
      const awardNote = document.createElement("p");
      awardNote.className = "spotlight-card__award";
      awardNote.textContent = project.award;
      infoCol.appendChild(awardNote);
    }

    if (!isTodo(project.summary)) {
      const summaryEl = document.createElement("p");
      summaryEl.className = "spotlight-card__summary";
      summaryEl.textContent = project.summary;
      infoCol.appendChild(summaryEl);
    }

    const tagsWrap = document.createElement("div");
    tagsWrap.className = "spotlight-card__tags";
    tagsWrap.appendChild(createBadgesFragment(project.roles, project.tech));
    infoCol.appendChild(tagsWrap);

    const actions = document.createElement("div");
    actions.className = "spotlight-card__actions";

    const detailBtn = document.createElement("a");
    detailBtn.className = "btn btn--primary btn--lg";
    detailBtn.href = `#/projects/${encodeURIComponent(project.id)}`;
    detailBtn.innerHTML = `ดูรายละเอียด Case Study <span class="btn__arrow" aria-hidden="true">→</span>`;
    actions.appendChild(detailBtn);

    const primaryExt = (project.links || []).find((l) => !isTodo(l.url));
    if (primaryExt) {
      const extBtn = document.createElement("a");
      extBtn.className = "btn btn--secondary btn--lg";
      extBtn.href = primaryExt.url;
      extBtn.target = "_blank";
      extBtn.rel = "noopener noreferrer";
      extBtn.textContent = `${primaryExt.label} ↗`;
      actions.appendChild(extBtn);
    }

    infoCol.appendChild(actions);

    card.appendChild(mediaCol);
    card.appendChild(infoCol);
    return card;
  }

  /**
   * Build a Pinned Project card (medium 2-column card — secondary to Flagship Spotlight).
   * @param {object} project
   * @param {object} data
   * @returns {HTMLElement}
   */
  function createPinnedCard(project, data) {
    const card = document.createElement("article");
    card.className = "pinned-card hud-card";
    card.id = `project-${project.id}`;
    card.dataset.projectId = project.id;
    card.dataset.projectTitle = project.title;
    card.dataset.priority = project.priority || "normal";

    const mediaCol = document.createElement("div");
    mediaCol.className = "pinned-card__media";
    mediaCol.appendChild(createMediaBox(project, { preferHd: true }));

    const infoCol = document.createElement("div");
    infoCol.className = "pinned-card__info";

    const topRow = document.createElement("div");
    topRow.className = "pinned-card__top";
    topRow.innerHTML =
      `<span class="tier-badge tier-badge--pinned">ปักหมุด · Pinned</span>` +
      `<span class="category-pill">${escapeHtml(getCategoryLabel(data, project.category))}</span>` +
      (!isTodo(project.year) ? `<span class="pinned-card__year">${escapeHtml(project.year)}</span>` : "");
    infoCol.appendChild(topRow);

    const title = document.createElement("h3");
    title.className = "pinned-card__title";
    title.textContent = project.title;
    infoCol.appendChild(title);

    const metaParts = [
      !isTodo(project.status) ? project.status : "",
      formatTeamSize(project.teamSize)
    ].filter(Boolean);
    if (metaParts.length) {
      const meta = document.createElement("p");
      meta.className = "pinned-card__meta";
      meta.textContent = metaParts.join(" · ");
      infoCol.appendChild(meta);
    }

    if (!isTodo(project.summary)) {
      const summary = document.createElement("p");
      summary.className = "pinned-card__summary";
      summary.textContent = project.summary;
      infoCol.appendChild(summary);
    }

    const tagsWrap = document.createElement("div");
    tagsWrap.className = "pinned-card__tags";
    tagsWrap.appendChild(
      createBadgesFragment(
        (project.roles || []).slice(0, 3),
        (project.tech || []).slice(0, 4)
      )
    );
    infoCol.appendChild(tagsWrap);

    const footer = document.createElement("div");
    footer.className = "pinned-card__actions";

    const detailBtn = document.createElement("a");
    detailBtn.className = "btn btn--primary";
    detailBtn.href = `#/projects/${encodeURIComponent(project.id)}`;
    detailBtn.innerHTML = `ดูรายละเอียด <span class="btn__arrow" aria-hidden="true">→</span>`;
    footer.appendChild(detailBtn);

    const primaryExt = (project.links || []).find((l) => !isTodo(l.url));
    if (primaryExt) {
      const extBtn = document.createElement("a");
      extBtn.className = "btn btn--secondary";
      extBtn.href = primaryExt.url;
      extBtn.target = "_blank";
      extBtn.rel = "noopener noreferrer";
      extBtn.textContent = `${primaryExt.label} ↗`;
      footer.appendChild(extBtn);
    }

    infoCol.appendChild(footer);

    card.appendChild(mediaCol);
    card.appendChild(infoCol);
    return card;
  }

  /**
   * Build a Notable Project card (3-column grid: larger than general row, smaller than pinned card).
   * Shows cover image, "น่าสนใจ" badge, category, year, title, optional downloads stat, summary, and 2-3 tech tags.
   * @param {object} project
   * @param {object} data
   * @returns {HTMLElement}
   */
  function createNotableCard(project, data) {
    const card = document.createElement("article");
    card.className = "notable-card hud-card";
    card.id = `project-${project.id}`;
    card.dataset.projectId = project.id;
    card.dataset.projectTitle = project.title;
    card.dataset.category = project.category || "other";

    const link = document.createElement("a");
    link.className = "notable-card__link";
    link.href = `#/projects/${encodeURIComponent(project.id)}`;

    const mediaWrap = document.createElement("div");
    mediaWrap.className = "notable-card__media media-box";
    mediaWrap.appendChild(createCoverImage(project, { containerEl: mediaWrap }));
    link.appendChild(mediaWrap);

    const body = document.createElement("div");
    body.className = "notable-card__body";

    const topRow = document.createElement("div");
    topRow.className = "notable-card__top";
    topRow.innerHTML =
      `<span class="tier-badge tier-badge--notable">ระบบเด่น</span>` +
      `<span class="category-pill category-pill--quiet">${escapeHtml(getCategoryLabel(data, project.category))}</span>` +
      (!isTodo(project.year) ? `<span class="notable-card__year">${escapeHtml(project.year)}</span>` : "");
    body.appendChild(topRow);

    const title = document.createElement("h3");
    title.className = "notable-card__title";
    title.textContent = project.title;
    body.appendChild(title);

    const hasManualDl = project.stats && !isTodo(project.stats.downloads);
    const hasCfSlug = !isTodo(project.curseforgeSlug);
    const hasModrinthSlug = project.stats && !isTodo(project.stats.modrinthSlug);

    if (hasManualDl || hasCfSlug || hasModrinthSlug) {
      const dlEl = document.createElement("p");
      dlEl.className = "notable-card__downloads";
      const dlVal = document.createElement("span");
      dlVal.className = "notable-card__downloads-val";
      if (hasManualDl) {
        dlVal.textContent = formatDownloadCount(project.stats.downloads);
      } else {
        dlEl.hidden = true;
      }
      dlEl.append(dlVal, " ดาวน์โหลด");
      body.appendChild(dlEl);

      if (hasCfSlug) {
        hydrateCurseForgeDownloads(project.curseforgeSlug, dlVal, dlEl);
      } else if (hasModrinthSlug) {
        hydrateModrinthDownloads(project.stats.modrinthSlug, dlVal);
      }
    }

    if (!isTodo(project.summary)) {
      const summary = document.createElement("p");
      summary.className = "notable-card__summary";
      summary.textContent = project.summary;
      body.appendChild(summary);
    }

    const techList = Array.isArray(project.tech) ? project.tech.slice(0, 3) : [];
    if (techList.length) {
      const techRow = document.createElement("div");
      techRow.className = "badge-row notable-card__tags";
      techList.forEach((t) => {
        const chip = document.createElement("span");
        chip.className = "tech-chip";
        chip.textContent = t;
        techRow.appendChild(chip);
      });
      body.appendChild(techRow);
    }

    const cta = document.createElement("span");
    cta.className = "notable-card__cta";
    cta.innerHTML = `ดูรายละเอียด <span class="btn__arrow" aria-hidden="true">→</span>`;
    body.appendChild(cta);

    link.appendChild(body);
    card.appendChild(link);
    return card;
  }

  /**
   * Build a compact Steam-style horizontal row for General tier projects (e.g., Minecraft mods, tools).
   * Supports both landscape banners and 1:1 square icons without stretching.
   * @param {object} project
   * @param {object} data
   * @returns {HTMLElement}
   */
  function createGeneralCatalogCard(project, data) {
    const card = document.createElement("article");
    card.className = "catalog-card hud-card";
    card.id = `project-${project.id}`;
    card.dataset.projectId = project.id;
    card.dataset.projectTitle = project.title;
    card.dataset.category = project.category || "other";

    const link = document.createElement("a");
    link.className = "catalog-card__link";
    link.href = `#/projects/${encodeURIComponent(project.id)}`;

    const thumbWrap = document.createElement("div");
    thumbWrap.className = "catalog-card__thumb";
    thumbWrap.appendChild(
      createCoverImage(project, {
        containerEl: thumbWrap,
        detectAspect: true
      })
    );

    const body = document.createElement("div");
    body.className = "catalog-card__body";

    const title = document.createElement("h3");
    title.className = "catalog-card__title";
    title.textContent = project.title;
    body.appendChild(title);

    if (!isTodo(project.summary)) {
      const summary = document.createElement("p");
      summary.className = "catalog-card__summary";
      summary.textContent = project.summary;
      body.appendChild(summary);
    }

    const metaRow = document.createElement("div");
    metaRow.className = "catalog-card__meta-row";
    metaRow.innerHTML =
      `<span class="category-pill category-pill--quiet">${escapeHtml(getCategoryLabel(data, project.category))}</span>` +
      (!isTodo(project.year) ? `<span class="catalog-card__year">${escapeHtml(project.year)}</span>` : "");

    const hasManualDl = project.stats && !isTodo(project.stats.downloads);
    const hasCfSlug = !isTodo(project.curseforgeSlug);
    if (hasManualDl || hasCfSlug) {
      const dlSpan = document.createElement("span");
      dlSpan.className = "catalog-card__downloads";
      const dlVal = document.createElement("span");
      if (hasManualDl) {
        dlVal.textContent = formatDownloadCount(project.stats.downloads);
      } else {
        dlSpan.hidden = true;
      }
      dlSpan.append(dlVal, " ดาวน์โหลด");
      metaRow.appendChild(dlSpan);

      if (hasCfSlug) {
        hydrateCurseForgeDownloads(project.curseforgeSlug, dlVal, dlSpan);
      }
    }
    body.appendChild(metaRow);

    const aside = document.createElement("div");
    aside.className = "catalog-card__aside";
    const cta = document.createElement("span");
    cta.className = "catalog-card__cta";
    cta.innerHTML = `ดูรายละเอียด <span class="btn__arrow" aria-hidden="true">→</span>`;
    aside.appendChild(cta);

    link.appendChild(thumbWrap);
    link.appendChild(body);
    link.appendChild(aside);
    card.appendChild(link);
    return card;
  }

  /**
   * Render Projects Storefront route (#/projects).
   * @param {HTMLElement} section
   * @param {object} data
   * @param {string} [initialFilter="all"]
   */
  function renderProjects(section, data, initialFilter = "all") {
    const projects = Array.isArray(data.projects) ? data.projects : [];
    section.innerHTML = "";

    const flagshipProjects = sortProjectsByOrder(
      projects.filter((p) => getProjectTier(p) === "flagship")
    );
    const pinnedProjects = sortProjectsByOrder(
      projects.filter((p) => getProjectTier(p) === "pinned")
    );
    const notableProjects = sortProjectsByOrder(
      projects.filter((p) => getProjectTier(p) === "notable")
    );
    const generalProjects = sortProjectsByOrder(
      projects.filter((p) => getProjectTier(p) === "general")
    );

    // Page Header
    const header = document.createElement("header");
    header.className = "section-header storefront-header";
    header.innerHTML =
      `<span class="section-header__kicker">รวมผลงาน · Selected Projects</span>` +
      `<h1 class="section-header__title" tabindex="-1">ผลงาน (Projects)</h1>` +
      `<p class="section-header__desc">สามารถกดเข้าไปอ่านรายละเอียดทางเทคนิคแบบเต็มของแต่ละโปรเจกต์ได้ครับ</p>` +
      `<span class="section-header__count">${projects.length} โปรเจกต์ทั้งหมด</span>`;
    section.appendChild(header);

    // ---------- Tier 1: Flagship Spotlight ----------
    if (flagshipProjects.length) {
      const flagshipZone = document.createElement("section");
      flagshipZone.className = "storefront-zone storefront-zone--flagship";
      flagshipZone.setAttribute("aria-label", "โปรเจกต์ชิ้นโบแดง");

      flagshipProjects.forEach((project) => {
        flagshipZone.appendChild(createFlagshipSpotlight(project, data));
      });

      section.appendChild(flagshipZone);
    }

    // ---------- Tier 2: Pinned Projects (Wide if 1, 2-Column Grid if 2+) ----------
    if (pinnedProjects.length) {
      const pinnedZone = document.createElement("section");
      pinnedZone.className = "storefront-zone storefront-zone--pinned";
      pinnedZone.setAttribute("aria-label", "โปรเจกต์ปักหมุด");

      const zoneHead = document.createElement("div");
      zoneHead.className = "zone-header";
      zoneHead.innerHTML =
        `<div>` +
        `<span class="eyebrow">ปักหมุด · Pinned</span>` +
        `<h2 class="zone-header__title">ผลงานเด่นที่อยากให้ลองดู</h2>` +
        `</div>` +
        `<span class="zone-header__count">${pinnedProjects.length} โปรเจกต์</span>`;
      pinnedZone.appendChild(zoneHead);

      const pinnedGrid = document.createElement("div");
      pinnedGrid.className = "pinned-grid";

      pinnedProjects.forEach((project) => {
        pinnedGrid.appendChild(createPinnedCard(project, data));
      });

      pinnedZone.appendChild(pinnedGrid);
      section.appendChild(pinnedZone);
    }

    // ---------- Tier 2.5: Notable Projects (3-Column Medium-Small Grid) ----------
    if (notableProjects.length) {
      const notableZone = document.createElement("section");
      notableZone.className = "storefront-zone storefront-zone--notable";
      notableZone.setAttribute("aria-label", "ม็อดและระบบเด่น");

      const zoneHead = document.createElement("div");
      zoneHead.className = "zone-header";
      zoneHead.innerHTML =
        `<div>` +
        `<span class="eyebrow">ม็อดและระบบเด่น · Featured Systems</span>` +
        `<h2 class="zone-header__title">ม็อดและระบบเด่น</h2>` +
        `</div>` +
        `<span class="zone-header__count">${notableProjects.length} โปรเจกต์</span>`;
      notableZone.appendChild(zoneHead);

      const notableGrid = document.createElement("div");
      notableGrid.className = "notable-grid";

      notableProjects.forEach((project) => {
        notableGrid.appendChild(createNotableCard(project, data));
      });

      notableZone.appendChild(notableGrid);
      section.appendChild(notableZone);
    }

    // ---------- Tier 3: General Catalog + Filter Bar (Auto-hidden when empty) ----------
    if (generalProjects.length) {
      const generalZone = document.createElement("section");
      generalZone.className = "storefront-zone storefront-zone--general";
      generalZone.setAttribute("aria-label", "คลังผลงานทั่วไป");

      const zoneHead = document.createElement("div");
      zoneHead.className = "zone-header zone-header--quiet";
      zoneHead.innerHTML =
        `<div>` +
        `<span class="eyebrow">คลังผลงานอื่น ๆ · Catalog</span>` +
        `<h2 class="zone-header__title">โปรเจกต์และเครื่องมือเพิ่มเติม</h2>` +
        `</div>` +
        `<span class="zone-header__count" id="general-count-label">${generalProjects.length} โปรเจกต์</span>`;
      generalZone.appendChild(zoneHead);

      // Build dynamic filter categories strictly from generalProjects
      const categoryCounts = new Map();
      generalProjects.forEach((p) => {
        const key = p.category || "other";
        categoryCounts.set(key, (categoryCounts.get(key) || 0) + 1);
      });

      let activeFilter = categoryCounts.size > 1 && categoryCounts.has(initialFilter) ? initialFilter : "all";
      let filterBar = null;

      const grid = document.createElement("div");
      grid.className = "catalog-grid";

      const renderFilteredCards = (catKey, notifyMascot = false) => {
        activeFilter = catKey;
        const filtered =
          catKey === "all"
            ? generalProjects
            : generalProjects.filter((p) => (p.category || "other") === catKey);

        grid.innerHTML = "";
        filtered.forEach((project) => {
          grid.appendChild(createGeneralCatalogCard(project, data));
        });

        const countEl = generalZone.querySelector("#general-count-label");
        if (countEl) {
          countEl.textContent = `${filtered.length} โปรเจกต์`;
        }

        if (filterBar) {
          filterBar.querySelectorAll(".filter-pill").forEach((btn) => {
            const isCurrent = btn.dataset.filter === catKey;
            btn.classList.toggle("is-active", isCurrent);
            btn.setAttribute("aria-pressed", isCurrent ? "true" : "false");
          });
        }

        if (notifyMascot && catKey !== "all") {
          window.dispatchEvent(
            new CustomEvent("projects:filter", { detail: { category: catKey } })
          );
        }
      };

      if (categoryCounts.size > 1) {
        const filterCategories = [
          { key: "all", label: "ทั้งหมด", count: generalProjects.length },
          ...Array.from(categoryCounts.entries()).map(([key, count]) => ({
            key,
            label: getCategoryLabel(data, key),
            count
          }))
        ];

        filterBar = document.createElement("div");
        filterBar.className = "filter-bar";
        filterBar.setAttribute("role", "group");
        filterBar.setAttribute("aria-label", "กรองผลงานตามหมวดหมู่");

        filterCategories.forEach((fc) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "filter-pill";
          btn.dataset.filter = fc.key;
          btn.setAttribute("aria-pressed", fc.key === activeFilter ? "true" : "false");
          btn.innerHTML =
            `<span>${escapeHtml(fc.label)}</span>` +
            `<span class="filter-pill__count">${fc.count}</span>`;
          btn.addEventListener("click", () => renderFilteredCards(fc.key, true));
          filterBar.appendChild(btn);
        });

        generalZone.appendChild(filterBar);
      }

      generalZone.appendChild(grid);
      section.appendChild(generalZone);

      renderFilteredCards(activeFilter, false);
    }
  }

  /* ========================================================================
     3. PROJECT DETAIL VIEW (#/projects/<id>) — Case Study + Sticky TOC
     ======================================================================== */

  function disconnectTocObserver() {
    if (activeTocObserver) {
      activeTocObserver.disconnect();
      activeTocObserver = null;
    }
  }

  /**
   * Render dedicated Case Study detail page for a single project.
   * Preserves 100% of project data fields and generates a live Sticky TOC.
   * @param {HTMLElement} section
   * @param {string} projectId
   * @param {object} data
   */
  function renderProjectDetail(section, projectId, data) {
    disconnectTocObserver();
    section.innerHTML = "";

    const projects = Array.isArray(data.projects) ? data.projects : [];
    const project = projects.find(
      (p) => String(p.id).toLowerCase() === String(projectId || "").toLowerCase()
    );

    if (!project) {
      const notFound = document.createElement("div");
      notFound.className = "detail-not-found hud-card";
      notFound.innerHTML =
        `<span class="section-header__kicker">ไม่พบโปรเจกต์</span>` +
        `<h1 class="section-header__title" tabindex="-1">ไม่พบผลงานที่ระบุ</h1>` +
        `<p class="section-header__desc">ลิงก์โปรเจกต์อาจมีการเปลี่ยนชื่อ หรือยังไม่ได้เผยแพร่ในพอร์ตนี้</p>` +
        `<div class="detail-not-found__actions"><a class="btn btn--primary" href="#/projects">← กลับไปหน้ารวมผลงาน</a></div>`;
      section.appendChild(notFound);
      return;
    }

    const catLabel = getCategoryLabel(data, project.category);
    const tier = getProjectTier(project);

    // ----- Top Breadcrumb & Back Bar -----
    const topBar = document.createElement("div");
    topBar.className = "detail-topbar";
    topBar.innerHTML =
      `<a class="btn btn--secondary detail-back-btn" href="#/projects">← กลับไปหน้ารวมผลงาน</a>` +
      `<nav class="detail-breadcrumb" aria-label="Breadcrumb">` +
      `<a href="#/projects">ผลงาน</a>` +
      `<span aria-hidden="true">/</span>` +
      `<span>${escapeHtml(catLabel)}</span>` +
      `<span aria-hidden="true">/</span>` +
      `<span aria-current="page">${escapeHtml(project.title)}</span>` +
      `</nav>`;
    section.appendChild(topBar);

    // ----- Case Study Hero Header -----
    const heroCard = document.createElement("header");
    heroCard.className = "detail-hero hud-card";
    heroCard.id = `project-${project.id}`;
    heroCard.dataset.projectId = project.id;
    heroCard.dataset.projectTitle = project.title;
    heroCard.dataset.priority = project.priority || "normal";

    const badgeRow = document.createElement("div");
    badgeRow.className = "detail-hero__top-badges";
    const tierBadgeHtml =
      tier === "flagship"
        ? `<span class="tier-badge tier-badge--flagship">${escapeHtml(project.flagshipLabel || "FLAGSHIP #1")}</span>`
        : tier === "pinned"
          ? `<span class="tier-badge tier-badge--pinned">${escapeHtml(project.pinnedLabel || "PINNED PROJECT")}</span>`
          : "";
    badgeRow.innerHTML =
      tierBadgeHtml +
      `<span class="category-pill">${escapeHtml(catLabel)}</span>` +
      (!isTodo(project.status)
        ? `<span class="flagship-card__status">${escapeHtml(project.status)}${!isTodo(project.year) ? ` · ${escapeHtml(project.year)}` : ""}</span>`
        : !isTodo(project.year)
          ? `<span class="flagship-card__status">${escapeHtml(project.year)}</span>`
          : "");
    heroCard.appendChild(badgeRow);

    const h1 = document.createElement("h1");
    h1.className = "detail-hero__title";
    h1.tabIndex = -1;
    h1.textContent = project.title;
    heroCard.appendChild(h1);

    if (!isTodo(project.summary)) {
      const lead = document.createElement("p");
      lead.className = "detail-hero__summary";
      lead.innerHTML = formatInlineMarkdown(project.summary);
      heroCard.appendChild(lead);
    }

    if (!isTodo(project.awardFull) || !isTodo(project.award)) {
      const awardBox = document.createElement("div");
      awardBox.className = "detail-award-callout";
      awardBox.innerHTML =
        `<div>` +
        (!isTodo(project.award)
          ? `<strong class="detail-award-callout__title">${escapeHtml(project.award)}</strong>`
          : "") +
        (!isTodo(project.awardFull)
          ? `<p class="detail-award-callout__text">${escapeHtml(project.awardFull)}</p>`
          : "") +
        `</div>`;
      heroCard.appendChild(awardBox);
    }

    const badgesWrap = document.createElement("div");
    badgesWrap.className = "detail-hero__tags";
    badgesWrap.appendChild(createBadgesFragment(project.roles, project.tech));
    heroCard.appendChild(badgesWrap);

    // Quick Facts Strip
    const metaItems = [
      !isTodo(project.teamSize) ? { label: "ขนาดทีม / บทบาท", value: formatTeamSize(project.teamSize) } : null,
      !isTodo(project.event) ? { label: "บริบท / งานที่ส่ง", value: project.event } : null,
      !isTodo(project.award)
        ? { label: "รางวัลที่ได้รับ", value: project.award }
        : { label: "หมวดหมู่ / เอนจิน", value: catLabel },
      !isTodo(project.status) ? { label: "สถานะปัจจุบัน", value: project.status } : null
    ].filter(Boolean);

    if (metaItems.length) {
      const metaGrid = document.createElement("div");
      metaGrid.className = "flagship-meta-grid detail-meta-grid";
      metaGrid.innerHTML = metaItems
        .map(
          (m) =>
            `<div class="flagship-meta-item">` +
            `<span class="flagship-meta-item__label">${escapeHtml(m.label)}</span>` +
            `<span class="flagship-meta-item__value">${escapeHtml(m.value)}</span>` +
            `</div>`
        )
        .join("");
      heroCard.appendChild(metaGrid);
    }

    // Action Links + Copy Share URL Button (for pasting directly in Resume)
    const validLinks = (project.links || []).filter((l) => !isTodo(l.url));
    const actionRow = document.createElement("div");
    actionRow.className = "detail-hero__actions";

    validLinks.forEach((link, idx) => {
      const a = document.createElement("a");
      a.className = `btn ${idx === 0 ? "btn--primary" : "btn--secondary"}`;
      a.href = link.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = `${link.label} ↗`;
      actionRow.appendChild(a);
    });

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "btn btn--ghost detail-copy-btn";
    copyBtn.textContent = "คัดลอกลิงก์สำหรับเรซูเม่";
    copyBtn.addEventListener("click", async () => {
      const url = window.location.href;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(url);
        }
        copyBtn.textContent = "คัดลอกลิงก์แล้ว ✓";
      } catch (_err) {
        copyBtn.textContent = "คัดลอกจากแถบ URL ได้เลย";
      }
      window.setTimeout(() => {
        copyBtn.textContent = "คัดลอกลิงก์สำหรับเรซูเม่";
      }, 2200);
    });
    actionRow.appendChild(copyBtn);

    heroCard.appendChild(actionRow);
    section.appendChild(heroCard);

    // ----- 2-Column Case Study Body + Sticky TOC -----
    const layout = document.createElement("div");
    layout.className = "detail-layout";

    const contentCol = document.createElement("div");
    contentCol.className = "detail-content";

    const tocEntries = [];
    const addCaseSection = (id, tocLabel, kicker, title, bodyNode) => {
      const sec = document.createElement("section");
      sec.className = "detail-section hud-card";
      sec.id = id;
      sec.dataset.tocSection = id;

      const head = document.createElement("div");
      head.className = "detail-section__head";
      head.innerHTML =
        `<span class="detail-section__kicker">${escapeHtml(kicker)}</span>` +
        `<h2 class="detail-section__title">${escapeHtml(title)}</h2>`;

      sec.appendChild(head);
      sec.appendChild(bodyNode);
      contentCol.appendChild(sec);
      tocEntries.push({ id, label: tocLabel });
    };

    // 1. Media Section (All videos, shorts, captions, screenshots)
    const media = project.media || {};
    const hasMainYt = !isTodo(media.youtubeId);
    const hasShorts = !isTodo(media.shortsId);
    const extraGalleryImages = (Array.isArray(media.gallery) ? media.gallery : []).filter(
      (g) => g && g.type !== "youtube" && !isTodo(g.src)
    );
    const hasSingleImage = !hasMainYt && !hasShorts && !isTodo(media.image);

    if (hasMainYt || hasShorts || extraGalleryImages.length || hasSingleImage) {
      const mediaBody = document.createElement("div");
      mediaBody.className = "detail-media-body";

      if (hasMainYt && hasShorts) {
        // Dual media row: 16:9 Gameplay + 9:16 Winning Moment
        const mediaRow = document.createElement("div");
        mediaRow.className = "flagship-media-row";

        const mainItem = document.createElement("div");
        mainItem.className = "flagship-media-item";
        mainItem.appendChild(
          createMediaBox(project, {
            youtubeId: media.youtubeId,
            preferHd: true,
            ariaLabel: `เล่นวิดีโอเกมเพลย์ ${project.title}`
          })
        );
        if (!isTodo(media.youtubeCaption)) {
          const cap1 = document.createElement("p");
          cap1.className = "media-caption";
          cap1.textContent = media.youtubeCaption;
          mainItem.appendChild(cap1);
        }
        mediaRow.appendChild(mainItem);

        const shortsItem = document.createElement("div");
        shortsItem.className = "flagship-media-item flagship-media-item--vertical";
        shortsItem.appendChild(
          createMediaBox(project, {
            youtubeId: media.shortsId,
            isVertical: true,
            hideAward: true,
            ariaLabel: `เล่นคลิปสั้น ${project.title}`
          })
        );
        if (!isTodo(media.shortsCaption)) {
          const cap2 = document.createElement("p");
          cap2.className = "media-caption";
          cap2.textContent = media.shortsCaption;
          shortsItem.appendChild(cap2);
        }
        mediaRow.appendChild(shortsItem);
        mediaBody.appendChild(mediaRow);
      } else if (hasMainYt) {
        const singleWrap = document.createElement("div");
        singleWrap.className = "flagship-media-item";
        singleWrap.appendChild(
          createMediaBox(project, {
            youtubeId: media.youtubeId,
            preferHd: true,
            ariaLabel: `เล่นวิดีโอ ${project.title}`
          })
        );
        if (!isTodo(media.youtubeCaption)) {
          const cap = document.createElement("p");
          cap.className = "media-caption";
          cap.textContent = media.youtubeCaption;
          singleWrap.appendChild(cap);
        }
        mediaBody.appendChild(singleWrap);
      } else if (hasSingleImage) {
        mediaBody.appendChild(createMediaBox(project, { youtubeId: "", imageSrc: media.image }));
      }

      if (extraGalleryImages.length) {
        const imgGrid = document.createElement("div");
        imgGrid.className = "detail-gallery-grid";
        extraGalleryImages.forEach((g) => {
          const fig = document.createElement("figure");
          fig.className = "detail-gallery-item";
          const img = document.createElement("img");
          img.className = "detail-gallery-item__img";
          img.src = toRelativeAsset(g.src);
          img.alt = g.caption || g.label || `${project.title} screenshot`;
          img.loading = "lazy";
          img.decoding = "async";
          fig.appendChild(img);
          if (g.caption) {
            const fc = document.createElement("figcaption");
            fc.className = "media-caption";
            fc.textContent = g.caption;
            fig.appendChild(fc);
          }
          imgGrid.appendChild(fig);
        });
        mediaBody.appendChild(imgGrid);
      }

      // Optional CurseForge / Modrinth / Minecraft stats strip
      const hasDetailManualDl = project.stats && !isTodo(project.stats.downloads);
      const hasDetailCfSlug = !isTodo(project.curseforgeSlug);
      const hasDetailModrinthSlug = project.stats && !isTodo(project.stats.modrinthSlug);
      const hasPlatforms = Boolean(project.stats && project.stats.platforms && project.stats.platforms.length);

      if (hasDetailManualDl || hasDetailCfSlug || hasDetailModrinthSlug || hasPlatforms) {
        const strip = document.createElement("div");
        strip.className = "stats-strip";

        const dlItem = document.createElement("div");
        dlItem.className = "stats-strip__item";
        const dlLabel = document.createElement("span");
        dlLabel.className = "stats-strip__label";
        dlLabel.textContent = "Downloads";
        const dlValue = document.createElement("span");
        dlValue.className = "stats-strip__value";
        if (hasDetailManualDl) {
          dlValue.textContent = `${formatDownloadCount(project.stats.downloads)} ดาวน์โหลด`;
        } else {
          dlItem.hidden = true;
          if (!hasPlatforms) strip.hidden = true;
        }
        dlItem.appendChild(dlLabel);
        dlItem.appendChild(dlValue);
        strip.appendChild(dlItem);

        if (hasPlatforms) {
          const platItem = document.createElement("div");
          platItem.className = "stats-strip__item";
          platItem.innerHTML =
            `<span class="stats-strip__label">Platforms</span>` +
            `<span class="stats-strip__value">${escapeHtml(project.stats.platforms.join(" · "))}</span>`;
          strip.appendChild(platItem);
        }

        mediaBody.appendChild(strip);

        if (hasDetailCfSlug) {
          hydrateCurseForgeDownloads(project.curseforgeSlug, dlValue, dlItem, {
            withSuffix: true,
            stripEl: strip
          });
        } else if (hasDetailModrinthSlug) {
          hydrateModrinthDownloads(project.stats.modrinthSlug, dlValue);
        }
      }

      addCaseSection(
        "sec-media",
        "สื่อและวิดีโอ",
        "Media & Gameplay",
        "สื่อและวิดีโอตัวอย่าง",
        mediaBody
      );
    }

    // 2. Story & Context (synopsis + soloContext)
    if (!isTodo(project.synopsis) || !isTodo(project.soloContext)) {
      const storyBody = document.createElement("div");
      storyBody.className = "detail-prose";

      if (!isTodo(project.synopsis)) {
        const p = document.createElement("p");
        p.innerHTML = formatInlineMarkdown(project.synopsis);
        storyBody.appendChild(p);
      }

      if (!isTodo(project.soloContext)) {
        const callout = document.createElement("div");
        callout.className = "detail-callout";
        callout.innerHTML =
          `<span class="detail-callout__label">เบื้องหลังและเหตุผลที่ลุยเดี่ยว</span>` +
          `<p>${formatInlineMarkdown(project.soloContext)}</p>`;
        storyBody.appendChild(callout);
      }

      addCaseSection(
        "sec-story",
        "เรื่องย่อ & เบื้องหลัง",
        "Concept & Background",
        "แนวคิด เรื่องย่อ และที่มาของโปรเจกต์",
        storyBody
      );
    }

    // 3. What I Did / Scope
    if (Array.isArray(project.whatIDid) && project.whatIDid.length) {
      const ul = document.createElement("ul");
      ul.className = "detail-list";
      project.whatIDid.forEach((item) => {
        const li = document.createElement("li");
        li.innerHTML = formatInlineMarkdown(item);
        ul.appendChild(li);
      });
      addCaseSection(
        "sec-role",
        "สิ่งที่รับผิดชอบ",
        "Roles & Responsibilities",
        "ขอบเขตงานที่ลงมือทำ",
        ul
      );
    }

    // 4. Technical Highlights
    if (Array.isArray(project.highlights) && project.highlights.length) {
      const ul = document.createElement("ul");
      ul.className = "detail-list detail-list--accent";
      project.highlights.forEach((item) => {
        const li = document.createElement("li");
        li.innerHTML = formatInlineMarkdown(item);
        ul.appendChild(li);
      });
      addCaseSection(
        "sec-highlights",
        "จุดเด่นทางเทคนิค",
        "Technical Highlights",
        "ระบบเกมเพลย์และจุดเด่นทางเทคนิค",
        ul
      );
    }

    // 5. Challenges & Solutions (e.g., SplashX)
    if (Array.isArray(project.challenges) && project.challenges.length) {
      const ul = document.createElement("ul");
      ul.className = "detail-list";
      project.challenges.forEach((item) => {
        const li = document.createElement("li");
        li.innerHTML = formatInlineMarkdown(item);
        ul.appendChild(li);
      });
      addCaseSection(
        "sec-challenges",
        "ปัญหาและการแก้",
        "Challenges & Solutions",
        "ปัญหาที่เจอระหว่างพัฒนาและวิธีแก้ไข",
        ul
      );
    }

    // 6. Development Phases & Steam Roadmap (e.g., XOII)
    const hasPhases = Array.isArray(project.storyPhases) && project.storyPhases.length;
    const hasSteamPlan = !isTodo(project.steamPlan);
    if (hasPhases || hasSteamPlan) {
      const roadmapBody = document.createElement("div");
      roadmapBody.className = "detail-roadmap";

      if (hasPhases) {
        const phasesGrid = document.createElement("div");
        phasesGrid.className = "flagship-phases";
        project.storyPhases.forEach((phase, idx) => {
          const phaseBox = document.createElement("div");
          phaseBox.className = `flagship-phase ${
            idx === 1 ? "flagship-phase--next" : "flagship-phase--origin"
          }`;
          const pts = (phase.points || [])
            .map((pt) => `<li>${formatInlineMarkdown(pt)}</li>`)
            .join("");
          phaseBox.innerHTML =
            `<span class="flagship-phase__kicker">${escapeHtml(phase.kicker || "")}</span>` +
            `<h3 class="flagship-phase__title">${escapeHtml(phase.title || "")}</h3>` +
            `<ul class="flagship-phase__list">${pts}</ul>`;
          phasesGrid.appendChild(phaseBox);
        });
        roadmapBody.appendChild(phasesGrid);
      }

      if (hasSteamPlan) {
        const planBox = document.createElement("div");
        planBox.className = "detail-callout detail-callout--next";
        planBox.innerHTML =
          `<span class="detail-callout__label">แผนพัฒนาต่อยอด (Steam Rework)</span>` +
          `<p>${formatInlineMarkdown(project.steamPlan)}</p>`;
        roadmapBody.appendChild(planBox);
      }

      addCaseSection(
        "sec-roadmap",
        "แผนพัฒนาต่อยอด",
        "Development Phases & Roadmap",
        "เส้นทางการพัฒนาและก้าวต่อไป",
        roadmapBody
      );
    }

    // 7. Key Takeaways
    if (!isTodo(project.takeaways)) {
      const takeBody = document.createElement("div");
      takeBody.className = "detail-prose";
      const quote = document.createElement("blockquote");
      quote.className = "about-philosophy detail-takeaway-quote";
      quote.innerHTML = formatInlineMarkdown(project.takeaways);
      takeBody.appendChild(quote);

      addCaseSection(
        "sec-takeaways",
        "สิ่งที่ได้เรียนรู้",
        "Key Takeaways",
        "บทเรียนและสิ่งที่ได้จากโปรเจกต์นี้",
        takeBody
      );
    }

    // 8. Links & Resources
    if (validLinks.length) {
      const linksWrap = document.createElement("div");
      linksWrap.className = "detail-links-grid";
      validLinks.forEach((link, idx) => {
        const a = document.createElement("a");
        a.className = `btn ${idx === 0 ? "btn--primary" : "btn--secondary"} btn--lg`;
        a.href = link.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = `${link.label} ↗`;
        linksWrap.appendChild(a);
      });

      addCaseSection(
        "sec-links",
        "ลิงก์ที่เกี่ยวข้อง",
        "Links & Playable",
        "ลิงก์ทดลองเล่นและซอร์สโค้ด",
        linksWrap
      );
    }

    // ----- Sticky Table of Contents Sidebar (Desktop) & Sticky Bar (Mobile) -----
    const tocAside = document.createElement("aside");
    tocAside.className = "detail-toc-col";
    tocAside.setAttribute("aria-label", "สารบัญหน้าโปรเจกต์");

    const tocNav = document.createElement("nav");
    tocNav.className = "detail-toc hud-card";

    const tocTitle = document.createElement("p");
    tocTitle.className = "detail-toc__title";
    tocTitle.textContent = "สารบัญเนื้อหา";
    tocNav.appendChild(tocTitle);

    const tocList = document.createElement("ol");
    tocList.className = "detail-toc__list";

    const tocButtons = new Map();

    let tocClickLockUntil = 0;

    tocEntries.forEach((entry, idx) => {
      const li = document.createElement("li");
      li.className = "detail-toc__item";

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `detail-toc__link${idx === 0 ? " is-active" : ""}`;
      btn.dataset.targetId = entry.id;
      btn.innerHTML =
        `<span class="detail-toc__num">${String(idx + 1).padStart(2, "0")}</span>` +
        `<span class="detail-toc__label">${escapeHtml(entry.label)}</span>`;

      btn.addEventListener("click", () => {
        const target = document.getElementById(entry.id);
        if (target) {
          tocClickLockUntil = Date.now() + 650;
          setActiveToc(entry.id);
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });

      li.appendChild(btn);
      tocList.appendChild(li);
      tocButtons.set(entry.id, btn);
    });

    tocNav.appendChild(tocList);

    const tocBack = document.createElement("a");
    tocBack.className = "detail-toc__back";
    tocBack.href = "#/projects";
    tocBack.textContent = "← กลับไปหน้ารวมผลงาน";
    tocNav.appendChild(tocBack);

    tocAside.appendChild(tocNav);

    // Put TOC first in DOM so on mobile (grid 1-col) it sticks cleanly at the top,
    // while desktop grid places content left & TOC right via CSS order/columns.
    layout.appendChild(tocAside);
    layout.appendChild(contentCol);
    section.appendChild(layout);

    // ----- Bottom Navigation Bar -----
    const bottomNav = document.createElement("div");
    bottomNav.className = "detail-bottom-nav";

    const backBottom = document.createElement("a");
    backBottom.className = "btn btn--secondary";
    backBottom.href = "#/projects";
    backBottom.textContent = "← กลับไปหน้ารวมผลงาน";
    bottomNav.appendChild(backBottom);

    const otherProjects = projects.filter((p) => p.id !== project.id);
    if (otherProjects.length) {
      const currentIndex = projects.findIndex((p) => p.id === project.id);
      const nextProject = projects[(currentIndex + 1) % projects.length];
      const nextLink = document.createElement("a");
      nextLink.className = "btn btn--primary";
      nextLink.href = `#/projects/${encodeURIComponent(nextProject.id)}`;
      nextLink.innerHTML = `ดูโปรเจกต์ถัดไป: ${escapeHtml(nextProject.title)} <span class="btn__arrow" aria-hidden="true">→</span>`;
      bottomNav.appendChild(nextLink);
    }

    section.appendChild(bottomNav);

    // ----- Active Section Observer for Sticky TOC -----
    function setActiveToc(id) {
      tocButtons.forEach((btn, key) => {
        const isMatch = key === id;
        btn.classList.toggle("is-active", isMatch);
        if (isMatch) {
          btn.setAttribute("aria-current", "location");
        } else {
          btn.removeAttribute("aria-current");
        }
      });
    }

    if (typeof IntersectionObserver === "function" && tocEntries.length) {
      const intersectingIds = new Set();
      activeTocObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              intersectingIds.add(entry.target.id);
            } else {
              intersectingIds.delete(entry.target.id);
            }
          });

          if (Date.now() < tocClickLockUntil) return;

          const readingAnchor = window.innerWidth <= 960 ? 185 : 150;
          let bestId = null;
          let bestDist = Infinity;
          intersectingIds.forEach((id) => {
            const el = document.getElementById(id);
            if (!el) return;
            const rect = el.getBoundingClientRect();
            const dist = Math.abs(rect.top - readingAnchor);
            if (dist < bestDist) {
              bestDist = dist;
              bestId = id;
            }
          });
          if (bestId) {
            setActiveToc(bestId);
          }
        },
        {
          rootMargin: "-100px 0px -45% 0px",
          threshold: [0, 0.2, 0.5]
        }
      );

      tocEntries.forEach((entry) => {
        const el = document.getElementById(entry.id);
        if (el) activeTocObserver.observe(el);
      });
    }
  }

  /* ========================================================================
     4. ABOUT & RESUME VIEW (#/about)
     ======================================================================== */

  function renderAbout(section, data) {
    const { profile, skills, awards } = data;
    section.innerHTML = "";

    const profileNameEn = getProfileName(profile, "en");
    const profileNameTh = getProfileName(profile, "th");
    const roleDisplay = !isTodo(profile.roleTag) ? profile.roleTag : profile.role;
    const avail = profile.availability || {};
    const edu = profile.education || {};

    // ---------- About Hero (Portrait + Key Identity & Quick Facts) ----------
    const aboutHero = document.createElement("header");
    aboutHero.className = "about-hero hud-card";

    const aboutHeroMedia = document.createElement("div");
    aboutHeroMedia.className = "about-hero__media";
    aboutHeroMedia.appendChild(
      createPortraitFigure(profile, {
        variant: "about",
        eager: true,
        caption: !isTodo(profile.nickname) ? profile.nickname : "Save (เซฟ)",
        subcaption: !isTodo(profile.alias) ? profile.alias : ""
      })
    );
    aboutHero.appendChild(aboutHeroMedia);

    const aboutHeroBody = document.createElement("div");
    aboutHeroBody.className = "about-hero__body";

    const heroStatusText = [avail.statusTh, avail.status].filter((v) => !isTodo(v)).join(" · ");
    const subtitleParts = [
      profileNameTh && profileNameTh !== profileNameEn ? profileNameTh : "",
      !isTodo(roleDisplay) ? roleDisplay : ""
    ].filter(Boolean);

    aboutHeroBody.innerHTML =
      `<div class="about-hero__head-meta">` +
      `<span class="section-header__kicker">โปรไฟล์ · About &amp; Resume</span>` +
      (heroStatusText
        ? `<span class="hero__status"><span class="hero__status-dot" aria-hidden="true"></span>${escapeHtml(heroStatusText)}</span>`
        : "") +
      `</div>` +
      `<h1 class="about-hero__title" tabindex="-1">${escapeHtml(profileNameEn)}</h1>` +
      (subtitleParts.length
        ? `<p class="about-hero__subtitle">${escapeHtml(subtitleParts.join(" · "))}</p>`
        : "") +
      (!isTodo(profile.philosophy)
        ? `<blockquote class="about-philosophy">${escapeHtml(profile.philosophy)}</blockquote>`
        : "");

    const engines =
      Array.isArray(profile.enginesHighlight) && profile.enginesHighlight.length
        ? profile.enginesHighlight.filter((e) => !isTodo(e))
        : [];
    const workModeList = Array.isArray(avail.workMode)
      ? avail.workMode.filter((m) => !isTodo(m))
      : [];

    const quickFacts = [
      !isTodo(edu.universityTh)
        ? {
            label: "มหาวิทยาลัย",
            value: [edu.universityTh, !isTodo(edu.year) ? edu.year : ""].filter(Boolean).join(" · ")
          }
        : null,
      engines.length ? { label: "ความถนัด", value: engines.join(" · ") } : null,
      !isTodo(avail.period) ? { label: "ช่วงฝึกงาน", value: avail.period } : null,
      workModeList.length ? { label: "รูปแบบงาน", value: workModeList.join(" · ") } : null,
      !isTodo(avail.location) ? { label: "พื้นที่ที่สะดวก", value: avail.location, wide: true } : null
    ].filter(Boolean);

    if (quickFacts.length) {
      const factsDl = document.createElement("dl");
      factsDl.className = "about-hero__facts";
      factsDl.innerHTML = quickFacts
        .map(
          (f) =>
            `<div class="about-hero__fact${f.wide ? " about-hero__fact--wide" : ""}">` +
            `<dt>${escapeHtml(f.label)}</dt>` +
            `<dd>${escapeHtml(f.value)}</dd>` +
            `</div>`
        )
        .join("");
      aboutHeroBody.appendChild(factsDl);
    }

    const heroActions = document.createElement("div");
    heroActions.className = "about-hero__actions";

    const viewProjectsBtn = document.createElement("a");
    viewProjectsBtn.className = "btn btn--primary";
    viewProjectsBtn.href = "#/projects";
    viewProjectsBtn.innerHTML = `ดูผลงานทั้งหมด <span class="btn__arrow" aria-hidden="true">→</span>`;
    heroActions.appendChild(viewProjectsBtn);

    const contactJumpBtn = document.createElement("button");
    contactJumpBtn.type = "button";
    contactJumpBtn.className = "btn btn--secondary";
    contactJumpBtn.textContent = "ติดต่อ & ลิงก์";
    contactJumpBtn.addEventListener("click", () => {
      if (contactPanel) {
        contactPanel.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
    heroActions.appendChild(contactJumpBtn);

    if (!isTodo(profile.resume)) {
      const viewResume = document.createElement("a");
      viewResume.className = "btn btn--secondary";
      viewResume.href = toRelativeAsset(profile.resume);
      viewResume.target = "_blank";
      viewResume.rel = "noopener noreferrer";
      viewResume.dataset.mascotHover = "resume";
      viewResume.textContent = "View Resume PDF ↗";
      heroActions.appendChild(viewResume);

      const dlResume = document.createElement("a");
      dlResume.className = "btn btn--ghost";
      dlResume.href = toRelativeAsset(profile.resume);
      dlResume.setAttribute("download", "weerapat-loungthong-resume.pdf");
      dlResume.dataset.mascotHover = "resume";
      dlResume.textContent = "Download PDF";
      heroActions.appendChild(dlResume);
    }

    aboutHeroBody.appendChild(heroActions);
    aboutHero.appendChild(aboutHeroBody);
    section.appendChild(aboutHero);

    // Bio + Resume & Timeline Grid
    const aboutGrid = document.createElement("div");
    aboutGrid.className = "about-grid";

    const bioPanel = document.createElement("div");
    bioPanel.className = "about-panel hud-card";
    const bioLines = (profile.bio || profile.intro || []).filter((p) => !isTodo(p));
    const bioParagraphs = bioLines.map((p) => `<p>${escapeHtml(p)}</p>`).join("");

    let eduHtml = "";
    if (profile.education && typeof profile.education === "object") {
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

    const favGames = (profile.favoriteGames || []).filter((g) => !isTodo(g));
    const favHtml = favGames.length
      ? `<div class="about-subblock">` +
        `<h3 class="about-subblock__title">Favorite Games</h3>` +
        `<div class="skill-chips">${favGames.map((g) => `<span class="skill-chip">${escapeHtml(g)}</span>`).join("")}</div>` +
        `</div>`
      : "";

    bioPanel.innerHTML =
      `<h2 class="about-panel__title">Profile &amp; Education</h2>` +
      (bioParagraphs
        ? `<div class="about-bio">${bioParagraphs}</div>`
        : "") +
      eduHtml +
      langsHtml +
      favHtml;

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

    // Skills (chips only)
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
      if (isTodo(raw)) return;
      const isUrl = /^https?:\/\//i.test(String(raw).trim());
      contacts.push({
        label: item.label,
        href: isUrl ? raw : null,
        display: isUrl ? item.display || raw : raw,
        mascotHover: item.mascotHover
      });
    });

    contacts.forEach((c) => {
      const isCopy = !c.href;
      const el = document.createElement(c.href ? "a" : "button");
      el.className = isCopy ? "contact-card contact-card--copy" : "contact-card";
      if (c.href) {
        el.href = c.href;
        if (!c.href.startsWith("mailto:")) {
          el.target = "_blank";
          el.rel = "noopener noreferrer";
        }
      } else {
        el.type = "button";
        el.setAttribute("aria-label", `คัดลอก ${c.label}: ${c.display}`);
      }
      if (c.mascotHover) {
        el.dataset.mascotHover = c.mascotHover;
      }
      el.innerHTML =
        `<span class="contact-card__label">${escapeHtml(c.label)}</span>` +
        `<span class="contact-card__value">${escapeHtml(c.display)}</span>` +
        (isCopy ? `<span class="contact-card__hint" aria-live="polite">คลิกเพื่อคัดลอก</span>` : "");

      if (isCopy) {
        const hintEl = el.querySelector(".contact-card__hint");
        let resetTimer = null;
        el.addEventListener("click", async () => {
          const textToCopy = String(c.display);
          let copied = false;
          try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              await navigator.clipboard.writeText(textToCopy);
              copied = true;
            }
          } catch (_err) {
            copied = false;
          }
          if (!copied) {
            try {
              const ta = document.createElement("textarea");
              ta.value = textToCopy;
              ta.setAttribute("readonly", "");
              ta.style.position = "fixed";
              ta.style.opacity = "0";
              document.body.appendChild(ta);
              ta.select();
              copied = document.execCommand("copy");
              ta.remove();
            } catch (_err) {
              copied = false;
            }
          }
          if (hintEl) {
            hintEl.textContent = copied ? "คัดลอกแล้ว ✓" : "คัดลอกไม่สำเร็จ";
          }
          el.classList.toggle("is-copied", copied);
          if (resetTimer) window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(() => {
            el.classList.remove("is-copied");
            if (hintEl) hintEl.textContent = "คลิกเพื่อคัดลอก";
            resetTimer = null;
          }, 2200);
        });
      }

      contactGrid.appendChild(el);
    });

    contactPanel.appendChild(contactGrid);
    section.appendChild(contactPanel);
  }

  /* ========================================================================
     Footer
     ======================================================================== */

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
      `<span>© ${year} Weerapat Loungthong (nloobneon)</span>` +
      `</div>`;
  }

  /* ========================================================================
     SPA Hash Router
     Routes:
       #/home
       #/projects (?cat=<category>)
       #/projects/<projectId>
       #/about
     Legacy routes (#/unreal, #/unity, #/minecraft, ?project=<id>) redirect cleanly.
     ======================================================================== */

  function parseHash(data) {
    const raw = (window.location.hash || "#/home").replace(/^#\/?/, "");
    const [pathPart, queryPart] = raw.split("?");
    const segments = (pathPart || "home")
      .split("/")
      .map((s) => decodeURIComponent(s).trim())
      .filter(Boolean);

    const first = (segments[0] || "home").toLowerCase();
    const params = queryPart ? new URLSearchParams(queryPart) : new URLSearchParams();
    const queryProject = params.get("project");
    const queryCat = params.get("cat") || "all";

    // Dedicated project detail route: #/projects/<id>
    if (first === "projects" && segments[1]) {
      return {
        route: "project-detail",
        projectId: segments[1],
        filterCat: "all",
        canonicalHash: `#/projects/${encodeURIComponent(segments[1])}`
      };
    }

    if (first === "projects") {
      if (queryProject) {
        return {
          route: "project-detail",
          projectId: queryProject,
          filterCat: "all",
          canonicalHash: `#/projects/${encodeURIComponent(queryProject)}`
        };
      }
      return {
        route: "projects",
        projectId: null,
        filterCat: queryCat.toLowerCase(),
        canonicalHash: queryCat && queryCat !== "all" ? `#/projects?cat=${encodeURIComponent(queryCat)}` : "#/projects"
      };
    }

    if (first === "about") {
      return {
        route: "about",
        projectId: null,
        filterCat: "all",
        canonicalHash: "#/about"
      };
    }

    if (first === "home") {
      return {
        route: "home",
        projectId: null,
        filterCat: "all",
        canonicalHash: "#/home"
      };
    }

    // Legacy category routes (#/unreal, #/unity, #/minecraft, etc.)
    const knownCategories = Object.keys((data && data.categories) || {});
    if (knownCategories.includes(first) || first === "minecraft") {
      if (queryProject) {
        return {
          route: "project-detail",
          projectId: queryProject,
          filterCat: "all",
          canonicalHash: `#/projects/${encodeURIComponent(queryProject)}`
        };
      }
      return {
        route: "projects",
        projectId: null,
        filterCat: first,
        canonicalHash: "#/projects"
      };
    }

    return {
      route: "home",
      projectId: null,
      filterCat: "all",
      canonicalHash: "#/home"
    };
  }

  function applyRoute(isInitial) {
    const data = window.PORTFOLIO_DATA;
    const parsed = parseHash(data);
    const { route, projectId, filterCat, canonicalHash } = parsed;

    const prevRoute = currentRoute;
    const prevProject = currentProjectId;
    currentRoute = route;
    currentProjectId = projectId;

    if (window.location.hash !== canonicalHash) {
      window.history.replaceState(null, "", canonicalHash);
    }

    // Disconnect TOC observer whenever leaving detail route
    if (route !== "project-detail") {
      disconnectTocObserver();
    }

    // Render dynamic routes on demand
    if (route === "projects") {
      const projectsSec = document.getElementById("route-projects");
      if (projectsSec) {
        renderProjects(projectsSec, data, filterCat);
      }
    } else if (route === "project-detail") {
      const detailSec = document.getElementById("route-project-detail");
      if (detailSec) {
        renderProjectDetail(detailSec, projectId, data);
      }
    }

    // Toggle visible route section
    const sections = document.querySelectorAll(".route-section");
    let activeSection = null;
    sections.forEach((sec) => {
      const isTarget = sec.dataset.route === route;
      sec.hidden = !isTarget;
      sec.classList.remove("is-entering");
      if (isTarget) {
        activeSection = sec;
        void sec.offsetWidth;
        sec.classList.add("is-entering");
      }
    });

    // Update nav aria-current ("ผลงาน" stays active on both #/projects and #/projects/<id>)
    const navActiveKey = route === "project-detail" ? "projects" : route;
    document.querySelectorAll(".site-nav__link").forEach((link) => {
      if (link.dataset.nav === navActiveKey) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    // Dynamic document.title
    const profileLabel = `${getProfileName(data.profile, "en")} (${data.profile.alias})`;
    let pageTitle = "Home";
    let matchedProject = null;
    if (route === "projects") {
      pageTitle = "Projects";
    } else if (route === "about") {
      pageTitle = "About & Resume";
    } else if (route === "project-detail") {
      matchedProject = (data.projects || []).find(
        (p) => String(p.id).toLowerCase() === String(projectId || "").toLowerCase()
      );
      pageTitle = matchedProject ? `${matchedProject.title} · Projects` : "Project Not Found";
    }
    document.title = `${pageTitle} · ${profileLabel}`;

    window.scrollTo(0, 0);

    if (activeSection && !isInitial) {
      const h1 = activeSection.querySelector("h1");
      if (h1) {
        h1.focus({ preventScroll: true });
      }
    }

    // Dispatch route:change for MascotManager
    if (!isInitial && (prevRoute !== route || prevProject !== projectId)) {
      window.dispatchEvent(
        new CustomEvent("route:change", {
          detail: {
            route,
            prev: prevRoute,
            projectId: matchedProject ? matchedProject.id : projectId,
            category: matchedProject ? matchedProject.category : null
          }
        })
      );
    }
  }

  function initApp() {
    const data = window.PORTFOLIO_DATA;
    if (!data) return;

    renderHome(document.getElementById("route-home"), data);
    renderAbout(document.getElementById("route-about"), data);
    renderFooter(data);

    applyRoute(true);
    window.addEventListener("hashchange", () => applyRoute(false));
  }

  document.addEventListener("DOMContentLoaded", initApp);
})();
