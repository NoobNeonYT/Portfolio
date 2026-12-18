/**
 * MascotManager — Autonomous living NPCs (Sebas, Diablo, Echo) with come-and-go
 * stage presence, slowed readable animations, cursor-tracking Echo chomp event,
 * cross-screen chase event, lightweight floating pop-up captions, and Recruiter Speedrun Mode.
 */
class MascotManager {
  /**
   * @param {object} config - window.MASCOT_CONFIG
   * @param {object} dialogues - window.MASCOT_DIALOGUES
   */
  constructor(config, dialogues) {
    this.config = config;
    this.dialogues = dialogues;

    this.PRIORITY = {
      IDLE: 10,
      CHATTER: 20,
      REACTION: 30,
      ALERT: 50,
      DISMISS: 100
    };

    this.layerEl = null;
    this.toggleBtn = null;
    this.debugEl = null;
    this.isDebug = new URLSearchParams(window.location.search).get("mascotDebug") === "1";

    this.chars = {};
    this.frameCache = new Map();
    this.bags = new Map();
    this.warnedStates = new Set();

    this.rafId = null;
    this.lastRafTime = 0;
    this.isPaused = false;
    this.isDismissed = false;
    this.isTransitioning = false;
    this.isChasing = false;
    this.isCursorHunting = false;
    this.isWelcoming = false;

    this.lastGlobalSpeakAt = 0;
    this.lastFastScrollAt = 0;
    this.lastCursorHuntAt = 0;
    this.fastScrollButlerAlt = false;
    this.lastTrigger = "none";

    // Live cursor tracker for Echo's Exact-Cursor Portal Ambush & subtle NPC gaze
    this.mouse = {
      x: -999,
      y: -999,
      inWindow: false,
      lastMoveAt: 0,
      anchorX: -999,
      anchorY: -999,
      anchorSince: 0
    };
    this.portalAmbushEl = null;

    this.abortController = null;
    this.xo2Observer = null;
    this.xo2SeenAt = null;
    this.xo2TriggeredForVisit = false;

    this.idleTimer = null;
    this.banterTimer = null;
    this.directorTimer = null;
    this.cursorCheckInterval = null;
    this.isIdle = false;
    this.activeSequenceToken = 0;
    this.hoverDwellTimer = null;
    this.hoverLinkTimer = null;
    this.chaseStageEl = null;

    this.scrollWindowStart = 0;
    this.scrollWindowStartY = 0;
    this.highPriorityPassed = false;

    this.segmenter =
      typeof Intl !== "undefined" && typeof Intl.Segmenter === "function"
        ? new Intl.Segmenter("th", { granularity: "grapheme" })
        : null;

    this.reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    this.hoverCapableQuery = window.matchMedia("(hover: hover)");
  }

  /**
   * Build DOM, preload assets, restore dismissed state, bind triggers, and start autonomous life.
   */
  init() {
    this.toggleBtn = document.getElementById("mascot-toggle");
    this._buildLayer();
    this._preloadAssets();
    this._updateScale();
    this._bindToggle();

    if (this.isDebug) {
      this._buildDebugOverlay();
    }

    this.isDismissed = this._readDismissedFlag();
    if (this.isDismissed) {
      this.layerEl.classList.add("is-hidden");
      this._updateToggleUi(true);
      this._renderDebug();
      return;
    }

    this._updateToggleUi(false);
    this._bindEvents();
    this._startLoop();
    this._resetIdleTimers();
    this._scheduleDirector();
    this._runWelcome();
    this._renderDebug();
  }

  /**
   * Bring an autonomous NPC onto the stage at an optional X coordinate, then auto-retreat later.
   * @param {string} charId
   * @param {object} [opts]
   * @param {number} [opts.x] - Desired center X coordinate in px
   * @param {number} [opts.stayMs] - How long to stay before naturally stepping away
   * @param {boolean} [opts.peekOnly] - Half-peek from bottom edge (used by Echo stalking)
   * @param {boolean} [opts.instantX] - Snap horizontal position before rising
   */
  summon(charId, opts = {}) {
    const char = this.chars[charId];
    if (!char || this.isDismissed) return;
    if (charId === "coolgirl" && this.isCursorHunting) return;
    if ((charId === "demon" || charId === "coolgirl") && this.isChasing) return;

    const w = this.spriteHeight || 148;
    const minX = 14;
    const maxX = Math.max(minX, window.innerWidth - w - 14);
    const isMobile = window.innerWidth < this.config.BP_MOBILE;

    // On mobile, keep stage uncluttered with only 1 active NPC
    if (isMobile) {
      Object.values(this.chars).forEach((other) => {
        if (other.id !== charId && other.isPresent) {
          this.retreat(other.id);
        }
      });
    }

    let targetLeft;
    if (typeof opts.x === "number") {
      targetLeft = Math.min(Math.max(opts.x - w / 2, minX), maxX);
    } else if (isMobile) {
      targetLeft = maxX;
    } else if (char.isPresent && !opts.reposition) {
      targetLeft = char.x;
    } else {
      targetLeft = this._pickNaturalX(char, minX, maxX, w);
    }

    char.x = targetLeft;
    if (opts.instantX || !char.isPresent) {
      char.rootEl.classList.add("is-instant-move");
      char.rootEl.style.setProperty("--npc-x", `${Math.round(targetLeft)}px`);
      void char.rootEl.offsetWidth;
      char.rootEl.classList.remove("is-instant-move");
    } else {
      char.rootEl.style.setProperty("--npc-x", `${Math.round(targetLeft)}px`);
    }

    char.isPresent = true;
    char.rootEl.classList.remove("fx-slide-out");
    if (opts.edgePeek) {
      char.rootEl.classList.remove("is-present", "is-peeking");
      char.rootEl.classList.add("is-edge-peek");
    } else if (opts.peekOnly) {
      char.rootEl.classList.remove("is-present", "is-edge-peek");
      char.rootEl.classList.add("is-peeking");
    } else {
      char.rootEl.classList.remove("is-peeking", "is-edge-peek");
      char.rootEl.classList.add("is-present");
    }

    const stayMs =
      opts.stayMs ??
      this._randInt(
        this.config.NPC_MIN_STAY_MS || 8500,
        this.config.NPC_MAX_STAY_MS || 15000
      );
    this._scheduleRetreat(char, stayMs);
    this._renderDebug();
  }

  /**
   * Gently send an NPC back off-stage to go do their own thing.
   * @param {string} charId
   */
  retreat(charId, opts = {}) {
    const char = this.chars[charId];
    if (!char) return;
    window.clearTimeout(char.retreatTimer);
    this._hideBubble(char);
    char.isPresent = false;
    char.rootEl.classList.remove("is-present", "is-peeking", "is-edge-peek");
    if (!opts.keepLastFrame) {
      this.setState(charId, char.cfg.defaultState);
    }
    this._renderDebug();
  }

