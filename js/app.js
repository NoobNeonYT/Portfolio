/**
 * Portfolio SPA — Conqueror's Blade–Inspired Showcase & Case Study Viewer
 * Routes:
 *   #/projects             Full-bleed cinematic showcase (Hero + Gameplay Switcher + Featured + This Order + Mods)
 *   #/projects/<id>        Case Study Detail + Sticky TOC + Optional BTS & Code Snippets
 *   #/about                About, Education, Awards, Skills, Portrait & Contacts
 * Reads all content exclusively from window.PORTFOLIO_DATA.
 */
(function () {
  "use strict";

  let activeTocObserver = null;
  let activeDetailRevealObserver = null;
  let activeDetailScrollCleanup = null;
  let activeHeroVideoObserver = null;
  let activeHeroVisibilityHandler = null;
  let activeFogCleanups = [];
  let activeCarouselCleanup = null;
  let lastFocusedBeforeModal = null;
  let activeLightboxItems = [];
  let activeLightboxIndex = 0;

  const modDownloadsMap = new Map();
  const modrinthCache = new Map();
  const curseforgePending = new Map();
  const CF_CACHE_PREFIX = "webport_cf_dl_";
  const CF_CACHE_TTL_MS = 6 * 60 * 60 * 1000;
  const CF_FETCH_TIMEOUT_MS = 6000;
  const LANG_STORAGE_KEY = "webport_lang";
  let currentLang = getInitialLang();

  /* ========================================================================
     i18n Helpers
     ======================================================================== */

  function normalizeLang(val) {
    const s = String(val || "").toLowerCase().trim();
    return s === "en" ? "en" : s === "th" ? "th" : null;
  }

  function getInitialLang() {
    try {
      const searchParams = new URLSearchParams(window.location.search || "");
      const fromSearch = normalizeLang(searchParams.get("lang"));
      if (fromSearch) return fromSearch;
      const hash = window.location.hash || "";
      const qIdx = hash.indexOf("?");
      if (qIdx >= 0) {
        const fromHash = normalizeLang(new URLSearchParams(hash.slice(qIdx + 1)).get("lang"));
        if (fromHash) return fromHash;
      }
      const saved = normalizeLang(window.localStorage.getItem(LANG_STORAGE_KEY));
      if (saved) return saved;
    } catch (_err) { /* ignore */ }
    return "th";
  }

  function t(key, vars) {
    const dicts = window.PORTFOLIO_UI || {};
    const active = dicts[currentLang] || dicts.th || {};
    const fallback = dicts.th || {};
    let str = active[key] !== undefined ? active[key] : (fallback[key] !== undefined ? fallback[key] : key);
    if (vars && typeof str === "string") {
      Object.keys(vars).forEach((k) => {
        str = str.replace(new RegExp(`\\{${k}\\}`, "g"), String(vars[k]));
      });
    }
    return str;
  }

  function getData() {
    if (typeof window.getLocalizedPortfolioData === "function") {
      return window.getLocalizedPortfolioData(currentLang);
    }
    return window.PORTFOLIO_DATA;
  }

  function updateStaticChrome() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    const nav = document.querySelector(".site-nav");
    if (nav) nav.setAttribute("aria-label", t("navAria"));
    const lb = document.getElementById("lightbox-root");
    if (lb) lb.setAttribute("aria-label", t("lightboxAria"));
    const vm = document.getElementById("video-modal-root");
    if (vm) vm.setAttribute("aria-label", t("videoModalAria"));
  }

  function setLanguage(lang) {
    const next = normalizeLang(lang) || "th";
    if (next === currentLang) return;
    currentLang = next;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch (_err) { /* ignore */ }
    const data = getData();
    updateStaticChrome();
    renderHeaderRight(data);
    renderAbout(document.getElementById("route-about"), data);
    renderFooter(data);
    applyRoute(false, { preserveScroll: true });
  }

  const BRAND_LABELS = {
    facebook: "Facebook",
    instagram: "Instagram",
    github: "GitHub",
    youtube: "YouTube",
    itchio: "Itch.io",
    curseforge: "CurseForge",
    steam: "Steam",
    modrinth: "Modrinth",
    discord: "Discord"
  };

  const SOCIAL_ICONS = {
    facebook: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V11H7.3v3H10v8h3.5Z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.2.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.2.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2-.1-1.2-.1-1.6-.1-4.8s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4 1.2-.1 1.6-.1 4.8-.1Zm0 1.8c-3.1 0-3.5 0-4.7.1-1.1 0-1.7.2-2.1.4-.5.2-.9.4-1.3.8-.4.4-.6.8-.8 1.3-.2.4-.3 1-.4 2.1-.1 1.2-.1 1.6-.1 4.7s0 3.5.1 4.7c0 1.1.2 1.7.4 2.1.2.5.4.9.8 1.3.4.4.8.6 1.3.8.4.2 1 .3 2.1.4 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1.1 0 1.7-.2 2.1-.4.5-.2.9-.4 1.3-.8.4-.4.6-.8.8-1.3.2-.4.3-1 .4-2.1.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c0-1.1-.2-1.7-.4-2.1-.2-.5-.4-.9-.8-1.3-.4-.4-.8-.6-1.3-.8-.4-.2-1-.3-2.1-.4-1.2-.1-1.6-.1-4.7-.1Zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8Zm0 1.8a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2Zm6.2-2a1.15 1.15 0 1 1-2.3 0 1.15 1.15 0 0 1 2.3 0Z"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.72 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.42.2 2.46.1 2.72.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.25 10.25 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"/></svg>`,
    youtube: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.8 8s-.2-1.4-.8-2c-.8-.8-1.6-.8-2-.9C16.2 5 12 5 12 5s-4.2 0-7 .1c-.4.1-1.2.1-2 .9-.6.6-.8 2-.8 2S2 9.6 2 11.2v1.5C2 14.4 2.2 16 2.2 16s.2 1.4.8 2c.8.8 1.8.8 2.2.9 1.6.1 6.8.1 6.8.1s4.2 0 7-.1c.4-.1 1.2-.1 2-.9.6-.6.8-2 .8-2s.2-1.6.2-3.2v-1.5C22 9.6 21.8 8 21.8 8ZM10 14.8V9.2l5.2 2.8-5.2 2.8Z"/></svg>`,
    itchio: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.2 5h15.6L21 9.5a2.5 2.5 0 0 1-2.5 2.5c-.9 0-1.7-.5-2.1-1.2a2.4 2.4 0 0 1-4.4 0 2.4 2.4 0 0 1-4.4 0A2.4 2.4 0 0 1 5.5 12 2.5 2.5 0 0 1 3 9.5L4.2 5ZM5 13h14v6H5v-6Zm4 2v2h6v-2H9Z"/></svg>`,
    curseforge: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.9 8.7H22v2.4s-3.3.5-4.3 2.7l1.8 5.2h-4l-1.5-2.6H10L8.5 19h-4l1.8-5.2c-1-2.2-4.3-2.7-4.3-2.7V8.7h4.1L7 5h10l.9 3.7ZM10 11v2h4v-2h-4Z"/></svg>`,
    discord: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.3 4.4A19.8 19.8 0 0 0 15.4 3l-.6 1.3a18.2 18.2 0 0 0-5.6 0L8.6 3a19.7 19.7 0 0 0-4.9 1.4C.6 9 .1 13.5.3 17.9a19.9 19.9 0 0 0 6 3l1.3-2a13 13 0 0 1-2-1l.5-.4a14.2 14.2 0 0 0 12 0l.5.4a13 13 0 0 1-2 1l1.3 2a19.8 19.8 0 0 0 6-3c.3-5.1-.5-9.5-3.6-13.5ZM8.5 15.2c-1.2 0-2.1-1.1-2.1-2.4s.9-2.4 2.1-2.4 2.1 1.1 2.1 2.4-.9 2.4-2.1 2.4Zm7 0c-1.2 0-2.1-1.1-2.1-2.4s.9-2.4 2.1-2.4 2.1 1.1 2.1 2.4-.9 2.4-2.1 2.4Z"/></svg>`,
    email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3 7 9 6 9-6"/></svg>`
  };

  const ROLE_COLOR_RULES = [
    { cls: "role-badge--red", match: ["solo", "programmer", "java mod", "lead"] },
    { cls: "role-badge--cyan", match: ["design", "systems", "manager", "team", "army"] },
    { cls: "role-badge--amber", match: ["level", "tools", "winner", "1st", "game jam", "48h", "คะแนน"] }
  ];

  /* ========================================================================
     Utilities
     ======================================================================== */

  function isTodo(val) {
    if (val === undefined || val === null) return true;
    const str = String(val).trim();
    return str === "" || str.toUpperCase().startsWith("TODO");
  }

  function prefersReducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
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

  function formatInlineMarkdown(str) {
    return escapeHtml(str).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  }

  function getBrandLabel(key) {
    const k = String(key || "").toLowerCase();
    return BRAND_LABELS[k] || (k ? k.charAt(0).toUpperCase() + k.slice(1) : "");
  }

  function getRoleBadgeClass(role) {
    const lower = String(role).toLowerCase();
    for (const rule of ROLE_COLOR_RULES) {
      if (rule.match.some((kw) => lower.includes(kw))) return rule.cls;
    }
    return "role-badge--amber";
  }

  function toRelativeAsset(path) {
    if (!path) return "";
    if (/^(https?:)?\/\//i.test(path) || path.startsWith("./") || path.startsWith("data:")) return path;
    return `./${path.replace(/^\/+/, "")}`;
  }

  function getProjectTier(project) {
    const raw = project && typeof project.tier === "string" ? project.tier.toLowerCase().trim() : "";
    if (raw === "flagship" || raw === "pinned" || raw === "notable" || raw === "general") return raw;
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
    return String(catKey).replace(/[-_]+/g, " ").replace(/\b\w/g, (m) => m.toUpperCase());
  }

  function formatTeamSize(teamSize) {
    if (isTodo(teamSize)) return "";
    const str = String(teamSize).trim();
    const numMatch = str.match(/^(\d+)(?:\s*คน)?$/);
    if (numMatch) {
      const n = Number(numMatch[1]);
      if (n === 1) return t("teamSolo");
      if (Number.isFinite(n)) return t("teamFormat", { n });
    }
    return str;
  }

  function formatDownloadCount(val) {
    if (typeof val === "number" && Number.isFinite(val)) return val.toLocaleString("en-US");
    const num = Number(String(val).replace(/,/g, "").trim());
    if (String(val).trim() !== "" && Number.isFinite(num)) return num.toLocaleString("en-US");
    return String(val);
  }

  function getYoutubeThumbUrl(ytId, quality = "hqdefault") {
    return `https://i.ytimg.com/vi/${encodeURIComponent(ytId)}/${quality}.jpg`;
  }

  function getPreviewVideoSrc(media) {
    if (!media || !media.previewVideo) return "";
    if (typeof media.previewVideo === "string" && !isTodo(media.previewVideo)) {
      return toRelativeAsset(media.previewVideo);
    }
    if (typeof media.previewVideo === "object" && !isTodo(media.previewVideo.mp4)) {
      return toRelativeAsset(media.previewVideo.mp4);
    }
    return "";
  }

  /* ========================================================================
     Toast, Clipboard, Lightbox & Video Modal
     ======================================================================== */

  function showToast(message) {
    const root = document.getElementById("toast-root");
    if (!root) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.textContent = message;
    root.appendChild(toast);
    window.setTimeout(() => {
      toast.classList.add("is-leaving");
      window.setTimeout(() => toast.remove(), 220);
    }, 2400);
  }

  async function copyToClipboard(text, toastMessage) {
    let copied = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(String(text));
        copied = true;
      }
    } catch (_err) {
      copied = false;
    }
    if (!copied) {
      try {
        const ta = document.createElement("textarea");
        ta.value = String(text);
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
    showToast(copied ? (toastMessage || t("copiedDefault")) : t("copyFailed"));
    return copied;
  }

  function openVideoModal(opts) {
    const root = document.getElementById("video-modal-root");
    if (!root) return;
    lastFocusedBeforeModal = document.activeElement;
    const inner = document.createElement("div");
    inner.className = "video-modal-inner";

    if (opts.youtubeId && !isTodo(opts.youtubeId)) {
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube.com/embed/${encodeURIComponent(opts.youtubeId)}?autoplay=1&rel=0`;
      iframe.title = opts.title || "Gameplay video";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      inner.appendChild(iframe);
    } else if (opts.videoSrc && !isTodo(opts.videoSrc)) {
      const video = document.createElement("video");
      video.src = toRelativeAsset(opts.videoSrc);
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      inner.appendChild(video);
    } else {
      return;
    }

    root.innerHTML = `<div class="lightbox__controls"><button type="button" class="lightbox__btn" data-vm-close aria-label="${escapeHtml(t("closeVideo"))}">×</button></div>`;
    root.appendChild(inner);
    root.hidden = false;

    const close = () => {
      root.hidden = true;
      root.innerHTML = "";
      document.removeEventListener("keydown", onKey);
      if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
        lastFocusedBeforeModal.focus();
      }
    };
    const onKey = (e) => { if (e.key === "Escape") close(); };
    root.querySelector("[data-vm-close]").addEventListener("click", close);
    root.onclick = (e) => { if (e.target === root) close(); };
    document.addEventListener("keydown", onKey);
  }

  function renderLightboxSlide() {
    const root = document.getElementById("lightbox-root");
    if (!root || !activeLightboxItems.length) return;
    const item = activeLightboxItems[activeLightboxIndex];
    const hasMulti = activeLightboxItems.length > 1;
    root.innerHTML =
      `<div class="lightbox__controls"><button type="button" class="lightbox__btn" data-lb-close aria-label="${escapeHtml(t("close"))}">×</button></div>` +
      (hasMulti
        ? `<button type="button" class="lightbox__btn lightbox__nav-btn lightbox__nav-btn--prev" data-lb-prev aria-label="${escapeHtml(t("prev"))}">‹</button>` +
          `<button type="button" class="lightbox__btn lightbox__nav-btn lightbox__nav-btn--next" data-lb-next aria-label="${escapeHtml(t("next"))}">›</button>`
        : "") +
      `<div class="lightbox__dialog" role="document">` +
      `<img class="lightbox__img" src="${escapeHtml(toRelativeAsset(item.src))}" alt="${escapeHtml(item.title || item.caption || "Technical image")}">` +
      `<p class="lightbox__caption">${escapeHtml([item.title, item.caption].filter(Boolean).join(" · "))}</p>` +
      `</div>`;
    root.querySelector("[data-lb-close]").addEventListener("click", closeLightbox);
    const prevBtn = root.querySelector("[data-lb-prev]");
    const nextBtn = root.querySelector("[data-lb-next]");
    if (prevBtn) prevBtn.addEventListener("click", (e) => { e.stopPropagation(); activeLightboxIndex = (activeLightboxIndex - 1 + activeLightboxItems.length) % activeLightboxItems.length; renderLightboxSlide(); });
    if (nextBtn) nextBtn.addEventListener("click", (e) => { e.stopPropagation(); activeLightboxIndex = (activeLightboxIndex + 1) % activeLightboxItems.length; renderLightboxSlide(); });
  }

  function handleLightboxKey(e) {
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft" && activeLightboxItems.length > 1) { activeLightboxIndex = (activeLightboxIndex - 1 + activeLightboxItems.length) % activeLightboxItems.length; renderLightboxSlide(); }
    else if (e.key === "ArrowRight" && activeLightboxItems.length > 1) { activeLightboxIndex = (activeLightboxIndex + 1) % activeLightboxItems.length; renderLightboxSlide(); }
  }

  function openLightbox(items, startIndex = 0) {
    const root = document.getElementById("lightbox-root");
    if (!root || !items || !items.length) return;
    lastFocusedBeforeModal = document.activeElement;
    activeLightboxItems = items;
    activeLightboxIndex = Math.max(0, Math.min(startIndex, items.length - 1));
    renderLightboxSlide();
    root.hidden = false;
    root.onclick = (e) => { if (e.target === root) closeLightbox(); };
    document.addEventListener("keydown", handleLightboxKey);
    const closeBtn = root.querySelector("[data-lb-close]");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    const root = document.getElementById("lightbox-root");
    if (!root) return;
    root.hidden = true;
    root.innerHTML = "";
    document.removeEventListener("keydown", handleLightboxKey);
    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") lastFocusedBeforeModal.focus();
  }

  /* ========================================================================
     Dynamic CurseForge Downloads Counter
     ======================================================================== */

  function seedModDownloads(data) {
    modDownloadsMap.clear();
    ((data && data.projects) || []).forEach((p) => {
      if (p.category === "minecraft") {
        modDownloadsMap.set(p.id, p.stats && typeof p.stats.downloads === "number" ? p.stats.downloads : 0);
      }
    });
  }

  function getTotalModDownloads() {
    let total = 0;
    modDownloadsMap.forEach((v) => { if (typeof v === "number" && Number.isFinite(v)) total += v; });
    return total;
  }

  function updateTotalModDownloadsUI() {
    const formatted = formatDownloadCount(getTotalModDownloads());
    document.querySelectorAll("[data-total-mod-downloads]").forEach((el) => {
      el.textContent = `${formatted}${el.dataset.dlSuffix || ""}`;
    });
  }

  function readCurseForgeCache(slug) {
    try {
      const raw = window.localStorage.getItem(CF_CACHE_PREFIX + slug);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.total === "number" && typeof parsed.ts === "number" && Date.now() - parsed.ts < CF_CACHE_TTL_MS) {
        return parsed.total;
      }
    } catch (_err) { /* ignore */ }
    return null;
  }

  function writeCurseForgeCache(slug, total) {
    try {
      window.localStorage.setItem(CF_CACHE_PREFIX + slug, JSON.stringify({ total, ts: Date.now() }));
    } catch (_err) { /* ignore */ }
  }

  function fetchCurseForgeDownloads(slug) {
    const cached = readCurseForgeCache(slug);
    if (cached !== null) return Promise.resolve(cached);
    if (curseforgePending.has(slug)) return curseforgePending.get(slug);

    const req = (async () => {
      const controller = typeof AbortController === "function" ? new AbortController() : null;
      const timer = controller ? setTimeout(() => controller.abort(), CF_FETCH_TIMEOUT_MS) : null;
      try {
        const res = await fetch(`https://api.cfwidget.com/minecraft/mc-mods/${encodeURIComponent(slug)}`, controller ? { signal: controller.signal } : undefined);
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
      valueEl.textContent = opts.withSuffix ? `${formatted} ${t("downloadsSuffix")}` : formatted;
      if (containerEl) containerEl.hidden = false;
      if (opts.stripEl) opts.stripEl.hidden = false;
      if (opts.projectId && modDownloadsMap.has(opts.projectId) && modDownloadsMap.get(opts.projectId) !== total) {
        modDownloadsMap.set(opts.projectId, total);
        updateTotalModDownloadsUI();
        if (typeof opts.onUpdate === "function") opts.onUpdate(total);
      }
    }
  }

  async function hydrateModrinthDownloads(slug, valueEl) {
    if (isTodo(slug) || !valueEl) return;
    const compact = new Intl.NumberFormat("en", { notation: "compact" });
    if (modrinthCache.has(slug)) {
      valueEl.textContent = compact.format(modrinthCache.get(slug));
      return;
    }
    try {
      const res = await fetch(`https://api.modrinth.com/v2/project/${encodeURIComponent(slug)}`);
      if (!res.ok) return;
      const json = await res.json();
      if (typeof json.downloads === "number") {
        modrinthCache.set(slug, json.downloads);
        valueEl.textContent = compact.format(json.downloads);
      }
    } catch (_err) { /* ignore */ }
  }

  /* ========================================================================
     Shared Visual Builders
     ======================================================================== */

  function createTacticalPlaceholder(title, sub = "GAMEPLAY CLIP COMING SOON") {
    const div = document.createElement("div");
    div.className = "cb-tactical-art";
    div.innerHTML =
      `<span class="cb-tactical-art__crest" aria-hidden="true"></span>` +
      `<span class="cb-tactical-art__title">${escapeHtml(title)}</span>` +
      `<span class="cb-tactical-art__sub">${escapeHtml(sub)}</span>`;
    return div;
  }

  function createProjectThumbElement(project, className = "cb-news-card__img") {
    const media = (project && project.media) || {};
    if (!isTodo(media.image)) {
      const img = document.createElement("img");
      img.className = className;
      img.src = toRelativeAsset(media.image);
      img.alt = `${project.title} cover`;
      img.loading = "lazy";
      if (media.imagePosition) img.style.objectPosition = media.imagePosition;
      img.addEventListener("error", () => {
        img.replaceWith(createTacticalPlaceholder(project.title, "MEDIA PENDING"));
      });
      return img;
    }
    if (!isTodo(media.youtubeId)) {
      const img = document.createElement("img");
      img.className = className;
      img.src = getYoutubeThumbUrl(media.youtubeId, "maxresdefault");
      img.alt = `${project.title} video thumbnail`;
      img.loading = "lazy";
      img.addEventListener("error", () => {
        img.src = getYoutubeThumbUrl(media.youtubeId, "hqdefault");
      }, { once: true });
      return img;
    }
    return createTacticalPlaceholder(
      project.title,
      project.id === "this-order" ? "ARMY COMMAND · CLIP INCOMING" : "MEDIA PENDING"
    );
  }

  function createBadgesFragment(roles, tech) {
    const frag = document.createDocumentFragment();
    if (roles && roles.length) {
      const row = document.createElement("div");
      row.className = "badge-row";
      roles.forEach((r) => {
        const span = document.createElement("span");
        span.className = `role-badge ${getRoleBadgeClass(r)}`;
        span.textContent = r;
        row.appendChild(span);
      });
      frag.appendChild(row);
    }
    if (tech && tech.length) {
      const row = document.createElement("div");
      row.className = "badge-row";
      tech.forEach((techItem) => {
        const span = document.createElement("span");
        span.className = "tech-chip";
        span.textContent = techItem;
        row.appendChild(span);
      });
      frag.appendChild(row);
    }
    return frag;
  }

  function createMediaBox(project, options = {}) {
    const box = document.createElement("div");
    box.className = options.isVertical ? "media-box media-box--vertical" : "media-box";
    const ytId = options.youtubeId !== undefined ? options.youtubeId : project.media && project.media.youtubeId;
    const imgPath = options.imageSrc !== undefined ? options.imageSrc : project.media && project.media.image;

    if (!isTodo(ytId)) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "yt-facade";
      btn.setAttribute("aria-label", options.ariaLabel || t("playVideoAria", { title: project.title }));

      const thumb = document.createElement("img");
      thumb.className = "media-box__img";
      const useCustom = !options.isVertical && !isTodo(imgPath) && ytId === (project.media && project.media.youtubeId);
      thumb.src = useCustom ? toRelativeAsset(imgPath) : getYoutubeThumbUrl(ytId, options.isVertical ? "hqdefault" : "maxresdefault");
      thumb.alt = `${project.title} thumbnail`;
      thumb.loading = "lazy";
      thumb.addEventListener("error", () => {
        thumb.src = getYoutubeThumbUrl(ytId, "hqdefault");
      }, { once: true });

      const playBadge = document.createElement("span");
      playBadge.className = "yt-facade__play";
      playBadge.setAttribute("aria-hidden", "true");
      playBadge.innerHTML = `<span class="yt-facade__play-icon"></span>`;

      btn.appendChild(thumb);
      btn.appendChild(playBadge);
      btn.addEventListener("click", () => {
        const iframe = document.createElement("iframe");
        iframe.src = `https://www.youtube.com/embed/${encodeURIComponent(ytId)}?autoplay=1&rel=0`;
        iframe.title = `${project.title} video`;
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        iframe.allowFullscreen = true;
        btn.replaceWith(iframe);
      });
      box.appendChild(btn);
      return box;
    }

    if (!isTodo(imgPath)) {
      const img = document.createElement("img");
      img.className = "media-box__img";
      img.src = toRelativeAsset(imgPath);
      img.alt = `${project.title} screenshot`;
      if (project.media && project.media.imageFit === "contain") img.classList.add("is-contain");
      box.appendChild(img);
      return box;
    }

    box.appendChild(createTacticalPlaceholder(project.title, "CLIP INCOMING"));
    return box;
  }

  function createPortraitFigure(profile, caption, subcaption) {
    const figure = document.createElement("figure");
    figure.className = "portrait-frame";
    const media = document.createElement("div");
    media.className = "portrait-frame__media";
    const nameForAlt = getProfileName(profile, currentLang) || "NloobNeon";

    if (profile && !isTodo(profile.avatar)) {
      const img = document.createElement("img");
      img.className = "portrait-frame__img";
      img.src = toRelativeAsset(profile.avatar);
      img.alt = t("portraitAlt", { name: nameForAlt });
      media.appendChild(img);

      if (!isTodo(profile.avatarHover)) {
        const hoverImg = document.createElement("img");
        hoverImg.className = "portrait-frame__img portrait-frame__img--hover";
        hoverImg.src = toRelativeAsset(profile.avatarHover);
        hoverImg.alt = "";
        hoverImg.setAttribute("aria-hidden", "true");
        media.appendChild(hoverImg);
      }
    }
    figure.appendChild(media);

    if (!isTodo(caption) || !isTodo(subcaption)) {
      const fc = document.createElement("figcaption");
      fc.className = "portrait-frame__caption";
      if (!isTodo(caption)) {
        const s = document.createElement("span");
        s.className = "portrait-frame__caption-name";
        s.textContent = caption;
        fc.appendChild(s);
      }
      if (!isTodo(subcaption)) {
        const s = document.createElement("span");
        s.className = "portrait-frame__caption-sub";
        s.textContent = subcaption;
        fc.appendChild(s);
      }
      figure.appendChild(fc);
    }
    return figure;
  }

  function createSectionHead(title, rightText, subText, isThai = false) {
    const head = document.createElement("div");
    head.className = "cb-section-head";
    head.innerHTML =
      `<h2 class="cb-section-title${isThai ? " cb-section-title--th" : ""}">${escapeHtml(title)}</h2>` +
      `<div class="cb-split-rule cb-split-rule--pipe" aria-hidden="true">` +
        `<span class="cb-pipe-rule__collar cb-pipe-rule__collar--start"></span>` +
        `<span class="cb-pipe-rule__tube"></span>` +
        `<span class="cb-pipe-rule__joint"><span class="cb-pipe-rule__dial"></span></span>` +
        `<span class="cb-pipe-rule__tube cb-pipe-rule__tube--brass"></span>` +
        `<span class="cb-pipe-rule__vent">` +
          `<span class="cb-pipe-rule__steam cb-pipe-rule__steam--1"></span>` +
          `<span class="cb-pipe-rule__steam cb-pipe-rule__steam--2"></span>` +
        `</span>` +
        `<span class="cb-pipe-rule__collar cb-pipe-rule__collar--end"></span>` +
      `</div>` +
      (rightText || subText
        ? `<div class="cb-section-meta">` +
          (rightText ? `<span class="cb-section-action">${rightText}</span>` : "") +
          (subText ? `<span class="cb-section-sub">${escapeHtml(subText)}</span>` : "") +
          `</div>`
        : "");
    return head;
  }

  /* ========================================================================
     Header Right Slot & Jump Links
     ======================================================================== */

  function renderHeaderRight(data) {
    const slot = document.getElementById("header-right");
    if (!slot || !data || !data.profile) return;
    const { profile } = data;
    const avail = profile.availability || {};
    slot.innerHTML = "";

    const statusText = currentLang === "en"
      ? (avail.status || t("statusOpen"))
      : (avail.statusTh || t("statusOpen"));
    if (!isTodo(statusText)) {
      const st = document.createElement("span");
      st.className = "cb-header-status";
      st.innerHTML = `<span class="cb-header-status__dot" aria-hidden="true"></span>${escapeHtml(statusText)}`;
      slot.appendChild(st);
    }

    const langSwitch = document.createElement("div");
    langSwitch.className = "cb-lang-switch";
    langSwitch.setAttribute("role", "group");
    langSwitch.setAttribute("aria-label", t("langSwitchAria"));
    ["th", "en"].forEach((code) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cb-lang-switch__btn${currentLang === code ? " is-active" : ""}`;
      btn.textContent = code.toUpperCase();
      btn.setAttribute("aria-pressed", currentLang === code ? "true" : "false");
      btn.addEventListener("click", () => setLanguage(code));
      langSwitch.appendChild(btn);
    });
    slot.appendChild(langSwitch);

    if (profile.socials && !isTodo(profile.socials.github)) {
      const gh = document.createElement("a");
      gh.className = "cb-header-diamond-btn";
      gh.href = profile.socials.github;
      gh.target = "_blank";
      gh.rel = "noopener noreferrer";
      gh.setAttribute("aria-label", "GitHub");
      gh.innerHTML = SOCIAL_ICONS.github;
      slot.appendChild(gh);
    }
  }

  function bindHeaderJumpLinks() {
    document.addEventListener("click", (e) => {
      const link = e.target.closest("[data-jump]");
      if (!link) return;
      e.preventDefault();
      const targetId = link.dataset.jump;
      const doScroll = () => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      };
      if (window.location.hash === "#/projects" || !window.location.hash) {
        doScroll();
      } else {
        window.location.hash = "#/projects";
        window.setTimeout(doScroll, 80);
      }
    });
  }

  /* ========================================================================
     Organic Torn-Edge Dividers & Realistic Drifting Fog Engine
     ======================================================================== */

  const TORN_PATHS = [
    "M0,26 L24,22 L46,30 L74,18 L104,27 L138,14 L168,25 L202,19 L236,31 L274,15 L310,24 L348,16 L386,29 L422,19 L460,27 L498,13 L536,24 L574,17 L614,30 L650,20 L688,26 L726,14 L764,25 L802,18 L840,31 L878,16 L916,26 L954,19 L992,29 L1030,15 L1068,24 L1106,18 L1144,28 L1182,14 L1220,25 L1258,19 L1296,30 L1334,17 L1372,26 L1408,18 L1440,24 L1440,48 L0,48 Z",
    "M0,20 L30,28 L62,15 L98,25 L134,17 L172,30 L212,18 L248,26 L288,14 L326,24 L366,19 L404,31 L444,16 L484,26 L522,18 L562,29 L602,15 L642,24 L682,17 L720,28 L760,16 L798,25 L838,19 L876,30 L916,15 L956,26 L996,17 L1036,29 L1076,16 L1116,24 L1156,18 L1196,30 L1236,15 L1276,26 L1316,18 L1356,28 L1396,17 L1440,23 L1440,48 L0,48 Z"
  ];

  /* ========================================================================
     Steampunk Realistic Metallic Horological Gear Engine
     ======================================================================== */

  let gearUidCounter = 0;

  function buildCogPath(cx, cy, outerR, innerR, teeth, skew = 0) {
    const step = (Math.PI * 2) / teeth;
    let d = "";
    for (let i = 0; i < teeth; i++) {
      const a0 = i * step;
      const a1 = a0 + step * (0.20 + skew);
      const a2 = a0 + step * (0.44 + skew * 0.4);
      const a3 = a0 + step * 0.66;
      const a4 = a0 + step * 0.84;
      const p = (r, a) => `${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`;
      d += (i === 0 ? `M${p(innerR, a0)}` : ` L${p(innerR, a0)}`) +
        ` L${p(outerR, a1)} L${p(outerR, a2)} L${p(innerR, a3)} L${p(innerR, a4)}`;
    }
    return d + " Z";
  }

  function buildSlottedScrew(cx, cy, r, angle = 35, uid = "g") {
    const rad = (angle * Math.PI) / 180;
    const dx = Math.cos(rad) * r * 0.72;
    const dy = Math.sin(rad) * r * 0.72;
    return (
      `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="url(#${uid}-brass)" stroke="#1B1309" stroke-width="0.9"/>` +
      `<line x1="${(cx - dx).toFixed(1)}" y1="${(cy - dy).toFixed(1)}" x2="${(cx + dx).toFixed(1)}" y2="${(cy + dy).toFixed(1)}" stroke="#1B1309" stroke-width="1.1"/>`
    );
  }

  function buildHorologicalWheel(spec, uid) {
    const { cx, cy, r, teeth, type, metal = "brass", dir = "cw", dur = 48 } = spec;
    const fillId = `url(#${uid}-${metal})`;
    const rimId = `url(#${uid}-${metal}-rim)`;
    const darkFill = "#111216";
    const toothDepth = Math.max(4.5, r * 0.115);
    const rootR = r - toothDepth;
    const cogPath = buildCogPath(cx, cy, r, rootR, teeth, type === "escapement" ? 0.12 : 0);

    const circleCutout = (hx, hy, hr) =>
      ` M${(hx + hr).toFixed(1)},${hy.toFixed(1)} A${hr.toFixed(1)},${hr.toFixed(1)} 0 1,0 ${(hx - hr).toFixed(1)},${hy.toFixed(1)} A${hr.toFixed(1)},${hr.toFixed(1)} 0 1,0 ${(hx + hr).toFixed(1)},${hy.toFixed(1)} Z`;

    let inner = "";
    let bodyPath = cogPath;
    let useEvenOdd = false;

    if (type === "spoked") {
      // Classic 6-spoke watchmaker wheel with beveled rim & slotted screws (transparent cutouts)
      const rimInner = rootR * 0.80;
      const hubR = rootR * 0.28;
      const spokes = 6;
      bodyPath += circleCutout(cx, cy, rimInner);
      useEvenOdd = true;
      inner += `<circle cx="${cx}" cy="${cy}" r="${(rootR * 0.96).toFixed(1)}" fill="none" stroke="rgba(255,235,180,0.32)" stroke-width="1.2"/>`;
      inner += `<circle cx="${cx}" cy="${cy}" r="${rimInner.toFixed(1)}" fill="none" stroke="#0A0B0E" stroke-width="1.6"/>`;
      inner += `<circle cx="${cx}" cy="${cy}" r="${(rimInner + 2.5).toFixed(1)}" fill="none" stroke="rgba(0,0,0,0.55)" stroke-width="2"/>`;
      for (let i = 0; i < spokes; i++) {
        const a = (i * Math.PI * 2) / spokes;
        const aL1 = a - 0.12, aR1 = a + 0.12;
        const aL2 = a - 0.055, aR2 = a + 0.055;
        const pt = (rad, ang) => `${(cx + Math.cos(ang) * rad).toFixed(1)},${(cy + Math.sin(ang) * rad).toFixed(1)}`;
        inner += `<polygon points="${pt(hubR * 0.9, aL1)} ${pt(rimInner + 1.5, aL2)} ${pt(rimInner + 1.5, aR2)} ${pt(hubR * 0.9, aR1)}" fill="${rimId}" stroke="#121318" stroke-width="0.9"/>`;
      }
      inner += `<circle cx="${cx}" cy="${cy}" r="${hubR.toFixed(1)}" fill="${fillId}" stroke="#14151A" stroke-width="1.4"/>`;
      inner += `<circle cx="${cx}" cy="${cy}" r="${(hubR * 0.44).toFixed(1)}" fill="url(#${uid}-copper)" stroke="#14151A" stroke-width="1.2"/>`;
      for (let i = 0; i < 3; i++) {
        const a = (i * Math.PI * 2) / 3 + 0.4;
        inner += buildSlottedScrew(cx + Math.cos(a) * hubR * 0.72, cy + Math.sin(a) * hubR * 0.72, Math.max(2.2, r * 0.032), i * 55, uid);
      }
    } else if (type === "planetary") {
      // Double concentric wheel with inner toothed ring & rim screws
      const rimInner = rootR * 0.82;
      const innerWheelR = rootR * 0.62;
      const innerRootR = innerWheelR * 0.87;
      const hubR = rootR * 0.24;
      inner += `<circle cx="${cx}" cy="${cy}" r="${rimInner.toFixed(1)}" fill="${darkFill}" stroke="#0A0B0E" stroke-width="1.8"/>`;
      for (let i = 0; i < 5; i++) {
        const a = (i * Math.PI * 2) / 5;
        const x2 = cx + Math.cos(a) * (rimInner + 1);
        const y2 = cy + Math.sin(a) * (rimInner + 1);
        inner += `<line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${rimId}" stroke-width="${Math.max(3.5, r * 0.06).toFixed(1)}" stroke-linecap="butt"/>`;
      }
      const subCog = buildCogPath(cx, cy, innerWheelR, innerRootR, Math.max(18, Math.round(teeth * 0.55)));
      inner += `<path d="${subCog}" fill="url(#${uid}-brass)" stroke="#121318" stroke-width="1"/>`;
      inner += `<circle cx="${cx}" cy="${cy}" r="${(innerRootR * 0.76).toFixed(1)}" fill="${darkFill}" stroke="#121318" stroke-width="1.2"/>`;
      for (let i = 0; i < 5; i++) {
        const a = (i * Math.PI * 2) / 5 + 0.3;
        const x2 = cx + Math.cos(a) * (innerRootR * 0.8);
        const y2 = cy + Math.sin(a) * (innerRootR * 0.8);
        inner += `<line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="url(#${uid}-brass-rim)" stroke-width="${Math.max(2.6, r * 0.042).toFixed(1)}"/>`;
      }
      inner += `<circle cx="${cx}" cy="${cy}" r="${hubR.toFixed(1)}" fill="${fillId}" stroke="#111216" stroke-width="1.4"/>`;
      inner += `<circle cx="${cx}" cy="${cy}" r="${(hubR * 0.42).toFixed(1)}" fill="#14151A" stroke="rgba(242,220,160,0.45)" stroke-width="1.1"/>`;
      inner += buildSlottedScrew(cx - rootR * 0.36, cy - rootR * 0.79, Math.max(2.6, r * 0.036), 20, uid);
      inner += buildSlottedScrew(cx + rootR * 0.36, cy - rootR * 0.79, Math.max(2.6, r * 0.036), 115, uid);
    } else if (type === "escapement") {
      // Sawtooth bronze wheel with curved 5-spoke arms & center latch bar (transparent cutouts)
      const rimInner = rootR * 0.78;
      const hubR = rootR * 0.32;
      bodyPath += circleCutout(cx, cy, rimInner);
      useEvenOdd = true;
      inner += `<circle cx="${cx}" cy="${cy}" r="${rimInner.toFixed(1)}" fill="none" stroke="#0A0B0E" stroke-width="1.6"/>`;
      for (let i = 0; i < 5; i++) {
        const a0 = (i * Math.PI * 2) / 5;
        const aMid = a0 + 0.36;
        const x1 = cx + Math.cos(a0) * hubR * 0.85;
        const y1 = cy + Math.sin(a0) * hubR * 0.85;
        const qx = cx + Math.cos(aMid) * (rimInner * 0.62);
        const qy = cy + Math.sin(aMid) * (rimInner * 0.62);
        const x2 = cx + Math.cos(a0 + 0.18) * (rimInner + 1);
        const y2 = cy + Math.sin(a0 + 0.18) * (rimInner + 1);
        inner += `<path d="M${x1.toFixed(1)},${y1.toFixed(1)} Q${qx.toFixed(1)},${qy.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}" fill="none" stroke="${rimId}" stroke-width="${Math.max(4, r * 0.075).toFixed(1)}" stroke-linecap="round"/>`;
      }
      inner += `<circle cx="${cx}" cy="${cy}" r="${hubR.toFixed(1)}" fill="${fillId}" stroke="#121318" stroke-width="1.5"/>`;
      inner += `<line x1="${(cx - hubR * 0.95).toFixed(1)}" y1="${(cy + hubR * 0.35).toFixed(1)}" x2="${(cx + hubR * 0.95).toFixed(1)}" y2="${(cy - hubR * 0.35).toFixed(1)}" stroke="url(#${uid}-steel)" stroke-width="${Math.max(2.2, r * 0.036).toFixed(1)}" stroke-linecap="round"/>`;
      inner += buildSlottedScrew(cx, cy, Math.max(3.5, r * 0.065), 48, uid);
    } else if (type === "perforated") {
      // Industrial gunmetal steel gear with 6 machined circular holes & inlaid brass ring (transparent holes)
      const ringR = rootR * 0.78;
      const holeRingR = rootR * 0.54;
      const holeR = rootR * 0.155;
      const hubR = rootR * 0.25;
      useEvenOdd = true;
      inner += `<circle cx="${cx}" cy="${cy}" r="${ringR.toFixed(1)}" fill="none" stroke="url(#${uid}-brass)" stroke-width="${Math.max(2.4, r * 0.04).toFixed(1)}" stroke-opacity="0.72"/>`;
      inner += `<circle cx="${cx}" cy="${cy}" r="${(rootR * 0.88).toFixed(1)}" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="1"/>`;
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI * 2) / 6;
        const hx = cx + Math.cos(a) * holeRingR;
        const hy = cy + Math.sin(a) * holeRingR;
        bodyPath += circleCutout(hx, hy, holeR);
        inner += `<circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="${holeR.toFixed(1)}" fill="none" stroke="#090A0D" stroke-width="1.6"/>`;
        inner += `<circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="${(holeR + 1.4).toFixed(1)}" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="0.9"/>`;
      }
      inner += `<circle cx="${cx}" cy="${cy}" r="${hubR.toFixed(1)}" fill="url(#${uid}-brass)" stroke="#111216" stroke-width="1.5"/>`;
      inner += `<circle cx="${cx}" cy="${cy}" r="${(hubR * 0.45).toFixed(1)}" fill="${darkFill}" stroke="#111216" stroke-width="1.2"/>`;
    } else if (type === "solid") {
      // Lathe-turned solid dish wheel with recessed grooves & rivets
      const hubR = rootR * 0.34;
      inner += `<circle cx="${cx}" cy="${cy}" r="${(rootR * 0.82).toFixed(1)}" fill="none" stroke="rgba(0,0,0,0.5)" stroke-width="2.2"/>`;
      inner += `<circle cx="${cx}" cy="${cy}" r="${(rootR * 0.64).toFixed(1)}" fill="none" stroke="rgba(242,220,160,0.22)" stroke-width="1.2"/>`;
      inner += `<circle cx="${cx}" cy="${cy}" r="${hubR.toFixed(1)}" fill="${rimId}" stroke="#121318" stroke-width="1.5"/>`;
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI * 2) / 4 + 0.5;
        inner += buildSlottedScrew(cx + Math.cos(a) * rootR * 0.56, cy + Math.sin(a) * rootR * 0.56, Math.max(2.4, r * 0.04), i * 40, uid);
      }
      inner += `<circle cx="${cx}" cy="${cy}" r="${(hubR * 0.4).toFixed(1)}" fill="url(#${uid}-copper)" stroke="#121318" stroke-width="1.2"/>`;
    } else {
      // Precision small pinion
      inner += `<circle cx="${cx}" cy="${cy}" r="${(rootR * 0.62).toFixed(1)}" fill="${rimId}" stroke="#121318" stroke-width="1.2"/>`;
      inner += `<circle cx="${cx}" cy="${cy}" r="${(rootR * 0.28).toFixed(1)}" fill="${darkFill}" stroke="rgba(242,220,160,0.4)" stroke-width="1"/>`;
    }

    const animClass = dir === "cw" ? "sp-gear--cw" : "sp-gear--ccw";
    return (
      `<g class="sp-gear ${animClass}" style="transform-origin:${cx}px ${cy}px;animation-duration:${dur}s" filter="url(#${uid}-shadow)">` +
      `<path d="${bodyPath}" fill="${fillId}"${useEvenOdd ? ` fill-rule="evenodd"` : ""} stroke="#121318" stroke-width="1.15" stroke-linejoin="round"/>` +
      inner +
      `</g>`
    );
  }

  function buildMetalDefs(uid) {
    return (
      `<defs>` +
      `<linearGradient id="${uid}-brass" x1="12%" y1="8%" x2="88%" y2="92%">` +
      `<stop offset="0%" stop-color="#EED492"/><stop offset="28%" stop-color="#BA8E3B"/>` +
      `<stop offset="56%" stop-color="#6B4D1D"/><stop offset="82%" stop-color="#C89F4B"/><stop offset="100%" stop-color="#4A3412"/>` +
      `</linearGradient>` +
      `<linearGradient id="${uid}-brass-rim" x1="0%" y1="100%" x2="100%" y2="0%">` +
      `<stop offset="0%" stop-color="#5B4016"/><stop offset="45%" stop-color="#D7B15D"/><stop offset="100%" stop-color="#765620"/>` +
      `</linearGradient>` +
      `<linearGradient id="${uid}-bronze" x1="15%" y1="10%" x2="85%" y2="90%">` +
      `<stop offset="0%" stop-color="#C9945E"/><stop offset="32%" stop-color="#8A5A32"/>` +
      `<stop offset="62%" stop-color="#442915"/><stop offset="86%" stop-color="#9A683B"/><stop offset="100%" stop-color="#331D0F"/>` +
      `</linearGradient>` +
      `<linearGradient id="${uid}-bronze-rim" x1="0%" y1="100%" x2="100%" y2="0%">` +
      `<stop offset="0%" stop-color="#422814"/><stop offset="50%" stop-color="#B07A48"/><stop offset="100%" stop-color="#57351B"/>` +
      `</linearGradient>` +
      `<linearGradient id="${uid}-steel" x1="10%" y1="10%" x2="90%" y2="90%">` +
      `<stop offset="0%" stop-color="#B8C0CA"/><stop offset="30%" stop-color="#6E7580"/>` +
      `<stop offset="60%" stop-color="#32363E"/><stop offset="85%" stop-color="#858E9A"/><stop offset="100%" stop-color="#25282E"/>` +
      `</linearGradient>` +
      `<linearGradient id="${uid}-steel-rim" x1="0%" y1="100%" x2="100%" y2="0%">` +
      `<stop offset="0%" stop-color="#333740"/><stop offset="50%" stop-color="#98A1AE"/><stop offset="100%" stop-color="#454B56"/>` +
      `</linearGradient>` +
      `<linearGradient id="${uid}-copper" x1="15%" y1="15%" x2="85%" y2="85%">` +
      `<stop offset="0%" stop-color="#DF9568"/><stop offset="45%" stop-color="#9B522D"/><stop offset="100%" stop-color="#4A2413"/>` +
      `</linearGradient>` +
      `<linearGradient id="${uid}-copper-rim" x1="0%" y1="100%" x2="100%" y2="0%">` +
      `<stop offset="0%" stop-color="#542815"/><stop offset="50%" stop-color="#C8794D"/><stop offset="100%" stop-color="#633019"/>` +
      `</linearGradient>` +
      `<linearGradient id="${uid}-pipe-copper-h" x1="0%" y1="0%" x2="0%" y2="100%">` +
      `<stop offset="0%" stop-color="#4A2413"/><stop offset="28%" stop-color="#DF9568"/>` +
      `<stop offset="52%" stop-color="#B06237"/><stop offset="82%" stop-color="#5A2C17"/><stop offset="100%" stop-color="#2B140A"/>` +
      `</linearGradient>` +
      `<linearGradient id="${uid}-pipe-copper-v" x1="0%" y1="0%" x2="100%" y2="0%">` +
      `<stop offset="0%" stop-color="#4A2413"/><stop offset="28%" stop-color="#DF9568"/>` +
      `<stop offset="52%" stop-color="#B06237"/><stop offset="82%" stop-color="#5A2C17"/><stop offset="100%" stop-color="#2B140A"/>` +
      `</linearGradient>` +
      `<linearGradient id="${uid}-pipe-brass-h" x1="0%" y1="0%" x2="0%" y2="100%">` +
      `<stop offset="0%" stop-color="#4A3412"/><stop offset="28%" stop-color="#EED492"/>` +
      `<stop offset="55%" stop-color="#B08434"/><stop offset="84%" stop-color="#5A3F16"/><stop offset="100%" stop-color="#2C1E0A"/>` +
      `</linearGradient>` +
      `<radialGradient id="${uid}-steam" cx="50%" cy="50%" r="50%">` +
      `<stop offset="0%" stop-color="#E8E2D5" stop-opacity="0.55"/>` +
      `<stop offset="55%" stop-color="#CFC8B8" stop-opacity="0.22"/>` +
      `<stop offset="100%" stop-color="#CFC8B8" stop-opacity="0"/>` +
      `</radialGradient>` +
      `<filter id="${uid}-shadow" x="-20%" y="-20%" width="140%" height="140%">` +
      `<feDropShadow dx="0" dy="4" stdDeviation="4.5" flood-color="#000000" flood-opacity="0.72"/>` +
      `</filter>` +
      `</defs>`
    );
  }

  const GEAR_ASSEMBLIES = {
    // Gameplay Band (Top-Right): Intricate watchmaker planetary + escapement + steel pinion
    gameplay: {
      placement: "tr",
      viewBox: "0 0 420 340",
      wheels: [
        { cx: 292, cy: 118, r: 108, teeth: 54, type: "planetary", metal: "brass", dir: "cw", dur: 74 },
        { cx: 146, cy: 168, r: 74, teeth: 38, type: "escapement", metal: "bronze", dir: "ccw", dur: 52 },
        { cx: 238, cy: 256, r: 58, teeth: 30, type: "perforated", metal: "steel", dir: "ccw", dur: 41 }
      ]
    },
    // Minecraft Mods Band (Bottom-Left): Heavy industrial steel + 6-spoke brass + solid bronze dish
    mods: {
      placement: "bl",
      viewBox: "0 0 430 340",
      wheels: [
        { cx: 126, cy: 212, r: 104, teeth: 46, type: "perforated", metal: "steel", dir: "cw", dur: 70 },
        { cx: 274, cy: 238, r: 78, teeth: 48, type: "spoked", metal: "brass", dir: "ccw", dur: 54 },
        { cx: 212, cy: 102, r: 62, teeth: 36, type: "solid", metal: "bronze", dir: "ccw", dur: 44 },
        { cx: 348, cy: 152, r: 42, teeth: 24, type: "escapement", metal: "copper", dir: "cw", dur: 32 }
      ]
    },
    // About Me Band (Bottom-Right): Refined classic watchmaker 6-spoke + bronze balance + micro pinions
    about: {
      placement: "br",
      viewBox: "0 0 400 320",
      wheels: [
        { cx: 282, cy: 204, r: 98, teeth: 56, type: "spoked", metal: "brass", dir: "ccw", dur: 76 },
        { cx: 148, cy: 224, r: 64, teeth: 34, type: "solid", metal: "bronze", dir: "cw", dur: 49 },
        { cx: 226, cy: 96, r: 54, teeth: 28, type: "perforated", metal: "steel", dir: "cw", dur: 42 },
        { cx: 112, cy: 132, r: 34, teeth: 20, type: "pinion", metal: "copper", dir: "ccw", dur: 28 }
      ]
    }
  };

  function buildGameplayPipeNetwork(uid) {
    // Shaded copper & brass steam conduits, bolted flanges, valve wheel, pressure gauge, and exhaust nozzle
    const pCopperH = `url(#${uid}-pipe-copper-h)`;
    const pCopperV = `url(#${uid}-pipe-copper-v)`;
    const pBrassH = `url(#${uid}-pipe-brass-h)`;
    const brass = `url(#${uid}-brass)`;
    const copperRim = `url(#${uid}-copper-rim)`;
    const steam = `url(#${uid}-steam)`;

    const hFlange = (x, y, h = 22) =>
      `<rect x="${x - 4}" y="${y - h / 2}" width="8" height="${h}" rx="1.5" fill="${brass}" stroke="#121318" stroke-width="1"/>` +
      `<circle cx="${x}" cy="${y - h / 2 + 4}" r="1.4" fill="#2A1D0B"/>` +
      `<circle cx="${x}" cy="${y + h / 2 - 4}" r="1.4" fill="#2A1D0B"/>`;

    const vFlange = (x, y, w = 22) =>
      `<rect x="${x - w / 2}" y="${y - 4}" width="${w}" height="8" rx="1.5" fill="${brass}" stroke="#121318" stroke-width="1"/>` +
      `<circle cx="${x - w / 2 + 4}" cy="${y}" r="1.4" fill="#2A1D0B"/>` +
      `<circle cx="${x + w / 2 - 4}" cy="${y}" r="1.4" fill="#2A1D0B"/>`;

    return (
      `<g class="sp-pipes" filter="url(#${uid}-shadow)">` +
      // Main vertical supply pipe along right side (enters top-right, bends down to exhaust nozzle)
      `<rect x="356" y="0" width="14" height="238" fill="${pCopperV}" stroke="#121318" stroke-width="1.1"/>` +
      // Upper horizontal branch linking right supply pipe across to bronze gear & valve
      `<rect x="78" y="66" width="286" height="12" fill="${pCopperH}" stroke="#121318" stroke-width="1.1"/>` +
      // Lower horizontal conduit linking bronze hub to steel hub & right pipe
      `<rect x="142" y="248" width="224" height="11" fill="${pBrassH}" stroke="#121318" stroke-width="1.1"/>` +
      // Vertical connector dropping from upper branch down to bronze gear hub
      `<rect x="140" y="72" width="12" height="184" fill="${pCopperV}" stroke="#121318" stroke-width="1.1"/>` +
      // Elbow & T-junction fittings
      `<circle cx="363" cy="72" r="11" fill="${brass}" stroke="#121318" stroke-width="1.1"/>` +
      `<circle cx="363" cy="72" r="5" fill="${copperRim}" stroke="#121318" stroke-width="0.9"/>` +
      `<circle cx="146" cy="72" r="10" fill="${brass}" stroke="#121318" stroke-width="1.1"/>` +
      `<circle cx="363" cy="253" r="10.5" fill="${brass}" stroke="#121318" stroke-width="1.1"/>` +
      // Flanges with bolts
      vFlange(363, 34, 22) +
      vFlange(363, 186, 22) +
      hFlange(220, 72, 20) +
      hFlange(106, 72, 20) +
      hFlange(296, 253, 19) +
      vFlange(146, 114, 20) +
      // Small brass pressure gauge mounted on upper pipe (x=220, y=42)
      `<rect x="217" y="48" width="6" height="18" fill="${brass}" stroke="#121318" stroke-width="0.9"/>` +
      `<circle cx="220" cy="36" r="15" fill="${brass}" stroke="#121318" stroke-width="1.2"/>` +
      `<circle cx="220" cy="36" r="11" fill="#181512" stroke="#5A3F16" stroke-width="1"/>` +
      `<line x1="220" y1="36" x2="227" y2="29" stroke="#D9B45B" stroke-width="1.6" stroke-linecap="round" class="cb-gauge-needle" style="transform-origin:220px 36px"/>` +
      `<circle cx="220" cy="36" r="2.2" fill="#DF9568"/>` +
      // Steam exhaust nozzle pointing left-up from left end of upper pipe (x=78, y=72)
      `<polygon points="78,63 62,59 62,85 78,81" fill="${brass}" stroke="#121318" stroke-width="1.1"/>` +
      `<line x1="66" y1="60" x2="66" y2="84" stroke="#2A1D0B" stroke-width="1.2"/>` +
      // Crimson-copper hand valve wheel at (146, 72)
      `<circle cx="146" cy="72" r="16" fill="none" stroke="#8E1C21" stroke-width="3.2"/>` +
      `<circle cx="146" cy="72" r="16" fill="none" stroke="#DF9568" stroke-width="0.9" stroke-dasharray="6 4"/>` +
      `<line x1="130" y1="72" x2="162" y2="72" stroke="#8E1C21" stroke-width="2.2"/>` +
      `<line x1="146" y1="56" x2="146" y2="88" stroke="#8E1C21" stroke-width="2.2"/>` +
      `<circle cx="146" cy="72" r="4" fill="${brass}" stroke="#121318" stroke-width="0.9"/>` +
      `</g>` +
      // Subtle ambient steam wisps drifting out of the exhaust nozzle (x=56, y=72)
      `<g class="sp-steam-group" aria-hidden="true">` +
      `<circle class="sp-steam-puff sp-steam-puff--1" cx="56" cy="72" r="16" fill="${steam}"/>` +
      `<circle class="sp-steam-puff sp-steam-puff--2" cx="54" cy="70" r="20" fill="${steam}"/>` +
      `<circle class="sp-steam-puff sp-steam-puff--3" cx="58" cy="74" r="14" fill="${steam}"/>` +
      `</g>`
    );
  }

  function buildTreadPipeManifold(uid) {
    const pCopperH = `url(#${uid}-pipe-copper-h)`;
    const pBrassH = `url(#${uid}-pipe-brass-h)`;
    const brass = `url(#${uid}-brass)`;
    const copperRim = `url(#${uid}-copper-rim)`;

    const flange = (x, y) =>
      `<rect x="${x - 5}" y="${y - 13}" width="10" height="26" rx="2" fill="${brass}" stroke="#121318" stroke-width="1.2"/>` +
      `<circle cx="${x}" cy="${y - 8}" r="1.8" fill="#2A1D0B"/>` +
      `<circle cx="${x}" cy="${y + 8}" r="1.8" fill="#2A1D0B"/>`;

    return (
      `<svg class="cb-tread-pipes" viewBox="0 0 1000 300" preserveAspectRatio="none" fill="none" aria-hidden="true">` +
      buildMetalDefs(uid) +
      `<g filter="url(#${uid}-shadow)">` +
      // Top horizontal copper conduit connecting left drive cluster to right drive cluster
      `<rect x="115" y="88" width="770" height="14" fill="${pCopperH}" stroke="#121318" stroke-width="1.2"/>` +
      // Bottom horizontal brass conduit connecting left drive cluster to right drive cluster
      `<rect x="115" y="198" width="770" height="14" fill="${pBrassH}" stroke="#121318" stroke-width="1.2"/>` +
      // Central vertical cross-brace linking top & bottom conduits
      `<rect x="493" y="95" width="14" height="110" fill="${brass}" stroke="#121318" stroke-width="1.2"/>` +
      // Bolted flanges along conduits
      flange(240, 95) + flange(390, 95) + flange(610, 95) + flange(760, 95) +
      flange(240, 205) + flange(390, 205) + flange(610, 205) + flange(760, 205) +
      // Central pressure gauge housing
      `<circle cx="500" cy="150" r="24" fill="${brass}" stroke="#121318" stroke-width="1.4"/>` +
      `<circle cx="500" cy="150" r="18" fill="#161412" stroke="${copperRim}" stroke-width="1.2"/>` +
      `<line x1="500" y1="150" x2="510" y2="139" stroke="#EED492" stroke-width="2" stroke-linecap="round" class="cb-gauge-needle" style="transform-origin:500px 150px"/>` +
      `<circle cx="500" cy="150" r="3.5" fill="#DF9568" stroke="#121318" stroke-width="0.9"/>` +
      // Left-top steam vent nozzle (x=240, pointing up)
      `<rect x="234" y="66" width="12" height="18" fill="${brass}" stroke="#121318" stroke-width="1.1"/>` +
      `<polygon points="230,66 250,66 246,56 234,56" fill="${copperRim}" stroke="#121318" stroke-width="1.1"/>` +
      // Right-top steam vent nozzle (x=760, pointing up)
      `<rect x="754" y="66" width="12" height="18" fill="${brass}" stroke="#121318" stroke-width="1.1"/>` +
      `<polygon points="750,66 770,66 766,56 754,56" fill="${copperRim}" stroke="#121318" stroke-width="1.1"/>` +
      `</g>` +
      `</svg>`
    );
  }

  function buildModsPipeNetwork(uid) {
    const pCopperH = `url(#${uid}-pipe-copper-h)`;
    const pCopperV = `url(#${uid}-pipe-copper-v)`;
    const pBrassH = `url(#${uid}-pipe-brass-h)`;
    const brass = `url(#${uid}-brass)`;
    const copperRim = `url(#${uid}-copper-rim)`;
    const steam = `url(#${uid}-steam)`;

    const hFlange = (x, y, h = 21) =>
      `<rect x="${x - 4}" y="${y - h / 2}" width="8" height="${h}" rx="1.5" fill="${brass}" stroke="#121318" stroke-width="1"/>` +
      `<circle cx="${x}" cy="${y - h / 2 + 4}" r="1.4" fill="#2A1D0B"/>` +
      `<circle cx="${x}" cy="${y + h / 2 - 4}" r="1.4" fill="#2A1D0B"/>`;

    const vFlange = (x, y, w = 21) =>
      `<rect x="${x - w / 2}" y="${y - 4}" width="${w}" height="8" rx="1.5" fill="${brass}" stroke="#121318" stroke-width="1"/>` +
      `<circle cx="${x - w / 2 + 4}" cy="${y}" r="1.4" fill="#2A1D0B"/>` +
      `<circle cx="${x + w / 2 - 4}" cy="${y}" r="1.4" fill="#2A1D0B"/>`;

    return (
      `<g class="sp-pipes" filter="url(#${uid}-shadow)">` +
      // Left vertical supply rising from bottom-left edge
      `<rect x="58" y="96" width="14" height="244" fill="${pCopperV}" stroke="#121318" stroke-width="1.1"/>` +
      // Upper horizontal conduit connecting left pipe to bronze gear & exhaust nozzle
      `<rect x="64" y="96" width="296" height="12" fill="${pCopperH}" stroke="#121318" stroke-width="1.1"/>` +
      // Lower brass pipe connecting left edge across gears
      `<rect x="0" y="232" width="320" height="11" fill="${pBrassH}" stroke="#121318" stroke-width="1.1"/>` +
      // Vertical riser from lower brass pipe up to upper copper pipe
      `<rect x="268" y="102" width="12" height="138" fill="${pCopperV}" stroke="#121318" stroke-width="1.1"/>` +
      // Fittings
      `<circle cx="65" cy="102" r="10.5" fill="${brass}" stroke="#121318" stroke-width="1.1"/>` +
      `<circle cx="65" cy="237" r="11" fill="${brass}" stroke="#121318" stroke-width="1.1"/>` +
      `<circle cx="65" cy="237" r="5" fill="${copperRim}" stroke="#121318" stroke-width="0.9"/>` +
      `<circle cx="274" cy="102" r="10" fill="${brass}" stroke="#121318" stroke-width="1.1"/>` +
      // Flanges
      vFlange(65, 166, 22) +
      vFlange(65, 292, 22) +
      hFlange(156, 102, 20) +
      hFlange(318, 102, 20) +
      hFlange(192, 237, 19) +
      // Brass pressure gauge on upper pipe
      `<rect x="153" y="76" width="6" height="20" fill="${brass}" stroke="#121318" stroke-width="0.9"/>` +
      `<circle cx="156" cy="64" r="15" fill="${brass}" stroke="#121318" stroke-width="1.2"/>` +
      `<circle cx="156" cy="64" r="11" fill="#181512" stroke="#5A3F16" stroke-width="1"/>` +
      `<line x1="156" y1="64" x2="163" y2="57" stroke="#D9B45B" stroke-width="1.6" stroke-linecap="round" class="cb-gauge-needle" style="transform-origin:156px 64px"/>` +
      `<circle cx="156" cy="64" r="2.2" fill="#DF9568"/>` +
      // Crimson hand valve wheel at (274, 102)
      `<circle cx="274" cy="102" r="15" fill="none" stroke="#8E1C21" stroke-width="3.2"/>` +
      `<circle cx="274" cy="102" r="15" fill="none" stroke="#DF9568" stroke-width="0.9" stroke-dasharray="6 4"/>` +
      `<line x1="259" y1="102" x2="289" y2="102" stroke="#8E1C21" stroke-width="2.2"/>` +
      `<line x1="274" y1="87" x2="274" y2="117" stroke="#8E1C21" stroke-width="2.2"/>` +
      `<circle cx="274" cy="102" r="4" fill="${brass}" stroke="#121318" stroke-width="0.9"/>` +
      // Exhaust nozzle pointing right at (360, 102)
      `<polygon points="360,93 376,89 376,115 360,111" fill="${brass}" stroke="#121318" stroke-width="1.1"/>` +
      `<line x1="372" y1="90" x2="372" y2="114" stroke="#2A1D0B" stroke-width="1.2"/>` +
      `</g>` +
      `<g class="sp-steam-group" aria-hidden="true">` +
      `<circle class="sp-steam-puff sp-steam-puff--right sp-steam-puff--1" cx="382" cy="102" r="16" fill="${steam}"/>` +
      `<circle class="sp-steam-puff sp-steam-puff--right sp-steam-puff--2" cx="384" cy="100" r="20" fill="${steam}"/>` +
      `<circle class="sp-steam-puff sp-steam-puff--right sp-steam-puff--3" cx="380" cy="104" r="14" fill="${steam}"/>` +
      `</g>`
    );
  }

  function buildAboutPipeNetwork(uid) {
    const pCopperH = `url(#${uid}-pipe-copper-h)`;
    const pCopperV = `url(#${uid}-pipe-copper-v)`;
    const pBrassH = `url(#${uid}-pipe-brass-h)`;
    const brass = `url(#${uid}-brass)`;
    const copperRim = `url(#${uid}-copper-rim)`;
    const steam = `url(#${uid}-steam)`;

    const hFlange = (x, y, h = 21) =>
      `<rect x="${x - 4}" y="${y - h / 2}" width="8" height="${h}" rx="1.5" fill="${brass}" stroke="#121318" stroke-width="1"/>` +
      `<circle cx="${x}" cy="${y - h / 2 + 4}" r="1.4" fill="#2A1D0B"/>` +
      `<circle cx="${x}" cy="${y + h / 2 - 4}" r="1.4" fill="#2A1D0B"/>`;

    const vFlange = (x, y, w = 21) =>
      `<rect x="${x - w / 2}" y="${y - 4}" width="${w}" height="8" rx="1.5" fill="${brass}" stroke="#121318" stroke-width="1"/>` +
      `<circle cx="${x - w / 2 + 4}" cy="${y}" r="1.4" fill="#2A1D0B"/>` +
      `<circle cx="${x + w / 2 - 4}" cy="${y}" r="1.4" fill="#2A1D0B"/>`;

    return (
      `<g class="sp-pipes" filter="url(#${uid}-shadow)">` +
      // Right vertical supply rising from bottom-right edge
      `<rect x="334" y="88" width="14" height="232" fill="${pCopperV}" stroke="#121318" stroke-width="1.1"/>` +
      // Upper horizontal conduit connecting right pipe across to left nozzle
      `<rect x="74" y="90" width="268" height="12" fill="${pCopperH}" stroke="#121318" stroke-width="1.1"/>` +
      // Lower brass pipe connecting bottom gears to right edge
      `<rect x="118" y="218" width="282" height="11" fill="${pBrassH}" stroke="#121318" stroke-width="1.1"/>` +
      // Vertical connector
      `<rect x="142" y="96" width="12" height="130" fill="${pCopperV}" stroke="#121318" stroke-width="1.1"/>` +
      // Fittings
      `<circle cx="341" cy="96" r="10.5" fill="${brass}" stroke="#121318" stroke-width="1.1"/>` +
      `<circle cx="341" cy="223" r="11" fill="${brass}" stroke="#121318" stroke-width="1.1"/>` +
      `<circle cx="341" cy="223" r="5" fill="${copperRim}" stroke="#121318" stroke-width="0.9"/>` +
      `<circle cx="148" cy="96" r="10" fill="${brass}" stroke="#121318" stroke-width="1.1"/>` +
      // Flanges
      vFlange(341, 156, 22) +
      vFlange(341, 278, 22) +
      hFlange(256, 96, 20) +
      hFlange(104, 96, 20) +
      hFlange(226, 223, 19) +
      // Brass pressure gauge
      `<rect x="253" y="70" width="6" height="20" fill="${brass}" stroke="#121318" stroke-width="0.9"/>` +
      `<circle cx="256" cy="58" r="14" fill="${brass}" stroke="#121318" stroke-width="1.2"/>` +
      `<circle cx="256" cy="58" r="10" fill="#181512" stroke="#5A3F16" stroke-width="1"/>` +
      `<line x1="256" y1="58" x2="262" y2="51" stroke="#D9B45B" stroke-width="1.6" stroke-linecap="round" class="cb-gauge-needle" style="transform-origin:256px 58px"/>` +
      `<circle cx="256" cy="58" r="2.1" fill="#DF9568"/>` +
      // Hand valve wheel at (148, 96)
      `<circle cx="148" cy="96" r="15" fill="none" stroke="#8E1C21" stroke-width="3.2"/>` +
      `<circle cx="148" cy="96" r="15" fill="none" stroke="#DF9568" stroke-width="0.9" stroke-dasharray="6 4"/>` +
      `<line x1="133" y1="96" x2="163" y2="96" stroke="#8E1C21" stroke-width="2.2"/>` +
      `<line x1="148" y1="81" x2="148" y2="111" stroke="#8E1C21" stroke-width="2.2"/>` +
      `<circle cx="148" cy="96" r="4" fill="${brass}" stroke="#121318" stroke-width="0.9"/>` +
      // Exhaust nozzle pointing left at (74, 96)
      `<polygon points="74,87 58,83 58,109 74,105" fill="${brass}" stroke="#121318" stroke-width="1.1"/>` +
      `<line x1="62" y1="84" x2="62" y2="108" stroke="#2A1D0B" stroke-width="1.2"/>` +
      `</g>` +
      `<g class="sp-steam-group" aria-hidden="true">` +
      `<circle class="sp-steam-puff sp-steam-puff--1" cx="52" cy="96" r="16" fill="${steam}"/>` +
      `<circle class="sp-steam-puff sp-steam-puff--2" cx="50" cy="94" r="20" fill="${steam}"/>` +
      `<circle class="sp-steam-puff sp-steam-puff--3" cx="54" cy="98" r="14" fill="${steam}"/>` +
      `</g>`
    );
  }

  function createGearCluster(preset = "gameplay") {
    const cfg = GEAR_ASSEMBLIES[preset] || GEAR_ASSEMBLIES.gameplay;
    const uid = `spg${++gearUidCounter}`;
    const wrap = document.createElement("div");
    wrap.className = `sp-gears sp-gears--${cfg.placement}`;
    wrap.setAttribute("aria-hidden", "true");
    let pipesSvg = "";
    if (preset === "gameplay") pipesSvg = buildGameplayPipeNetwork(uid);
    else if (preset === "mods") pipesSvg = buildModsPipeNetwork(uid);
    else if (preset === "about") pipesSvg = buildAboutPipeNetwork(uid);
    const wheelsSvg = cfg.wheels.map((w) => buildHorologicalWheel(w, uid)).join("");
    wrap.innerHTML = `<svg viewBox="${cfg.viewBox}" fill="none">${buildMetalDefs(uid)}${pipesSvg}${wheelsSvg}</svg>`;
    return wrap;
  }

  function createTornDivider(opts = {}) {
    const wrap = document.createElement("div");
    const variant = opts.variant || "stone";
    const flipCls = opts.flip === "y" ? " cb-pipe-divider--alt" : (opts.flip ? " cb-pipe-divider--flip" : "");
    wrap.className = `cb-pipe-divider cb-pipe-divider--${variant}${flipCls}`;
    wrap.setAttribute("aria-hidden", "true");

    const uid = `spd${++gearUidCounter}`;
    const brass = `url(#${uid}-brass)`;
    const copperRim = `url(#${uid}-copper-rim)`;

    const collar = (x) =>
      `<rect x="${x - 5}" y="11" width="10" height="30" rx="2" fill="${brass}" stroke="#121318" stroke-width="1.2"/>` +
      `<circle cx="${x}" cy="16" r="1.6" fill="#2A1D0B"/>` +
      `<circle cx="${x}" cy="36" r="1.6" fill="#2A1D0B"/>`;

    const miniGear = buildHorologicalWheel(
      { cx: 600, cy: 26, r: 21, teeth: 18, type: "spoked", metal: variant === "gold" ? "brass" : "copper", dir: opts.flip ? "ccw" : "cw", dur: 32 },
      uid
    );

    const centerX = opts.flip === "y" ? 420 : (opts.flip ? 780 : 600);
    const gaugeX = opts.flip === "y" ? 780 : (opts.flip ? 420 : 340);
    const valveX = opts.flip === "y" ? 600 : (opts.flip ? 600 : 860);

    wrap.innerHTML =
      `<div class="cb-pipe-divider__rails">` +
        `<span class="cb-pipe-divider__main-tube"></span>` +
        `<span class="cb-pipe-divider__sub-tube"></span>` +
      `</div>` +
      `<div class="cb-pipe-divider__ornament">` +
        `<svg class="cb-pipe-divider__svg" viewBox="0 0 1200 52" fill="none" preserveAspectRatio="xMidYMid meet">` +
          buildMetalDefs(uid) +
          `<g filter="url(#${uid}-shadow)">` +
            // Bolted collars spaced across the pipe
            collar(110) + collar(240) + collar(490) + collar(710) + collar(960) + collar(1090) +
            // Mini interlocking gear mounted behind the pipe seam
            `<g transform="translate(${centerX - 600}, 0)">${miniGear}</g>` +
            // Center collar & hub cap over the mini gear
            `<circle cx="${centerX}" cy="26" r="9.5" fill="${brass}" stroke="#121318" stroke-width="1.2"/>` +
            `<circle cx="${centerX}" cy="26" r="4" fill="${copperRim}" stroke="#121318" stroke-width="0.9"/>` +
            // Brass pressure gauge mounted on the pipe
            `<circle cx="${gaugeX}" cy="26" r="15" fill="${brass}" stroke="#121318" stroke-width="1.3"/>` +
            `<circle cx="${gaugeX}" cy="26" r="11" fill="#161412" stroke="${copperRim}" stroke-width="1"/>` +
            `<line x1="${gaugeX}" y1="26" x2="${gaugeX + 6}" y2="19" stroke="#EED492" stroke-width="1.6" stroke-linecap="round" class="cb-gauge-needle" style="transform-origin:${gaugeX}px 26px"/>` +
            `<circle cx="${gaugeX}" cy="26" r="2.2" fill="#DF9568"/>` +
            // Crimson-copper hand valve wheel
            `<circle cx="${valveX}" cy="26" r="14" fill="none" stroke="#8E1C21" stroke-width="3"/>` +
            `<circle cx="${valveX}" cy="26" r="14" fill="none" stroke="#DF9568" stroke-width="0.9" stroke-dasharray="5 4"/>` +
            `<line x1="${valveX - 14}" y1="26" x2="${valveX + 14}" y2="26" stroke="#8E1C21" stroke-width="2"/>` +
            `<line x1="${valveX}" y1="12" x2="${valveX}" y2="40" stroke="#8E1C21" stroke-width="2"/>` +
            `<circle cx="${valveX}" cy="26" r="4.2" fill="${brass}" stroke="#121318" stroke-width="1"/>` +
            // Two small upward steam relief nozzles
            `<polygon points="234,12 246,12 243,4 237,4" fill="${copperRim}" stroke="#121318" stroke-width="1"/>` +
            `<polygon points="954,12 966,12 963,4 957,4" fill="${copperRim}" stroke="#121318" stroke-width="1"/>` +
          `</g>` +
        `</svg>` +
        `<span class="cb-divider-vent cb-divider-vent--left">` +
          `<span class="cb-divider-steam cb-divider-steam--1"></span>` +
          `<span class="cb-divider-steam cb-divider-steam--2"></span>` +
        `</span>` +
        `<span class="cb-divider-vent cb-divider-vent--right">` +
          `<span class="cb-divider-steam cb-divider-steam--1"></span>` +
          `<span class="cb-divider-steam cb-divider-steam--2"></span>` +
        `</span>` +
      `</div>`;
    return wrap;
  }

  function cleanupFogLayers() {
    activeFogCleanups.forEach((fn) => {
      try { fn(); } catch (_err) { /* ignore */ }
    });
    activeFogCleanups = [];
  }

  function createMistSprite(seed) {
    const size = 256;
    const off = document.createElement("canvas");
    off.width = size;
    off.height = size;
    const ctx = off.getContext("2d");
    if (!ctx) return off;

    let s = seed * 9301 + 49297;
    const rand = () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };

    // Layer irregular soft puffs to mimic organic volumetric fog wisps
    for (let i = 0; i < 14; i++) {
      const cx = size * (0.28 + rand() * 0.44);
      const cy = size * (0.34 + rand() * 0.36);
      const r = size * (0.16 + rand() * 0.28);
      const alpha = 0.045 + rand() * 0.055;
      const g = ctx.createRadialGradient(cx, cy, r * 0.08, cx, cy, r);
      g.addColorStop(0, `rgba(218, 212, 200, ${alpha.toFixed(3)})`);
      g.addColorStop(0.55, `rgba(186, 180, 170, ${(alpha * 0.48).toFixed(3)})`);
      g.addColorStop(1, "rgba(186, 180, 170, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }
    return off;
  }

  function mountFogLayer(container, opts = {}) {
    if (!container) return;
    const canvas = document.createElement("canvas");
    canvas.className = `cb-fog-canvas${opts.subtle ? " cb-fog-canvas--subtle" : ""}`;
    canvas.setAttribute("aria-hidden", "true");
    container.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const sprites = [createMistSprite(1), createMistSprite(7), createMistSprite(19), createMistSprite(31)];
    const count = opts.count || 12;
    const baseOpacity = opts.opacity !== undefined ? opts.opacity : 0.42;
    const particles = [];

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const w = Math.max(320, Math.round(rect.width || window.innerWidth));
      const h = Math.max(180, Math.round(canvas.clientHeight || 280));
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { w, h };
    };

    let dims = resize();
    for (let i = 0; i < count; i++) {
      const layer = i % 3;
      const scaleW = (0.55 + Math.random() * 0.65) * (layer === 0 ? 520 : layer === 1 ? 390 : 290);
      const scaleH = scaleW * (0.42 + Math.random() * 0.22);
      particles.push({
        sprite: sprites[i % sprites.length],
        x: Math.random() * (dims.w + scaleW) - scaleW * 0.5,
        y: dims.h * (0.28 + Math.random() * 0.52) - scaleH * 0.45,
        w: scaleW,
        h: scaleH,
        speed: (layer === 0 ? 9 : layer === 1 ? 16 : 24) * (0.75 + Math.random() * 0.5),
        alpha: baseOpacity * (0.55 + Math.random() * 0.45),
        phase: Math.random() * Math.PI * 2
      });
    }

    const drawFrame = (dt, timeSec) => {
      ctx.clearRect(0, 0, dims.w, dims.h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.speed * dt;
        if (p.x - p.w * 0.15 > dims.w) {
          p.x = -p.w * 0.85;
        }
        const bobY = Math.sin(timeSec * 0.35 + p.phase) * 8;
        ctx.globalAlpha = p.alpha * (0.85 + 0.15 * Math.sin(timeSec * 0.4 + p.phase));
        ctx.drawImage(p.sprite, p.x, p.y + bobY, p.w, p.h);
      }
      ctx.globalAlpha = 1;
    };

    if (prefersReducedMotion()) {
      drawFrame(0, 0);
      return;
    }

    let rafId = null;
    let lastTs = 0;
    let inView = true;

    const tick = (ts) => {
      if (!canvas.isConnected) return;
      if (!inView || document.hidden) {
        rafId = null;
        return;
      }
      const dt = lastTs ? Math.min((ts - lastTs) / 1000, 0.08) : 0.016;
      lastTs = ts;
      drawFrame(dt, ts / 1000);
      rafId = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (rafId === null && inView && !document.hidden && canvas.isConnected) {
        lastTs = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    let io = null;
    if (typeof IntersectionObserver === "function") {
      io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          inView = entry.isIntersecting;
          if (inView) start();
          else stop();
        },
        { threshold: 0.02 }
      );
      io.observe(container);
    }

    const onVis = () => { if (document.hidden) stop(); else start(); };
    const onResize = () => { dims = resize(); };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("resize", onResize);

    start();
    activeFogCleanups.push(() => {
      stop();
      if (io) io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("resize", onResize);
    });
  }

  /* ========================================================================
     1. LANDING SHOWCASE (#/projects) — Conqueror's Blade Layout
     ======================================================================== */

  function cleanupHeroVideo() {
    cleanupFogLayers();
    if (activeCarouselCleanup) {
      activeCarouselCleanup();
      activeCarouselCleanup = null;
    }
    if (activeHeroVideoObserver) {
      activeHeroVideoObserver.disconnect();
      activeHeroVideoObserver = null;
    }
    if (activeHeroVisibilityHandler) {
      document.removeEventListener("visibilitychange", activeHeroVisibilityHandler);
      activeHeroVisibilityHandler = null;
    }
  }

  function renderProjects(section, data) {
    cleanupHeroVideo();
    const { profile = {}, projects = [] } = data;
    section.innerHTML = "";

    const xo2 = projects.find((p) => p.id === "xo2") || projects[0];
    const mcMods = projects.filter((p) => p.category === "minecraft");
    const totalDlStr = formatDownloadCount(getTotalModDownloads());

    // ---------- BAND 1: Full-Bleed Hero PV Area ----------
    const hero = document.createElement("section");
    hero.className = "cb-hero";
    hero.setAttribute("aria-label", t("heroAria"));

    const heroBg = document.createElement("div");
    heroBg.className = "cb-hero__bg";
    const fallbackProject = (xo2 && xo2.media && !isTodo(xo2.media.image))
      ? xo2
      : projects.find((p) => p.media && !isTodo(p.media.image));
    const posterPath = fallbackProject ? toRelativeAsset(fallbackProject.media.image) : "";
    if (posterPath) {
      const posterImg = document.createElement("img");
      posterImg.className = "cb-hero__bg-media";
      posterImg.src = posterPath;
      posterImg.alt = "";
      heroBg.appendChild(posterImg);
    }

    const heroVideoPath = !isTodo(profile.heroVideo) ? toRelativeAsset(profile.heroVideo) : "";
    let heroVid = null;
    if (heroVideoPath && !prefersReducedMotion()) {
      const vid = document.createElement("video");
      vid.className = "cb-hero__bg-media cb-hero__bg-media--video";
      vid.src = heroVideoPath;
      vid.autoplay = true;
      vid.muted = true;
      vid.loop = true;
      vid.playsInline = true;
      vid.preload = "auto";
      if (posterPath) vid.poster = posterPath;
      vid.addEventListener("playing", () => {
        vid.classList.add("is-playing");
      });
      vid.addEventListener("error", () => {
        if (activeHeroVideoObserver) {
          activeHeroVideoObserver.disconnect();
          activeHeroVideoObserver = null;
        }
        vid.remove();
      });
      heroBg.appendChild(vid);
      heroVid = vid;
    }
    const vig = document.createElement("div");
    vig.className = "cb-hero__vignette";
    heroBg.appendChild(vig);
    hero.appendChild(heroBg);

    if (heroVid) {
      let heroInView = true;
      const syncHeroPlayback = () => {
        if (!heroVid.isConnected) return;
        if (heroInView && !document.hidden) {
          const p = heroVid.play();
          if (p && typeof p.catch === "function") p.catch(() => {});
        } else {
          heroVid.pause();
        }
      };

      if (typeof IntersectionObserver === "function") {
        activeHeroVideoObserver = new IntersectionObserver(
          (entries) => {
            const entry = entries[0];
            if (!entry) return;
            heroInView = entry.isIntersecting;
            syncHeroPlayback();
          },
          { threshold: 0.05 }
        );
        activeHeroVideoObserver.observe(hero);
      }

      activeHeroVisibilityHandler = () => syncHeroPlayback();
      document.addEventListener("visibilitychange", activeHeroVisibilityHandler);
    }

    // Centerpiece Lockup (single consistent name: Save / เซฟ)
    const identityHtml = currentLang === "th"
      ? `<span class="cb-hero__identity-item">${escapeHtml(t("heroNameTh"))}</span>` +
        `<span class="cb-hero__identity-sep" aria-hidden="true">·</span>` +
        `<span class="cb-hero__identity-item">${escapeHtml(t("heroNicknameLabel"))}: <strong>${escapeHtml(t("heroNicknameValue"))}</strong></span>`
      : `<span class="cb-hero__identity-item">${escapeHtml(t("heroNicknameLabel"))}: <strong>${escapeHtml(t("heroNicknameValue"))}</strong></span>`;

    const center = document.createElement("div");
    center.className = "cb-hero__center";
    center.innerHTML =
      `<span class="cb-hero__kicker">${escapeHtml(t("heroKicker"))}</span>` +
      `<h1 class="cb-hero__title" tabindex="-1">${escapeHtml(getProfileName(profile, "en"))}</h1>` +
      `<p class="cb-hero__identity">${identityHtml}</p>` +
      `<p class="cb-hero__subtitle">${escapeHtml(t("heroSubtitle"))}</p>`;

    const playBtn = document.createElement("button");
    playBtn.type = "button";
    playBtn.className = "cb-hero__play-ring";
    playBtn.setAttribute("aria-label", t("heroWatchAria"));
    playBtn.addEventListener("click", () => {
      if (xo2 && xo2.media && !isTodo(xo2.media.youtubeId)) {
        openVideoModal({ youtubeId: xo2.media.youtubeId, title: `${xo2.title} Gameplay` });
      }
    });
    center.appendChild(playBtn);

    const playCap = document.createElement("span");
    playCap.className = "cb-hero__play-caption";
    playCap.textContent = t("heroWatchCaption");
    center.appendChild(playCap);

    const divider = document.createElement("div");
    divider.className = "cb-diamond-divider";
    divider.innerHTML = `<span class="cb-diamond-divider__gem" aria-hidden="true"></span>`;
    center.appendChild(divider);

    const actions = document.createElement("div");
    actions.className = "cb-hero__actions";
    actions.innerHTML =
      `<a class="cb-cta cb-cta--gold" href="#/projects/xo2">${escapeHtml(t("heroCtaXo2"))}</a>` +
      `<a class="cb-cta cb-cta--crimson" href="https://nloobneon.itch.io/xoii" target="_blank" rel="noopener noreferrer">${escapeHtml(t("heroCtaPlayItch"))}</a>` +
      `<a class="cb-cta cb-cta--outline" href="#/about">${escapeHtml(t("heroCtaAbout"))}</a>`;
    center.appendChild(actions);

    hero.appendChild(center);
    mountFogLayer(hero, { count: 14, opacity: 0.45 });
    section.appendChild(hero);
    section.appendChild(createTornDivider({ variant: "stone" }));

    // ---------- BAND 2: Unique Gameplay (3-Slot Auto & Manual Carousel) ----------
    const showcaseIds = ["xo2", "this-order", "splashx", "mypet", "ai-game"];
    const showcaseItems = showcaseIds
      .map((id) => projects.find((p) => p.id === id))
      .filter(Boolean);

    if (showcaseItems.length) {
      const gpBand = document.createElement("section");
      gpBand.className = "cb-band cb-band--textured";
      gpBand.id = "cb-gameplay";
      const gpWrap = document.createElement("div");
      gpWrap.className = "cb-wrap";
      gpWrap.appendChild(
        createSectionHead(
          t("gpSectionTitle"),
          "",
          ""
        )
      );

      const stage = document.createElement("div");
      stage.className = "cb-gameplay__stage";

      const carousel = document.createElement("div");
      carousel.className = "cb-gp-carousel";

      const prevBtn = document.createElement("button");
      prevBtn.type = "button";
      prevBtn.className = "cb-gp-arrow cb-gp-arrow--prev";
      prevBtn.setAttribute("aria-label", t("gpPrevAria"));
      prevBtn.textContent = "‹";

      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "cb-gp-arrow cb-gp-arrow--next";
      nextBtn.setAttribute("aria-label", t("gpNextAria"));
      nextBtn.textContent = "›";

      const viewport = document.createElement("div");
      viewport.className = "cb-gp-viewport cb-tread-viewport";

      const tabsBar = document.createElement("div");
      tabsBar.className = "cb-gp-track cb-tread-track";
      tabsBar.setAttribute("role", "tablist");

      const railSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      railSvg.setAttribute("class", "cb-tread-rail");
      railSvg.setAttribute("viewBox", "0 0 1000 300");
      railSvg.setAttribute("preserveAspectRatio", "none");
      railSvg.setAttribute("aria-hidden", "true");
      railSvg.innerHTML =
        `<rect class="cb-tread-rail__outer" x="4" y="4" width="992" height="292" rx="146" ry="146" />` +
        `<rect class="cb-tread-rail__path" x="10" y="10" width="980" height="280" rx="140" ry="140" pathLength="100" />`;
      tabsBar.appendChild(railSvg);

      const treadMech = document.createElement("div");
      treadMech.className = "cb-tread-mech";
      treadMech.setAttribute("aria-hidden", "true");
      const treadUid = `spg${++gearUidCounter}`;
      const makeUnitGear = (spec, cls) => {
        const w = buildHorologicalWheel(
          { cx: 120, cy: 120, r: 106, teeth: spec.teeth, type: spec.type, metal: spec.metal, dir: spec.dir, dur: spec.dur },
          treadUid
        );
        return `<svg class="cb-tread-gear ${cls}" viewBox="0 0 240 240" fill="none">${buildMetalDefs(treadUid)}${w}</svg>`;
      };
      const treadPipeUid = `spg${++gearUidCounter}`;
      treadMech.innerHTML =
        buildTreadPipeManifold(treadPipeUid) +
        `<div class="cb-steam-vent cb-steam-vent--left" aria-hidden="true">` +
          `<span class="cb-steam-puff cb-steam-puff--1"></span>` +
          `<span class="cb-steam-puff cb-steam-puff--2"></span>` +
          `<span class="cb-steam-puff cb-steam-puff--3"></span>` +
        `</div>` +
        `<div class="cb-steam-vent cb-steam-vent--right" aria-hidden="true">` +
          `<span class="cb-steam-puff cb-steam-puff--1"></span>` +
          `<span class="cb-steam-puff cb-steam-puff--2"></span>` +
          `<span class="cb-steam-puff cb-steam-puff--3"></span>` +
        `</div>` +
        makeUnitGear({ teeth: 52, type: "planetary", metal: "brass", dir: "ccw", dur: 40 }, "cb-tread-gear--l1") +
        makeUnitGear({ teeth: 36, type: "perforated", metal: "steel", dir: "cw", dur: 28 }, "cb-tread-gear--l2") +
        makeUnitGear({ teeth: 34, type: "escapement", metal: "bronze", dir: "cw", dur: 25 }, "cb-tread-gear--l3") +
        makeUnitGear({ teeth: 22, type: "pinion", metal: "copper", dir: "ccw", dur: 18 }, "cb-tread-gear--l4") +
        makeUnitGear({ teeth: 48, type: "perforated", metal: "steel", dir: "ccw", dur: 38 }, "cb-tread-gear--r1") +
        makeUnitGear({ teeth: 44, type: "spoked", metal: "brass", dir: "cw", dur: 30 }, "cb-tread-gear--r2") +
        makeUnitGear({ teeth: 32, type: "escapement", metal: "bronze", dir: "cw", dur: 24 }, "cb-tread-gear--r3") +
        makeUnitGear({ teeth: 24, type: "solid", metal: "copper", dir: "ccw", dur: 19 }, "cb-tread-gear--r4");
      tabsBar.appendChild(treadMech);

      let ventResetTimer = null;
      const triggerSteamVent = () => {
        if (prefersReducedMotion()) return;
        treadMech.classList.remove("is-venting");
        void treadMech.offsetWidth;
        treadMech.classList.add("is-venting");
        if (ventResetTimer) window.clearTimeout(ventResetTimer);
        ventResetTimer = window.setTimeout(() => {
          treadMech.classList.remove("is-venting");
          ventResetTimer = null;
        }, 1200);
      };

      const totalItems = showcaseItems.length;
      let activeIndex = 0;

      const renderDots = document.createElement("div");
      renderDots.className = "cb-gp-dots";

      const updateCarousel = (idx, shouldVent = false) => {
        activeIndex = (idx + totalItems) % totalItems;
        if (shouldVent) triggerSteamVent();
        const proj = showcaseItems[activeIndex];

        stage.innerHTML = "";
        const pvSrc = getPreviewVideoSrc(proj.media);
        if (pvSrc && !prefersReducedMotion()) {
          const vid = document.createElement("video");
          vid.className = "cb-gameplay__stage-media";
          vid.src = pvSrc;
          vid.autoplay = true;
          vid.muted = true;
          vid.loop = true;
          vid.playsInline = true;
          if (proj.media && !isTodo(proj.media.image)) vid.poster = toRelativeAsset(proj.media.image);
          stage.appendChild(vid);
        } else {
          stage.appendChild(createProjectThumbElement(proj, "cb-gameplay__stage-media"));
        }

        const overlay = document.createElement("div");
        overlay.className = "cb-gameplay__overlay";
        const metaLine = [getCategoryLabel(data, proj.category), proj.year].filter(Boolean).join(" · ");

        overlay.innerHTML =
          `<span class="cb-gameplay__kicker">${escapeHtml(metaLine)}</span>` +
          `<h3 class="cb-gameplay__title">${escapeHtml(proj.title)}</h3>` +
          `<p class="cb-gameplay__desc">${escapeHtml(proj.summary || "")}</p>`;

        const btns = document.createElement("div");
        btns.className = "cb-gameplay__btns";
        const detailLink = document.createElement("a");
        detailLink.className = "cb-cta cb-cta--gold";
        detailLink.href = `#/projects/${encodeURIComponent(proj.id)}`;
        detailLink.textContent = t("gpCtaDetail");
        btns.appendChild(detailLink);

        if (proj.media && !isTodo(proj.media.youtubeId)) {
          const watchBtn = document.createElement("button");
          watchBtn.type = "button";
          watchBtn.className = "cb-cta cb-cta--crimson";
          watchBtn.textContent = t("gpCtaWatch");
          watchBtn.addEventListener("click", () => {
            openVideoModal({ youtubeId: proj.media.youtubeId, title: `${proj.title} Gameplay` });
          });
          btns.appendChild(watchBtn);
        }

        overlay.appendChild(btns);
        stage.appendChild(overlay);

        tabsBar.querySelectorAll(".cb-gameplay-tab").forEach((tabEl, i) => {
          const slot = (i - activeIndex + totalItems) % totalItems;
          const active = slot === 0;
          tabEl.dataset.slot = String(slot);
          tabEl.classList.toggle("is-active", active);
          tabEl.setAttribute("aria-selected", active ? "true" : "false");
        });
        renderDots.querySelectorAll(".cb-gp-dot").forEach((dot, i) => {
          dot.classList.toggle("is-active", i === activeIndex);
        });
      };

      showcaseItems.forEach((proj, idx) => {
        const tab = document.createElement("button");
        tab.type = "button";
        tab.className = `cb-gameplay-tab${idx === 0 ? " is-active" : ""}`;
        tab.dataset.projId = proj.id;
        tab.setAttribute("role", "tab");

        const thumbWrap = document.createElement("div");
        thumbWrap.className = "cb-gameplay-tab__thumb";
        thumbWrap.appendChild(createProjectThumbElement(proj, "cb-gameplay-tab__img"));

        const meta = document.createElement("div");
        meta.className = "cb-gameplay-tab__meta";
        const tagText = [getCategoryLabel(data, proj.category), proj.year].filter(Boolean).join(" · ");
        meta.innerHTML =
          `<span class="cb-gameplay-tab__tag">${escapeHtml(tagText)}</span>` +
          `<span class="cb-gameplay-tab__name">${escapeHtml(proj.title)}</span>`;

        tab.appendChild(thumbWrap);
        tab.appendChild(meta);
        tab.addEventListener("click", () => {
          updateCarousel(idx, true);
          restartTimer();
        });
        tabsBar.appendChild(tab);

        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = `cb-gp-dot${idx === 0 ? " is-active" : ""}`;
        dot.setAttribute("aria-label", proj.title);
        dot.addEventListener("click", () => {
          updateCarousel(idx, true);
          restartTimer();
        });
        renderDots.appendChild(dot);
      });

      let autoTimer = null;
      let isPaused = false;
      const stopTimer = () => {
        if (autoTimer) {
          window.clearInterval(autoTimer);
          autoTimer = null;
        }
      };
      const startTimer = () => {
        stopTimer();
        if (prefersReducedMotion() || totalItems <= 1 || isPaused) return;
        autoTimer = window.setInterval(() => {
          if (!document.hidden && gpBand.isConnected) {
            updateCarousel(activeIndex + 1, true);
          }
        }, 5500);
      };
      const restartTimer = () => {
        stopTimer();
        startTimer();
      };

      prevBtn.addEventListener("click", () => { updateCarousel(activeIndex - 1, true); restartTimer(); });
      nextBtn.addEventListener("click", () => { updateCarousel(activeIndex + 1, true); restartTimer(); });

      const pause = () => { isPaused = true; stopTimer(); };
      const resume = () => { isPaused = false; startTimer(); };
      gpBand.addEventListener("mouseenter", pause);
      gpBand.addEventListener("mouseleave", resume);
      gpBand.addEventListener("focusin", pause);
      gpBand.addEventListener("focusout", resume);

      activeCarouselCleanup = () => {
        stopTimer();
        if (ventResetTimer) {
          window.clearTimeout(ventResetTimer);
          ventResetTimer = null;
        }
      };

      viewport.appendChild(tabsBar);
      carousel.append(prevBtn, viewport, nextBtn);

      updateCarousel(0);
      startTimer();

      gpWrap.appendChild(stage);
      gpWrap.appendChild(carousel);
      gpWrap.appendChild(renderDots);
      gpBand.appendChild(createGearCluster("gameplay"));
      gpBand.appendChild(gpWrap);
      mountFogLayer(gpBand, { count: 9, opacity: 0.24, subtle: true });
      section.appendChild(gpBand);
      section.appendChild(createTornDivider({ variant: "obsidian", flip: true }));
    }

    // ---------- BAND 3: Minecraft Mods (Steam-Style List + Side Preview Pane) ----------
    if (mcMods.length) {
      const sortedMods = [...mcMods].sort((a, b) => {
        const da = modDownloadsMap.get(a.id) ?? (a.stats && typeof a.stats.downloads === "number" ? a.stats.downloads : 0);
        const db = modDownloadsMap.get(b.id) ?? (b.stats && typeof b.stats.downloads === "number" ? b.stats.downloads : 0);
        return db - da;
      });

      const modsBand = document.createElement("section");
      modsBand.className = "cb-band cb-band--mods";
      modsBand.id = "cb-mods";
      const modsWrap = document.createElement("div");
      modsWrap.className = "cb-wrap";
      modsWrap.appendChild(
        createSectionHead(
          t("modsSectionTitle"),
          "",
          ""
        )
      );

      const split = document.createElement("div");
      split.className = "cb-mods-steam";

      const listCol = document.createElement("div");
      listCol.className = "cb-mods-steam__list";

      const previewCol = document.createElement("aside");
      previewCol.className = "cb-mods-steam__preview";

      let activeModId = sortedMods[0].id;

      const renderPreview = (mod) => {
        if (!mod) return;
        activeModId = mod.id;
        listCol.querySelectorAll(".cb-steam-row").forEach((el) => {
          el.classList.toggle("is-active", el.dataset.modId === mod.id);
        });

        const dlNum = modDownloadsMap.get(mod.id) ?? (mod.stats && typeof mod.stats.downloads === "number" ? mod.stats.downloads : 0);
        const tags = [...(mod.roles || []), ...(mod.tech || [])].slice(0, 5);
        const cfLink = (mod.links || []).find((l) => !isTodo(l.url));

        previewCol.innerHTML = "";
        const title = document.createElement("h3");
        title.className = "cb-steam-preview__title";
        title.textContent = mod.title;

        const meta = document.createElement("div");
        meta.className = "cb-steam-preview__meta";
        meta.innerHTML =
          `<span>${escapeHtml(mod.year || "")}</span>` +
          `<span class="cb-steam-preview__dl">${escapeHtml(dlNum ? `${formatDownloadCount(dlNum)} ${t("downloadsShort")}` : "")}</span>`;

        const imgBox = document.createElement("div");
        imgBox.className = "cb-steam-preview__media";
        imgBox.appendChild(createProjectThumbElement(mod, ""));

        const tagsWrap = document.createElement("div");
        tagsWrap.className = "cb-steam-preview__tags";
        tags.forEach((tg) => {
          const sp = document.createElement("span");
          sp.className = "cb-steam-tag";
          sp.textContent = tg;
          tagsWrap.appendChild(sp);
        });

        const desc = document.createElement("p");
        desc.className = "cb-steam-preview__desc";
        desc.textContent = !isTodo(mod.summary) ? mod.summary : "";

        const btns = document.createElement("div");
        btns.className = "cb-steam-preview__actions";
        const detailBtn = document.createElement("a");
        detailBtn.className = "cb-cta cb-cta--gold";
        detailBtn.href = `#/projects/${encodeURIComponent(mod.id)}`;
        detailBtn.textContent = t("modsViewDetail");
        btns.appendChild(detailBtn);

        if (cfLink) {
          const ext = document.createElement("a");
          ext.className = "cb-cta cb-cta--outline";
          ext.href = cfLink.url;
          ext.target = "_blank";
          ext.rel = "noopener noreferrer";
          ext.textContent = `${cfLink.label} ↗`;
          btns.appendChild(ext);
        }

        previewCol.append(title, meta, imgBox, tagsWrap, desc, btns);
      };

      const sortSteamRows = () => {
        const rows = Array.from(listCol.children);
        rows.sort((ra, rb) => (Number(rb.dataset.downloads) || 0) - (Number(ra.dataset.downloads) || 0));
        rows.forEach((r) => listCol.appendChild(r));
      };

      sortedMods.forEach((mod, idx) => {
        const initialDl = modDownloadsMap.get(mod.id) ?? (mod.stats && typeof mod.stats.downloads === "number" ? mod.stats.downloads : 0);
        const a = document.createElement("a");
        a.className = `cb-steam-row${idx === 0 ? " is-active" : ""}`;
        a.href = `#/projects/${encodeURIComponent(mod.id)}`;
        a.dataset.modId = mod.id;
        a.dataset.downloads = String(initialDl);

        const icon = document.createElement("div");
        icon.className = "cb-steam-row__thumb";
        icon.appendChild(createProjectThumbElement(mod, ""));

        const info = document.createElement("div");
        info.className = "cb-steam-row__info";
        const shortTags = (mod.tech || []).slice(0, 3).join(" · ");
        info.innerHTML =
          `<span class="cb-steam-row__title">${escapeHtml(mod.title)}</span>` +
          `<span class="cb-steam-row__meta">${escapeHtml([mod.year, shortTags].filter(Boolean).join(" · "))}</span>`;

        const dl = document.createElement("span");
        dl.className = "cb-steam-row__dl";
        const dlVal = document.createElement("span");
        dlVal.textContent = initialDl ? formatDownloadCount(initialDl) : "";
        dl.append(dlVal, ` ${t("downloadsShort")}`);
        if (!isTodo(mod.curseforgeSlug)) {
          hydrateCurseForgeDownloads(mod.curseforgeSlug, dlVal, dl, {
            projectId: mod.id,
            onUpdate: (newTotal) => {
              a.dataset.downloads = String(newTotal);
              sortSteamRows();
              if (activeModId === mod.id) renderPreview(mod);
            }
          });
        }

        a.append(icon, info, dl);
        a.addEventListener("mouseenter", () => renderPreview(mod));
        a.addEventListener("focus", () => renderPreview(mod));
        listCol.appendChild(a);
      });

      renderPreview(sortedMods[0]);
      split.append(listCol, previewCol);
      modsWrap.appendChild(split);
      modsBand.appendChild(createGearCluster("mods"));
      modsBand.appendChild(modsWrap);
      section.appendChild(modsBand);
      section.appendChild(createTornDivider({ variant: "stone", flip: "y" }));
    }

    // ---------- BAND 4: About Me Intro Teaser ----------
    const aboutBand = document.createElement("section");
    aboutBand.className = "cb-band cb-band--textured cb-band--about-teaser";
    aboutBand.id = "cb-about-teaser";
    aboutBand.setAttribute("aria-label", t("aboutKicker"));

    const aboutWrap = document.createElement("div");
    aboutWrap.className = "cb-wrap";
    const aboutHead = document.createElement("div");
    aboutHead.className = "cb-section-head cb-section-head--center";
    aboutHead.innerHTML = `<h2 class="cb-section-title">${escapeHtml(t("homeAboutTitle"))}</h2>`;
    aboutWrap.appendChild(aboutHead);

    const nameEn = getProfileName(profile, "en");
    const nameTh = getProfileName(profile, "th");
    const primaryTitle = currentLang === "th" ? nameTh : nameEn;
    const secondaryName = currentLang === "th" ? nameEn : "";
    const roleDisplay = !isTodo(profile.roleTag) ? profile.roleTag : profile.role;
    const avail = profile.availability || {};
    const edu = profile.education || {};
    const nicknameText = profile.nickname || "NloobNeon";
    const uniShort = currentLang === "en" ? edu.university : edu.universityTh;
    const introParagraph = Array.isArray(profile.bio) && profile.bio.length ? profile.bio[0] : "";

    const teaser = document.createElement("div");
    teaser.className = "cb-about-teaser";

    const teaserMedia = document.createElement("div");
    teaserMedia.className = "cb-about-teaser__media";
    teaserMedia.appendChild(createPortraitFigure(profile, nicknameText, profile.alias || ""));

    const teaserBody = document.createElement("div");
    teaserBody.className = "cb-about-teaser__body";
    teaserBody.innerHTML =
      `<h3 class="cb-about-teaser__name">${escapeHtml(primaryTitle)}</h3>` +
      `<p class="cb-about-teaser__subtitle">${escapeHtml([secondaryName, `${t("portraitNicknamePrefix")}${nicknameText}`, roleDisplay].filter(Boolean).join(" · "))}</p>` +
      (!isTodo(introParagraph) ? `<p class="cb-about-teaser__bio">${escapeHtml(introParagraph)}</p>` : "") +
      `<dl class="cb-about-teaser__facts">` +
      `<div class="cb-about-teaser__fact"><dt>${escapeHtml(t("factUniversity"))}</dt><dd>${escapeHtml([uniShort, edu.year].filter(Boolean).join(" · "))}</dd></div>` +
      `<div class="cb-about-teaser__fact"><dt>${escapeHtml(t("factEngines"))}</dt><dd>${escapeHtml((profile.enginesHighlight || []).join(" · "))}</dd></div>` +
      `<div class="cb-about-teaser__fact"><dt>${escapeHtml(t("factPeriod"))}</dt><dd>${escapeHtml(avail.period || "")}</dd></div>` +
      `<div class="cb-about-teaser__fact"><dt>${escapeHtml(t("factWorkMode"))}</dt><dd>${escapeHtml((avail.workMode || []).join(" · "))}</dd></div>` +
      `</dl>` +
      `<div class="cb-about-teaser__actions">` +
      `<a class="cb-cta cb-cta--gold" href="#/about">${escapeHtml(t("homeAboutMoreBtn"))}</a>` +
      `<a class="cb-cta cb-cta--outline" href="#/projects" data-jump="cb-gameplay">${escapeHtml(t("ctaAllProjects"))}</a>` +
      `</div>`;

    teaser.append(teaserMedia, teaserBody);
    aboutWrap.appendChild(teaser);
    aboutBand.appendChild(createGearCluster("about"));
    aboutBand.appendChild(aboutWrap);
    section.appendChild(aboutBand);
    section.appendChild(createTornDivider({ variant: "gold" }));
  }

  /* ========================================================================
     2. PROJECT DETAIL CASE STUDY (#/projects/<id>)
     ======================================================================== */

  function disconnectTocObserver() {
    if (activeTocObserver) {
      activeTocObserver.disconnect();
      activeTocObserver = null;
    }
    if (activeDetailRevealObserver) {
      activeDetailRevealObserver.disconnect();
      activeDetailRevealObserver = null;
    }
    if (activeDetailScrollCleanup) {
      activeDetailScrollCleanup();
      activeDetailScrollCleanup = null;
    }
  }

  function renderProjectDetail(section, projectId, data) {
    disconnectTocObserver();
    section.innerHTML = "";
    const projects = Array.isArray(data.projects) ? data.projects : [];
    const project = projects.find((p) => String(p.id).toLowerCase() === String(projectId || "").toLowerCase());

    if (!project) {
      section.innerHTML =
        `<div class="cb-detail-body-band"><div class="cb-detail-wrap">` +
        `<div class="detail-not-found hud-card">` +
        `<span class="section-header__kicker">404</span>` +
        `<h1 tabindex="-1">${escapeHtml(t("detailNotFound"))}</h1>` +
        `<a class="cb-cta cb-cta--gold" href="#/projects">${escapeHtml(t("backHome"))}</a>` +
        `</div></div></div>`;
      return;
    }

    const catLabel = getCategoryLabel(data, project.category);
    const tier = getProjectTier(project);
    const media = project.media || {};

    // Full-bleed Steampunk Hero Band (matches landing page atmosphere)
    const heroBand = document.createElement("div");
    heroBand.className = "cb-detail-hero-band";

    const bgSrc = !isTodo(media.image)
      ? toRelativeAsset(media.image)
      : (!isTodo(media.youtubeId) ? getYoutubeThumbUrl(media.youtubeId, "hqdefault") : "");
    if (bgSrc) {
      const bgImg = document.createElement("img");
      bgImg.className = "cb-detail-hero-band__bg";
      bgImg.src = bgSrc;
      bgImg.alt = "";
      bgImg.setAttribute("aria-hidden", "true");
      bgImg.addEventListener("error", () => { bgImg.remove(); }, { once: true });
      heroBand.appendChild(bgImg);
    }

    const heroWrap = document.createElement("div");
    heroWrap.className = "cb-detail-wrap";

    const topBar = document.createElement("div");
    topBar.className = "detail-topbar";
    topBar.innerHTML =
      `<a class="cb-cta cb-cta--ghost cb-cta--sm" href="#/projects">${escapeHtml(t("backHome"))}</a>` +
      `<nav class="detail-breadcrumb" aria-label="Breadcrumb">` +
      `<a href="#/projects">${escapeHtml(t("breadcrumbHome"))}</a><span>/</span><span>${escapeHtml(catLabel)}</span><span>/</span><span class="detail-breadcrumb__current">${escapeHtml(project.title)}</span>` +
      `</nav>`;
    heroWrap.appendChild(topBar);

    const heroCard = document.createElement("header");
    heroCard.className = "detail-hero hud-card";
    heroCard.innerHTML =
      `<div class="detail-hero__top-badges">` +
      (tier === "flagship"
        ? `<span class="tier-badge tier-badge--flagship">${escapeHtml(project.flagshipLabel || (project.id === "this-order" ? t("badgeFlagship") : t("badgeFirstPlace")))}</span>`
        : tier === "pinned"
          ? `<span class="tier-badge tier-badge--pinned">${escapeHtml(project.id === "this-order" ? t("badgeFlagship") : t("badgePinned"))}</span>`
          : "") +
      `<span class="category-pill">${escapeHtml(catLabel)}</span>` +
      (!isTodo(project.status) ? `<span class="flagship-card__status">${escapeHtml(project.status)}${!isTodo(project.year) ? ` · ${escapeHtml(project.year)}` : ""}</span>` : "") +
      `</div>` +
      `<h1 class="detail-hero__title" tabindex="-1">${escapeHtml(project.title)}</h1>` +
      `<div class="cb-split-rule cb-split-rule--pipe detail-hero__pipe" aria-hidden="true">` +
        `<span class="cb-pipe-rule__collar cb-pipe-rule__collar--start"></span>` +
        `<span class="cb-pipe-rule__tube"></span>` +
        `<span class="cb-pipe-rule__joint"><span class="cb-pipe-rule__dial"></span></span>` +
        `<span class="cb-pipe-rule__tube cb-pipe-rule__tube--brass"></span>` +
        `<span class="cb-pipe-rule__collar cb-pipe-rule__collar--end"></span>` +
      `</div>` +
      (!isTodo(project.summary) ? `<p class="detail-hero__summary">${formatInlineMarkdown(project.summary)}</p>` : "") +
      (!isTodo(project.award)
        ? `<div class="detail-award-callout"><strong class="detail-award-callout__title">★ ${escapeHtml(project.award)}</strong>` +
          (!isTodo(project.awardFull) ? `<p class="detail-award-callout__text">${escapeHtml(project.awardFull)}</p>` : "") +
          `</div>`
        : "");

    const tagsWrap = document.createElement("div");
    tagsWrap.className = "detail-hero__tags";
    tagsWrap.appendChild(createBadgesFragment(project.roles, project.tech));
    heroCard.appendChild(tagsWrap);

    const metaItems = [
      !isTodo(project.teamSize) ? { label: t("metaTeam"), value: formatTeamSize(project.teamSize) } : null,
      !isTodo(project.event) ? { label: t("metaContext"), value: project.event } : null,
      !isTodo(project.award) ? { label: t("metaAward"), value: project.award } : { label: t("metaCategory"), value: catLabel },
      !isTodo(project.status) ? { label: t("metaStatus"), value: project.status } : null
    ].filter(Boolean);
    if (metaItems.length) {
      const mg = document.createElement("div");
      mg.className = "flagship-meta-grid detail-meta-grid";
      mg.innerHTML = metaItems
        .map((m) => `<div class="flagship-meta-item"><span class="flagship-meta-item__label">${escapeHtml(m.label)}</span><span class="flagship-meta-item__value">${escapeHtml(m.value)}</span></div>`)
        .join("");
      heroCard.appendChild(mg);
    }

    const validLinks = (project.links || []).filter((l) => !isTodo(l.url));
    const actionRow = document.createElement("div");
    actionRow.className = "detail-hero__actions";
    validLinks.forEach((link, idx) => {
      const a = document.createElement("a");
      a.className = `cb-cta ${idx === 0 ? "cb-cta--crimson" : "cb-cta--gold"}`;
      a.href = link.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = `${link.label} ↗`;
      actionRow.appendChild(a);
    });
    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "cb-cta cb-cta--ghost";
    copyBtn.textContent = t("copyProjectLink");
    copyBtn.addEventListener("click", () => copyToClipboard(window.location.href, t("copiedProjectLink")));
    actionRow.appendChild(copyBtn);
    heroCard.appendChild(actionRow);

    heroWrap.appendChild(heroCard);
    heroBand.appendChild(heroWrap);
    heroBand.appendChild(createGearCluster("gameplay"));
    section.appendChild(heroBand);

    // Full-width Steampunk Brass Pipe Divider between Hero and Body
    section.appendChild(createTornDivider({ variant: "gold" }));

    // Body Band
    const bodyBand = document.createElement("div");
    bodyBand.className = "cb-detail-body-band";
    bodyBand.appendChild(createGearCluster("mods"));
    const bodyWrap = document.createElement("div");
    bodyWrap.className = "cb-detail-wrap";

    const layout = document.createElement("div");
    layout.className = "detail-layout";
    const contentCol = document.createElement("div");
    contentCol.className = "detail-content";
    const tocEntries = [];

    const addSec = (id, tocLabel, kicker, title, bodyNode) => {
      const secUid = `spdsec${++gearUidCounter}`;
      const secGearSvg =
        `<svg class="cb-sec-gear" viewBox="0 0 80 80" fill="none" aria-hidden="true">` +
          `${buildMetalDefs(secUid)}` +
          `${buildHorologicalWheel({ cx: 40, cy: 40, r: 34, teeth: 18, type: "spoked", metal: "brass", dir: "cw", dur: 0 }, secUid)}` +
        `</svg>`;
      const sec = document.createElement("section");
      sec.className = "detail-section hud-card cb-elev-reveal";
      sec.id = id;
      sec.innerHTML =
        `<div class="detail-section__head">` +
          `<div class="detail-section__head-text">` +
            `<span class="detail-section__kicker">${escapeHtml(kicker)}</span>` +
            `<h2 class="detail-section__title">${escapeHtml(title)}</h2>` +
          `</div>` +
          `<span class="cb-sec-gear-wrap" aria-hidden="true">${secGearSvg}</span>` +
        `</div>`;
      sec.appendChild(bodyNode);
      contentCol.appendChild(sec);
      tocEntries.push({ id, label: tocLabel });
    };

    // Media
    const mediaBody = document.createElement("div");
    mediaBody.className = "detail-media-body";
    if (!isTodo(media.youtubeId) && !isTodo(media.shortsId)) {
      const row = document.createElement("div");
      row.className = "flagship-media-row";
      const m1 = document.createElement("div");
      m1.className = "flagship-media-item";
      m1.appendChild(createMediaBox(project, { youtubeId: media.youtubeId }));
      if (!isTodo(media.youtubeCaption)) {
        const cap1 = document.createElement("p");
        cap1.className = "media-caption";
        cap1.textContent = media.youtubeCaption;
        m1.appendChild(cap1);
      }
      const m2 = document.createElement("div");
      m2.className = "flagship-media-item flagship-media-item--vertical";
      m2.appendChild(createMediaBox(project, { youtubeId: media.shortsId, isVertical: true }));
      if (!isTodo(media.shortsCaption)) {
        const cap2 = document.createElement("p");
        cap2.className = "media-caption";
        cap2.textContent = media.shortsCaption;
        m2.appendChild(cap2);
      }
      row.append(m1, m2);
      mediaBody.appendChild(row);
    } else if (!isTodo(media.youtubeId) || !isTodo(media.image) || project.id === "this-order") {
      mediaBody.appendChild(createMediaBox(project));
      if (!isTodo(media.youtubeCaption)) {
        const cap = document.createElement("p");
        cap.className = "media-caption";
        cap.textContent = media.youtubeCaption;
        mediaBody.appendChild(cap);
      }
    }
    if (project.stats && !isTodo(project.stats.downloads)) {
      const strip = document.createElement("div");
      strip.className = "stats-strip";
      const item = document.createElement("div");
      item.className = "stats-strip__item";
      const dlVal = document.createElement("span");
      dlVal.className = "stats-strip__value";
      dlVal.textContent = `${formatDownloadCount(project.stats.downloads)} ${t("downloadsSuffix")}`;
      item.innerHTML = `<span class="stats-strip__label">Downloads</span>`;
      item.appendChild(dlVal);
      strip.appendChild(item);
      mediaBody.appendChild(strip);
      if (!isTodo(project.curseforgeSlug)) {
        hydrateCurseForgeDownloads(project.curseforgeSlug, dlVal, item, { withSuffix: true, projectId: project.id });
      } else if (!isTodo(project.stats.modrinthSlug)) {
        hydrateModrinthDownloads(project.stats.modrinthSlug, dlVal);
      }
    }
    addSec("sec-media", t("secMediaToc"), t("secMediaKicker"), t("secMediaTitle"), mediaBody);

    if (!isTodo(project.synopsis) || !isTodo(project.soloContext)) {
      const div = document.createElement("div");
      div.className = "detail-prose";
      if (!isTodo(project.synopsis)) div.innerHTML += `<p>${formatInlineMarkdown(project.synopsis)}</p>`;
      if (!isTodo(project.soloContext)) {
        div.innerHTML += `<div class="detail-callout"><span class="detail-callout__label">${escapeHtml(t("soloContextLabel"))}</span><p>${formatInlineMarkdown(project.soloContext)}</p></div>`;
      }
      addSec("sec-story", t("secStoryToc"), t("secStoryKicker"), t("secStoryTitle"), div);
    }

    if (Array.isArray(project.whatIDid) && project.whatIDid.length) {
      const ul = document.createElement("ul");
      ul.className = "detail-list";
      project.whatIDid.forEach((x) => { const li = document.createElement("li"); li.innerHTML = formatInlineMarkdown(x); ul.appendChild(li); });
      addSec("sec-role", t("secRoleToc"), t("secRoleKicker"), t("secRoleTitle"), ul);
    }

    if (Array.isArray(project.highlights) && project.highlights.length) {
      const ul = document.createElement("ul");
      ul.className = "detail-list detail-list--accent";
      project.highlights.forEach((x) => { const li = document.createElement("li"); li.innerHTML = formatInlineMarkdown(x); ul.appendChild(li); });
      addSec("sec-highlights", t("secHighlightsToc"), t("secHighlightsKicker"), t("secHighlightsTitle"), ul);
    }

    const techMedia = Array.isArray(project.technicalMedia) ? project.technicalMedia.filter((m) => m && !isTodo(m.src)) : [];
    if (techMedia.length) {
      const grid = document.createElement("div");
      grid.className = "tech-media-grid";
      techMedia.forEach((item, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "tech-media-card";
        btn.innerHTML =
          `<div class="tech-media-card__frame"><img class="tech-media-card__img" src="${escapeHtml(toRelativeAsset(item.src))}" alt="${escapeHtml(item.title || "Diagram")}" loading="lazy"><span class="tech-media-card__zoom">${escapeHtml(t("zoomImage"))}</span></div>` +
          `<div class="tech-media-card__meta">${item.title ? `<span class="tech-media-card__title">${escapeHtml(item.title)}</span>` : ""}${item.caption ? `<span class="tech-media-card__caption">${escapeHtml(item.caption)}</span>` : ""}</div>`;
        btn.addEventListener("click", () => openLightbox(techMedia, idx));
        grid.appendChild(btn);
      });
      addSec("sec-tech-media", t("secTechMediaToc"), t("secTechMediaKicker"), t("secTechMediaTitle"), grid);
    }

    const codeSnippets = Array.isArray(project.codeSnippets) ? project.codeSnippets.filter((s) => s && !isTodo(s.code)) : [];
    if (codeSnippets.length) {
      const list = document.createElement("div");
      list.className = "code-snippets-list";
      codeSnippets.forEach((snip) => {
        const block = document.createElement("div");
        block.className = "code-block";
        const head = document.createElement("div");
        head.className = "code-block__head";
        head.innerHTML = `<div class="code-block__meta">${snip.language ? `<span class="code-block__lang">${escapeHtml(snip.language)}</span>` : ""}${snip.title ? `<span class="code-block__title">${escapeHtml(snip.title)}</span>` : ""}${snip.file ? `<span class="code-block__file">${escapeHtml(snip.file)}</span>` : ""}</div>`;
        const cp = document.createElement("button");
        cp.type = "button";
        cp.className = "code-block__copy";
        cp.textContent = t("copyBtn");
        cp.addEventListener("click", () => copyToClipboard(snip.code, t("copiedCode")));
        head.appendChild(cp);
        const pre = document.createElement("pre");
        pre.className = "code-block__pre";
        const code = document.createElement("code");
        code.textContent = snip.code;
        pre.appendChild(code);
        block.append(head, pre);
        if (!isTodo(snip.caption)) {
          const cap = document.createElement("p");
          cap.className = "code-block__caption";
          cap.textContent = snip.caption;
          block.appendChild(cap);
        }
        list.appendChild(block);
      });
      addSec("sec-code", t("secCodeToc"), t("secCodeKicker"), t("secCodeTitle"), list);
    }

    if (Array.isArray(project.challenges) && project.challenges.length) {
      const ul = document.createElement("ul");
      ul.className = "detail-list detail-list--testlog";
      project.challenges.forEach((x, idx) => {
        const li = document.createElement("li");
        li.dataset.logIdx = String(idx + 1).padStart(2, "0");
        li.innerHTML = formatInlineMarkdown(x);
        ul.appendChild(li);
      });
      addSec("sec-challenges", t("secChallengesToc"), t("secChallengesKicker"), t("secChallengesTitle"), ul);
    }

    if (Array.isArray(project.storyPhases) && project.storyPhases.length) {
      const road = document.createElement("div");
      road.className = "detail-roadmap";
      const grid = document.createElement("div");
      grid.className = "flagship-phases";
      project.storyPhases.forEach((phase, idx) => {
        const box = document.createElement("div");
        box.className = `flagship-phase ${idx === 1 ? "flagship-phase--next" : "flagship-phase--origin"}`;
        box.innerHTML =
          `<span class="flagship-phase__kicker">${escapeHtml(phase.kicker || "")}</span>` +
          `<h3 class="flagship-phase__title">${escapeHtml(phase.title || "")}</h3>` +
          `<ul class="flagship-phase__list">${(phase.points || []).map((pt) => `<li>${formatInlineMarkdown(pt)}</li>`).join("")}</ul>`;
        grid.appendChild(box);
      });
      road.appendChild(grid);
      if (!isTodo(project.steamPlan)) {
        const callout = document.createElement("div");
        callout.className = "detail-callout detail-callout--next";
        callout.innerHTML = `<span class="detail-callout__label">${escapeHtml(t("nextPlanLabel"))}</span><p>${formatInlineMarkdown(project.steamPlan)}</p>`;
        road.appendChild(callout);
      }
      addSec("sec-roadmap", t("secRoadmapToc"), t("secRoadmapKicker"), t("secRoadmapTitle"), road);
    }

    if (!isTodo(project.takeaways)) {
      const q = document.createElement("blockquote");
      q.className = "about-philosophy";
      q.innerHTML = formatInlineMarkdown(project.takeaways);
      addSec("sec-takeaways", t("secTakeawaysToc"), t("secTakeawaysKicker"), t("secTakeawaysTitle"), q);
    }

    // Sticky Steampunk Clockwork Elevator TOC
    const tocAside = document.createElement("aside");
    tocAside.className = "detail-toc-col";
    const tocNav = document.createElement("nav");
    tocNav.className = "detail-toc cb-elev-toc hud-card";
    tocNav.setAttribute("aria-label", t("tocTitle"));

    const elevUid = `spelev${++gearUidCounter}`;
    const totalFloors = String(tocEntries.length).padStart(2, "0");
    const floorPrefix = currentLang === "en" ? "FLOOR" : "ชั้น";

    const elevHead = document.createElement("div");
    elevHead.className = "cb-elev-head";
    elevHead.innerHTML =
      `<div class="cb-elev-head__info">` +
        `<p class="detail-toc__title">${escapeHtml(t("tocTitle"))}</p>` +
        `<span class="cb-elev-floor">${floorPrefix} <strong class="cb-elev-floor__num">01</strong> / ${totalFloors}</span>` +
      `</div>` +
      `<div class="cb-elev-gears" aria-hidden="true">` +
        `<svg class="cb-elev-gears__svg" viewBox="0 0 112 64" fill="none">` +
          `${buildMetalDefs(elevUid)}` +
          `<g class="cb-elev-gear-a" style="transform-origin:34px 34px">` +
            `${buildHorologicalWheel({ cx: 34, cy: 34, r: 26, teeth: 18, type: "spoked", metal: "brass", dir: "cw", dur: 0 }, elevUid)}` +
          `</g>` +
          `<g class="cb-elev-gear-b" style="transform-origin:78px 26px">` +
            `${buildHorologicalWheel({ cx: 78, cy: 26, r: 19, teeth: 14, type: "perforated", metal: "copper", dir: "ccw", dur: 0 }, elevUid)}` +
          `</g>` +
        `</svg>` +
      `</div>`;
    tocNav.appendChild(elevHead);

    const elevGauge = document.createElement("div");
    elevGauge.className = "cb-elev-gauge";
    elevGauge.setAttribute("aria-hidden", "true");
    elevGauge.innerHTML = `<span class="cb-elev-gauge__fill"></span>`;
    tocNav.appendChild(elevGauge);

    const elevShaftWrap = document.createElement("div");
    elevShaftWrap.className = "cb-elev-shaft-wrap";

    const elevRail = document.createElement("div");
    elevRail.className = "cb-elev-rail";
    elevRail.setAttribute("aria-hidden", "true");
    elevRail.innerHTML =
      `<span class="cb-elev-rail__cable"></span>` +
      `<span class="cb-elev-car">` +
        `<span class="cb-elev-car__cab"></span>` +
        `<span class="cb-elev-car__steam"></span>` +
      `</span>`;
    elevShaftWrap.appendChild(elevRail);

    const tocList = document.createElement("ol");
    tocList.className = "detail-toc__list";
    const tocButtons = new Map();
    const floorNumEl = elevHead.querySelector(".cb-elev-floor__num");
    const elevCarEl = elevRail.querySelector(".cb-elev-car");
    const elevGaugeFill = elevGauge.querySelector(".cb-elev-gauge__fill");
    const gearA = elevHead.querySelector(".cb-elev-gear-a");
    const gearB = elevHead.querySelector(".cb-elev-gear-b");
    let currentActiveId = tocEntries[0] ? tocEntries[0].id : null;
    let steamBurstTimer = null;

    const moveElevatorCar = (activeBtn, triggerSteam = false) => {
      if (!activeBtn || !elevCarEl) return;
      const top = activeBtn.offsetTop;
      const h = activeBtn.offsetHeight || 34;
      elevCarEl.style.transform = `translateY(${top}px)`;
      elevCarEl.style.height = `${h}px`;
      if (triggerSteam) {
        elevCarEl.classList.remove("is-puffing");
        void elevCarEl.offsetWidth;
        elevCarEl.classList.add("is-puffing");
        window.clearTimeout(steamBurstTimer);
        steamBurstTimer = window.setTimeout(() => elevCarEl.classList.remove("is-puffing"), 650);
      }
    };

    const setActiveToc = (activeId, triggerSteam = true) => {
      const changed = activeId !== currentActiveId;
      currentActiveId = activeId;
      const idx = tocEntries.findIndex((e) => e.id === activeId);
      if (floorNumEl && idx >= 0) {
        floorNumEl.textContent = String(idx + 1).padStart(2, "0");
      }
      let activeBtn = null;
      tocButtons.forEach((b, id) => {
        const isOn = id === activeId;
        b.classList.toggle("is-active", isOn);
        if (isOn) {
          b.setAttribute("aria-current", "true");
          activeBtn = b;
        } else {
          b.removeAttribute("aria-current");
        }
      });
      moveElevatorCar(activeBtn, triggerSteam && changed);
    };

    tocEntries.forEach((entry, idx) => {
      const li = document.createElement("li");
      li.className = "detail-toc__item";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `detail-toc__link${idx === 0 ? " is-active" : ""}`;
      if (idx === 0) btn.setAttribute("aria-current", "true");
      btn.innerHTML = `<span class="detail-toc__num">${String(idx + 1).padStart(2, "0")}</span><span>${escapeHtml(entry.label)}</span>`;
      btn.addEventListener("click", () => {
        const targetEl = document.getElementById(entry.id);
        if (targetEl) {
          setActiveToc(entry.id, true);
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
      li.appendChild(btn);
      tocList.appendChild(li);
      tocButtons.set(entry.id, btn);
    });

    elevShaftWrap.appendChild(tocList);
    tocNav.appendChild(elevShaftWrap);

    const backLink = document.createElement("a");
    backLink.className = "detail-toc__back";
    backLink.href = "#/projects";
    backLink.textContent = t("backHome");
    tocNav.appendChild(backLink);

    tocAside.appendChild(tocNav);
    layout.append(tocAside, contentCol);
    bodyWrap.appendChild(layout);

    const bottomNav = document.createElement("div");
    bottomNav.className = "detail-bottom-nav";
    const nextIdx = (projects.findIndex((p) => p.id === project.id) + 1) % projects.length;
    const nextProj = projects[nextIdx];
    bottomNav.innerHTML =
      `<a class="cb-cta cb-cta--ghost" href="#/projects">${escapeHtml(t("backHome"))}</a>` +
      (nextProj ? `<a class="cb-cta cb-cta--crimson" href="#/projects/${encodeURIComponent(nextProj.id)}">${escapeHtml(t("nextProjectBtn", { title: nextProj.title }))}</a>` : "");
    bodyWrap.appendChild(bottomNav);

    bodyBand.appendChild(bodyWrap);
    section.appendChild(bodyBand);

    // Position elevator car on initial paint
    window.requestAnimationFrame(() => {
      const firstBtn = tocEntries[0] ? tocButtons.get(tocEntries[0].id) : null;
      moveElevatorCar(firstBtn, false);
    });

    // Scroll-linked clockwork drive gears & pressure gauge
    let rafTick = false;
    const syncScrollMechanics = () => {
      rafTick = false;
      const y = window.scrollY || 0;
      if (gearA) gearA.style.transform = `rotate(${(y * 0.24).toFixed(1)}deg)`;
      if (gearB) gearB.style.transform = `rotate(${(-y * 0.36).toFixed(1)}deg)`;
      if (elevGaugeFill) {
        const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const pct = Math.max(0, Math.min(100, (y / docH) * 100));
        elevGaugeFill.style.width = `${pct.toFixed(1)}%`;
      }
    };
    const onDetailScroll = () => {
      if (!rafTick) {
        rafTick = true;
        window.requestAnimationFrame(syncScrollMechanics);
      }
    };
    const onDetailResize = () => {
      const activeBtn = currentActiveId ? tocButtons.get(currentActiveId) : null;
      moveElevatorCar(activeBtn, false);
    };
    window.addEventListener("scroll", onDetailScroll, { passive: true });
    window.addEventListener("resize", onDetailResize, { passive: true });
    syncScrollMechanics();
    activeDetailScrollCleanup = () => {
      window.removeEventListener("scroll", onDetailScroll);
      window.removeEventListener("resize", onDetailResize);
      window.clearTimeout(steamBurstTimer);
    };

    if (typeof IntersectionObserver === "function" && tocEntries.length) {
      const visibleSet = new Set();
      activeTocObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) visibleSet.add(e.target.id);
            else visibleSet.delete(e.target.id);
          });
          const firstVisible = tocEntries.find((entry) => visibleSet.has(entry.id));
          if (firstVisible) setActiveToc(firstVisible.id, true);
        },
        { rootMargin: "-90px 0px -55% 0px", threshold: [0, 0.15] }
      );
      tocEntries.forEach((entry) => {
        const el = document.getElementById(entry.id);
        if (el) activeTocObserver.observe(el);
      });

      // Elevator-lift platform reveal for each dossier section
      activeDetailRevealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("is-revealed");
              activeDetailRevealObserver.unobserve(e.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
      );
      contentCol.querySelectorAll(".cb-elev-reveal").forEach((el, i) => {
        if (i === 0) el.classList.add("is-revealed");
        else activeDetailRevealObserver.observe(el);
      });
    } else {
      contentCol.querySelectorAll(".cb-elev-reveal").forEach((el) => el.classList.add("is-revealed"));
    }
  }

  /* ========================================================================
     3. ABOUT VIEW (#/about — Portrait strictly here)
     ======================================================================== */

  function renderAbout(section, data) {
    const { profile, skills, awards } = data;
    section.innerHTML = "";

    const nameEn = getProfileName(profile, "en");
    const nameTh = getProfileName(profile, "th");
    const primaryTitle = currentLang === "th" ? nameTh : nameEn;
    const secondaryName = currentLang === "th" ? nameEn : "";
    const roleDisplay = !isTodo(profile.roleTag) ? profile.roleTag : profile.role;
    const avail = profile.availability || {};
    const edu = profile.education || {};
    const statusText = currentLang === "en"
      ? (avail.status || t("statusOpen"))
      : (avail.statusTh || t("statusOpen"));
    const nicknameText = profile.nickname || "NloobNeon";
    const nicknameSubtitle = `${t("portraitNicknamePrefix")}${nicknameText}`;
    const uniShort = currentLang === "en" ? edu.university : edu.universityTh;
    const uniDisplay = [edu.university, edu.universityTh].filter(Boolean).join(" · ");
    const majorDisplay = [edu.major, edu.majorTh].filter(Boolean).join(" · ");

    const aboutHero = document.createElement("header");
    aboutHero.className = "about-hero hud-card";
    const media = document.createElement("div");
    media.className = "about-hero__media";
    media.appendChild(createPortraitFigure(profile, nicknameText, profile.alias || ""));
    aboutHero.appendChild(media);

    const body = document.createElement("div");
    body.className = "about-hero__body";
    body.innerHTML =
      `<div class="about-hero__meta-row">` +
      `<span class="section-header__kicker">${escapeHtml(!isTodo(profile.resume) ? t("aboutResumeKicker") : t("aboutKicker"))}</span>` +
      (!isTodo(statusText) ? `<span class="hero__status"><span class="hero__status-dot" aria-hidden="true"></span>${escapeHtml(statusText)}</span>` : "") +
      `</div>` +
      `<h1 class="about-hero__title" tabindex="-1">${escapeHtml(primaryTitle)}</h1>` +
      `<p class="about-hero__subtitle">${escapeHtml([secondaryName, nicknameSubtitle, roleDisplay].filter(Boolean).join(" · "))}</p>` +
      (!isTodo(profile.philosophy) ? `<blockquote class="about-philosophy">${escapeHtml(profile.philosophy)}</blockquote>` : "") +
      `<dl class="about-hero__facts">` +
      `<div class="about-hero__fact"><dt>${escapeHtml(t("factUniversity"))}</dt><dd>${escapeHtml([uniShort, edu.year].filter(Boolean).join(" · "))}</dd></div>` +
      `<div class="about-hero__fact"><dt>${escapeHtml(t("factEngines"))}</dt><dd>${escapeHtml((profile.enginesHighlight || []).join(" · "))}</dd></div>` +
      `<div class="about-hero__fact"><dt>${escapeHtml(t("factPeriod"))}</dt><dd>${escapeHtml(avail.period || "")}</dd></div>` +
      `<div class="about-hero__fact"><dt>${escapeHtml(t("factWorkMode"))}</dt><dd>${escapeHtml((avail.workMode || []).join(" · "))}</dd></div>` +
      (!isTodo(avail.location) ? `<div class="about-hero__fact about-hero__fact--wide"><dt>${escapeHtml(t("factLocation"))}</dt><dd>${escapeHtml(avail.location)}</dd></div>` : "") +
      `</dl>` +
      `<div class="about-hero__actions">` +
      `<a class="cb-cta cb-cta--gold" href="#/projects">${escapeHtml(t("ctaAllProjects"))}</a>` +
      (!isTodo(profile.resume) ? `<a class="btn btn--secondary" href="${escapeHtml(toRelativeAsset(profile.resume))}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("resumePdfBtn"))}</a>` : "") +
      `</div>`;
    aboutHero.appendChild(body);
    section.appendChild(aboutHero);

    const grid = document.createElement("div");
    grid.className = "about-grid";
    const bioPanel = document.createElement("div");
    bioPanel.className = "about-panel hud-card";
    bioPanel.innerHTML =
      `<h2 class="about-panel__title">${escapeHtml(t("bioEduTitle"))}</h2>` +
      `<div class="about-bio">${(profile.bio || []).map((p) => `<p>${escapeHtml(p)}</p>`).join("")}</div>` +
      `<div class="about-subblock"><h3 class="about-subblock__title">${escapeHtml(t("eduTitle"))}</h3>` +
      `<p class="about-edu__uni">${escapeHtml(uniDisplay)}</p>` +
      `<p class="about-edu__major">${escapeHtml(majorDisplay)}</p>` +
      `<p class="about-edu__meta">${escapeHtml([edu.faculty, edu.year, edu.expectedGraduation ? t("expectedGrad", { year: edu.expectedGraduation }) : ""].filter(Boolean).join(" · "))}</p>` +
      `</div>`;

    const awardsPanel = document.createElement("div");
    awardsPanel.className = "about-panel hud-card";
    awardsPanel.innerHTML =
      `<h2 class="about-panel__title">${escapeHtml(t("awardsTitle"))}</h2>` +
      `<ul class="timeline">${(awards || []).map((a) => `<li class="timeline__item"><div class="timeline__date">${escapeHtml(a.date)}</div><h3 class="timeline__title">${escapeHtml(a.title)}</h3><p class="timeline__text">${escapeHtml(a.text)}</p></li>`).join("")}</ul>`;
    grid.append(bioPanel, awardsPanel);
    section.appendChild(grid);

    const toolIcons = window.TOOL_ICONS || {};
    const skillsGrid = document.createElement("div");
    skillsGrid.className = "skills-groups";
    Object.entries(skills || {}).forEach(([groupName, list]) => {
      const g = document.createElement("div");
      g.className = "skill-group hud-card";
      const itemsHtml = (list || []).map((s) => {
        if (s && typeof s === "object") {
          const label = s.name || "";
          const note = s.note ? ` <span class="skill-chip__note">(${escapeHtml(s.note)})</span>` : "";
          const iconPath = s.icon && toolIcons[s.icon] ? toolIcons[s.icon] : "";
          const iconHtml = iconPath
            ? `<svg class="skill-chip__icon" viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd" clip-rule="evenodd" aria-hidden="true"><path d="${iconPath}"/></svg>`
            : "";
          return `<span class="skill-chip">${iconHtml}<span>${escapeHtml(label)}${note}</span></span>`;
        }
        return `<span class="skill-chip">${escapeHtml(s)}</span>`;
      }).join("");
      g.innerHTML = `<h2 class="skill-group__title">${escapeHtml(groupName)}</h2><div class="skill-chips">${itemsHtml}</div>`;
      skillsGrid.appendChild(g);
    });
    section.appendChild(skillsGrid);

    // Unified Looking for an Internship & Primary Contacts section
    const contactPanel = document.createElement("div");
    contactPanel.className = "about-panel about-panel--contact hud-card";
    contactPanel.innerHTML =
      `<h2 class="about-panel__title">${escapeHtml(t("contactTitle"))}</h2>` +
      `<p class="about-contact-meta">${escapeHtml([avail.period, (avail.workMode || []).join(" · "), avail.location].filter(Boolean).join(" · "))}</p>`;
    const cGrid = document.createElement("div");
    cGrid.className = "contact-grid";

    if (!isTodo(profile.email)) {
      const wrap = document.createElement("div");
      wrap.className = "contact-card";
      wrap.innerHTML = `<span class="contact-card__label">Email</span><a class="contact-card__value" href="mailto:${escapeHtml(profile.email)}">${escapeHtml(profile.email)}</a>`;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "contact-card__copy-inline";
      btn.textContent = t("copyEmail");
      btn.addEventListener("click", () => copyToClipboard(profile.email, t("copiedEmail", { email: profile.email })));
      wrap.appendChild(btn);
      cGrid.appendChild(wrap);
    }

    const primaryKeys = Array.isArray(profile.contactChannels) && profile.contactChannels.length
      ? profile.contactChannels
      : ["facebook", "instagram"];
    primaryKeys.forEach((key) => {
      const val = profile.socials && profile.socials[key];
      if (isTodo(val)) return;
      const label = getBrandLabel(key);
      if (/^https?:\/\//i.test(String(val))) {
        const a = document.createElement("a");
        a.className = "contact-card";
        a.href = val;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.innerHTML = `<span class="contact-card__label">${escapeHtml(label)}</span><span class="contact-card__value">${escapeHtml(label)} ${escapeHtml(t("profileSuffix"))}</span>`;
        cGrid.appendChild(a);
      } else {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "contact-card contact-card--copy";
        b.innerHTML = `<span class="contact-card__label">${escapeHtml(label)}</span><span class="contact-card__value">${escapeHtml(val)}</span><span class="contact-card__hint">${escapeHtml(t("clickToCopy"))}</span>`;
        b.addEventListener("click", () => copyToClipboard(val, t("copiedItem", { label, val })));
        cGrid.appendChild(b);
      }
    });

    contactPanel.appendChild(cGrid);
    section.appendChild(contactPanel);
  }

  /* ========================================================================
     3-Tier Conqueror's Blade Footer
     ======================================================================== */

  function renderFooter(data) {
    const footer = document.getElementById("site-footer");
    if (!footer || !data || !data.profile) return;
    const { profile } = data;
    const avail = profile.availability || {};
    const year = new Date().getFullYear();

    footer.innerHTML = "";

    // Tier 1: High-Contrast Gold CTA Band
    const goldBand = document.createElement("div");
    goldBand.className = "cb-footer-gold";
    const gInner = document.createElement("div");
    gInner.className = "cb-footer-gold__inner";
    gInner.innerHTML =
      `<h2 class="cb-footer-gold__title">${escapeHtml(t("footerTitle"))}</h2>` +
      `<p class="cb-footer-gold__sub">${escapeHtml([avail.period, (avail.workMode || []).join(" / ")].filter(Boolean).join(" · "))}</p>` +
      `<div class="cb-diamond-divider cb-diamond-divider--dark"><span class="cb-diamond-divider__gem" aria-hidden="true"></span></div>`;

    const gBtns = document.createElement("div");
    gBtns.className = "cb-footer-gold__btns";
    const aboutA = document.createElement("a");
    aboutA.className = "cb-cta cb-cta--obsidian";
    aboutA.href = "#/about";
    aboutA.textContent = t("footerAboutBtn");
    gBtns.appendChild(aboutA);

    if (!isTodo(profile.email)) {
      const emailBtn = document.createElement("button");
      emailBtn.type = "button";
      emailBtn.className = "cb-cta cb-cta--obsidian";
      emailBtn.textContent = t("footerCopyEmailBtn");
      emailBtn.addEventListener("click", () => copyToClipboard(profile.email, t("copiedEmail", { email: profile.email })));
      gBtns.appendChild(emailBtn);
    }
    if (profile.socials && !isTodo(profile.socials.github)) {
      const ghA = document.createElement("a");
      ghA.className = "cb-cta cb-cta--obsidian";
      ghA.href = profile.socials.github;
      ghA.target = "_blank";
      ghA.rel = "noopener noreferrer";
      ghA.textContent = "GitHub ↗";
      gBtns.appendChild(ghA);
    }
    gInner.appendChild(gBtns);
    goldBand.appendChild(gInner);
    footer.appendChild(goldBand);

    // Tier 2: Diamond Social Icons Strip (grouped: Primary Contact vs Showcase)
    const commBand = document.createElement("div");
    commBand.className = "cb-footer-community";
    const groupsWrap = document.createElement("div");
    groupsWrap.className = "cb-footer-groups";

    const createDiamond = (key, value, isPrimary = false) => {
      if (isTodo(value)) return null;
      const icon = SOCIAL_ICONS[key] || SOCIAL_ICONS.github;
      const label = key === "email" ? "Email" : getBrandLabel(key);

      const slot = document.createElement("div");
      slot.className = "cb-diamond-slot";

      const piston = document.createElement("span");
      piston.className = "cb-diamond-piston";
      piston.setAttribute("aria-hidden", "true");
      piston.innerHTML =
        `<span class="cb-diamond-piston__collar"></span>` +
        `<span class="cb-diamond-piston__pipe"></span>`;

      const steam = document.createElement("span");
      steam.className = "cb-diamond-steam";
      steam.setAttribute("aria-hidden", "true");
      steam.innerHTML =
        `<span class="cb-diamond-steam__puff cb-diamond-steam__puff--l"></span>` +
        `<span class="cb-diamond-steam__puff cb-diamond-steam__puff--r"></span>` +
        `<span class="cb-diamond-steam__puff cb-diamond-steam__puff--c"></span>`;

      let el;
      if (key === "email" || !/^https?:\/\//i.test(value)) {
        el = document.createElement("button");
        el.type = "button";
        el.setAttribute("aria-label", t("copyAria", { label, val: value }));
        el.title = t("copyTitle", { label, val: value });
        el.addEventListener("click", () => copyToClipboard(value, t("copiedItem", { label, val: value })));
      } else {
        el = document.createElement("a");
        el.href = value;
        el.target = "_blank";
        el.rel = "noopener noreferrer";
        el.setAttribute("aria-label", label);
        el.title = label;
      }
      el.className = `cb-diamond-social${isPrimary ? " cb-diamond-social--white" : ""}`;
      el.innerHTML = icon;

      slot.appendChild(piston);
      slot.appendChild(steam);
      slot.appendChild(el);
      return slot;
    };

    const s = profile.socials || {};

    const buildGroup = (labelText, items, isPrimary = false) => {
      const group = document.createElement("div");
      group.className = `cb-footer-group${isPrimary ? " cb-footer-group--contact" : ""}`;
      const heading = document.createElement("span");
      heading.className = "cb-footer-group__label";
      heading.textContent = labelText;
      const row = document.createElement("div");
      row.className = "cb-diamond-socials";
      items.forEach(([key, val]) => {
        const node = createDiamond(key, val, isPrimary);
        if (node) row.appendChild(node);
      });
      if (!row.children.length) return null;
      group.appendChild(heading);
      group.appendChild(row);
      return group;
    };

    const contactGroup = buildGroup(
      currentLang === "en" ? "Contact" : "ช่องทางติดต่อ",
      [
        ["facebook", s.facebook],
        ["instagram", s.instagram],
        ["email", profile.email]
      ],
      true
    );

    const showcaseGroup = buildGroup(
      currentLang === "en" ? "Showcase" : "แพลตฟอร์มผลงาน",
      [
        ["youtube", s.youtube],
        ["github", s.github],
        ["itchio", s.itchio],
        ["curseforge", s.curseforge]
      ],
      false
    );

    if (contactGroup) groupsWrap.appendChild(contactGroup);
    if (contactGroup && showcaseGroup) {
      const sep = document.createElement("span");
      sep.className = "cb-footer-groups__sep";
      sep.setAttribute("aria-hidden", "true");
      groupsWrap.appendChild(sep);
    }
    if (showcaseGroup) groupsWrap.appendChild(showcaseGroup);

    commBand.appendChild(groupsWrap);
    footer.appendChild(commBand);

    // Tier 3: Pure Black Legal Bar (with 1 subtle hidden tactical tripwire Easter egg)
    const legal = document.createElement("div");
    legal.className = "cb-footer-legal";
    const legalInner = document.createElement("div");
    legalInner.className = "cb-footer-legal__inner";
    legalInner.innerHTML =
      `<span>${escapeHtml(getProfileName(profile, "en"))} · ${escapeHtml(profile.email || "")}</span>`;

    legal.appendChild(legalInner);
    footer.appendChild(legal);
  }

  /* ========================================================================
     SPA Router
     ======================================================================== */

  function parseHash() {
    const raw = (window.location.hash || "#/projects").replace(/^#\/?/, "");
    const [pathPart, queryPart] = raw.split("?");
    const segments = (pathPart || "projects").split("/").map((s) => decodeURIComponent(s).trim()).filter(Boolean);
    const first = (segments[0] || "projects").toLowerCase();
    const params = queryPart ? new URLSearchParams(queryPart) : new URLSearchParams();
    const queryProject = params.get("project");

    if (first === "projects" && segments[1]) {
      return { route: "project-detail", projectId: segments[1], canonicalHash: `#/projects/${encodeURIComponent(segments[1])}` };
    }
    if (queryProject) {
      return { route: "project-detail", projectId: queryProject, canonicalHash: `#/projects/${encodeURIComponent(queryProject)}` };
    }
    if (first === "about") {
      return { route: "about", projectId: null, canonicalHash: "#/about" };
    }
    return { route: "projects", projectId: null, canonicalHash: "#/projects" };
  }

  function applyRoute(isInitial, opts = {}) {
    const data = getData();
    const { route, projectId, canonicalHash } = parseHash();
    if (window.location.hash && window.location.hash !== canonicalHash) {
      window.history.replaceState(null, "", canonicalHash);
    }
    if (route !== "project-detail") disconnectTocObserver();
    if (route !== "projects") cleanupHeroVideo();

    if (route === "projects") {
      renderProjects(document.getElementById("route-projects"), data);
    } else if (route === "project-detail") {
      renderProjectDetail(document.getElementById("route-project-detail"), projectId, data);
    }

    document.querySelectorAll(".route-section").forEach((sec) => {
      sec.hidden = sec.dataset.route !== route;
    });

    const navKey = route === "project-detail" ? "projects" : route;
    document.querySelectorAll(".site-nav__link").forEach((link) => {
      if (link.dataset.nav === navKey) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    const profileLabel = `${getProfileName(data.profile, "en")} (NloobNeon)`;
    let pageTitle = t("pagePortfolio");
    if (route === "about") pageTitle = !isTodo(data.profile.resume) ? t("pageAboutResume") : t("pageAbout");
    else if (route === "project-detail") {
      const m = (data.projects || []).find((p) => String(p.id).toLowerCase() === String(projectId || "").toLowerCase());
      pageTitle = m ? m.title : t("pageNotFound");
    }
    document.title = `${pageTitle} · ${profileLabel}`;

    if (!opts.preserveScroll) {
      window.scrollTo(0, 0);
      if (!isInitial) {
        const active = document.querySelector(`.route-section[data-route="${route}"] h1`);
        if (active) active.focus({ preventScroll: true });
      }
    }
  }

  function initApp() {
    const data = getData();
    if (!data) return;
    seedModDownloads(data);
    updateStaticChrome();
    renderHeaderRight(data);
    bindHeaderJumpLinks();
    renderAbout(document.getElementById("route-about"), data);
    renderFooter(data);
    applyRoute(true);
    window.addEventListener("hashchange", () => applyRoute(false));
  }

  document.addEventListener("DOMContentLoaded", initApp);
})();