  /**
   * Make a character enter (if off-stage) and show a lightweight floating pop-up line.
   * @param {string} charId - "butler" | "demon" | "coolgirl"
   * @param {string} key - Dialogue key (supports dot notation e.g. "tab.unreal")
   * @param {object} [opts]
   * @returns {Promise<boolean>}
   */
  say(charId, key, opts = {}) {
    const char = this.chars[charId];
    if (!char || (this.isDismissed && !opts.force)) {
      return Promise.resolve(false);
    }
    if (!opts.force && charId === "coolgirl" && this.isCursorHunting) {
      return Promise.resolve(false);
    }
    if (charId === "coolgirl" && this.isCursorHunting && opts.priority !== this.PRIORITY.DISMISS) {
      return Promise.resolve(false);
    }
    if ((charId === "demon" || charId === "coolgirl") && this.isChasing && opts.priority !== this.PRIORITY.DISMISS) {
      return Promise.resolve(false);
    }

    const now = Date.now();
    const priority = opts.priority ?? this.PRIORITY.CHATTER;
    const force = Boolean(opts.force);

    let line = opts.text;
    if (!line) {
      line = this._pickDialogue(charId, key);
    }
    if (!line) {
      return Promise.resolve(false);
    }

    if (opts.vars) {
      line = line.replace(/\{(\w+)\}/g, (_m, k) =>
        opts.vars[k] !== undefined ? String(opts.vars[k]) : ""
      );
    }

    if (!force) {
      if (now - this.lastGlobalSpeakAt < this.config.GLOBAL_COOLDOWN_MS) {
        return Promise.resolve(false);
      }
      if (now - char.lastSpokeAt < this.config.CHAR_COOLDOWN_MS) {
        return Promise.resolve(false);
      }
      if (char.isSpeaking && priority <= char.currentPriority) {
        return Promise.resolve(false);
      }
    }

    // Bring NPC onto stage smoothly if they were off doing something else
    const targetSt = opts.state && char.cfg.states[opts.state];
    const isEdgePeek = Boolean(targetSt && targetSt.edgePeek);
    if (!char.isPresent || opts.x !== undefined || opts.peekOnly !== undefined || isEdgePeek) {
      this.summon(charId, {
        x: opts.x,
        peekOnly: opts.peekOnly,
        edgePeek: isEdgePeek,
        stayMs: opts.stayMs
      });
    } else {
      // Extend stay so they don't vanish while speaking
      this._scheduleRetreat(char, opts.stayMs ?? 9500);
    }

    this._stopTyping(char);
    this.lastGlobalSpeakAt = now;
    char.lastSpokeAt = now;
    char.isSpeaking = true;
    char.currentPriority = priority;

    if (opts.state) {
      this.setState(charId, opts.state);
    }

    const graphemes = this._splitGraphemes(line);
    char.bubbleEl.classList.add("is-visible");
    char.textEl.textContent = "";

    const holdMs = opts.holdMs ?? (this.config.BUBBLE_HOLD_MS + graphemes.length * 45);

    if (this._isReducedMotion()) {
      char.textEl.textContent = line;
      char.hideTimer = window.setTimeout(() => this._hideBubble(char), holdMs);
      this._renderDebug();
      return Promise.resolve(true);
    }

    return new Promise((resolve) => {
      const activeSt = char.cfg.states[char.state];
      if (!char.activeFx && !opts.noBounce && !(activeSt && activeSt.edgePeek)) {
        char.spriteEl.classList.add("fx-bounce");
      }

      let idx = 0;
      const step = () => {
        if (this.isPaused) {
          char.typeTimer = window.setTimeout(step, 120);
          return;
        }
        if (idx < graphemes.length) {
          char.textEl.textContent += graphemes[idx];
          idx += 1;
          char.typeTimer = window.setTimeout(step, this.config.TYPE_SPEED_MS);
        } else {
          char.spriteEl.classList.remove("fx-bounce");
          char.hideTimer = window.setTimeout(() => this._hideBubble(char), holdMs);
          this._renderDebug();
          resolve(true);
        }
      };

      char.typeResolve = resolve;
      step();
      this._renderDebug();
    });
  }

  /**
   * Switch a character's sprite animation state.
   * @param {string} charId
   * @param {string} state
   * @param {object} [opts]
   */
  setState(charId, state, opts = {}) {
    const char = this.chars[charId];
    if (!char) return;

    const states = char.cfg.states;
    let targetState = state;
    if (!states[targetState]) {
      const warnKey = `${charId}:${state}`;
      if (!this.warnedStates.has(warnKey)) {
        this.warnedStates.add(warnKey);
        console.warn(`[MascotManager] Unknown state "${state}" for "${charId}". Falling back to "${char.cfg.defaultState}".`);
      }
      targetState = char.cfg.defaultState;
    }

    const st = states[targetState];
    const startIdx = st.frameRange ? st.frameRange[0] - 1 : 0;

    char.state = targetState;
    char.frame = startIdx;
    char.elapsed = 0;
    char.holdElapsed = 0;
    char.holding = false;
    char.onStateComplete = typeof opts.onComplete === "function" ? opts.onComplete : null;

    char.rootEl.classList.toggle("is-edge-peek", Boolean(st.edgePeek) && char.isPresent);
    if (st.edgePeek && char.isPresent) {
      char.rootEl.classList.remove("is-present", "is-peeking");
    }

    char.spriteEl.classList.toggle("is-breathing", Boolean(st.breathe) && !this._isReducedMotion());
    char.spriteEl.classList.remove("fx-shake", "fx-jump");
    const fx = st.fx;
    char.activeFx = fx || null;
    if (fx && !this._isReducedMotion()) {
      char.spriteEl.classList.remove("fx-bounce");
      void char.spriteEl.offsetWidth;
      char.spriteEl.classList.add(`fx-${fx}`);
    }

    this._renderSpriteFrame(char);
    this._renderDebug();
  }

  /**
   * Play a multi-character dialogue sequence.
   * @param {Array<object>} steps
   * @param {object} [opts]
   * @returns {Promise<void>}
   */
  async playSequence(steps, opts = {}) {
    if (!Array.isArray(steps) || !steps.length) return;
    const token = ++this.activeSequenceToken;
    const abortOnActivity = opts.abortOnActivity !== false;
    this._sequenceAbortable = abortOnActivity;

    for (let i = 0; i < steps.length; i += 1) {
      if (token !== this.activeSequenceToken || this.isDismissed) return;
      const step = steps[i];
      await this.say(step.char, step.key || "", {
        state: step.state,
        text: step.text,
        vars: step.vars,
        priority: step.priority ?? this.PRIORITY.IDLE,
        force: step.force ?? true,
        stayMs: step.stayMs ?? 9000
      });
      if (token !== this.activeSequenceToken || this.isDismissed) return;
      if (i < steps.length - 1) {
        await this._wait(750);
      }
    }
  }

  /**
   * Dedicated Echo Portal Cursor Ambush Event:
   * Opens a green portal directly beside the exact mouse cursor (x, y) anywhere on screen,
   * leaps out slowly onto the exact cursor tip, checks catch vs. dodge on impact frame 05,
   * falls back into the floor portal (frames 07-10), and vanishes completely (NO idle pose!).
   * @param {boolean} [force=false]
   * @param {{ x?: number, y?: number }} [coords] - Optional explicit coordinates for testing
   * @returns {Promise<void>}
   */
  async triggerCursorEat(force = false, coords = null) {
    if (this.isDismissed || this.isChasing || this.isCursorHunting) return;
    const now = Date.now();
    if (!force && now - this.lastCursorHuntAt < this.config.CURSOR_HUNT_COOLDOWN_MS) {
      return;
    }

    this.isCursorHunting = true;
    this.lastCursorHuntAt = now;
    this.lastTrigger = "event:echoPortalAmbush";
    this._renderDebug();

    // Hide docked Echo if she happened to be on stage so there aren't two Echos
    const dockedEcho = this.chars.coolgirl;
    if (dockedEcho && dockedEcho.isPresent) {
      this.retreat("coolgirl");
    }

    const isMobile = window.innerWidth < this.config.BP_MOBILE;
    const w = isMobile
      ? (this.config.CURSOR_PORTAL_WIDTH_MOBILE || 132)
      : (this.config.CURSOR_PORTAL_WIDTH_DESKTOP || 172);
    const h = isMobile
      ? (this.config.CURSOR_PORTAL_HEIGHT_MOBILE || 142)
      : (this.config.CURSOR_PORTAL_HEIGHT_DESKTOP || 185);

    const targetX =
      coords && typeof coords.x === "number"
        ? coords.x
        : this.mouse.inWindow && this.mouse.x > 0
          ? this.mouse.x
          : Math.round(window.innerWidth * 0.55);

    const targetY =
      coords && typeof coords.y === "number"
        ? coords.y
        : this.mouse.inWindow && this.mouse.y > 0
          ? this.mouse.y
          : Math.round(window.innerHeight * 0.55);

    // Flip horizontally if cursor is near the left edge so portal opens to the right of cursor
    const flipped = targetX < w * 0.85;
    const biteAnchorX = flipped ? w * 0.28 : w * 0.72;
    const biteAnchorY = h * 0.66;

    const baseLeft = Math.round(targetX - biteAnchorX);
    const baseTop = Math.round(targetY - biteAnchorY);

    // Build portal ambush element locked directly to exact cursor coordinates
    this._cleanupPortalAmbush();
    const wrap = document.createElement("div");
    wrap.className = "mascot-portal";
    wrap.style.width = `${w}px`;
    wrap.style.height = `${h}px`;
    wrap.style.setProperty("--char-color", this.config.characters.coolgirl.color);
    wrap.style.transform = `translate3d(${baseLeft}px, ${baseTop}px, 0)`;

    const bubble = document.createElement("div");
    bubble.className = "mascot__bubble mascot-portal__bubble";
    const nameSpan = document.createElement("span");
    nameSpan.className = "mascot__name";
    nameSpan.textContent = this.config.characters.coolgirl.name;
    const textSpan = document.createElement("span");
    textSpan.className = "mascot__text";
    bubble.appendChild(nameSpan);
    bubble.appendChild(textSpan);

    const img = document.createElement("img");
    img.className = "mascot-portal__img";
    img.alt = "";
    img.src = "./assets/sprites/echo-eat/01.png";
    if (flipped) {
      img.style.transform = "scaleX(-1)";
    }

    wrap.appendChild(bubble);
    wrap.appendChild(img);
    this.layerEl.appendChild(wrap);
    this.portalAmbushEl = wrap;

    // Frame-by-frame cinematic pacing (slowed so every portal + chomp + tumble frame is clear)
    // dx shifts the sprite slightly forward from portal emergence -> chomp impact -> slide
    const dir = flipped ? -1 : 1;
    const timeline = [
      { frame: 1, ms: 280, dx: -18 * dir }, // Vertical green portal opens
      { frame: 2, ms: 260, dx: -12 * dir }, // Echo pokes out aiming at cursor
      { frame: 3, ms: 220, dx: -4 * dir },  // Echo launches wide-mouthed at cursor
      { frame: 4, ms: 210, dx: 0 },         // Mid-air dive onto cursor
      { frame: 5, ms: 540, dx: 0, impact: true }, // SPLAT / CHOMP right on cursor!
      { frame: 6, ms: 460, dx: 8 * dir },   // Sliding splat
      { frame: 7, ms: 300, dx: 8 * dir },   // Floor portal opens beneath Echo
      { frame: 8, ms: 280, dx: 8 * dir },   // Echo tumbles head-first into portal
      { frame: 9, ms: 260, dx: 8 * dir },   // Sinking deeper
      { frame: 10, ms: 260, dx: 8 * dir }   // Portal closes & vanishes
    ];

    for (let i = 0; i < timeline.length; i += 1) {
      if (this.isDismissed || this.isChasing || !this.portalAmbushEl) {
        this._cleanupPortalAmbush();
        this.isCursorHunting = false;
        return;
      }

      const step = timeline[i];
      img.src = `./assets/sprites/echo-eat/${String(step.frame).padStart(2, "0")}.png`;
      wrap.style.transform = `translate3d(${baseLeft + step.dx}px, ${baseTop}px, 0)`;

      // Check catch vs. dodge right at impact frame 05!
      if (step.impact) {
        const dist = this.mouse.inWindow
          ? Math.hypot(this.mouse.x - targetX, this.mouse.y - targetY)
          : 0;
        const caught =
          (force && !this.mouse.inWindow) ||
          dist <= (this.config.CURSOR_HUNT_CATCH_RADIUS_PX || 75);
        this.lastTrigger = caught ? "event:echoChompCatch" : "event:echoChompDodge";
        const line =
          this._pickDialogue("coolgirl", caught ? "eatCursorCatch" : "eatCursorDodge") ||
          "งั่ม!!";
        textSpan.textContent = line;
        bubble.classList.add("is-visible");
        this._renderDebug();
      }

      await this._wait(step.ms);
    }

    // Vanish completely after frame 10 — never stay in idle pose!
    if (this.portalAmbushEl) {
      this.portalAmbushEl.classList.add("is-vanishing");
      await this._wait(220);
      this._cleanupPortalAmbush();
    }

    this.isCursorHunting = false;
    this._renderDebug();
  }

  _cleanupPortalAmbush() {
    if (this.portalAmbushEl) {
      this.portalAmbushEl.remove();
      this.portalAmbushEl = null;
    }
  }

  /**
   * Trigger the slowed, readable Diablo-steals-Echo's-glasses cross-screen chase!
   */
  triggerChase() {
    if (this.isDismissed || this.isChasing || this._isReducedMotion()) return;
    this.isChasing = true;
    this.isCursorHunting = false;
    this.lastTrigger = "event:diabloChaseEcho";
    this._renderDebug();

    const diablo = this.chars.demon;
    const echo = this.chars.coolgirl;
    if (diablo) {
      this._hideBubble(diablo);
      diablo.rootEl.classList.add("is-chasing-hidden");
    }
    if (echo) {
      this._hideBubble(echo);
      echo.rootEl.classList.add("is-chasing-hidden");
    }

    const stage = document.createElement("div");
    stage.className = "mascot-chase";
    this.chaseStageEl = stage;

    const diabloLine = this._pickDialogue("demon", "chaseRun") || "ฮ่า ๆ ๆ! แว่นนี้ข้าขอยืมก่อนนะเอคโค่!";
    const echoLine = this._pickDialogue("coolgirl", "chaseEcho") || "เดี๋ยวสิเดียโบ!! เอาแว่นคืนมานะ!!";

    const diabloRunner = this._createRunnerNode(this.config.characters.demon, diabloLine, "assets/sprites/diablo-run/01.png");
    const echoRunner = this._createRunnerNode(this.config.characters.coolgirl, echoLine, "assets/sprites/echo-chase/01.png");

    stage.appendChild(diabloRunner.el);
    stage.appendChild(echoRunner.el);
    this.layerEl.appendChild(stage);

    const dur = this.config.CHASE_DURATION_MS || 6800;
    const frameMs = this.config.CHASE_FRAME_MS || 145;
    const startX = -190;
    const endX = window.innerWidth + 240;
    const echoLagPx = 230;
    const startedAt = performance.now();

    let dFrame = 0;
    let eFrame = 0;
    let lastFrameSwap = startedAt;

    const stepChase = (now) => {
      if (!this.isChasing || this.isDismissed) {
        this._cleanupChase();
        return;
      }
      const progress = Math.min((now - startedAt) / dur, 1);
      const diabloX = startX + (endX - startX) * progress;
      const echoX = diabloX - echoLagPx;

      diabloRunner.el.style.transform = `translate3d(${diabloX}px, 0, 0)`;
      echoRunner.el.style.transform = `translate3d(${echoX}px, 0, 0)`;

      if (now - lastFrameSwap >= frameMs) {
        lastFrameSwap = now;
        dFrame = (dFrame + 1) % 6;
        eFrame = (eFrame + 1) % 6;
        diabloRunner.img.src = `./assets/sprites/diablo-run/${String(dFrame + 1).padStart(2, "0")}.png`;
        echoRunner.img.src = `./assets/sprites/echo-chase/${String(eFrame + 1).padStart(2, "0")}.png`;
      }

      if (progress < 1) {
        window.requestAnimationFrame(stepChase);
      } else {
        this._cleanupChase();
      }
    };

    window.requestAnimationFrame(stepChase);
  }

  /**
   * Dismiss all mascots ("Recruiter Speedrun Mode") and persist to localStorage.
   */
  async dismiss() {
    if (this.isDismissed || this.isTransitioning) return;
    this.isTransitioning = true;
    this.lastTrigger = "dismiss";
    this._cleanupChase();
    this._cleanupPortalAmbush();
    this._cancelSequence();
    this._clearIdleTimers();
    this._clearDirector();

    if (this.toggleBtn) {
      this.toggleBtn.disabled = true;
      window.setTimeout(() => {
        if (this.toggleBtn) this.toggleBtn.disabled = false;
      }, 1800);
    }

    this._unbindEvents();

    // Let Sebas bow farewell cleanly (plus anyone else already on stage)
    const presentIds = Object.values(this.chars)
      .filter((c) => c.isPresent)
      .map((c) => c.id);
    if (!presentIds.includes("butler")) {
      presentIds.unshift("butler");
    }

    const promises = [];
    for (let i = 0; i < presentIds.length; i += 1) {
      const id = presentIds[i];
      const st = id === "demon" ? "sulk" : id === "butler" ? "bow" : "adjust_glasses";
      promises.push(
        this.say(id, "dismiss", {
          state: st,
          priority: this.PRIORITY.DISMISS,
          force: true,
          stayMs: 5000
        })
      );
      if (i < presentIds.length - 1) {
        await this._wait(350);
      }
    }

    await Promise.all(promises);
    await this._wait(400);

    presentIds.forEach((id, idx) => {
      const char = this.chars[id];
      if (!char) return;
      char.rootEl.style.setProperty("--slide-rot", idx % 2 === 0 ? "6deg" : "-6deg");
      window.setTimeout(() => {
        char.rootEl.classList.add("fx-slide-out");
      }, idx * 140);
    });

    await this._wait(presentIds.length * 140 + 680);

    this._stopLoop();
    Object.values(this.chars).forEach((c) => {
      this.retreat(c.id);
      c.rootEl.classList.remove("fx-slide-out");
    });

    this.layerEl.classList.add("is-hidden");
    this.isDismissed = true;
    this.isTransitioning = false;
    this._writeDismissedFlag(true);
    this._updateToggleUi(true);
    this._renderDebug();
  }

  /**
   * Recall mascots from dismissed mode and resume autonomous NPC life.
   */
  async recall() {
    if (!this.isDismissed || this.isTransitioning) return;
    this.isTransitioning = true;
    this.lastTrigger = "recall";
    this.isDismissed = false;
    this._writeDismissedFlag(false);
    this._updateToggleUi(false);

    this.layerEl.classList.remove("is-hidden");
    this._updateScale();
    this._startLoop();
    this._bindEvents();
    this._resetIdleTimers();
    this._scheduleDirector();

    await this.say("butler", "recall", {
      state: "bow",
      priority: this.PRIORITY.DISMISS,
      force: true,
      stayMs: 9000
    });
    await this._wait(300);
    this.say("coolgirl", "recall", {
      state: "wave",
      priority: this.PRIORITY.DISMISS,
      force: true,
      stayMs: 8000
    });

    this.isTransitioning = false;
    this._renderDebug();
  }

  /**
   * Tear down all timers, animation loops, observers, and event listeners.
   */
  destroy() {
    this._cleanupChase();
    this._cleanupPortalAmbush();
    this._cancelSequence();
    this._clearIdleTimers();
    this._clearDirector();
    this._unbindEvents();
    this._stopLoop();
    Object.values(this.chars).forEach((c) => {
      window.clearTimeout(c.retreatTimer);
      this._stopTyping(c);
    });
    if (this.layerEl) this.layerEl.remove();
    if (this.debugEl) this.debugEl.remove();
  }

  /* ========================================================================
     Autonomous NPC Director & Living Presence Helpers
     ======================================================================== */

  _scheduleDirector() {
    this._clearDirector();
    if (this.isDismissed || this.isPaused) return;

    const delay = this._randInt(
      this.config.DIRECTOR_MIN_GAP_MS || 11000,
      this.config.DIRECTOR_MAX_GAP_MS || 19000
    );

    this.directorTimer = window.setTimeout(() => {
      this._runDirectorBeat();
      this._scheduleDirector();
    }, delay);
  }

  _clearDirector() {
    window.clearTimeout(this.directorTimer);
  }

  _runDirectorBeat() {
    if (this.isDismissed || this.isPaused || this.isChasing || this.isCursorHunting) return;

    const presentCount = Object.values(this.chars).filter((c) => c.isPresent).length;
    // Keep viewport calm: don't crowd screen if someone is already visiting
    if (presentCount >= 1) return;

    const roll = Math.random();
    if (roll < 0.36) {
      // Sebas politely checks in with a slow bow or presentation
      const st = Math.random() < 0.5 ? "bow" : "point";
      this.lastTrigger = `npc:sebas-${st}`;
      this.say("butler", this._hasResume() ? "visitWithResume" : "visit", {
        state: st,
        priority: this.PRIORITY.IDLE,
        force: true,
        stayMs: this._randInt(9000, 13000)
      });
    } else if (roll < 0.72) {
      // Echo pops up somewhere along the bottom edge and waves slowly
      this.lastTrigger = "npc:echo-wave";
      this.say("coolgirl", "visit", {
        state: "wave",
        priority: this.PRIORITY.IDLE,
        force: true,
        stayMs: this._randInt(8500, 12000)
      });
    } else if (roll < 0.9) {
      // Diablo drops in dramatically on the right
      const st = Math.random() < 0.5 ? "dramatic_bow" : "sulk";
      this.lastTrigger = `npc:diablo-${st}`;
      this.say("demon", "visit", {
        state: st,
        priority: this.PRIORITY.IDLE,
        force: true,
        stayMs: this._randInt(8500, 12000)
      });
    } else if (!this._isReducedMotion()) {
      // Spontaneous glasses-stealing chase across the screen!
      this.triggerChase();
    }
  }

  _pickNaturalX(char, minX, maxX, spriteW) {
    const [rMin, rMax] = char.cfg.xRange || [0.1, 0.85];
    const vw = window.innerWidth;
    const lo = Math.max(minX, Math.round(vw * rMin));
    const hi = Math.min(maxX, Math.max(lo, Math.round(vw * rMax - spriteW / 2)));

    // Try a few samples to avoid overlapping any currently present NPC
    for (let attempt = 0; attempt < 6; attempt += 1) {
      const candidate = this._randInt(lo, hi);
      const overlaps = Object.values(this.chars).some(
        (other) => other.id !== char.id && other.isPresent && Math.abs(other.x - candidate) < spriteW + 40
      );
      if (!overlaps) return candidate;
    }
    return Math.min(Math.max(Math.round(vw * (char.cfg.defaultXRatio || 0.5)), minX), maxX);
  }

  _scheduleRetreat(char, delayMs) {
    window.clearTimeout(char.retreatTimer);
    char.retreatTimer = window.setTimeout(() => {
      if (!char.isPresent) return;
      if (char.isSpeaking || (char.id === "coolgirl" && this.isCursorHunting)) {
        this._scheduleRetreat(char, 3500);
        return;
      }
      this.retreat(char.id);
    }, delayMs);
  }

  _updateNpcGaze() {
    if (!this.mouse.inWindow || this.isChasing) return;
    Object.values(this.chars).forEach((char) => {
      if (!char.isPresent) return;
      if (char.id === "coolgirl" && this.isCursorHunting) return;
      const st = char.cfg.states[char.state];
      if (!st || !st.breathe) return;
      const centerX = char.x + (this.spriteHeight || 148) / 2;
      const dx = this.mouse.x - centerX;
      if (Math.abs(dx) > 95) {
        // Default art faces slightly right/front; flip gently when cursor is far left
        char.imgEl.classList.toggle("is-flipped", dx < 0);
      }
    });
  }

  _checkCursorHunt() {
    if (this.isDismissed || this.isPaused || this.isChasing || this.isCursorHunting || this.isWelcoming) return;
    if (!this.mouse.inWindow) return;

    const now = Date.now();
    if (now - this.lastCursorHuntAt < this.config.CURSOR_HUNT_COOLDOWN_MS) return;

    // Avoid spawning right on top of the sticky top navbar or bottom edge
    if (this.mouse.y < 90 || this.mouse.y > window.innerHeight - 40) {
      this.mouse.anchorSince = 0;
      return;
    }

    // Do not interrupt reading/interaction when hovering videos, links, or buttons
    if (typeof document.elementFromPoint === "function") {
      const elUnder = document.elementFromPoint(this.mouse.x, this.mouse.y);
      if (elUnder && elUnder.closest("iframe, video, a, button, .yt-facade, .spotlight-thumb")) {
        this.mouse.anchorSince = 0;
        return;
      }
    }

    if (!this.mouse.anchorSince) {
      this.mouse.anchorX = this.mouse.x;
      this.mouse.anchorY = this.mouse.y;
      this.mouse.anchorSince = now;
      return;
    }

    const dwell = now - this.mouse.anchorSince;
    // Trigger once cursor has lingered calmly in one spot for >= CURSOR_HUNT_DWELL_MS (7s)
    if (dwell >= (this.config.CURSOR_HUNT_DWELL_MS || 7000)) {
      this.mouse.anchorSince = 0;
      this.triggerCursorEat(false);
    }
  }

  /* ========================================================================
     Internal Setup, Frame Preloading & Rendering
     ======================================================================== */

  _buildLayer() {
    let layer = document.getElementById("mascot-layer");
    if (!layer) {
      layer = document.createElement("div");
      layer.id = "mascot-layer";
      layer.setAttribute("aria-hidden", "true");
      document.body.appendChild(layer);
    }
    layer.innerHTML = "";
    this.layerEl = layer;

    Object.entries(this.config.characters).forEach(([id, cfg]) => {
      const rootEl = document.createElement("div");
      rootEl.className = `mascot mascot--slot-${cfg.slot}`;
      rootEl.dataset.char = id;
      rootEl.style.setProperty("--char-color", cfg.color);

      // Lightweight floating pop-up bubble (no chunky UI frame)
      const bubbleEl = document.createElement("div");
      bubbleEl.className = "mascot__bubble";

      const nameEl = document.createElement("span");
      nameEl.className = "mascot__name";
      nameEl.textContent = cfg.name;

      const textSpan = document.createElement("span");
      textSpan.className = "mascot__text";

      bubbleEl.appendChild(nameEl);
      bubbleEl.appendChild(textSpan);

      const spriteEl = document.createElement("div");
      spriteEl.className = "mascot__sprite";

      const imgEl = document.createElement("img");
      imgEl.className = "mascot__img";
      imgEl.alt = "";
      imgEl.decoding = "async";
      spriteEl.appendChild(imgEl);

      rootEl.appendChild(bubbleEl);
      rootEl.appendChild(spriteEl);
      layer.appendChild(rootEl);

      const defaultSt = cfg.states[cfg.defaultState];
      const startFrame = defaultSt && defaultSt.frameRange ? defaultSt.frameRange[0] - 1 : 0;

      this.chars[id] = {
        id,
        cfg,
        rootEl,
        bubbleEl,
        textEl: textSpan,
        spriteEl,
        imgEl,
        mode: "pending",
        isPresent: false,
        x: 24,
        retreatTimer: null,
        sheetLoaded: false,
        naturalWidth: 0,
        naturalHeight: 0,
        state: cfg.defaultState,
        frame: startFrame,
        elapsed: 0,
        holding: false,
        holdElapsed: 0,
        onStateComplete: null,
        activeFx: null,
        isSpeaking: false,
        currentPriority: 0,
        lastSpokeAt: 0,
        typeTimer: null,
        hideTimer: null,
        typeResolve: null
      };
    });
  }

  _preloadAssets() {
    Object.values(this.chars).forEach((char) => {
      const states = Object.values(char.cfg.states || {});
      const hasFramesDir = states.some((s) => Boolean(s.framesDir));

      if (hasFramesDir) {
        const urls = new Set();
        states.forEach((s) => {
          if (!s.framesDir) return;
          const start = s.frameRange ? s.frameRange[0] : 1;
          const end = s.frameRange ? s.frameRange[1] : (s.frames || 1);
          for (let i = start; i <= end; i += 1) {
            urls.add(this._toRelative(`${s.framesDir}/${String(i).padStart(2, "0")}.png`));
          }
        });

        let loadedAny = false;
        let pending = 0;

        urls.forEach((url) => {
          if (this.frameCache.has(url)) {
            loadedAny = true;
            return;
          }
          pending += 1;
          const img = new Image();
          img.onload = () => {
            this.frameCache.set(url, img);
            loadedAny = true;
            if (char.mode !== "sequence") {
              char.mode = "sequence";
              char.rootEl.classList.remove("mascot--placeholder");
              this._applySpriteSize(char);
              this._renderSpriteFrame(char);
            }
          };
          img.onerror = () => {
            pending -= 1;
            if (pending <= 0 && !loadedAny && char.mode === "pending") {
              this._enablePlaceholder(char);
            }
          };
          img.src = url;
        });

        char.mode = "sequence";
        this._applySpriteSize(char);
        this._renderSpriteFrame(char);
      } else {
        this._enablePlaceholder(char);
      }
    });
  }

  _enablePlaceholder(char) {
    char.mode = "placeholder";
    char.rootEl.classList.add("mascot--placeholder");
    const initial = char.cfg.initial || char.id.charAt(0).toUpperCase();
    char.spriteEl.innerHTML =
      `<span class="mascot__placeholder-initial">${initial}</span>` +
      `<span class="mascot__placeholder-state">${char.state}</span>`;
    this._applySpriteSize(char);
  }

  _getCurrentSpriteHeight() {
    const w = window.innerWidth;
    if (w < this.config.BP_MOBILE) return this.config.SPRITE_HEIGHT_MOBILE || 100;
    if (w < this.config.BP_TABLET) return this.config.SPRITE_HEIGHT_TABLET || 118;
    return this.config.SPRITE_HEIGHT_DESKTOP || 148;
  }

  _updateScale() {
    this.spriteHeight = this._getCurrentSpriteHeight();
    const maxX = Math.max(14, window.innerWidth - this.spriteHeight - 14);
    Object.values(this.chars).forEach((char) => {
      this._applySpriteSize(char);
      if (char.isPresent && char.x > maxX) {
        char.x = maxX;
        char.rootEl.style.setProperty("--npc-x", `${Math.round(char.x)}px`);
      }
      this._renderSpriteFrame(char);
    });
  }

  _applySpriteSize(char) {
    const h = this.spriteHeight || 148;
    char.spriteEl.style.width = `${h}px`;
    char.spriteEl.style.height = `${h}px`;
  }

  _renderSpriteFrame(char) {
    const st = char.cfg.states[char.state] || char.cfg.states[char.cfg.defaultState];
    if (!st) return;

    if (char.mode === "sequence" && st.framesDir) {
      const frameNum = String(char.frame + 1).padStart(2, "0");
      const url = this._toRelative(`${st.framesDir}/${frameNum}.png`);
      if (char.imgEl && char.imgEl.getAttribute("src") !== url) {
        char.imgEl.src = url;
      }
      return;
    }

    const stateLabel = char.spriteEl.querySelector(".mascot__placeholder-state");
    if (stateLabel) stateLabel.textContent = char.state;
  }

  _startLoop() {
    if (this.rafId !== null) return;
    this.lastRafTime = performance.now();
    const tick = (now) => {
      this.rafId = window.requestAnimationFrame(tick);
      if (this.isPaused) {
        this.lastRafTime = now;
        return;
      }
      const dt = Math.min(now - this.lastRafTime, 250);
      this.lastRafTime = now;
      this._stepAnimations(dt);
    };
    this.rafId = window.requestAnimationFrame(tick);
  }

  _stopLoop() {
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  _stepAnimations(dt) {
    Object.values(this.chars).forEach((char) => {
      if (!char.isPresent) return;
      const st = char.cfg.states[char.state];
      if (!st) return;

      if (char.holding) {
        char.holdElapsed += dt;
        if (char.holdElapsed >= (st.hold || 0)) {
          const cb = char.onStateComplete;
          if (st.retreatAfter) {
            this.retreat(char.id, { keepLastFrame: true });
          } else {
            this.setState(char.id, char.cfg.defaultState);
          }
          if (cb) cb();
        }
        return;
      }

      const frameDuration = 1000 / (st.fps || 5);
      char.elapsed += dt;
      if (char.elapsed < frameDuration) return;

      char.elapsed %= frameDuration;
      const minF = st.frameRange ? st.frameRange[0] - 1 : 0;
      const maxF = st.frameRange ? st.frameRange[1] : st.frames;
      const nextFrame = char.frame + 1;

      if (nextFrame < maxF) {
        char.frame = nextFrame;
        this._renderSpriteFrame(char);
      } else if (st.loop) {
        char.frame = minF;
        this._renderSpriteFrame(char);
      } else if (st.hold) {
        char.holding = true;
        char.holdElapsed = 0;
      } else {
        const cb = char.onStateComplete;
        if (st.retreatAfter) {
          this.retreat(char.id, { keepLastFrame: true });
        } else {
          this.setState(char.id, char.cfg.defaultState);
        }
        if (cb) cb();
      }
    });
  }

  _createRunnerNode(cfg, line, initialSrc) {
    const el = document.createElement("div");
    el.className = "mascot-runner";
    el.style.setProperty("--char-color", cfg.color);

    const bubble = document.createElement("div");
    bubble.className = "mascot__bubble is-visible";
    bubble.innerHTML =
      `<span class="mascot__name">${cfg.name}</span>` +
      `<span class="mascot__text">${line}</span>`;

    const spriteWrap = document.createElement("div");
    spriteWrap.className = "mascot__sprite";
    const h = this.spriteHeight || 148;
    spriteWrap.style.width = `${h}px`;
    spriteWrap.style.height = `${h}px`;

    const img = document.createElement("img");
    img.className = "mascot__img";
    img.alt = "";
    img.src = this._toRelative(initialSrc);
    spriteWrap.appendChild(img);

    el.appendChild(bubble);
    el.appendChild(spriteWrap);
    return { el, img };
  }

  _cleanupChase() {
    this.isChasing = false;
    if (this.chaseStageEl) {
      this.chaseStageEl.remove();
      this.chaseStageEl = null;
    }
    if (this.chars.demon) {
      this.chars.demon.rootEl.classList.remove("is-chasing-hidden");
      this.retreat("demon");
    }
    if (this.chars.coolgirl) {
      this.chars.coolgirl.rootEl.classList.remove("is-chasing-hidden");
      this.retreat("coolgirl");
    }
    this._renderDebug();
  }

  /* ========================================================================
     Triggers & Event Listeners
     ======================================================================== */

  _bindToggle() {
    if (!this.toggleBtn) return;
    this.toggleBtn.addEventListener("click", () => {
      if (this.isDismissed) {
        this.recall();
      } else {
        this.dismiss();
      }
    });
  }

  _updateToggleUi(dismissed) {
    if (!this.toggleBtn) return;
    this.toggleBtn.setAttribute("aria-pressed", dismissed ? "true" : "false");
    const labelEl = this.toggleBtn.querySelector(".mascot-toggle__label");
    if (labelEl) {
      labelEl.textContent = dismissed ? "โหมดโฟกัส" : "โหมดครึกครื้น";
    }
    const subEl = this.toggleBtn.querySelector(".mascot-toggle__sub");
    if (subEl) {
      subEl.textContent = dismissed ? "คลิกเพื่อเข้าโหมดครึกครื้น" : "คลิกเพื่อเข้าโหมดโฟกัส";
    }
  }

  _bindEvents() {
    this._unbindEvents();
    this.abortController = new AbortController();
    const { signal } = this.abortController;

    window.addEventListener("resize", () => this._updateScale(), { signal });

    document.addEventListener(
      "visibilitychange",
      () => {
        this.isPaused = document.hidden;
        if (this.isPaused) {
          this._clearIdleTimers();
          this._clearDirector();
        } else {
          this._resetIdleTimers();
          this._scheduleDirector();
        }
      },
      { signal }
    );

    window.addEventListener(
      "route:change",
      (e) => {
        const detail = e.detail || {};
        const route = detail.route;
        this.lastTrigger = `route:${route}`;
        this._setupXo2Observer();
        this._handleRouteChange(route, detail);
      },
      { signal }
    );

    window.addEventListener(
      "projects:filter",
      (e) => {
        const category = e.detail && e.detail.category;
        if (!category) return;
        this.lastTrigger = `filter:${category}`;
        this._triggerCategoryLine(category);
      },
      { signal }
    );

    this.scrollWindowStart = performance.now();
    this.scrollWindowStartY = window.scrollY;
    window.addEventListener("scroll", () => this._handleScroll(), {
      passive: true,
      signal
    });

    window.addEventListener(
      "video:play",
      (e) => {
        this.lastTrigger = "video:play";
        this._triggerVideoReaction(e.detail?.projectId);
      },
      { signal }
    );

    document.addEventListener(
      "click",
      (e) => {
        const link = e.target.closest(".project-card a, .spotlight-card a[target='_blank'], .pinned-card a[target='_blank']");
        if (link) {
          this.lastTrigger = "project:link";
          const card = link.closest("[data-project-id]");
          this._triggerVideoReaction(card ? card.dataset.projectId : null);
        }
      },
      { signal }
    );

    if (this.hoverCapableQuery.matches) {
      const cardSelector = ".project-card, .spotlight-card, .pinned-card, .catalog-card, .teaser-card";
      document.addEventListener(
        "mouseover",
        (e) => {
          const hoverTarget = e.target.closest("[data-mascot-hover]");
          if (hoverTarget && !hoverTarget.contains(e.relatedTarget)) {
            this._scheduleHoverLink(hoverTarget.dataset.mascotHover);
          }

          const card = e.target.closest(cardSelector);
          if (card && !card.contains(e.relatedTarget)) {
            this._scheduleCardDwell(card);
          }
        },
        { signal }
      );

      document.addEventListener(
        "mouseout",
        (e) => {
          const hoverTarget = e.target.closest("[data-mascot-hover]");
          if (hoverTarget && !hoverTarget.contains(e.relatedTarget)) {
            window.clearTimeout(this.hoverLinkTimer);
          }

          const card = e.target.closest(cardSelector);
          if (card && !card.contains(e.relatedTarget)) {
            window.clearTimeout(this.hoverDwellTimer);
          }
        },
        { signal }
      );

      // Continuous mouse tracking for Echo Portal Ambush & subtle NPC gaze
      window.addEventListener(
        "pointermove",
        (e) => {
          const now = Date.now();
          const movedDist = Math.hypot(
            e.clientX - this.mouse.anchorX,
            e.clientY - this.mouse.anchorY
          );
          if (movedDist > (this.config.CURSOR_HUNT_STILL_RADIUS_PX || 36)) {
            this.mouse.anchorX = e.clientX;
            this.mouse.anchorY = e.clientY;
            this.mouse.anchorSince = now;
          }
          this.mouse.x = e.clientX;
          this.mouse.y = e.clientY;
          this.mouse.inWindow = true;
          this.mouse.lastMoveAt = now;
          this._updateNpcGaze();
        },
        { passive: true, signal }
      );

      document.addEventListener(
        "mouseleave",
        () => {
          this.mouse.inWindow = false;
          this.mouse.anchorSince = 0;
        },
        { signal }
      );

      this.cursorCheckInterval = window.setInterval(() => this._checkCursorHunt(), 250);
    }

    const activityEvents = ["pointermove", "scroll", "keydown", "touchstart"];
    activityEvents.forEach((evt) => {
      window.addEventListener(evt, () => this._onUserActivity(), {
        passive: true,
        signal
      });
    });

    this._setupXo2Observer();
  }

  _unbindEvents() {
    if (this.abortController) {
      this.abortController.abort();
      this.abortController = null;
    }
    if (this.xo2Observer) {
      this.xo2Observer.disconnect();
      this.xo2Observer = null;
    }
    window.clearInterval(this.cursorCheckInterval);
    this.cursorCheckInterval = null;
    window.clearTimeout(this.hoverDwellTimer);
    window.clearTimeout(this.hoverLinkTimer);
  }

  _runWelcome() {
    const welcomedKey = "mascots-welcomed";
    const alreadyWelcomed = this._readSessionFlag(welcomedKey);

    window.setTimeout(() => {
      if (this.isDismissed) return;
      this.lastTrigger = "welcome";

      if (!alreadyWelcomed) {
        this._writeSessionFlag(welcomedKey, "1");
        this.isWelcoming = true;
        // Natural staggered welcome: Sebas steps in & bows slowly, then Echo peeks up to wave!
        this.playSequence(
          [
            { char: "butler", state: "bow", key: "welcome", priority: this.PRIORITY.CHATTER, force: true, stayMs: 11000 },
            { char: "coolgirl", state: "wave", key: "welcome", priority: this.PRIORITY.CHATTER, force: true, stayMs: 9500 }
          ],
          { abortOnActivity: false }
        ).finally(() => {
          this.isWelcoming = false;
        });
      } else {
        const pool = [
          { char: "butler", state: "bow" },
          { char: "coolgirl", state: "wave" },
          { char: "demon", state: "dramatic_bow" }
        ];
        const pick = pool[Math.floor(Math.random() * pool.length)];
        this.say(pick.char, "welcome", {
          state: pick.state,
          priority: this.PRIORITY.CHATTER,
          force: true,
          stayMs: 9000
        });
      }
    }, 900);
  }

  _triggerCategoryLine(category) {
    const key = `tab.${category}`;
    const opts = { priority: this.PRIORITY.CHATTER, vars: { tab: category }, stayMs: 9500 };

    if (category === "unity") {
      const choices = [
        { char: "butler", state: "point" },
        { char: "demon", state: "hype" },
        { char: "coolgirl", state: "cheer" }
      ];
      const pick = choices[Math.floor(Math.random() * choices.length)];
      this.say(pick.char, key, { ...opts, state: pick.state });
    } else if (category === "unreal") {
      const choices = [
        { char: "demon", state: "hype" },
        { char: "butler", state: "point" },
        { char: "coolgirl", state: "cheer" }
      ];
      const pick = choices[Math.floor(Math.random() * choices.length)];
      this.say(pick.char, key, { ...opts, state: pick.state });
    } else if (category === "minecraft") {
      this.say("coolgirl", key, { ...opts, state: "point" });
    } else {
      this.say("butler", key, { ...opts, state: "point" });
    }
  }

  _handleRouteChange(route, detail = {}) {
    const key = `tab.${route}`;
    const opts = { priority: this.PRIORITY.CHATTER, vars: { tab: route }, stayMs: 9500 };

    if (route === "home") {
      const choices = [
        { char: "butler", state: "bow" },
        { char: "demon", state: "present" },
        { char: "coolgirl", state: "wave" }
      ];
      const pick = choices[Math.floor(Math.random() * choices.length)];
      this.say(pick.char, key, { ...opts, state: pick.state });
    } else if (route === "projects") {
      const choices = [
        { char: "butler", state: "point" },
        { char: "demon", state: "present" },
        { char: "coolgirl", state: "cheer" }
      ];
      const pick = choices[Math.floor(Math.random() * choices.length)];
      this.say(pick.char, key, { ...opts, state: pick.state });
    } else if (route === "project-detail") {
      if (detail && detail.category) {
        this._triggerCategoryLine(detail.category);
      }
    } else if (route === "unreal" || route === "minecraft" || route === "unity") {
      this._triggerCategoryLine(route);
    } else if (route === "about") {
      const hasResume = this._hasResume();
      const choices = [
        { char: "butler", state: "bow", key: "tab.about" },
        { char: "demon", state: "present", key: hasResume ? "tab.aboutWithResume" : "tab.about" },
        { char: "coolgirl", state: "adjust_glasses", key: "tab.about" }
      ];
      const pick = choices[Math.floor(Math.random() * choices.length)];
      this.say(pick.char, pick.key, { ...opts, state: pick.state });
    }
  }

  _handleScroll() {
    const now = performance.now();
    const highCards = document.querySelectorAll('.route-section:not([hidden]) [data-priority="high"]');
    const vh = window.innerHeight;

    highCards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      if (rect.top < vh && rect.bottom > 0) {
        this.highPriorityPassed = true;
      }
    });

    const elapsed = now - this.scrollWindowStart;
    if (elapsed < 150) return;

    const dist = Math.abs(window.scrollY - this.scrollWindowStartY);
    const velocity = dist / elapsed;

    const triggered =
      velocity > this.config.FAST_SCROLL_PX_PER_MS &&
      this.highPriorityPassed &&
      Date.now() - this.lastFastScrollAt >= 20000;

    this.scrollWindowStart = now;
    this.scrollWindowStartY = window.scrollY;
    this.highPriorityPassed = false;

    if (triggered) {
      this.lastFastScrollAt = Date.now();
      this.lastTrigger = "fastScroll";
      if (Math.random() < 0.3) {
        this.say("coolgirl", "fastScroll", {
          state: "adjust_glasses",
          priority: this.PRIORITY.ALERT,
          stayMs: 8000
        });
      } else {
        const state = this.fastScrollButlerAlt ? "facepalm" : "angry";
        this.fastScrollButlerAlt = !this.fastScrollButlerAlt;
        this.say("butler", "fastScroll", {
          state,
          priority: this.PRIORITY.ALERT,
          stayMs: 8500
        });
      }
    }
  }

  _setupXo2Observer() {
    if (this.xo2Observer) {
      this.xo2Observer.disconnect();
      this.xo2Observer = null;
    }
    this.xo2SeenAt = null;
    this.xo2TriggeredForVisit = false;

    const xo2 =
      document.querySelector('.route-section:not([hidden]) [data-project-id="xo2"]') ||
      document.getElementById("project-xo2");
    if (!xo2 || typeof IntersectionObserver !== "function") return;

    this.xo2Observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            if (this.xo2SeenAt === null) {
              this.xo2SeenAt = performance.now();
            }
          } else if (this.xo2SeenAt !== null && !this.xo2TriggeredForVisit) {
            const viewDuration = performance.now() - this.xo2SeenAt;
            this.xo2SeenAt = null;
            if (viewDuration < this.config.XO2_MIN_VIEW_MS) {
              this.xo2TriggeredForVisit = true;
              this.lastTrigger = "xo2Leave";
              this.say("demon", "xo2Leave", {
                state: "panic",
                priority: this.PRIORITY.ALERT,
                stayMs: 8500
              });
            }
          }
        });
      },
      { threshold: [0, 0.5] }
    );

    this.xo2Observer.observe(xo2);
  }

  _scheduleHoverLink(type) {
    window.clearTimeout(this.hoverLinkTimer);
    this.hoverLinkTimer = window.setTimeout(() => {
      const key = type === "resume" ? "hoverResume" : type === "github" ? "hoverGithub" : null;
      if (!key) return;
      this.lastTrigger = key;
      this.say("coolgirl", key, {
        state: "adjust_glasses",
        priority: this.PRIORITY.REACTION,
        stayMs: 8000
      });
    }, 450);
  }

  _hasResume() {
    const resume = window.PORTFOLIO_DATA?.profile?.resume;
    if (typeof resume !== "string") return false;
    const trimmed = resume.trim();
    return Boolean(trimmed) && !trimmed.toUpperCase().startsWith("TODO");
  }

  _isSoloProject(projectId) {
    if (!projectId) return false;
    const projects = window.PORTFOLIO_DATA?.projects;
    if (!Array.isArray(projects)) return false;
    const proj = projects.find(
      (p) => String(p.id).toLowerCase() === String(projectId).toLowerCase()
    );
    if (!proj || !proj.teamSize) return false;
    const team = String(proj.teamSize).trim();
    if (/กลุ่ม|ทีม|\+/.test(team)) return false;
    return /^1(?:\s*คน)?$/i.test(team) || /solo|ทำคนเดียว/i.test(team);
  }

  _scheduleCardDwell(card) {
    window.clearTimeout(this.hoverDwellTimer);
    const projectTitle = card.dataset.projectTitle || "";
    const projectId = card.dataset.projectId || "";
    this.hoverDwellTimer = window.setTimeout(() => {
      this.lastTrigger = "hoverCard";
      const useButler = Math.random() < 0.55;
      const key =
        useButler && this._isSoloProject(projectId) ? "hoverCardSolo" : "hoverCard";
      this.say(useButler ? "butler" : "demon", key, {
        state: useButler ? "point" : "present",
        priority: this.PRIORITY.REACTION,
        vars: { project: projectTitle },
        stayMs: 9000
      });
    }, this.config.CARD_HOVER_DWELL_MS);
  }

  _triggerVideoReaction(projectId = null) {
    if (Math.random() < 0.35) {
      const isXo2 = String(projectId || "").toLowerCase() === "xo2";
      this.say("demon", isXo2 ? "videoPlayXo2" : "videoPlay", {
        state: "hype",
        priority: this.PRIORITY.REACTION,
        stayMs: 8500
      });
    } else {
      this.say("coolgirl", "videoPlay", {
        state: "cheer",
        priority: this.PRIORITY.REACTION,
        stayMs: 8500
      });
    }
  }

  _onUserActivity() {
    if (this._sequenceAbortable) {
      this._cancelSequence();
    }
    if (this.isIdle) {
      this.isIdle = false;
      this.lastTrigger = "returnFromIdle";
      this.say("coolgirl", "returnFromIdle", {
        state: "wave",
        priority: this.PRIORITY.IDLE,
        stayMs: 7500
      });
    }
    this._resetIdleTimers();
  }

  _resetIdleTimers() {
    this._clearIdleTimers();
    if (this.isDismissed || this.isPaused) return;

    this.idleTimer = window.setTimeout(() => {
      if (this.isDismissed || this.isPaused || this.isChasing || this.isCursorHunting) return;
      this.isIdle = true;
      this.lastTrigger = "idle";
      this.say("coolgirl", "idle", {
        state: "sit_idle",
        priority: this.PRIORITY.IDLE,
        stayMs: 9000
      });
    }, this.config.IDLE_TIMEOUT_MS);

    this.banterTimer = window.setTimeout(() => {
      if (this.isDismissed || this.isPaused || this.isChasing || this.isCursorHunting) return;
      if (!this._isReducedMotion() && Math.random() < 0.5) {
        this.triggerChase();
        return;
      }
      const list = this.dialogues.banter;
      if (!list || !list.length) return;
      const pick = list[Math.floor(Math.random() * list.length)];
      this.lastTrigger = "banter";
      this.playSequence(pick, { abortOnActivity: true });
    }, this.config.BANTER_TIMEOUT_MS);
  }

  _clearIdleTimers() {
    window.clearTimeout(this.idleTimer);
    window.clearTimeout(this.banterTimer);
  }

  _cancelSequence() {
    this.activeSequenceToken += 1;
    this._sequenceAbortable = false;
  }

  /* ========================================================================
     Dialogue, Typing & Utilities
     ======================================================================== */

  _pickDialogue(charId, key) {
    if (!key) return null;
    const root = this.dialogues[charId];
    if (!root) return null;

    const parts = key.split(".");
    let node = root;
    for (const part of parts) {
      if (node && Object.prototype.hasOwnProperty.call(node, part)) {
        node = node[part];
      } else {
        return null;
      }
    }

    if (typeof node === "string") return node;
    if (!Array.isArray(node) || !node.length) return null;
    if (node.length === 1) return node[0];

    const bagKey = `${charId}:${key}`;
    let bag = this.bags.get(bagKey);
    if (!bag || !bag.length) {
      bag = node.slice();
      for (let i = bag.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [bag[i], bag[j]] = [bag[j], bag[i]];
      }
      this.bags.set(bagKey, bag);
    }
    return bag.pop();
  }

  _splitGraphemes(text) {
    if (this.segmenter) {
      return Array.from(this.segmenter.segment(text), (s) => s.segment);
    }
    return Array.from(text);
  }

  _stopTyping(char) {
    window.clearTimeout(char.typeTimer);
    window.clearTimeout(char.hideTimer);
    char.spriteEl.classList.remove("fx-bounce");
    if (char.typeResolve) {
      const resolve = char.typeResolve;
      char.typeResolve = null;
      resolve(false);
    }
  }

  _hideBubble(char) {
    this._stopTyping(char);
    char.bubbleEl.classList.remove("is-visible");
    char.isSpeaking = false;
    char.currentPriority = 0;
    this._renderDebug();
  }

  _randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  _isReducedMotion() {
    return this.reducedMotionQuery && this.reducedMotionQuery.matches;
  }

  _toRelative(path) {
    if (!path) return "";
    if (/^(https?:)?\/\//i.test(path) || path.startsWith("./")) return path;
    return `./${path.replace(/^\/+/, "")}`;
  }

  _wait(ms) {
    return new Promise((resolve) => window.setTimeout(resolve, ms));
  }

  _readDismissedFlag() {
    try {
      return window.localStorage.getItem(this.config.STORAGE_KEY) === "1";
    } catch (_err) {
      return false;
    }
  }

  _writeDismissedFlag(dismissed) {
    try {
      if (dismissed) {
        window.localStorage.setItem(this.config.STORAGE_KEY, "1");
      } else {
        window.localStorage.removeItem(this.config.STORAGE_KEY);
      }
    } catch (_err) {
      // Ignore storage errors in restricted environments.
    }
  }

  _readSessionFlag(key) {
    try {
      return window.sessionStorage.getItem(key) === "1";
    } catch (_err) {
      return false;
    }
  }

  _writeSessionFlag(key, val) {
    try {
      window.sessionStorage.setItem(key, val);
    } catch (_err) {
      // Ignore storage errors in restricted environments.
    }
  }

  _buildDebugOverlay() {
    const el = document.createElement("aside");
    el.className = "mascot-debug";
    el.setAttribute("aria-label", "Mascot Debug Overlay");
    document.body.appendChild(el);
    this.debugEl = el;
    window.setInterval(() => this._renderDebug(), 400);
  }

  _renderDebug() {
    if (!this.debugEl) return;
    const now = Date.now();
    const huntCd = Math.max(0, this.config.CURSOR_HUNT_COOLDOWN_MS - (now - this.lastCursorHuntAt));
    const rows = Object.values(this.chars)
      .map((c) => {
        const stage = c.isPresent ? `on@${Math.round(c.x)}px` : "off-stage";
        return (
          `<div class="mascot-debug__row">` +
          `<span>${c.id} [${c.state}]</span>` +
          `<span>${stage}</span>` +
          `</div>`
        );
      })
      .join("");

    this.debugEl.innerHTML =
      `<div class="mascot-debug__title">NPC DIRECTOR DEBUG</div>` +
      `<div>trigger: ${this.lastTrigger}</div>` +
      `<div>huntCd: ${Math.ceil(huntCd / 1000)}s | hunting: ${this.isCursorHunting}</div>` +
      rows;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (window.MASCOT_CONFIG && window.MASCOT_DIALOGUES) {
    window.mascots = new MascotManager(window.MASCOT_CONFIG, window.MASCOT_DIALOGUES);
    window.mascots.init();
  }
});
