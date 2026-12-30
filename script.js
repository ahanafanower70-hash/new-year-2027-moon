/* ============================================================
   Happy New Year 2027, Moon — Cute Cartoon Interactive App
   1) Cute cat couple YES/NO -> Password ("2024")
   2) Cupid Bow & Arrow Heart Pop -> New Year 2027 Wish
   3) Penguin Duo Hub -> Letter, 10-Photo Gallery, Promise
   4) Working Darkhaast YouTube embed (Full Song + Lyrics tab)
   ============================================================ */

(() => {
  "use strict";

  const EXACT_PASSWORD = "2024";

  // 15 Real Memories (assets/pic1.jpg ... assets/pic15.jpg) with poetic romantic captions
  const MEMORIES = [
    {
      src: "assets/pic1.jpg",
      caption: "সবুজ ছায়ার নিচে তোমার পাশে দাঁড়িয়ে থাকলে মনে হয়, পুরো পৃথিবী আমার হাতের মুঠোয়।",
      sub: "Under the shade of endless peace",
      focus: "center 72%",
      tilt: "-2deg",
      tapeTilt: "-3deg",
      small: false,
    },
    {
      src: "assets/pic2.jpg",
      caption: "সোনালি রোদ গায়ে মেখে তোমার ওই নরম আলিঙ্গন — এটাই আমার সারা জীবনের সবচেয়ে নিরাপদ ঘর।",
      sub: "Wrapped in golden hour & you",
      focus: "center 38%",
      tilt: "1.8deg",
      tapeTilt: "2.5deg",
      small: false,
    },
    {
      src: "assets/pic3.jpg",
      caption: "যেখানে আমাদের ছায়াও একে অপরের হাত ছাড়ে না, সেখানে আমি কীভাবে তোমায় ছাড়া থাকবো?",
      sub: "Two shadows, forever intertwined",
      focus: "center 55%",
      tilt: "-1.4deg",
      tapeTilt: "1.5deg",
      small: false,
    },
    {
      src: "assets/pic4.jpg",
      caption: "তোমার ওই লাজুক মিষ্টি হাসিটা দেখলে আজও প্রথম দিনের মতোই হৃদয়টা ধুকপুক করে ওঠে।",
      sub: "That shy smile that stole my heart",
      focus: "center 35%",
      tilt: "2.2deg",
      tapeTilt: "-2deg",
      small: true,
    },
    {
      src: "assets/pic5.jpg",
      caption: "সেই দিনের মতোই আজও তোমার চোখে তাকালে সময় থেমে যায়, শুধু তুমিই থাকো সামনে।",
      sub: "When time stood still for us",
      focus: "center 76%",
      tilt: "-2deg",
      tapeTilt: "3deg",
      small: false,
    },
    {
      src: "assets/pic6.jpg",
      caption: "সাদাকালো ফ্রেমেও তোমার ভালোবাসা আমার জীবনকে হাজারো রঙে রাঙিয়ে রাখে, জান।",
      sub: "Black & white, yet full of color",
      focus: "center 58%",
      tilt: "1.5deg",
      tapeTilt: "-3.5deg",
      small: true,
    },
    {
      src: "assets/pic7.jpg",
      caption: "তোমার ওই মায়াবী চোখের দিকে তাকালেই আমি আমার সব ক্লান্তি আর কষ্ট ভুলে যাই।",
      sub: "Your eyes are my favorite home",
      focus: "center 40%",
      tilt: "-1.8deg",
      tapeTilt: "2deg",
      small: false,
    },
    {
      src: "assets/pic8.jpg",
      caption: "আমার কাঁধে তোমার মাথা রেখে তাকানো — এর চেয়ে সুন্দর দৃশ্য এই পৃথিবীতে আর নেই।",
      sub: "Quiet love on a sunny afternoon",
      focus: "center 36%",
      tilt: "2.1deg",
      tapeTilt: "-1.5deg",
      small: false,
    },
    {
      src: "assets/pic9.jpg",
      caption: "বৃষ্টিভেজা শহরে রিকশায় তোমার পাশে বসে পথ চলাই আমার সবচেয়ে প্রিয় স্বপ্নপূরণ।",
      sub: "Rainy streets & your warm hand",
      focus: "center 40%",
      tilt: "-2.1deg",
      tapeTilt: "2.8deg",
      small: false,
    },
    {
      src: "assets/pic10.jpg",
      caption: "এই হাতটা যেমন শক্ত করে ধরে আছি, সারা জীবন এভাবেই তোমায় আগলে রাখবো।",
      sub: "Holding on through every season",
      focus: "center 44%",
      tilt: "1.4deg",
      tapeTilt: "-2.2deg",
      small: false,
    },
    {
      src: "assets/pic11.jpg",
      caption: "খোলা আকাশের নিচে তোমায় বুকে জড়িয়ে রাখলে মনে হয়, আর কিছুরই দরকার নেই।",
      sub: "Holding my whole world close",
      focus: "center 58%",
      tilt: "-1.8deg",
      tapeTilt: "2deg",
      small: false,
    },
    {
      src: "assets/pic12.jpg",
      caption: "তোমার হাতের চুড়ি আর আমার আঙুলের ছোঁয়ায় লেখা থাকুক আমাদের চিরদিনের গল্প।",
      sub: "Every promise woven in our hands",
      focus: "center 50%",
      tilt: "1.9deg",
      tapeTilt: "-2.5deg",
      small: false,
    },
    {
      src: "assets/pic13.jpg",
      caption: "তোমার মাথাটা আমার গালের পাশে — এই একটুখানি ছোঁয়াতেই আমার পুরো মনটা শান্ত হয়ে যায়।",
      sub: "Closest to my heart, always",
      focus: "center 40%",
      tilt: "-1.5deg",
      tapeTilt: "1.8deg",
      small: false,
    },
    {
      src: "assets/pic14.jpg",
      caption: "মিষ্টি রোদের মতোই তোমার মুখের হাসি আমার প্রতিটি সকালকে আলোয় ভরিয়ে দেয়।",
      sub: "You are my brightest sunshine",
      focus: "center 38%",
      tilt: "2deg",
      tapeTilt: "-2deg",
      small: false,
    },
    {
      src: "assets/pic15.jpg",
      caption: "চলতি পথে তোমার পাশে বসে একসাথে হাসা — এভাবেই ২০২৭ আর বাকি জীবনটা কাটাতে চাই।",
      sub: "Laughing our way into 2027",
      focus: "center 42%",
      tilt: "-1.6deg",
      tapeTilt: "2.4deg",
      small: false,
    },
  ];

  // ---------------- DOM References ----------------
  const stageLogin = document.getElementById("stage-login");
  const stageGift = document.getElementById("stage-gift");
  const stageHub = document.getElementById("stage-hub");
  const replayGiftBtn = document.getElementById("replay-gift-btn");

  const lampRig = document.getElementById("lamp-rig");
  const lampFixture = document.getElementById("lamp-fixture");
  const lampCordBtn = document.getElementById("lamp-cord-btn");
  const lampCordLine = document.getElementById("lamp-cord-line");
  const lampPrompt = document.getElementById("lamp-prompt");

  const gatePrompt = document.getElementById("gate-prompt");
  const gatePassword = document.getElementById("gate-password");
  const btnYes = document.getElementById("btn-yes");
  const btnNo = document.getElementById("btn-no");
  const noTease = document.getElementById("no-tease");

  const catBoxWrap = document.getElementById("cat-box-wrap");
  const catReactionBubble = document.getElementById("cat-reaction-bubble");
  const pinDotsContainer = document.getElementById("pin-dots");
  const pinDotEls = document.querySelectorAll(".pin-dot");
  const dialKeys = document.querySelectorAll(".dial-key");
  const loginError = document.getElementById("login-error");

  const archeryArena = document.getElementById("archery-arena");
  const archerySvg = document.getElementById("archery-svg");
  const bowString = document.getElementById("bow-string");
  const arrowSprite = document.getElementById("arrow-sprite");
  const aimGuide = document.getElementById("aim-guide");
  const targetHeart = document.getElementById("target-heart");
  const popBurst = document.getElementById("pop-burst");
  const wishReveal = document.getElementById("wish-reveal");
  const archeryControls = document.getElementById("archery-controls");
  const arrowTitle = document.getElementById("arrow-title");
  const shootBtn = document.getElementById("shoot-btn");
  const enterHubBtn = document.getElementById("enter-hub-btn");

  const activePolaroid = document.getElementById("active-polaroid");
  const deckImg = document.getElementById("deck-img");
  const deckBadge = document.getElementById("deck-badge");
  const deckCaption = document.getElementById("deck-caption");
  const deckSub = document.getElementById("deck-sub");
  const deckCounter = document.getElementById("deck-counter");
  const deckProgressFill = document.getElementById("deck-progress-fill");
  const deckDots = document.getElementById("deck-dots");
  const deckPrev = document.getElementById("deck-prev");
  const deckNext = document.getElementById("deck-next");
  const deckZoomBtn = document.getElementById("deck-zoom-btn");
  const memoryDeck = document.getElementById("memory-deck");

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxText = document.getElementById("lightbox-text");
  const lightboxSub = document.getElementById("lightbox-sub");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  const envelopeStage = document.getElementById("envelope-stage");
  const valentineEnvelope = document.getElementById("valentine-envelope");
  const envLetterPeek = document.getElementById("env-letter-peek");
  const envelopeHint = document.getElementById("envelope-hint");
  const envActionBtn = document.getElementById("env-action-btn");
  const letterFullWrap = document.getElementById("letter-full-wrap");
  const envReplayBtn = document.getElementById("env-replay-btn");

  const promiseSealStage = document.getElementById("promise-seal-stage");
  const waxScrollCard = document.getElementById("wax-scroll-card");
  const breakSealBtn = document.getElementById("break-seal-btn");
  const promiseResealBtn = document.getElementById("promise-reseal-btn");
  const sealPromiseBtn = document.getElementById("seal-promise-btn");
  const promiseMainContent = document.getElementById("promise-main-content");
  const loveExplosion = document.getElementById("love-explosion");
  const loveBackBtn = document.getElementById("love-back-btn");

  const fallingStarsLayer = document.getElementById("falling-stars-layer");
  const starScorePill = document.getElementById("star-score-pill");
  const starScoreCount = document.getElementById("star-score-count");

  const chatLockView = document.getElementById("chat-lock-view");
  const chatPinDotsEl = document.getElementById("chat-pin-dots");
  const chatPinDotEls = document.querySelectorAll(".chat-pin-dot");
  const chatDialKeys = document.querySelectorAll(".chat-dial-key");
  const chatLockError = document.getElementById("chat-lock-error");
  const chatRoomView = document.getElementById("chat-room-view");
  const msgOnlineDot = document.getElementById("msg-online-dot");
  const msgConnStatus = document.getElementById("msg-conn-status");
  const chatSyncBtn = document.getElementById("chat-sync-btn");
  const chatMessagesEl = document.getElementById("chat-messages");
  const senderMoonBtn = document.getElementById("sender-moon");
  const senderHimBtn = document.getElementById("sender-him");
  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");
  const chatClearBtn = document.getElementById("chat-clear-btn");
  const chatConfirmBar = document.getElementById("chat-confirm-bar");
  const chatConfirmYes = document.getElementById("chat-confirm-yes");
  const chatConfirmNo = document.getElementById("chat-confirm-no");
  const chatRelockBtn = document.getElementById("chat-relock-btn");
  const bouquetCanvas = document.getElementById("bouquet-canvas");
  const bouquetReplayBtn = document.getElementById("bouquet-replay-btn");

  const modalFireworks = document.getElementById("modal-fireworks");
  const fireworksCanvas = document.getElementById("fireworks-canvas");
  const fwBurstMessages = document.getElementById("fw-burst-messages");
  const fwBurstBtn = document.getElementById("fw-burst-btn");
  const fwCloseBtn = document.getElementById("fw-close-btn");

  const audioToggle = document.getElementById("audio-toggle");
  const audioMuteBtn = document.getElementById("audio-mute-btn");
  const muteIcon = document.getElementById("mute-icon");
  const muteLabel = document.getElementById("mute-label");
  const musicPanelTitle = document.getElementById("music-panel-title");
  const musicPanelSubtitle = document.getElementById("music-panel-subtitle");
  const hubSongTitle = document.getElementById("hub-song-title");
  const hubSongSub = document.getElementById("hub-song-sub");
  const songSwitchBtns = document.querySelectorAll("[data-song-id]");
  const hubVinyl = document.getElementById("hub-vinyl");
  const hubSongMute = document.getElementById("hub-song-mute");
  const hubMuteIcon = document.getElementById("hub-mute-icon");
  const hubSongOpen = document.getElementById("hub-song-open");
  const musicPanel = document.getElementById("music-panel");
  const musicPanelClose = document.getElementById("music-panel-close");
  const musicStatus = document.getElementById("music-status");
  const musicExtLink = document.getElementById("music-ext-link");
  const musicTabs = document.querySelectorAll(".music-tab");
  const audioToast = document.getElementById("audio-toast");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------------- Stage Helper ----------------
  function showStage(target) {
    [stageLogin, stageGift, stageHub].forEach((stage) => {
      const isActive = stage === target;
      stage.classList.toggle("stage--active", isActive);
      stage.setAttribute("aria-hidden", String(!isActive));
      if (isActive) stage.scrollTop = 0;
    });
    const onHub = target === stageHub;
    replayGiftBtn.classList.toggle("hidden", !onHub);
    if (fallingStarsLayer) fallingStarsLayer.classList.toggle("hidden", !onHub);
    if (starScorePill) starScorePill.classList.toggle("hidden", !onHub);
    if (onHub) startFallingStars();
    else stopFallingStars();
  }

  // Subtle cute pop SFX for the arrow pop using Web Audio
  let sfxCtx = null;
  function playPopSound() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!sfxCtx) sfxCtx = new AudioCtx();
      if (sfxCtx.state === "suspended") sfxCtx.resume();
      const now = sfxCtx.currentTime;

      const osc = sfxCtx.createOscillator();
      const gain = sfxCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.14);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(gain);
      gain.connect(sfxCtx.destination);
      osc.start(now);
      osc.stop(now + 0.17);

      // Cute celebratory chime sparkle right after pop
      [659.25, 783.99, 1046.5].forEach((freq, i) => {
        const c = sfxCtx.createOscillator();
        const cg = sfxCtx.createGain();
        c.type = "sine";
        c.frequency.setValueAtTime(freq, now + 0.08 + i * 0.07);
        cg.gain.setValueAtTime(0.001, now + 0.08 + i * 0.07);
        cg.gain.exponentialRampToValueAtTime(0.08, now + 0.12 + i * 0.07);
        cg.gain.exponentialRampToValueAtTime(0.001, now + 0.55 + i * 0.07);
        c.connect(cg);
        cg.connect(sfxCtx.destination);
        c.start(now + 0.08 + i * 0.07);
        c.stop(now + 0.58 + i * 0.07);
      });
    } catch {
      // Silent ignore if audio unavailable
    }
  }

  // ---------------- Stage 1: Hanging Lamp Pull Cord ("Dori") — Mobile Touch + Mouse Bulletproof ----------------
  let isLampOn = false;
  let cordPulling = false;
  let cordStartY = 0;
  let cordStretch = 0;
  let lastLampToggleAt = 0;
  const BASE_CORD_HEIGHT = window.innerWidth <= 520 ? 54 : 64;

  function playLampClick(turningOn) {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!sfxCtx) sfxCtx = new AudioCtx();
      if (sfxCtx.state === "suspended") sfxCtx.resume();
      const now = sfxCtx.currentTime;
      const osc = sfxCtx.createOscillator();
      const gain = sfxCtx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(turningOn ? 880 : 520, now);
      osc.frequency.exponentialRampToValueAtTime(turningOn ? 1420 : 280, now + 0.045);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
      osc.connect(gain);
      gain.connect(sfxCtx.destination);
      osc.start(now);
      osc.stop(now + 0.06);
    } catch {
      // silent ignore
    }
  }

  function setLampState(on) {
    const now = Date.now();
    if (now - lastLampToggleAt < 300) return;
    lastLampToggleAt = now;

    isLampOn = on;
    stageLogin.classList.toggle("stage-login--lamp-off", !on);
    lampCordBtn.setAttribute("aria-pressed", String(on));
    playLampClick(on);

    if (on) {
      ensureMusicPlaying();
      const r = lampFixture.getBoundingClientRect();
      burstConfetti(r.left + r.width / 2, r.bottom - 12, 34, 0.72);
    }
  }

  function toggleLamp() {
    const now = Date.now();
    if (now - lastLampToggleAt < 300) return;
    lampCordLine.style.height = `${BASE_CORD_HEIGHT + 22}px`;
    setTimeout(() => {
      lampCordLine.style.height = "";
    }, 170);
    setLampState(!isLampOn);
  }

  function beginCordPull(clientY) {
    cordPulling = true;
    cordStartY = clientY;
    cordStretch = 0;
    lampCordLine.style.transition = "none";
  }

  function moveCordPull(clientY) {
    if (!cordPulling) return;
    cordStretch = Math.max(0, Math.min(54, clientY - cordStartY));
    lampCordLine.style.height = `${BASE_CORD_HEIGHT + cordStretch}px`;
  }

  function endCordPull() {
    if (!cordPulling) return;
    cordPulling = false;
    lampCordLine.style.transition = "";
    lampCordLine.style.height = "";
    cordStretch = 0;
    toggleLamp();
  }

  // Pure touch events for instant zero-bug response on iOS & Android
  lampCordBtn.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length === 0) return;
      e.preventDefault();
      beginCordPull(e.touches[0].clientY);
    },
    { passive: false }
  );
  lampCordBtn.addEventListener(
    "touchmove",
    (e) => {
      if (!cordPulling || e.touches.length === 0) return;
      e.preventDefault();
      moveCordPull(e.touches[0].clientY);
    },
    { passive: false }
  );
  lampCordBtn.addEventListener(
    "touchend",
    (e) => {
      e.preventDefault();
      endCordPull();
    },
    { passive: false }
  );
  lampCordBtn.addEventListener("touchcancel", () => {
    cordPulling = false;
    lampCordLine.style.transition = "";
    lampCordLine.style.height = "";
  });

  // Mouse drag & click fallback for desktop/laptop
  lampCordBtn.addEventListener("mousedown", (e) => {
    if (e.button !== 0) return;
    beginCordPull(e.clientY);
  });
  window.addEventListener("mousemove", (e) => {
    if (cordPulling) moveCordPull(e.clientY);
  });
  window.addEventListener("mouseup", () => {
    if (cordPulling) endCordPull();
  });
  lampCordBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleLamp();
  });

  lampFixture.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleLamp();
  });

  if (lampPrompt) {
    lampPrompt.addEventListener("click", () => {
      if (!isLampOn) toggleLamp();
    });
  }

  // ---------------- Stage 1A: Cute Cat Couple YES / Runaway Unclickable NO ----------------
  const NO_MESSAGES = [
    "ধরতে পারবে না! 😝",
    "NO পালিয়ে গেছে! শুধু YES! 💕",
    "Are u sure, Moon? 🥺",
    "NO বাটনে ক্লিক করা যাবে না! 🐱",
    "শুধু YES চাপো জান! 😘",
    "Hehe, nice try! 💖",
  ];
  const NO_BUBBLES = ["😜", "🥺", "🙈", "💕", "😘", "🤭"];
  let noClicks = 0;
  let noOffsetX = 0;
  let noOffsetY = 0;

  function dodgeNoButton(e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    noClicks += 1;
    const msg = NO_MESSAGES[(noClicks - 1) % NO_MESSAGES.length];
    noTease.textContent = msg;
    triggerCatReaction(noClicks % 2 === 0 ? "happy" : "sad", NO_BUBBLES[(noClicks - 1) % NO_BUBBLES.length]);
    playCuteBoop();

    // Keep NO safely inside the login card so it never leaves the screen on mobile!
    const card = document.getElementById("login-card");
    const cardRect = card ? card.getBoundingClientRect() : { left: 16, right: window.innerWidth - 16, top: 80, bottom: window.innerHeight - 20 };
    const btnRect = btnNo.getBoundingClientRect();
    const baseLeft = btnRect.left - noOffsetX;
    const baseRight = btnRect.right - noOffsetX;
    const baseTop = btnRect.top - noOffsetY;
    const baseBottom = btnRect.bottom - noOffsetY;
    const yesRect = btnYes.getBoundingClientRect();

    const minDx = Math.ceil(cardRect.left + 14 - baseLeft);
    const maxDx = Math.floor(cardRect.right - 14 - baseRight);
    // Keep NO inside the lower button/tease band so it never covers "Moon!" or the cats!
    const minDy = Math.ceil(Math.max(cardRect.top + 170, baseTop - 16) - baseTop);
    const maxDy = Math.floor(Math.min(cardRect.bottom - 14, baseBottom + 44) - baseBottom);

    let bestX = noOffsetX;
    let bestY = noOffsetY;
    for (let attempt = 0; attempt < 18; attempt += 1) {
      const tx = minDx + Math.random() * Math.max(20, maxDx - minDx);
      const ty = minDy + Math.random() * Math.max(20, maxDy - minDy);
      const distMove = Math.hypot(tx - noOffsetX, ty - noOffsetY);
      const candLeft = baseLeft + tx;
      const candRight = baseRight + tx;
      const candTop = baseTop + ty;
      const candBottom = baseBottom + ty;
      const hitsYes = !(
        candRight < yesRect.left - 8 ||
        candLeft > yesRect.right + 8 ||
        candBottom < yesRect.top - 8 ||
        candTop > yesRect.bottom + 8
      );
      if (!hitsYes && distMove > 52) {
        bestX = tx;
        bestY = ty;
        break;
      }
      if (!hitsYes) {
        bestX = tx;
        bestY = ty;
      }
    }

    noOffsetX = bestX;
    noOffsetY = bestY;
    const rot = (Math.random() - 0.5) * 18;
    const shrink = Math.max(0.8, 1 - Math.min(noClicks, 5) * 0.035);
    btnNo.classList.remove("is-running");
    void btnNo.offsetWidth;
    btnNo.classList.add("is-running");
    btnNo.style.transform = `translate(${noOffsetX.toFixed(1)}px, ${noOffsetY.toFixed(1)}px) rotate(${rot.toFixed(1)}deg) scale(${shrink.toFixed(2)})`;

    const yesGrow = Math.min(1.22, 1 + noClicks * 0.045);
    btnYes.style.transform = `scale(${yesGrow.toFixed(2)})`;
  }

  // Run away before click, tap, hover, or keyboard focus — NO can NEVER be clicked!
  btnNo.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "mouse") dodgeNoButton(e);
  });
  btnNo.addEventListener(
    "touchstart",
    (e) => {
      dodgeNoButton(e);
    },
    { passive: false }
  );
  btnNo.addEventListener("pointerdown", dodgeNoButton);
  btnNo.addEventListener("mousedown", dodgeNoButton);
  btnNo.addEventListener("click", dodgeNoButton);
  btnNo.addEventListener("focus", (e) => {
    btnNo.blur();
    dodgeNoButton(e);
  });

  btnYes.addEventListener("click", () => {
    const r = btnYes.getBoundingClientRect();
    burstConfetti(r.left + r.width / 2, r.top + r.height / 2, 42, 0.78);
    ensureMusicPlaying();
    triggerCatReaction("happy", "😍");

    gatePrompt.classList.add("hidden");
    gatePassword.classList.remove("hidden");
    resetPin();
  });

  // ---------------- Stage 1B: Cute Cartoon Dial Pad Password ("2024", NO Name!) ----------------
  let pinValue = "";
  let pinLocked = false;
  let reactionTimer = null;

  function triggerCatReaction(mood, emoji) {
    clearTimeout(reactionTimer);
    catBoxWrap.classList.remove("is-sad", "is-happy");
    void catBoxWrap.offsetWidth;
    catBoxWrap.classList.add(mood === "happy" ? "is-happy" : "is-sad");
    catReactionBubble.textContent = emoji;
    catReactionBubble.classList.add("is-visible");

    reactionTimer = setTimeout(() => {
      catBoxWrap.classList.remove("is-sad", "is-happy");
      catReactionBubble.classList.remove("is-visible");
    }, 1500);
  }

  function renderPinDots() {
    pinDotEls.forEach((dot, idx) => {
      dot.classList.toggle("is-filled", idx < pinValue.length);
    });
  }

  function resetPin() {
    pinValue = "";
    pinLocked = false;
    pinDotsContainer.classList.remove("is-error", "is-success");
    renderPinDots();
  }

  function submitPin() {
    if (pinLocked) return;
    if (pinValue.length < 4) {
      loginError.textContent = "Enter all 4 digits, jaan! 💕";
      triggerCatReaction("sad", "🥺");
      return;
    }

    if (pinValue !== EXACT_PASSWORD) {
      pinLocked = true;
      loginError.textContent = "Oops! Wrong year, jaan! Try the year our relation started 💕";
      pinDotsContainer.classList.remove("is-error");
      void pinDotsContainer.offsetWidth;
      pinDotsContainer.classList.add("is-error");
      triggerCatReaction("sad", "🥺");
      playCuteBoop();

      setTimeout(() => {
        resetPin();
      }, 650);
      return;
    }

    pinLocked = true;
    loginError.textContent = "";
    pinDotsContainer.classList.add("is-success");
    triggerCatReaction("happy", "💖");
    playPopSound();

    const r = pinDotsContainer.getBoundingClientRect();
    burstConfetti(r.left + r.width / 2, r.top + r.height / 2, 54, 0.85);

    setTimeout(() => {
      resetArcheryGame();
      showStage(stageGift);
      pinLocked = false;
    }, 520);
  }

  function playCuteBoop() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!sfxCtx) sfxCtx = new AudioCtx();
      if (sfxCtx.state === "suspended") sfxCtx.resume();
      const now = sfxCtx.currentTime;
      const osc = sfxCtx.createOscillator();
      const gain = sfxCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(300, now);
      osc.frequency.exponentialRampToValueAtTime(190, now + 0.16);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.connect(gain);
      gain.connect(sfxCtx.destination);
      osc.start(now);
      osc.stop(now + 0.22);
    } catch {
      // ignore
    }
  }

  function handleDigitInput(digit) {
    if (pinLocked || pinValue.length >= 4) return;
    if (loginError.textContent) loginError.textContent = "";
    pinValue += digit;
    renderPinDots();
    if (pinValue.length === 4) {
      setTimeout(submitPin, 160);
    }
  }

  function handleBackspace() {
    if (pinLocked || pinValue.length === 0) return;
    pinValue = pinValue.slice(0, -1);
    renderPinDots();
  }

  dialKeys.forEach((btn) => {
    btn.addEventListener("click", () => {
      ensureMusicPlaying();
      const digit = btn.dataset.digit;
      const action = btn.dataset.action;
      if (digit !== undefined) handleDigitInput(digit);
      else if (action === "backspace") handleBackspace();
      else if (action === "submit") submitPin();
    });
  });

  document.addEventListener("keydown", (e) => {
    if (!stageLogin.classList.contains("stage--active") || gatePassword.classList.contains("hidden")) {
      return;
    }
    if (/^[0-9]$/.test(e.key)) handleDigitInput(e.key);
    else if (e.key === "Backspace") handleBackspace();
    else if (e.key === "Enter") submitPin();
  });

  // ---------------- Stage 2: Manual-Aim Cupid Bow & Arrow (4 Hearts: 2024 → 2025 → 2026 → 2027) ----------------
  const BOW_ORIGIN = { x: 115, y: 220 };
  const YEAR_HEARTS = [
    { year: "2024", x: 370, y: 68, r: 46 },
    { year: "2025", x: 520, y: 100, r: 46 },
    { year: "2026", x: 395, y: 198, r: 46 },
    { year: "2027", x: 515, y: 266, r: 52 },
  ];
  const bowGroup = document.getElementById("bow-group");
  const heartsLeftPill = document.getElementById("hearts-left-pill");
  const yearHeartEls = {};
  const yearChipEls = {};
  YEAR_HEARTS.forEach((h) => {
    yearHeartEls[h.year] = document.querySelector(`.year-heart[data-year="${h.year}"]`);
    yearChipEls[h.year] = document.querySelector(`.year-chip[data-year-chip="${h.year}"]`);
  });

  let poppedYears = new Set();
  let aimAngleDeg = -18;
  let isPulling = false;
  let pullStartX = 0;
  let pullStartY = 0;
  let pullAmount = 0;
  let arrowShot = false;
  let arrowHitDone = false;
  let arrowAnimId = null;
  let arrowFallbackTimer = null;

  function toSvgPoint(clientX, clientY) {
    const rect = archerySvg.getBoundingClientRect();
    const scaleX = rect.width ? 600 / rect.width : 1;
    const scaleY = rect.height ? 340 / rect.height : 1;
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY,
    };
  }

  function updateHeartsLeftUI() {
    const left = YEAR_HEARTS.length - poppedYears.size;
    if (heartsLeftPill) {
      if (left > 0) {
        const remaining = YEAR_HEARTS.filter((h) => !poppedYears.has(h.year)).map((h) => h.year);
        heartsLeftPill.textContent = `বাকি: ${left}টি হার্ট (${remaining.join(", ")})`;
      } else {
        heartsLeftPill.textContent = "সবগুলো হার্ট ফেটেছে! 🎉";
      }
    }
    YEAR_HEARTS.forEach((h) => {
      const popped = poppedYears.has(h.year);
      if (yearHeartEls[h.year]) yearHeartEls[h.year].classList.toggle("is-hit", popped);
      if (yearChipEls[h.year]) {
        yearChipEls[h.year].classList.toggle("is-popped", popped);
        yearChipEls[h.year].textContent = popped ? `${h.year} ✅` : `${h.year} ♥`;
      }
    });
  }

  function setBowPose(angleDeg, drawAmount) {
    aimAngleDeg = Math.max(-68, Math.min(34, angleDeg));
    pullAmount = Math.max(0, Math.min(58, drawAmount));

    if (bowGroup) {
      bowGroup.setAttribute("transform", `translate(${BOW_ORIGIN.x}, ${BOW_ORIGIN.y}) rotate(${aimAngleDeg.toFixed(1)})`);
    }

    const stringMidX = -8 - pullAmount * 0.92;
    bowString.setAttribute("points", `-8,-68 ${stringMidX},0 -8,68`);

    const rad = (aimAngleDeg * Math.PI) / 180;
    if (!arrowShot) {
      const ax = BOW_ORIGIN.x - Math.cos(rad) * pullAmount;
      const ay = BOW_ORIGIN.y - Math.sin(rad) * pullAmount;
      arrowSprite.setAttribute("transform", `translate(${ax.toFixed(1)}, ${ay.toFixed(1)}) rotate(${aimAngleDeg.toFixed(1)})`);
    }

    // Live aim guide ray along manual angle
    const guideLen = 470;
    aimGuide.setAttribute("x1", String(BOW_ORIGIN.x));
    aimGuide.setAttribute("y1", String(BOW_ORIGIN.y));
    aimGuide.setAttribute("x2", (BOW_ORIGIN.x + Math.cos(rad) * guideLen).toFixed(1));
    aimGuide.setAttribute("y2", (BOW_ORIGIN.y + Math.sin(rad) * guideLen).toFixed(1));
    aimGuide.setAttribute("opacity", arrowShot ? "0" : pullAmount > 2 ? "0.78" : "0.45");
  }

  function setBowDraw(amount) {
    setBowPose(aimAngleDeg, amount);
  }

  function reloadArrow() {
    cancelAnimationFrame(arrowAnimId);
    clearTimeout(arrowFallbackTimer);
    arrowFallbackTimer = null;
    arrowShot = false;
    arrowHitDone = false;
    isPulling = false;
    arrowSprite.setAttribute("opacity", "1");
    shootBtn.disabled = false;
    setBowPose(aimAngleDeg, 0);
  }

  function resetArcheryGame() {
    poppedYears.clear();
    aimAngleDeg = -18;
    popBurst.classList.remove("is-bursting");
    archeryArena.classList.remove("hidden");
    archeryControls.classList.remove("hidden");
    wishReveal.classList.add("hidden");
    arrowTitle.textContent = "নিজে নিশানা করে ৪টি হার্ট ফাটাও! 💘";
    updateHeartsLeftUI();
    reloadArrow();
  }

  function aimAtSvgPoint(pt) {
    // Allow aiming directly at any spot in the arena (right of the bow)
    const dx = pt.x - BOW_ORIGIN.x;
    const dy = pt.y - BOW_ORIGIN.y;
    if (dx > 18) {
      const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
      setBowPose(ang, Math.max(pullAmount, 22));
    }
  }

  function fireArrow(startPull = 40) {
    if (arrowShot || poppedYears.size >= YEAR_HEARTS.length) return;
    arrowShot = true;
    arrowHitDone = false;
    isPulling = false;
    shootBtn.disabled = true;
    aimGuide.setAttribute("opacity", "0");

    bowString.setAttribute("points", "-8,-68 4,0 -8,68");
    setTimeout(() => {
      bowString.setAttribute("points", "-8,-68 -8,0 -8,68");
    }, 90);

    const shotAngle = aimAngleDeg;
    const rad = (shotAngle * Math.PI) / 180;
    const startDist = -startPull;
    const maxDist = 590;
    const duration = 520;
    const startTime = performance.now();

    function checkHitAt(tipX, tipY) {
      let best = null;
      let bestD = Infinity;
      for (const h of YEAR_HEARTS) {
        if (poppedYears.has(h.year)) continue;
        const d = Math.hypot(tipX - h.x, tipY - h.y);
        if (d <= h.r && d < bestD) {
          best = h;
          bestD = d;
        }
      }
      return best;
    }

    function finishShot(hitHeart) {
      if (arrowHitDone) return;
      arrowHitDone = true;
      cancelAnimationFrame(arrowAnimId);
      clearTimeout(arrowFallbackTimer);
      arrowFallbackTimer = null;
      arrowSprite.setAttribute("opacity", "0");
      if (hitHeart) {
        onHeartHit(hitHeart);
      } else {
        playCuteBoop();
        showToast("একটু উপরে বা নিচে ঘুরিয়ে নিশানা করো, জান! 🎯", 1700);
        setTimeout(() => {
          if (poppedYears.size < YEAR_HEARTS.length) reloadArrow();
        }, 280);
      }
    }

    // Pre-compute analytical ray hit so even throttled mobile browsers resolve the exact aimed hit!
    let rayHit = null;
    for (let dist = startDist; dist <= maxDist; dist += 4) {
      const tipX = BOW_ORIGIN.x + Math.cos(rad) * (dist + 64);
      const tipY = BOW_ORIGIN.y + Math.sin(rad) * (dist + 64);
      const h = checkHitAt(tipX, tipY);
      if (h) {
        rayHit = { heart: h, hitDist: dist };
        break;
      }
    }
    const flightEndDist = rayHit ? rayHit.hitDist : maxDist;

    function step(now) {
      if (arrowHitDone) return;
      const t = Math.max(0, Math.min(1, (now - startTime) / duration));
      const dist = startDist + (flightEndDist - startDist) * t;
      const x = BOW_ORIGIN.x + Math.cos(rad) * dist;
      const y = BOW_ORIGIN.y + Math.sin(rad) * dist;
      arrowSprite.setAttribute("transform", `translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${shotAngle.toFixed(1)})`);

      if (t < 1) {
        arrowAnimId = requestAnimationFrame(step);
      } else {
        finishShot(rayHit ? rayHit.heart : null);
      }
    }

    arrowAnimId = requestAnimationFrame(step);
    arrowFallbackTimer = setTimeout(() => {
      if (!arrowHitDone) finishShot(rayHit ? rayHit.heart : null);
    }, duration + 180);
  }

  function onHeartHit(heartObj) {
    if (!heartObj || poppedYears.has(heartObj.year)) {
      reloadArrow();
      return;
    }
    poppedYears.add(heartObj.year);
    playPopSound();
    updateHeartsLeftUI();

    // Move pop burst right onto the popped heart!
    popBurst.setAttribute("transform", `translate(${heartObj.x}, ${heartObj.y})`);
    popBurst.classList.remove("is-bursting");
    void popBurst.getBoundingClientRect();
    popBurst.classList.add("is-bursting");

    const svgRect = archerySvg.getBoundingClientRect();
    const scaleX = svgRect.width / 600;
    const scaleY = svgRect.height / 340;
    const hitX = svgRect.left + heartObj.x * scaleX;
    const hitY = svgRect.top + heartObj.y * scaleY;

    const allDone = poppedYears.size >= YEAR_HEARTS.length;
    burstConfetti(hitX, hitY, allDone ? 140 : 65, allDone ? 1.15 : 0.88);
    showToast(allDone ? "সবগুলো হার্ট ফাটিয়েছো, জান! 🎉💖" : `${heartObj.year} হার্ট ফেটেছে! 💥 বাকি ${YEAR_HEARTS.length - poppedYears.size}টি`, 1800);

    if (allDone) {
      setTimeout(() => {
        burstConfetti(svgRect.left + svgRect.width * 0.5, svgRect.top + svgRect.height * 0.45, 75, 0.95);
        arrowTitle.textContent = "Happy New Year 2027! 🎉";
        archeryArena.classList.add("hidden");
        archeryControls.classList.add("hidden");
        wishReveal.classList.remove("hidden");
        stageGift.scrollTop = 0;
      }, 520);
    } else {
      setTimeout(reloadArrow, 280);
    }
  }

  // Rock-solid Manual Aim Touch + Mouse handlers (no setPointerCapture!)
  function beginBowPull(clientX, clientY) {
    if (arrowShot || poppedYears.size >= YEAR_HEARTS.length) return;
    isPulling = true;
    const pt = toSvgPoint(clientX, clientY);
    pullStartX = pt.x;
    pullStartY = pt.y;
    // If she taps right side near hearts, aim straight toward her tap; if left side, slingshot drag!
    if (pt.x > 210) {
      aimAtSvgPoint(pt);
    } else {
      setBowPose(aimAngleDeg, 18);
    }
  }

  function moveBowPull(clientX, clientY) {
    if (!isPulling || arrowShot) return;
    const pt = toSvgPoint(clientX, clientY);
    if (pullStartX <= 210) {
      // Slingshot pullback: pull back left/down/up -> aim opposite!
      const dx = pullStartX - pt.x;
      const dy = pullStartY - pt.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 8) {
        const ang = (Math.atan2(dy, Math.max(12, dx)) * 180) / Math.PI;
        setBowPose(ang, Math.min(58, dist * 0.8 + 14));
      }
    } else {
      // Direct hand aiming toward finger/cursor!
      aimAtSvgPoint(pt);
      setBowPose(aimAngleDeg, 38);
    }
  }

  function releasePull() {
    if (!isPulling || arrowShot) return;
    isPulling = false;
    fireArrow(Math.max(24, pullAmount));
  }

  archeryArena.addEventListener(
    "touchstart",
    (e) => {
      if (arrowShot || e.touches.length === 0) return;
      e.preventDefault();
      beginBowPull(e.touches[0].clientX, e.touches[0].clientY);
    },
    { passive: false }
  );
  archeryArena.addEventListener(
    "touchmove",
    (e) => {
      if (!isPulling || arrowShot || e.touches.length === 0) return;
      e.preventDefault();
      moveBowPull(e.touches[0].clientX, e.touches[0].clientY);
    },
    { passive: false }
  );
  archeryArena.addEventListener(
    "touchend",
    (e) => {
      if (!isPulling || arrowShot) return;
      e.preventDefault();
      releasePull();
    },
    { passive: false }
  );
  archeryArena.addEventListener("touchcancel", () => {
    isPulling = false;
    setBowPose(aimAngleDeg, 0);
  });

  archeryArena.addEventListener("mousedown", (e) => {
    if (e.button !== 0 || arrowShot) return;
    beginBowPull(e.clientX, e.clientY);
  });
  archeryArena.addEventListener("mousemove", (e) => {
    if (isPulling || arrowShot || !stageGift.classList.contains("stage--active")) return;
    const pt = toSvgPoint(e.clientX, e.clientY);
    if (pt.x > BOW_ORIGIN.x + 25) {
      const ang = (Math.atan2(pt.y - BOW_ORIGIN.y, pt.x - BOW_ORIGIN.x) * 180) / Math.PI;
      setBowPose(ang, 14);
    }
  });
  window.addEventListener("mousemove", (e) => {
    if (isPulling) moveBowPull(e.clientX, e.clientY);
  });
  window.addEventListener("mouseup", () => {
    if (isPulling) releasePull();
  });

  shootBtn.addEventListener("click", () => {
    if (arrowShot || poppedYears.size >= YEAR_HEARTS.length) return;
    // Fires strictly along the user's current manual aim angle (NO auto-aim!)
    fireArrow(42);
  });

  enterHubBtn.addEventListener("click", () => {
    showStage(stageHub);
  });

  replayGiftBtn.addEventListener("click", () => {
    closeAllModals();
    resetArcheryGame();
    showStage(stageGift);
  });

  // ---------------- Stage 3 & 4: Modals ----------------
  let activeModal = null;

  const STAR_UNLOCK_RULES = {
    "modal-letter": { req: 10, label: "তোমার জন্য চিঠি", emoji: "💌" },
    "modal-gallery": { req: 20, label: "আমাদের ১৫টি স্মৃতি", emoji: "📸" },
    "modal-promise": { req: 20, label: "নতুন বছরের প্রতিশ্রুতি", emoji: "💝" },
    "modal-chat": { req: 50, label: "আমাদের ছোট্ট চ্যাট", emoji: "💬" },
  };

  function getStarRequirement(modalId) {
    return STAR_UNLOCK_RULES[modalId] ? STAR_UNLOCK_RULES[modalId].req : 0;
  }

  function updateStarUnlockUI(justUnlockedIds = []) {
    if (starScoreCount) starScoreCount.textContent = String(caughtStars);
    const missionCount = document.getElementById("mission-star-count");
    if (missionCount) missionCount.textContent = String(caughtStars);

    const fill = document.getElementById("star-mission-fill");
    if (fill) {
      const pct = Math.max(0, Math.min(100, (caughtStars / 50) * 100));
      fill.style.width = `${pct}%`;
    }

    const nextHint = document.getElementById("mission-next-hint");
    if (nextHint) {
      if (caughtStars < 10) {
        nextHint.textContent = `পরের আনলক: আরও ${10 - caughtStars}টি তারায় চিঠি 💌`;
      } else if (caughtStars < 20) {
        nextHint.textContent = `পরের আনলক: আরও ${20 - caughtStars}টি তারায় স্মৃতি ও প্রতিশ্রুতি 📸💝`;
      } else if (caughtStars < 50) {
        nextHint.textContent = `পরের আনলক: আরও ${50 - caughtStars}টি তারায় চ্যাট 💬`;
      } else {
        nextHint.textContent = "সব সারপ্রাইজ আনলক হয়ে গেছে! 🎉💖";
      }
    }

    const ms10 = document.getElementById("ms-10");
    const ms20 = document.getElementById("ms-20");
    const ms50 = document.getElementById("ms-50");
    if (ms10) {
      ms10.classList.toggle("is-unlocked", caughtStars >= 10);
      ms10.textContent = caughtStars >= 10 ? "✅ ১০: চিঠি খোলা!" : "💌 ১০: চিঠি";
    }
    if (ms20) {
      ms20.classList.toggle("is-unlocked", caughtStars >= 20);
      ms20.textContent = caughtStars >= 20 ? "✅ ২০: স্মৃতি+প্রতিশ্রুতি!" : "📸 ২০: স্মৃতি+প্রতিশ্রুতি";
    }
    if (ms50) {
      ms50.classList.toggle("is-unlocked", caughtStars >= 50);
      ms50.textContent = caughtStars >= 50 ? "✅ ৫০: চ্যাট খোলা!" : "💬 ৫০: চ্যাট";
    }

    document.querySelectorAll(".surprise-card[data-star-req]").forEach((card) => {
      const req = Number(card.dataset.starReq) || 0;
      const modalId = card.dataset.openModal;
      const unlocked = caughtStars >= req;
      card.classList.toggle("is-star-locked", !unlocked);
      card.setAttribute("aria-disabled", String(!unlocked));

      const badge = card.querySelector(".card-lock-badge");
      if (badge) {
        if (unlocked) {
          badge.classList.add("hidden");
        } else {
          badge.classList.remove("hidden");
          badge.textContent = `🔒 ${caughtStars} / ${req} ⭐`;
        }
      }

      const cta = card.querySelector(".surprise-card__cta");
      if (cta) {
        if (!cta.dataset.openLabel) cta.dataset.openLabel = cta.textContent.trim();
        cta.textContent = unlocked ? cta.dataset.openLabel : `আরও ${req - caughtStars}টি তারা ধরো 🔒`;
      }

      if (unlocked && justUnlockedIds.includes(modalId)) {
        card.classList.remove("is-just-unlocked");
        void card.offsetWidth;
        card.classList.add("is-just-unlocked");
        setTimeout(() => card.classList.remove("is-just-unlocked"), 700);
      }
    });
  }

  function handleLockedCardTap(modalId, cardEl) {
    const rule = STAR_UNLOCK_RULES[modalId];
    if (!rule) return;
    const need = rule.req - caughtStars;
    playCuteBoop();
    if (cardEl) {
      cardEl.classList.remove("is-locked-shake");
      void cardEl.offsetWidth;
      cardEl.classList.add("is-locked-shake");
      setTimeout(() => cardEl.classList.remove("is-locked-shake"), 460);
    }
    showToast(`${rule.emoji} "${rule.label}" খুলতে আরও ${need}টি তারা ধরো, জান! ⭐`, 2400);
  }

  function openModal(modalId, triggerEl = null) {
    const req = getStarRequirement(modalId);
    if (req > 0 && caughtStars < req) {
      handleLockedCardTap(modalId, triggerEl);
      return false;
    }
    const modal = document.getElementById(modalId);
    if (!modal) return false;
    activeModal = modal;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    const dialog = modal.querySelector(".modal__dialog");
    if (dialog) dialog.scrollTop = 0;
    return true;
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    if (modal.id === "modal-fireworks") stopFireworksShow();
    if (modal.id === "modal-promise") stopBouquetAnim();
    if (activeModal === modal) activeModal = null;
  }

  function closeAllModals() {
    closeLightbox();
    document.querySelectorAll(".modal.is-open").forEach(closeModal);
  }

  document.querySelectorAll("[data-open-modal]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const id = trigger.dataset.openModal;
      const opened = openModal(id, trigger);
      if (!opened) return;
      if (id === "modal-letter") resetEnvelopeState();
      if (id === "modal-promise") resetPromiseModal();
      if (id === "modal-chat") {
        if (chatUnlocked) showChatRoom();
        else showChatLock();
      }
      if (id === "modal-fireworks") {
        setTimeout(startFireworksShow, 60);
      }
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((closer) => {
    closer.addEventListener("click", () => closeModal(closer.closest(".modal")));
  });

  // ---------------- Stage 4: One-By-One Animated Polaroid Memory Deck & Lightbox ----------------
  let currentPhotoIndex = 0;
  let deckAnimating = false;
  let deckDotEls = [];

  function initDeckDots() {
    deckDots.innerHTML = "";
    deckDotEls = MEMORIES.map((_, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "deck-dot";
      dot.setAttribute("aria-label", `Go to memory ${idx + 1}`);
      dot.addEventListener("click", () => {
        if (idx === currentPhotoIndex || deckAnimating) return;
        goToDeckPhoto(idx, idx > currentPhotoIndex ? "next" : "prev");
      });
      deckDots.appendChild(dot);
      return dot;
    });
  }

  function preloadAdjacentPhotos(idx) {
    [idx - 1, idx + 1, idx + 2].forEach((i) => {
      const norm = (i + MEMORIES.length) % MEMORIES.length;
      const pre = new Image();
      pre.src = MEMORIES[norm].src;
    });
  }

  function paintDeckCard(index) {
    currentPhotoIndex = (index + MEMORIES.length) % MEMORIES.length;
    const item = MEMORIES[currentPhotoIndex];

    deckImg.src = item.src;
    deckImg.alt = item.sub;
    deckImg.classList.toggle("is-small-photo", Boolean(item.small));
    deckImg.parentElement.style.setProperty("--bg-photo", `url("${item.src}")`);
    activePolaroid.style.setProperty("--focus", item.focus);
    deckBadge.textContent = String(currentPhotoIndex + 1).padStart(2, "0");
    deckCaption.textContent = item.caption;
    deckSub.textContent = item.sub;
    deckCounter.textContent = `${currentPhotoIndex + 1} / ${MEMORIES.length}`;
    deckProgressFill.style.width = `${((currentPhotoIndex + 1) / MEMORIES.length) * 100}%`;

    deckDotEls.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === currentPhotoIndex);
    });

    deckNext.textContent =
      currentPhotoIndex === MEMORIES.length - 1 ? "Replay 1st Memory ↺" : "Next Memory →";

    preloadAdjacentPhotos(currentPhotoIndex);
  }

  function goToDeckPhoto(targetIndex, direction = "next") {
    if (deckAnimating) return;
    deckAnimating = true;

    const exitClass = direction === "next" ? "is-exit-next" : "is-exit-prev";
    const enterClass = direction === "next" ? "is-enter-next" : "is-enter-prev";

    activePolaroid.classList.remove("is-exit-next", "is-exit-prev", "is-enter-next", "is-enter-prev");
    void activePolaroid.offsetWidth;
    activePolaroid.classList.add(exitClass);

    setTimeout(() => {
      paintDeckCard(targetIndex);
      activePolaroid.classList.remove(exitClass);
      void activePolaroid.offsetWidth;
      activePolaroid.classList.add(enterClass);

      setTimeout(() => {
        activePolaroid.classList.remove(enterClass);
        deckAnimating = false;
      }, 240);
    }, 165);
  }

  activePolaroid.addEventListener("click", (e) => {
    if (e.target.closest("#deck-zoom-btn")) return;
    goToDeckPhoto(currentPhotoIndex + 1, "next");
  });

  activePolaroid.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      goToDeckPhoto(currentPhotoIndex + 1, "next");
    }
  });

  deckZoomBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openLightbox(currentPhotoIndex);
  });

  deckNext.addEventListener("click", () => goToDeckPhoto(currentPhotoIndex + 1, "next"));
  deckPrev.addEventListener("click", () => goToDeckPhoto(currentPhotoIndex - 1, "prev"));

  // Mobile swipe left/right on memory deck
  let deckTouchX = 0;
  memoryDeck.addEventListener(
    "touchstart",
    (e) => {
      deckTouchX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );
  memoryDeck.addEventListener(
    "touchend",
    (e) => {
      const diff = e.changedTouches[0].screenX - deckTouchX;
      if (Math.abs(diff) > 42) {
        if (diff < 0) goToDeckPhoto(currentPhotoIndex + 1, "next");
        else goToDeckPhoto(currentPhotoIndex - 1, "prev");
      }
    },
    { passive: true }
  );

  // Lightbox Zoom
  function updateLightboxContent(index) {
    currentPhotoIndex = (index + MEMORIES.length) % MEMORIES.length;
    const item = MEMORIES[currentPhotoIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.sub;
    lightboxImg.classList.toggle("is-small-photo", Boolean(item.small));
    lightboxCounter.textContent = `${currentPhotoIndex + 1} / ${MEMORIES.length}`;
    lightboxText.textContent = item.caption;
    lightboxSub.textContent = item.sub;
    paintDeckCard(currentPhotoIndex);
  }

  function openLightbox(index) {
    updateLightboxContent(index);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
  }

  lightboxPrev.addEventListener("click", (e) => {
    e.stopPropagation();
    updateLightboxContent(currentPhotoIndex - 1);
  });

  lightboxNext.addEventListener("click", (e) => {
    e.stopPropagation();
    updateLightboxContent(currentPhotoIndex + 1);
  });

  document.querySelectorAll("[data-close-lightbox]").forEach((closer) => {
    closer.addEventListener("click", closeLightbox);
  });

  let touchStartX = 0;
  lightbox.addEventListener(
    "touchstart",
    (e) => {
      if (!lightbox.classList.contains("is-open")) return;
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );

  lightbox.addEventListener(
    "touchend",
    (e) => {
      if (!lightbox.classList.contains("is-open")) return;
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 46) {
        updateLightboxContent(diff < 0 ? currentPhotoIndex + 1 : currentPhotoIndex - 1);
      }
    },
    { passive: true }
  );

  document.addEventListener("keydown", (e) => {
    if (lightbox.classList.contains("is-open")) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") updateLightboxContent(currentPhotoIndex - 1);
      if (e.key === "ArrowRight") updateLightboxContent(currentPhotoIndex + 1);
      return;
    }

    if (activeModal && activeModal.id === "modal-gallery") {
      if (e.key === "ArrowLeft") goToDeckPhoto(currentPhotoIndex - 1, "prev");
      if (e.key === "ArrowRight") goToDeckPhoto(currentPhotoIndex + 1, "next");
    }

    if (e.key === "Escape" && activeModal) {
      closeModal(activeModal);
    }
  });

  // ---------------- Modal 1: Animated Velvet Envelope -> Full Bangla Letter ----------------
  let envelopeOpened = false;

  function resetEnvelopeState() {
    envelopeOpened = false;
    valentineEnvelope.classList.remove("is-opened");
    envelopeStage.classList.remove("hidden");
    letterFullWrap.classList.add("hidden");
    envelopeHint.textContent = "(tap the envelope to open it!)";
    envActionBtn.textContent = "Open Envelope 💌";
  }

  function openEnvelopeFlap() {
    if (envelopeOpened) return;
    envelopeOpened = true;
    valentineEnvelope.classList.add("is-opened");
    playPopSound();
    const r = valentineEnvelope.getBoundingClientRect();
    burstConfetti(r.left + r.width / 2, r.top + 40, 48, 0.78);
    envelopeHint.textContent = "(click on the letter to read it!)";
    envActionBtn.textContent = "Read Full Letter 📜";
  }

  function expandFullLetter() {
    envelopeStage.classList.add("hidden");
    letterFullWrap.classList.remove("hidden");
    const dialog = document.querySelector(".modal__dialog--letter");
    if (dialog) dialog.scrollTop = 0;
  }

  valentineEnvelope.addEventListener("click", (e) => {
    if (!envelopeOpened) {
      openEnvelopeFlap();
    } else if (e.target.closest("#env-letter-peek")) {
      expandFullLetter();
    } else {
      expandFullLetter();
    }
  });

  valentineEnvelope.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!envelopeOpened) openEnvelopeFlap();
      else expandFullLetter();
    }
  });

  envLetterPeek.addEventListener("click", (e) => {
    if (!envelopeOpened) return;
    e.stopPropagation();
    expandFullLetter();
  });

  envActionBtn.addEventListener("click", () => {
    if (!envelopeOpened) openEnvelopeFlap();
    else expandFullLetter();
  });

  envReplayBtn.addEventListener("click", resetEnvelopeState);

  // Reset/init hooks are handled centrally inside the guarded [data-open-modal] click handler.

  // ---------------- Modal 3: Wax-Sealed ("সিলগালা") Vintage Parchment Promise + Typographic Rose Bouquet ----------------
  let promiseSealBroken = false;
  let bouquetRafId = null;
  let bouquetStartTime = 0;
  let bouquetPoints = null;
  let bouquetSparkles = [];

  function buildBouquetGeometry() {
    const pts = { stem: [], leaf: [], ribbon: [], petals: [] };

    function pushTextAlongCurve(target, fn, word, steps, size, color, layer, startT = 0, endT = 1) {
      let charIdx = 0;
      for (let i = 0; i < steps; i += 1) {
        const u = i / Math.max(1, steps - 1);
        const t = startT + (endT - startT) * u;
        const p = fn(t);
        const nextT = Math.min(endT, t + 0.004);
        const p2 = fn(nextT);
        const angle = Math.atan2(p2.y - p.y, p2.x - p.x);
        const ch = word[charIdx % word.length];
        charIdx += 1;
        target.push({ x: p.x, y: p.y, angle, ch, size, color, layer });
      }
    }

    // Curved stems made of "ever"
    const stemCurves = [
      (t) => ({ x: 190 - 66 * Math.sin(t * 1.4), y: 318 - t * 184 }),
      (t) => ({ x: 190 - 26 * Math.sin(t * 1.6), y: 320 - t * 204 }),
      (t) => ({ x: 190 + 3 * Math.sin(t * 2.0), y: 322 - t * 218 }),
      (t) => ({ x: 190 + 28 * Math.sin(t * 1.6), y: 320 - t * 200 }),
      (t) => ({ x: 190 + 68 * Math.sin(t * 1.38), y: 318 - t * 178 }),
    ];
    stemCurves.forEach((curve, idx) => {
      pushTextAlongCurve(pts.stem, curve, "ever", 22, 10.2, idx % 2 === 0 ? "#6de09f" : "#44bd7c", 0.0 + idx * 0.02);
    });

    // Leaves made of "grow"
    function addLeaf(ox, oy, dir, scale) {
      pushTextAlongCurve(
        pts.leaf,
        (t) => {
          const ang = t * Math.PI * 2;
          const r = scale * Math.sin(ang * 0.5) * (0.64 + 0.36 * Math.sin(t * Math.PI));
          const lx = Math.cos(ang * 0.5) * r * 1.9 * dir;
          const ly = -Math.sin(ang) * r * 0.92;
          return { x: ox + lx * 0.85, y: oy + ly - t * 4 };
        },
        "grow",
        22,
        9.8,
        "#7ef0ae",
        0.08
      );
    }
    addLeaf(154, 224, -1, 26);
    addLeaf(226, 224, 1, 26);
    addLeaf(174, 190, -1, 20);
    addLeaf(208, 192, 1, 20);

    // Ribbon bow made of "always"
    pushTextAlongCurve(
      pts.ribbon,
      (t) => {
        const a = t * Math.PI * 2;
        return { x: 162 - 24 * Math.abs(Math.sin(a * 0.5)), y: 272 + 14 * Math.sin(a) };
      },
      "always",
      18,
      9.0,
      "#ffd166",
      0.12
    );
    pushTextAlongCurve(
      pts.ribbon,
      (t) => {
        const a = t * Math.PI * 2;
        return { x: 218 + 24 * Math.abs(Math.sin(a * 0.5)), y: 272 + 14 * Math.sin(a) };
      },
      "always",
      18,
      9.0,
      "#ffd166",
      0.12
    );
    pushTextAlongCurve(
      pts.ribbon,
      (t) => ({ x: 170 + t * 40, y: 272 + Math.sin(t * Math.PI) * 5 }),
      "always",
      10,
      9.2,
      "#ff9eb5",
      0.14
    );
    pushTextAlongCurve(
      pts.ribbon,
      (t) => ({ x: 184 - t * 28, y: 278 + t * 50 + Math.sin(t * 4) * 3 }),
      "always",
      12,
      8.8,
      "#ffd166",
      0.15
    );
    pushTextAlongCurve(
      pts.ribbon,
      (t) => ({ x: 196 + t * 28, y: 278 + t * 50 - Math.sin(t * 4) * 3 }),
      "always",
      12,
      8.8,
      "#ffd166",
      0.15
    );

    // Lush 5-rose bouquet crafted strictly from tiny glowing "love" typography!
    function addRose(cx, cy, maxR, baseDelay, palette) {
      const rings = [
        { k: 5, r: maxR * 1.0, count: 44, size: 10.0, color: palette[0], d: baseDelay + 0.16 },
        { k: 4, r: maxR * 0.72, count: 34, size: 9.2, color: palette[1], d: baseDelay + 0.09 },
        { k: 3, r: maxR * 0.44, count: 24, size: 8.4, color: palette[2], d: baseDelay + 0.03 },
        { k: 2, r: maxR * 0.21, count: 14, size: 7.4, color: palette[3], d: baseDelay },
      ];
      rings.forEach((ring, ri) => {
        const word = "love";
        for (let i = 0; i < ring.count; i += 1) {
          const theta = (i / ring.count) * Math.PI * 2 + ri * 0.45;
          const petalWave = 0.68 + 0.34 * Math.abs(Math.sin((ring.k * theta) / 2));
          const rad = ring.r * petalWave;
          const x = cx + Math.cos(theta) * rad;
          const y = cy + Math.sin(theta) * rad * 0.92;
          pts.petals.push({
            cx,
            cy,
            x,
            y,
            angle: theta + Math.PI / 2,
            ch: word[i % word.length],
            size: ring.size,
            color: ring.color,
            delay: ring.d + (i / ring.count) * 0.12,
          });
        }
      });
    }

    addRose(190, 92, 52, 0.06, ["#ff3d7b", "#ff77a1", "#ffb3cb", "#ffe9ef"]);
    addRose(120, 134, 42, 0.14, ["#ff6692", "#ff96b5", "#ffc8da", "#fff0f5"]);
    addRose(260, 134, 42, 0.18, ["#f05282", "#ff8eb0", "#ffd099", "#fff2d8"]);
    addRose(158, 152, 34, 0.22, ["#e8437f", "#ff85aa", "#ffd6a5", "#fff3e0"]);
    addRose(222, 152, 34, 0.24, ["#ff5c8a", "#ff9ab8", "#ffcbdd", "#fff5f8"]);

    return pts;
  }

  function stopBouquetAnim() {
    if (bouquetRafId) {
      cancelAnimationFrame(bouquetRafId);
      bouquetRafId = null;
    }
  }

  function startBouquetBloom() {
    if (!bouquetCanvas) return;
    stopBouquetAnim();
    if (!bouquetPoints) bouquetPoints = buildBouquetGeometry();

    const ctx = bouquetCanvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = 380;
    const H = 360;
    bouquetCanvas.width = W * dpr;
    bouquetCanvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    bouquetSparkles = Array.from({ length: 18 }, () => ({
      x: 52 + Math.random() * 276,
      y: 34 + Math.random() * 260,
      vy: -(0.18 + Math.random() * 0.28),
      phase: Math.random() * Math.PI * 2,
      size: 6 + Math.random() * 6,
      glyph: Math.random() > 0.48 ? "♥" : "✦",
      color: Math.random() > 0.4 ? "#ffd166" : "#ff9eb5",
    }));

    bouquetStartTime = performance.now();

    function drawFrame(now) {
      const elapsed = (now - bouquetStartTime) / 1000;
      const progress = prefersReducedMotion ? 1.5 : Math.min(1.5, 0.22 + elapsed / 1.35);

      ctx.clearRect(0, 0, W, H);

      // Soft warm radial aura behind bouquet
      const aura = ctx.createRadialGradient(190, 130, 14, 190, 150, 185);
      aura.addColorStop(0, "rgba(255, 111, 150, 0.24)");
      aura.addColorStop(0.55, "rgba(255, 209, 102, 0.08)");
      aura.addColorStop(1, "rgba(20, 8, 20, 0)");
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, W, H);

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      // Helper for letter groups ("ever", "grow", "always")
      const drawCurveLetters = (list, span) => {
        list.forEach((p, idx) => {
          const revealAt = p.layer + (idx / Math.max(1, list.length)) * span;
          const alpha = Math.max(0, Math.min(1, (progress - revealAt) * 5.2));
          if (alpha <= 0.01) return;
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.font = `700 ${p.size}px "Playfair Display", Georgia, serif`;
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 7;
          ctx.fillText(p.ch, 0, 0);
          ctx.restore();
        });
      };

      drawCurveLetters(bouquetPoints.stem, 0.28);
      drawCurveLetters(bouquetPoints.leaf, 0.26);
      drawCurveLetters(bouquetPoints.ribbon, 0.24);

      // Blooming "love" petals expanding outward from each rose center
      bouquetPoints.petals.forEach((p) => {
        const local = Math.max(0, Math.min(1, (progress - p.delay) * 2.8));
        if (local <= 0.01) return;
        const ease = 1 - Math.pow(1 - local, 3);
        const breathe = prefersReducedMotion ? 1 : 1 + Math.sin(elapsed * 2.1 + p.x * 0.03) * 0.025;
        const px = p.cx + (p.x - p.cx) * ease * breathe;
        const py = p.cy + (p.y - p.cy) * ease * breathe;
        ctx.save();
        ctx.globalAlpha = ease;
        ctx.translate(px, py);
        ctx.rotate(p.angle + (1 - ease) * 0.65);
        ctx.font = `700 ${p.size * (0.6 + 0.4 * ease)}px "Playfair Display", Georgia, serif`;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 9;
        ctx.fillText(p.ch, 0, 0);
        ctx.restore();
      });

      // Gentle rising floating hearts & golden sparkles
      bouquetSparkles.forEach((s) => {
        if (!prefersReducedMotion) {
          s.y += s.vy;
          if (s.y < 18) {
            s.y = 320;
            s.x = 64 + Math.random() * 252;
          }
        }
        const a = Math.max(0, (0.35 + 0.55 * Math.sin(elapsed * 2.8 + s.phase)) * Math.min(1, progress));
        ctx.save();
        ctx.globalAlpha = a;
        ctx.font = `${s.size}px sans-serif`;
        ctx.fillStyle = s.color;
        ctx.shadowColor = s.color;
        ctx.shadowBlur = 6;
        ctx.fillText(s.glyph, s.x, s.y);
        ctx.restore();
      });

      const modalOpen = document.getElementById("modal-promise").classList.contains("is-open");
      if (!prefersReducedMotion && modalOpen && !promiseMainContent.classList.contains("hidden")) {
        bouquetRafId = requestAnimationFrame(drawFrame);
      } else {
        bouquetRafId = null;
      }
    }

    bouquetRafId = requestAnimationFrame(drawFrame);
  }

  function resetPromiseModal() {
    promiseSealBroken = false;
    stopBouquetAnim();
    waxScrollCard.classList.remove("is-breaking");
    promiseSealStage.classList.remove("hidden");
    promiseMainContent.classList.add("hidden");
    loveExplosion.classList.add("hidden");
  }

  function breakPromiseSeal() {
    if (promiseSealBroken) return;
    promiseSealBroken = true;
    waxScrollCard.classList.add("is-breaking");
    playPopSound();
    const r = waxScrollCard.getBoundingClientRect();
    burstConfetti(r.left + r.width / 2, r.top + r.height / 2, 68, 0.92);

    setTimeout(() => {
      promiseSealStage.classList.add("hidden");
      promiseMainContent.classList.remove("hidden");
      const dialog = document.querySelector(".modal__dialog--promise-scroll");
      if (dialog) dialog.scrollTop = 0;
      startBouquetBloom();
    }, 460);
  }

  if (bouquetReplayBtn) {
    bouquetReplayBtn.addEventListener("click", () => {
      playStarChime();
      startBouquetBloom();
    });
  }

  waxScrollCard.addEventListener("click", breakPromiseSeal);
  waxScrollCard.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      breakPromiseSeal();
    }
  });
  breakSealBtn.addEventListener("click", breakPromiseSeal);
  promiseResealBtn.addEventListener("click", resetPromiseModal);

  sealPromiseBtn.addEventListener("click", () => {
    stopBouquetAnim();
    const rect = sealPromiseBtn.getBoundingClientRect();
    burstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 130, 1.15);
    setTimeout(() => {
      burstConfetti(window.innerWidth * 0.5, window.innerHeight * 0.4, 85, 0.96);
    }, 240);
    setTimeout(() => {
      burstConfetti(window.innerWidth * 0.3, window.innerHeight * 0.48, 55, 0.85);
      burstConfetti(window.innerWidth * 0.7, window.innerHeight * 0.48, 55, 0.85);
    }, 480);
    playPopSound();

    promiseMainContent.classList.add("hidden");
    loveExplosion.classList.remove("hidden");
  });

  loveBackBtn.addEventListener("click", () => {
    stopBouquetAnim();
    closeModal(document.getElementById("modal-promise"));
    setTimeout(resetPromiseModal, 360);
  });

  // Promise modal reset handled centrally inside the guarded [data-open-modal] click handler.

  // ---------------- Interactive Catchable Diagonal Shooting Stars on Stage 3 Hub ----------------
  const STAR_COUNT_KEY = "moon_2027_caught_stars_v1";
  const STAR_WISHES = [
    "I love you! 💖",
    "Forever Moon 🌙",
    "Make a wish! ✨",
    "তুমি আমার শান্তি!",
    "So lucky to have u!",
    "হাতটা ছাড়ো না ♥",
    "নিজের সংসার ইনশাআল্লাহ!",
    "Happy 2027, jan! 🎉",
  ];
  const STAR_ICONS = ["⭐", "🌟", "✨", "💫"];
  let starTimer = null;
  let caughtStars = 0;
  try {
    const savedStars = parseInt(localStorage.getItem(STAR_COUNT_KEY) || "0", 10);
    if (Number.isFinite(savedStars) && savedStars > 0) caughtStars = savedStars;
  } catch {
    // ignore
  }

  function saveStarCount() {
    try {
      localStorage.setItem(STAR_COUNT_KEY, String(caughtStars));
    } catch {
      // ignore
    }
  }

  function playStarChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!sfxCtx) sfxCtx = new AudioCtx();
      if (sfxCtx.state === "suspended") sfxCtx.resume();
      const now = sfxCtx.currentTime;
      const notes = [783.99, 1046.5, 1318.5];
      notes.forEach((freq, i) => {
        const osc = sfxCtx.createOscillator();
        const gain = sfxCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + i * 0.045);
        gain.gain.setValueAtTime(0.001, now + i * 0.045);
        gain.gain.exponentialRampToValueAtTime(0.075, now + i * 0.045 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.045 + 0.34);
        osc.connect(gain);
        gain.connect(sfxCtx.destination);
        osc.start(now + i * 0.045);
        osc.stop(now + i * 0.045 + 0.36);
      });
    } catch {
      // ignore
    }
  }

  function spawnShootingStar() {
    if (!stageHub.classList.contains("stage--active") || !fallingStarsLayer) return;
    if (fallingStarsLayer.children.length >= 8) return;

    const star = document.createElement("div");
    star.className = "catch-star";
    star.setAttribute("aria-hidden", "true");

    const head = document.createElement("span");
    head.className = "catch-star__head";
    head.textContent = STAR_ICONS[Math.floor(Math.random() * STAR_ICONS.length)];
    const tail = document.createElement("span");
    tail.className = "catch-star__tail";
    star.appendChild(tail);
    star.appendChild(head);

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const fromRight = Math.random() > 0.35;
    const startX = fromRight ? vw * (0.28 + Math.random() * 0.72) : vw * (0.04 + Math.random() * 0.65);
    const startY = -55 - Math.random() * 35;
    const dx = fromRight ? -(vw * (0.38 + Math.random() * 0.36)) : vw * (0.38 + Math.random() * 0.36);
    const dy = vh + 140;
    const tailAngleDeg = (Math.atan2(-dy, -dx) * 180) / Math.PI;
    const dur = 5.0 + Math.random() * 2.2;

    star.style.setProperty("--start-x", `${startX}px`);
    star.style.setProperty("--start-y", `${startY}px`);
    star.style.setProperty("--end-x", `${startX + dx}px`);
    star.style.setProperty("--end-y", `${startY + dy}px`);
    star.style.setProperty("--tail-rot", `${tailAngleDeg}deg`);
    star.style.setProperty("--tail-len", `${105 + Math.random() * 55}px`);
    star.style.setProperty("--fall-dur", `${dur}s`);

    star.dataset.caught = "0";
    star.addEventListener("animationend", () => {
      if (star.dataset.caught !== "1") star.remove();
    });

    fallingStarsLayer.appendChild(star);
  }

  function catchStarElement(star) {
    if (!star || star.dataset.caught === "1") return;
    star.dataset.caught = "1";

    const rect = star.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const vw = window.innerWidth;

    star.style.setProperty("--catch-x", `${rect.left}px`);
    star.style.setProperty("--catch-y", `${rect.top}px`);
    star.classList.add("is-caught");

    const prevStars = caughtStars;
    caughtStars += 1;
    saveStarCount();
    starScorePill.classList.remove("is-bump");
    void starScorePill.offsetWidth;
    starScorePill.classList.add("is-bump");
    setTimeout(() => starScorePill.classList.remove("is-bump"), 220);

    const justUnlocked = [];
    if (prevStars < 10 && caughtStars >= 10) justUnlocked.push("modal-letter");
    if (prevStars < 20 && caughtStars >= 20) justUnlocked.push("modal-gallery", "modal-promise");
    if (prevStars < 50 && caughtStars >= 50) justUnlocked.push("modal-chat");

    updateStarUnlockUI(justUnlocked);

    if (justUnlocked.length > 0) {
      playPopSound();
      burstConfetti(window.innerWidth * 0.5, window.innerHeight * 0.35, 110, 1.08);
      if (justUnlocked.includes("modal-letter")) {
        showToast("🎉 ১০টি তারা ধরেছো! \"তোমার জন্য চিঠি\" খুলে গেছে! 💌", 3200);
      } else if (justUnlocked.includes("modal-gallery")) {
        showToast("🎉 ২০টি তারা ধরেছো! \"১৫টি স্মৃতি\" ও \"প্রতিশ্রুতি\" খুলে গেছে! 📸💝", 3400);
      } else if (justUnlocked.includes("modal-chat")) {
        showToast("🎉 ৫০টি তারা ধরেছো! \"আমাদের ছোট্ট চ্যাট\" আনলক হয়েছে! 💬💖", 3600);
      }
    } else {
      playStarChime();
      burstConfetti(cx, cy, 28, 0.78);
    }

    const wish = document.createElement("span");
    wish.className = "star-wish-float bn";
    wish.textContent = STAR_WISHES[Math.floor(Math.random() * STAR_WISHES.length)];
    wish.style.left = `${Math.min(vw - 88, Math.max(88, cx))}px`;
    wish.style.top = `${Math.max(44, cy - 12)}px`;
    document.body.appendChild(wish);
    setTimeout(() => wish.remove(), 1120);

    setTimeout(() => star.remove(), 380);
  }

  // Non-blocking sky hit-test: stars NEVER block taps on cards/buttons/scroll on mobile!
  function tryCatchStarAt(clientX, clientY, target) {
    if (!stageHub.classList.contains("stage--active") || activeModal) return;
    if (target && target.closest("button, a, input, .surprise-card, .hub-song-card, .music-widget, .modal, .lightbox")) {
      return;
    }
    const stars = fallingStarsLayer ? fallingStarsLayer.querySelectorAll(".catch-star") : [];
    const hitRadius = 64; // Extra-generous thumb hitbox for mobile!
    for (const star of stars) {
      if (star.dataset.caught === "1") continue;
      const r = star.getBoundingClientRect();
      const sx = r.left + r.width / 2;
      const sy = r.top + r.height / 2;
      if (Math.hypot(clientX - sx, clientY - sy) <= hitRadius) {
        catchStarElement(star);
        break;
      }
    }
  }

  stageHub.addEventListener("pointerdown", (e) => {
    tryCatchStarAt(e.clientX, e.clientY, e.target);
  });

  function startFallingStars() {
    if (starTimer) return;
    spawnShootingStar();
    setTimeout(spawnShootingStar, 320);
    setTimeout(spawnShootingStar, 760);
    starTimer = setInterval(spawnShootingStar, 900);
  }

  function stopFallingStars() {
    clearInterval(starTimer);
    starTimer = null;
    if (fallingStarsLayer) fallingStarsLayer.innerHTML = "";
  }

  // ---------------- Modal 4: Real Two-Phone 24h Encrypted Messenger (PIN "2024") ----------------
  const CHAT_STORAGE_KEY = "moon_2027_messenger_v2";
  const CHAT_SENDER_KEY = "moon_2027_messenger_sender";
  const CHAT_TTL_MS = 24 * 60 * 60 * 1000; // Strictly auto-delete after 24 hours (1 day)
  const CHAT_APP_SALT = "MoonAndJaan_NewYear_2027_Private_Salt_v2";
  const CHAT_MAX_RETAINED = 40;
  const CHAT_MQTT_BROKERS = [
    "wss://broker.emqx.io:8084/mqtt",
    "wss://broker.hivemq.com:8884/mqtt",
  ];

  let chatUnlocked = false;
  let chatPinValue = "";
  let chatPinLocked = false;
  let activeSender = "moon";
  try {
    const savedSender = localStorage.getItem(CHAT_SENDER_KEY);
    if (savedSender === "moon" || savedSender === "him") activeSender = savedSender;
  } catch {
    // ignore
  }

  let chatTopic = "";
  let chatCryptoKey = null;
  let chatSockets = [];
  let chatReconnectTimers = {};
  let chatPingTimer = null;
  let chatExpiryTimer = null;
  let chatPendingPublishes = [];
  let chatHistory = [];
  let chatSeenIds = new Set();
  const CHAT_META_KEY = "moon_2027_messenger_meta_v1";
  let chatClearedAt = 0;
  let chatDeletedIds = new Set();
  try {
    const metaRaw = localStorage.getItem(CHAT_META_KEY);
    if (metaRaw) {
      const meta = JSON.parse(metaRaw);
      if (typeof meta.clearedAt === "number") chatClearedAt = meta.clearedAt;
      if (Array.isArray(meta.deletedIds)) {
        meta.deletedIds.slice(-120).forEach((id) => chatDeletedIds.add(String(id)));
      }
    }
  } catch {
    // ignore
  }
  const chatTextEnc = new TextEncoder();
  const chatTextDec = new TextDecoder();

  function saveChatMeta() {
    try {
      localStorage.setItem(
        CHAT_META_KEY,
        JSON.stringify({
          clearedAt: chatClearedAt,
          deletedIds: Array.from(chatDeletedIds).slice(-120),
        })
      );
    } catch {
      // ignore
    }
  }

  function formatMsgTime(ts) {
    try {
      return new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    } catch {
      return "";
    }
  }

  function pruneExpiredMessages(list) {
    const cutoff = Math.max(Date.now() - CHAT_TTL_MS, chatClearedAt);
    return list.filter(
      (m) =>
        m &&
        typeof m.ts === "number" &&
        m.ts > cutoff &&
        typeof m.text === "string" &&
        !chatDeletedIds.has(m.id)
    );
  }

  function loadLocalChat() {
    try {
      const raw = localStorage.getItem(CHAT_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? pruneExpiredMessages(parsed) : [];
    } catch {
      return [];
    }
  }

  function saveLocalChat() {
    chatHistory = pruneExpiredMessages(chatHistory);
    chatHistory.sort((a, b) => a.ts - b.ts);
    try {
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(chatHistory));
    } catch {
      // ignore
    }
  }

  chatHistory = loadLocalChat();
  chatHistory.forEach((m) => {
    if (m.id) chatSeenIds.add(m.id);
  });

  // Web Crypto helpers (AES-GCM 256-bit client-side encryption derived from PIN "2024")
  function bytesToBase64(bytes) {
    let bin = "";
    for (let i = 0; i < bytes.length; i += 1) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }

  function base64ToBytes(b64) {
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function initChatCrypto() {
    if (chatCryptoKey && chatTopic) return;
    if (!window.crypto || !window.crypto.subtle) return;

    const topicHash = await crypto.subtle.digest(
      "SHA-256",
      chatTextEnc.encode(`${CHAT_APP_SALT}:${EXACT_PASSWORD}:topic`)
    );
    const hex = Array.from(new Uint8Array(topicHash))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("")
      .slice(0, 28);
    chatTopic = `mn27_${hex}`;

    const keyMaterial = await crypto.subtle.importKey(
      "raw",
      chatTextEnc.encode(`${EXACT_PASSWORD}:${CHAT_APP_SALT}`),
      "PBKDF2",
      false,
      ["deriveKey"]
    );
    chatCryptoKey = await crypto.subtle.deriveKey(
      {
        name: "PBKDF2",
        salt: chatTextEnc.encode(CHAT_APP_SALT),
        iterations: 100000,
        hash: "SHA-256",
      },
      keyMaterial,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"]
    );
  }

  async function encryptPayload(obj) {
    await initChatCrypto();
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const encoded = chatTextEnc.encode(JSON.stringify(obj));
    const cipher = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, chatCryptoKey, encoded);
    return `v2:${bytesToBase64(iv)}:${bytesToBase64(new Uint8Array(cipher))}`;
  }

  async function decryptPayload(str) {
    if (typeof str !== "string" || !str.startsWith("v2:")) return null;
    await initChatCrypto();
    const parts = str.split(":");
    if (parts.length !== 3) return null;
    const iv = base64ToBytes(parts[1]);
    const cipher = base64ToBytes(parts[2]);
    const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, chatCryptoKey, cipher);
    return JSON.parse(chatTextDec.decode(plain));
  }

  // Compact pure-JS MQTT 3.1.1 over WSS (zero external CDN, works on GitHub Pages + all phones!)
  function mqttEncodeVarLen(n) {
    const out = [];
    let val = n;
    do {
      let b = val % 128;
      val = Math.floor(val / 128);
      if (val > 0) b |= 0x80;
      out.push(b);
    } while (val > 0);
    return out;
  }

  function mqttEncodeStr(str) {
    const b = chatTextEnc.encode(str);
    return [b.length >> 8, b.length & 0xff, ...b];
  }

  function mqttConnectPkt(clientId) {
    // MQTT 3.1.1, Clean Session=1, Keep Alive=60s
    const vh = [0, 4, 77, 81, 84, 84, 4, 2, 0, 60];
    const pl = mqttEncodeStr(clientId);
    return new Uint8Array([0x10, ...mqttEncodeVarLen(vh.length + pl.length), ...vh, ...pl]);
  }

  function mqttSubscribePkt(packetId, topics) {
    const vh = [packetId >> 8, packetId & 0xff];
    const pl = [];
    topics.forEach((t) => {
      pl.push(...mqttEncodeStr(t), 0); // QoS 0
    });
    return new Uint8Array([0x82, ...mqttEncodeVarLen(vh.length + pl.length), ...vh, ...pl]);
  }

  function mqttPublishPkt(topic, payloadStr, retain) {
    const tBytes = mqttEncodeStr(topic);
    const pBytes = chatTextEnc.encode(payloadStr);
    const header = retain ? 0x31 : 0x30;
    return new Uint8Array([header, ...mqttEncodeVarLen(tBytes.length + pBytes.length), ...tBytes, ...pBytes]);
  }

  function mqttParsePackets(buf, onConnAck, onMsg) {
    let offset = 0;
    while (offset + 2 <= buf.length) {
      const h = buf[offset];
      let mult = 1;
      let rem = 0;
      let pos = offset + 1;
      let b = 0;
      let complete = true;
      do {
        if (pos >= buf.length) {
          complete = false;
          break;
        }
        b = buf[pos];
        pos += 1;
        rem += (b & 127) * mult;
        mult *= 128;
      } while ((b & 128) !== 0);
      if (!complete || pos + rem > buf.length) break;

      const type = h >> 4;
      if (type === 2 && rem >= 2) {
        onConnAck(buf[pos + 1]);
      } else if (type === 3 && rem >= 2) {
        const qos = (h >> 1) & 3;
        const retained = (h & 1) === 1;
        const tlen = (buf[pos] << 8) | buf[pos + 1];
        const topic = chatTextDec.decode(buf.subarray(pos + 2, pos + 2 + tlen));
        let pStart = pos + 2 + tlen;
        if (qos > 0) pStart += 2;
        if (pStart <= pos + rem) {
          const payload = chatTextDec.decode(buf.subarray(pStart, pos + rem));
          onMsg(topic, payload, retained);
        }
      }
      offset = pos + rem;
    }
    return buf.subarray(offset);
  }

  function setConnStatus(isOnline, text) {
    if (msgOnlineDot) msgOnlineDot.classList.toggle("is-offline", !isOnline);
    if (msgConnStatus) msgConnStatus.textContent = text;
  }

  function updateConnectedStatus() {
    const readyCount = chatSockets.filter((c) => c && c.ready && c.ws && c.ws.readyState === WebSocket.OPEN).length;
    if (readyCount > 0) {
      setConnStatus(true, "⏳ ২৪ ঘণ্টা পর অটো-ডিলিট • লাইভ কানেক্টেড");
    } else if (chatUnlocked) {
      setConnStatus(false, "⏳ পুনরায় সংযুক্ত হচ্ছে...");
    }
  }

  function updateSenderUI() {
    senderMoonBtn.classList.toggle("is-active", activeSender === "moon");
    senderHimBtn.classList.toggle("is-active", activeSender === "him");
  }

  function renderChatMessages() {
    const beforeLen = chatHistory.length;
    chatHistory = pruneExpiredMessages(chatHistory);
    if (chatHistory.length !== beforeLen) saveLocalChat();

    chatMessagesEl.innerHTML = "";
    if (chatHistory.length === 0) {
      const empty = document.createElement("div");
      empty.className = "msg-empty bn";
      empty.innerHTML =
        '<span class="msg-empty__icon" aria-hidden="true">💬</span>এখনো কোনো মেসেজ নেই।<br />নিচে প্রথম মেসেজটা লিখো — দুজনের ফোনেই দেখা যাবে, ২৪ ঘণ্টা পর অটো-ডিলিট হবে।';
      chatMessagesEl.appendChild(empty);
      return;
    }

    const fragment = document.createDocumentFragment();
    chatHistory.forEach((msg) => {
      const isMine = msg.sender === activeSender;
      const bubble = document.createElement("div");
      bubble.className = `msg-bubble bn ${isMine ? "msg-bubble--moon" : "msg-bubble--him"}`;

      const nameEl = document.createElement("span");
      nameEl.className = "msg-bubble__name";
      nameEl.textContent = msg.sender === "moon" ? "Moon 🌙" : "তোমার জান 💖";

      const textNode = document.createTextNode(msg.text);

      const meta = document.createElement("span");
      meta.className = "msg-bubble__meta";
      const timeSpan = document.createElement("span");
      timeSpan.textContent = formatMsgTime(msg.ts);
      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "msg-del-btn";
      delBtn.title = "Delete message";
      delBtn.setAttribute("aria-label", "Delete message");
      delBtn.textContent = "×";
      delBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        deleteSingleChatMessage(msg.id);
      });
      meta.appendChild(timeSpan);
      meta.appendChild(delBtn);

      bubble.appendChild(nameEl);
      bubble.appendChild(textNode);
      bubble.appendChild(meta);
      fragment.appendChild(bubble);
    });

    chatMessagesEl.appendChild(fragment);
    chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
  }

  function normalizeIncomingMsg(msg) {
    if (!msg || !msg.id || typeof msg.text !== "string" || typeof msg.ts !== "number") return null;
    const cutoff = Math.max(Date.now() - CHAT_TTL_MS, chatClearedAt);
    if (msg.ts <= cutoff || chatDeletedIds.has(String(msg.id))) return null;
    return {
      id: String(msg.id).slice(0, 64),
      sender: msg.sender === "him" ? "him" : "moon",
      text: msg.text.slice(0, 500),
      ts: msg.ts,
    };
  }

  async function publishStateSnapshot() {
    await initChatCrypto();
    if (!chatTopic) return false;
    const stateTopic = `${chatTopic}/state`;
    const snapshot = chatHistory.slice(-CHAT_MAX_RETAINED);
    const statePayload = await encryptPayload({
      v: 2,
      msgs: snapshot,
      clearedAt: chatClearedAt,
      deletedIds: Array.from(chatDeletedIds).slice(-60),
    });
    const sent = publishToConnectedBrokers(stateTopic, statePayload, true);
    if (!sent) {
      chatPendingPublishes = chatPendingPublishes.filter((p) => p.topic !== stateTopic);
      chatPendingPublishes.push({ topic: stateTopic, payload: statePayload, retain: true });
    }
    return sent;
  }

  async function deleteSingleChatMessage(msgId) {
    if (!msgId) return;
    chatDeletedIds.add(msgId);
    chatSeenIds.delete(msgId);
    chatHistory = chatHistory.filter((m) => m.id !== msgId);
    saveChatMeta();
    saveLocalChat();
    renderChatMessages();
    showToast("মেসেজটি ডিলিট হয়েছে", 1500);

    try {
      await initChatCrypto();
      if (!chatTopic) return;
      const liveTopic = `${chatTopic}/live`;
      const delPayload = await encryptPayload({ v: 2, type: "delete", id: msgId, ts: Date.now() });
      const liveSent = publishToConnectedBrokers(liveTopic, delPayload, false);
      if (!liveSent) chatPendingPublishes.push({ topic: liveTopic, payload: delPayload, retain: false });
      await publishStateSnapshot();
    } catch {
      // local delete already applied
    }
  }

  async function clearAllChatEverywhere() {
    const clearedAt = Date.now();
    chatClearedAt = Math.max(chatClearedAt, clearedAt);
    chatHistory = [];
    chatSeenIds.clear();
    chatDeletedIds.clear();
    saveChatMeta();
    saveLocalChat();
    renderChatMessages();
    if (chatConfirmBar) chatConfirmBar.classList.add("hidden");
    showToast("সব চ্যাট দুজনের ফোন থেকেই ডিলিট হয়েছে 🗑", 2200);

    try {
      await initChatCrypto();
      if (!chatTopic) return;
      const liveTopic = `${chatTopic}/live`;
      const clearPayload = await encryptPayload({ v: 2, type: "clear", clearedAt: chatClearedAt });
      const liveSent = publishToConnectedBrokers(liveTopic, clearPayload, false);
      if (!liveSent) chatPendingPublishes.push({ topic: liveTopic, payload: clearPayload, retain: false });
      await publishStateSnapshot();
    } catch {
      // local clear already applied
    }
  }

  async function ingestEncryptedEnvelope(rawStr, playSound = false) {
    try {
      const data = await decryptPayload(rawStr);
      if (!data) return false;

      // Sync remote "clear all" command across both phones
      if (data.type === "clear" && typeof data.clearedAt === "number") {
        if (data.clearedAt > chatClearedAt) {
          chatClearedAt = data.clearedAt;
          chatHistory = pruneExpiredMessages(chatHistory);
          chatSeenIds = new Set(chatHistory.map((m) => m.id));
          saveChatMeta();
          saveLocalChat();
          renderChatMessages();
        }
        return true;
      }

      // Sync remote single-message delete across both phones
      if (data.type === "delete" && data.id) {
        const delId = String(data.id);
        chatDeletedIds.add(delId);
        chatSeenIds.delete(delId);
        const before = chatHistory.length;
        chatHistory = chatHistory.filter((m) => m.id !== delId);
        saveChatMeta();
        if (chatHistory.length !== before) {
          saveLocalChat();
          renderChatMessages();
        }
        return true;
      }

      // Apply retained metadata (clearedAt & deletedIds) if present
      let changed = false;
      if (typeof data.clearedAt === "number" && data.clearedAt > chatClearedAt) {
        chatClearedAt = data.clearedAt;
        const before = chatHistory.length;
        chatHistory = pruneExpiredMessages(chatHistory);
        if (chatHistory.length !== before) changed = true;
        saveChatMeta();
      }
      if (Array.isArray(data.deletedIds)) {
        data.deletedIds.forEach((id) => chatDeletedIds.add(String(id)));
        const before = chatHistory.length;
        chatHistory = pruneExpiredMessages(chatHistory);
        if (chatHistory.length !== before) changed = true;
        saveChatMeta();
      }

      const items = Array.isArray(data)
        ? data
        : Array.isArray(data.msgs)
          ? data.msgs
          : data.msg
            ? [data.msg]
            : [data];

      let added = false;
      let shouldChime = false;
      items.forEach((rawItem) => {
        const clean = normalizeIncomingMsg(rawItem);
        if (!clean || chatSeenIds.has(clean.id)) return;
        chatSeenIds.add(clean.id);
        chatHistory.push(clean);
        added = true;
        if (playSound && clean.sender !== activeSender) shouldChime = true;
      });

      if (added || changed) {
        chatSeenIds = new Set(chatHistory.map((m) => m.id));
        saveLocalChat();
        renderChatMessages();
        if (shouldChime) playStarChime();
      }
      return added || changed;
    } catch {
      return false;
    }
  }

  function publishToConnectedBrokers(topic, payloadStr, retain) {
    let sent = 0;
    const pkt = mqttPublishPkt(topic, payloadStr, retain);
    chatSockets.forEach((client) => {
      if (client && client.ready && client.ws && client.ws.readyState === WebSocket.OPEN) {
        try {
          client.ws.send(pkt);
          sent += 1;
        } catch {
          // ignore
        }
      }
    });
    return sent > 0;
  }

  function flushPendingPublishes() {
    if (chatPendingPublishes.length === 0) return;
    const remaining = [];
    chatPendingPublishes.forEach((item) => {
      if (!publishToConnectedBrokers(item.topic, item.payload, item.retain)) {
        remaining.push(item);
      }
    });
    chatPendingPublishes = remaining.slice(-20);
  }

  function scheduleBrokerReconnect(idx) {
    if (!chatUnlocked) return;
    clearTimeout(chatReconnectTimers[idx]);
    chatReconnectTimers[idx] = setTimeout(() => {
      if (chatUnlocked) connectMqttBroker(idx);
    }, 2800);
  }

  function connectMqttBroker(idx) {
    if (!chatUnlocked || !chatTopic) return;
    const url = CHAT_MQTT_BROKERS[idx];
    const existing = chatSockets[idx];
    if (existing && existing.ws) {
      try {
        existing.ws.onclose = null;
        existing.ws.close();
      } catch {
        // ignore
      }
    }

    const client = { ws: null, ready: false, pending: new Uint8Array(0), pktId: 1 };
    chatSockets[idx] = client;

    const liveTopic = `${chatTopic}/live`;
    const stateTopic = `${chatTopic}/state`;

    try {
      const ws = new WebSocket(url, "mqtt");
      ws.binaryType = "arraybuffer";
      client.ws = ws;

      ws.onopen = () => {
        if (!chatUnlocked) {
          ws.close();
          return;
        }
        const cid = `mn27_${idx}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
        ws.send(mqttConnectPkt(cid));
      };

      ws.onmessage = (ev) => {
        if (!(ev.data instanceof ArrayBuffer)) return;
        const chunk = new Uint8Array(ev.data);
        const merged = new Uint8Array(client.pending.length + chunk.length);
        merged.set(client.pending);
        merged.set(chunk, client.pending.length);
        client.pending = mqttParsePackets(
          merged,
          (rc) => {
            if (rc === 0) {
              client.ready = true;
              client.pktId += 1;
              ws.send(mqttSubscribePkt(client.pktId, [liveTopic, stateTopic]));
              updateConnectedStatus();
              flushPendingPublishes();
            } else {
              client.ready = false;
              ws.close();
            }
          },
          (topic, payload, retained) => {
            if (!payload) return;
            const isLive = topic === liveTopic && !retained;
            ingestEncryptedEnvelope(payload, isLive);
          }
        );
      };

      ws.onerror = () => {
        client.ready = false;
        updateConnectedStatus();
      };

      ws.onclose = () => {
        client.ready = false;
        updateConnectedStatus();
        scheduleBrokerReconnect(idx);
      };
    } catch {
      client.ready = false;
      updateConnectedStatus();
      scheduleBrokerReconnect(idx);
    }
  }

  function disconnectLiveChat() {
    Object.values(chatReconnectTimers).forEach((t) => clearTimeout(t));
    chatReconnectTimers = {};
    chatSockets.forEach((client) => {
      if (client && client.ws) {
        try {
          client.ws.onclose = null;
          client.ws.close();
        } catch {
          // ignore
        }
      }
    });
    chatSockets = [];
    clearInterval(chatPingTimer);
    chatPingTimer = null;
    clearInterval(chatExpiryTimer);
    chatExpiryTimer = null;
  }

  async function connectLiveChat() {
    disconnectLiveChat();
    if (!chatUnlocked) return;
    await initChatCrypto();
    if (!chatTopic) {
      setConnStatus(false, "এই ব্রাউজারে এনক্রিপ্টেড চ্যাট সাপোর্ট নেই");
      return;
    }

    setConnStatus(true, "⏳ ২৪ ঘণ্টা পর অটো-ডিলিট • সংযুক্ত হচ্ছে...");
    CHAT_MQTT_BROKERS.forEach((_, idx) => connectMqttBroker(idx));

    // MQTT keepalive PINGREQ every 25s so mobile networks keep the live pipe open
    chatPingTimer = setInterval(() => {
      if (!chatUnlocked) return;
      const pingPkt = new Uint8Array([0xc0, 0x00]);
      let anyOpen = false;
      chatSockets.forEach((client, idx) => {
        if (client && client.ready && client.ws && client.ws.readyState === WebSocket.OPEN) {
          try {
            client.ws.send(pingPkt);
            anyOpen = true;
          } catch {
            scheduleBrokerReconnect(idx);
          }
        } else {
          connectMqttBroker(idx);
        }
      });
      if (!anyOpen) updateConnectedStatus();
    }, 25000);

    // Automatically prune any message that passes 24 hours
    chatExpiryTimer = setInterval(renderChatMessages, 60000);
  }

  function refreshLiveChat() {
    if (!chatUnlocked) return;
    connectLiveChat();
  }

  window.addEventListener("online", () => {
    if (chatUnlocked) refreshLiveChat();
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && chatUnlocked) {
      const hasOpen = chatSockets.some((c) => c && c.ready && c.ws && c.ws.readyState === WebSocket.OPEN);
      if (!hasOpen) refreshLiveChat();
    }
  });

  async function sendChatMessage(rawText) {
    const text = rawText.trim();
    if (!text) return;

    const msgObj = {
      id: `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`,
      sender: activeSender,
      text: text.slice(0, 500),
      ts: Date.now(),
    };

    // Show instantly on sender's screen
    chatSeenIds.add(msgObj.id);
    chatHistory.push(msgObj);
    saveLocalChat();
    renderChatMessages();
    chatInput.value = "";

    // Encrypt & broadcast live + save latest 24h retained snapshot so both phones stay synced!
    try {
      await initChatCrypto();
      if (!chatTopic) throw new Error("crypto unavailable");
      const liveTopic = `${chatTopic}/live`;
      const stateTopic = `${chatTopic}/state`;
      const livePayload = await encryptPayload(msgObj);
      const liveSent = publishToConnectedBrokers(liveTopic, livePayload, false);
      if (!liveSent) {
        chatPendingPublishes.push({ topic: liveTopic, payload: livePayload, retain: false });
      }
      const stateSent = await publishStateSnapshot();

      if (liveSent || stateSent) {
        setConnStatus(true, "⏳ ২৪ ঘণ্টা পর অটো-ডিলিট • লাইভ কানেক্টেড");
      } else {
        setConnStatus(false, "⏳ কানেক্ট হলেই মেসেজ পৌঁছে যাবে...");
        refreshLiveChat();
      }
    } catch {
      setConnStatus(false, "নেটওয়ার্ক সমস্যা — পরে আবার চেষ্টা করো");
      showToast("মেসেজ পাঠাতে সমস্যা হয়েছে, নেট চেক করো!", 2600);
    }
  }

  function renderChatPinDots() {
    chatPinDotEls.forEach((dot, idx) => {
      dot.classList.toggle("is-filled", idx < chatPinValue.length);
    });
  }

  function resetChatPin() {
    chatPinValue = "";
    chatPinLocked = false;
    chatPinDotsEl.classList.remove("is-error", "is-success");
    renderChatPinDots();
  }

  function showChatLock() {
    chatUnlocked = false;
    disconnectLiveChat();
    chatLockView.classList.remove("hidden");
    chatRoomView.classList.add("hidden");
    chatLockError.textContent = "";
    resetChatPin();
  }

  function showChatRoom() {
    chatUnlocked = true;
    chatLockView.classList.add("hidden");
    chatRoomView.classList.remove("hidden");
    updateSenderUI();
    renderChatMessages();
    connectLiveChat();
    setTimeout(() => chatInput.focus(), 160);
  }

  function submitChatPin() {
    if (chatPinLocked) return;
    if (chatPinValue.length < 4) {
      chatLockError.textContent = "৪ ডিজিটের পিন দাও, জান! 💕";
      playCuteBoop();
      return;
    }

    if (chatPinValue !== EXACT_PASSWORD) {
      chatPinLocked = true;
      chatLockError.textContent = "Oops! Wrong year, jaan! Try the year our relation started 💕";
      chatPinDotsEl.classList.remove("is-error");
      void chatPinDotsEl.offsetWidth;
      chatPinDotsEl.classList.add("is-error");
      playCuteBoop();
      setTimeout(resetChatPin, 620);
      return;
    }

    chatPinLocked = true;
    chatLockError.textContent = "";
    chatPinDotsEl.classList.add("is-success");
    playPopSound();
    const r = chatPinDotsEl.getBoundingClientRect();
    burstConfetti(r.left + r.width / 2, r.top + r.height / 2, 46, 0.8);

    setTimeout(() => {
      chatPinLocked = false;
      showChatRoom();
    }, 380);
  }

  function handleChatDigit(digit) {
    if (chatPinLocked || chatPinValue.length >= 4) return;
    if (chatLockError.textContent) chatLockError.textContent = "";
    chatPinValue += digit;
    renderChatPinDots();
    if (chatPinValue.length === 4) setTimeout(submitChatPin, 140);
  }

  chatDialKeys.forEach((btn) => {
    btn.addEventListener("click", () => {
      const d = btn.dataset.chatDigit;
      const action = btn.dataset.chatAction;
      if (d !== undefined) handleChatDigit(d);
      else if (action === "backspace") {
        if (!chatPinLocked && chatPinValue.length > 0) {
          chatPinValue = chatPinValue.slice(0, -1);
          renderChatPinDots();
        }
      } else if (action === "submit") {
        submitChatPin();
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (!activeModal || activeModal.id !== "modal-chat" || chatUnlocked) return;
    if (/^[0-9]$/.test(e.key)) handleChatDigit(e.key);
    else if (e.key === "Backspace" && !chatPinLocked && chatPinValue.length > 0) {
      chatPinValue = chatPinValue.slice(0, -1);
      renderChatPinDots();
    } else if (e.key === "Enter") {
      submitChatPin();
    }
  });

  [senderMoonBtn, senderHimBtn].forEach((btn) => {
    btn.addEventListener("click", () => {
      activeSender = btn.dataset.sender === "him" ? "him" : "moon";
      try {
        localStorage.setItem(CHAT_SENDER_KEY, activeSender);
      } catch {
        // ignore
      }
      updateSenderUI();
      renderChatMessages();
    });
  });

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    sendChatMessage(chatInput.value);
  });

  chatSyncBtn.addEventListener("click", () => {
    refreshLiveChat();
    showToast("রিফ্রেশ হচ্ছে... ↻", 1200);
  });

  chatClearBtn.addEventListener("click", () => {
    if (!chatConfirmBar) {
      clearAllChatEverywhere();
      return;
    }
    chatConfirmBar.classList.toggle("hidden");
  });

  if (chatConfirmYes) {
    chatConfirmYes.addEventListener("click", clearAllChatEverywhere);
  }
  if (chatConfirmNo) {
    chatConfirmNo.addEventListener("click", () => {
      if (chatConfirmBar) chatConfirmBar.classList.add("hidden");
    });
  }

  chatRelockBtn.addEventListener("click", showChatLock);

  // Chat modal open handled centrally inside the guarded [data-open-modal] click handler.

  // ---------------- Modal 5: Fullscreen Realistic Fireworks ("আতশবাজি") Show ----------------
  const fwCtx = fireworksCanvas ? fireworksCanvas.getContext("2d") : null;
  const FW_PALETTE = [
    ["#ffd166", "#fff4b8", "#ff9f1c"],
    ["#ff6f96", "#ffc2d9", "#ff2f72"],
    ["#7ef0dc", "#d6fff6", "#2ec4b6"],
    ["#c8a8ff", "#efe5ff", "#9b5de5"],
    ["#ff9b71", "#ffe0cc", "#ff595e"],
  ];
  let fwRockets = [];
  let fwSparks = [];
  let fwRunning = false;
  let fwRafId = null;
  let fwAutoTimer = null;

  function resizeFireworksCanvas() {
    if (!fireworksCanvas || !fwCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    fireworksCanvas.width = Math.floor(w * dpr);
    fireworksCanvas.height = Math.floor(h * dpr);
    fireworksCanvas.style.width = `${w}px`;
    fireworksCanvas.style.height = `${h}px`;
    fwCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function playFireworkBoom() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!sfxCtx) sfxCtx = new AudioCtx();
      if (sfxCtx.state === "suspended") sfxCtx.resume();
      const now = sfxCtx.currentTime;

      // Soft warm thump
      const osc = sfxCtx.createOscillator();
      const gain = sfxCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(145, now);
      osc.frequency.exponentialRampToValueAtTime(38, now + 0.24);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.connect(gain);
      gain.connect(sfxCtx.destination);
      osc.start(now);
      osc.stop(now + 0.3);

      // Gentle sparkly crackle burst
      const bufSize = Math.floor(sfxCtx.sampleRate * 0.16);
      const buf = sfxCtx.createBuffer(1, bufSize, sfxCtx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i += 1) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.28));
      }
      const noise = sfxCtx.createBufferSource();
      noise.buffer = buf;
      const filter = sfxCtx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 1800 + Math.random() * 900;
      const ng = sfxCtx.createGain();
      ng.gain.setValueAtTime(0.06, now + 0.02);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      noise.connect(filter);
      filter.connect(ng);
      ng.connect(sfxCtx.destination);
      noise.start(now + 0.02);
    } catch {
      // silent ignore
    }
  }

  function showFireworkBurstCaption(x, y, forceMain = false) {
    if (!fwBurstMessages) return;
    if (fwBurstMessages.children.length >= 4) {
      fwBurstMessages.firstElementChild.remove();
    }
    const msgs = [
      "দেখো জান, সুন্দর না? তোমার জন্য! 💖",
      "দেখো জান, সুন্দর না? তোমার জন্য! ✨",
      "শুধু তোমার জন্য এই আতশবাজি, Moon! 🌙",
      "দেখো জান, সুন্দর না? তোমার জন্য! 🎆",
    ];
    const tag = document.createElement("span");
    tag.className = "fw-burst-msg bn";
    tag.textContent = forceMain ? msgs[0] : msgs[Math.floor(Math.random() * msgs.length)];
    const padX = Math.min(130, window.innerWidth * 0.34);
    const clampedX = Math.min(window.innerWidth - padX, Math.max(padX, x));
    const clampedY = Math.min(window.innerHeight - 120, Math.max(82, y));
    tag.style.left = `${clampedX}px`;
    tag.style.top = `${clampedY}px`;
    fwBurstMessages.appendChild(tag);
    setTimeout(() => tag.remove(), 2450);
  }

  function explodeFirework(x, y, isHeart = false, grand = false) {
    const colors = FW_PALETTE[Math.floor(Math.random() * FW_PALETTE.length)];
    const innerColors = FW_PALETTE[Math.floor(Math.random() * FW_PALETTE.length)];
    const count = grand ? 128 : isHeart ? 72 : 90;

    for (let i = 0; i < count; i += 1) {
      let vx;
      let vy;
      if (isHeart) {
        const t = (i / count) * Math.PI * 2;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        const scale = (grand ? 0.36 : 0.27) + Math.random() * 0.06;
        vx = hx * scale;
        vy = hy * scale;
      } else {
        const angle = (i / count) * Math.PI * 2 + Math.random() * 0.14;
        const maxSpeed = grand ? 8.8 : 6.4;
        const speed = 1.6 + Math.pow(Math.random(), 0.65) * maxSpeed;
        vx = Math.cos(angle) * speed;
        vy = Math.sin(angle) * speed;
      }
      fwSparks.push({
        x,
        y,
        px: x,
        py: y,
        vx,
        vy,
        alpha: 1,
        decay: (grand ? 0.0085 : 0.011) + Math.random() * 0.009,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: (grand ? 2.6 : 2.0) + Math.random() * 2.2,
      });
    }

    // Extra dazzling inner golden ring for big rockets!
    if (grand) {
      for (let j = 0; j < 44; j += 1) {
        const a = (j / 44) * Math.PI * 2;
        const sp = 2.6 + Math.random() * 1.4;
        fwSparks.push({
          x,
          y,
          px: x,
          py: y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          alpha: 1,
          decay: 0.014,
          color: innerColors[0],
          size: 3.1,
        });
      }
      showFireworkBurstCaption(x, y, true);
    } else if (Math.random() > 0.55) {
      showFireworkBurstCaption(x, y, false);
    }

    playFireworkBoom();
  }

  function launchFirework(targetX, targetY, grand = false) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const tx = typeof targetX === "number" ? targetX : w * (0.14 + Math.random() * 0.72);
    const ty = typeof targetY === "number" ? targetY : h * (0.14 + Math.random() * 0.36);
    const sx = grand ? w * 0.5 + (Math.random() - 0.5) * 60 : w * (0.2 + Math.random() * 0.6);
    const sy = h + 16;
    const frames = grand ? 34 : 26 + Math.floor(Math.random() * 12);
    const colors = FW_PALETTE[Math.floor(Math.random() * FW_PALETTE.length)];

    fwRockets.push({
      x: sx,
      y: sy,
      vx: (tx - sx) / frames,
      vy: (ty - sy) / frames,
      targetY: ty,
      color: grand ? "#ffe28a" : colors[0],
      isHeart: Math.random() > 0.58,
      grand,
      life: frames,
    });
  }

  function stepFireworks() {
    if (!fwRunning || !fwCtx) return;
    const w = window.innerWidth;
    const h = window.innerHeight;

    // Trail fade for rich glowing sky streaks
    fwCtx.globalCompositeOperation = "source-over";
    fwCtx.fillStyle = "rgba(8, 5, 20, 0.2)";
    fwCtx.fillRect(0, 0, w, h);

    fwCtx.globalCompositeOperation = "lighter";

    fwRockets = fwRockets.filter((r) => {
      const px = r.x;
      const py = r.y;
      r.x += r.vx;
      r.y += r.vy;
      r.life -= 1;

      // Glowing rising rocket tail (extra big for grand rockets!)
      fwCtx.strokeStyle = r.color;
      fwCtx.lineWidth = r.grand ? 5.5 : 3.2;
      fwCtx.lineCap = "round";
      fwCtx.beginPath();
      fwCtx.moveTo(px, py);
      fwCtx.lineTo(r.x, r.y);
      fwCtx.stroke();

      if (r.grand) {
        fwSparks.push({
          x: r.x,
          y: r.y,
          px: r.x,
          py: r.y,
          vx: (Math.random() - 0.5) * 1.1,
          vy: 1.4 + Math.random() * 1.2,
          alpha: 0.9,
          decay: 0.04,
          color: "#ffe28a",
          size: 2.3,
        });
      }

      if (r.life <= 0 || r.y <= r.targetY) {
        explodeFirework(r.x, r.y, r.isHeart, r.grand);
        return false;
      }
      return true;
    });

    fwSparks = fwSparks.filter((s) => {
      s.px = s.x;
      s.py = s.y;
      s.vx *= 0.978;
      s.vy *= 0.978;
      s.vy += 0.068;
      s.x += s.vx;
      s.y += s.vy;
      s.alpha -= s.decay;

      if (s.alpha <= 0.02) return false;
      fwCtx.globalAlpha = Math.max(0, s.alpha);
      fwCtx.strokeStyle = s.color;
      fwCtx.lineWidth = s.size;
      fwCtx.lineCap = "round";
      fwCtx.beginPath();
      fwCtx.moveTo(s.px, s.py);
      fwCtx.lineTo(s.x, s.y);
      fwCtx.stroke();
      return true;
    });

    fwCtx.globalAlpha = 1;
    fwCtx.globalCompositeOperation = "source-over";
    fwRafId = requestAnimationFrame(stepFireworks);
  }

  function startFireworksShow() {
    if (!modalFireworks || !fwCtx) return;
    resizeFireworksCanvas();
    fwRockets = [];
    fwSparks = [];
    if (fwBurstMessages) fwBurstMessages.innerHTML = "";
    fwCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    fwRunning = true;
    ensureMusicPlaying();

    // Big grand opening rocket straight up into the sky!
    launchFirework(window.innerWidth * 0.5, window.innerHeight * 0.22, true);
    setTimeout(() => launchFirework(window.innerWidth * 0.24, window.innerHeight * 0.28, false), 260);
    setTimeout(() => launchFirework(window.innerWidth * 0.76, window.innerHeight * 0.26, false), 460);

    clearInterval(fwAutoTimer);
    fwAutoTimer = setInterval(() => {
      if (!modalFireworks.classList.contains("is-open")) {
        stopFireworksShow();
        return;
      }
      launchFirework(undefined, undefined, Math.random() > 0.65);
      if (Math.random() > 0.55) {
        setTimeout(() => launchFirework(), 260);
      }
    }, 1200);

    cancelAnimationFrame(fwRafId);
    fwRafId = requestAnimationFrame(stepFireworks);
  }

  function stopFireworksShow() {
    fwRunning = false;
    clearInterval(fwAutoTimer);
    fwAutoTimer = null;
    cancelAnimationFrame(fwRafId);
    fwRafId = null;
    fwRockets = [];
    fwSparks = [];
    if (fwBurstMessages) fwBurstMessages.innerHTML = "";
  }

  // Fireworks show start handled centrally inside the guarded [data-open-modal] click handler.

  if (fireworksCanvas) {
    fireworksCanvas.addEventListener("pointerdown", (e) => {
      // Launch a big glowing rocket rising right from bottom to where she tapped!
      launchFirework(e.clientX, Math.min(e.clientY, window.innerHeight * 0.68), true);
    });
  }

  if (fwBurstBtn) {
    fwBurstBtn.addEventListener("click", () => {
      // Launch a giant center rocket + side salutes!
      launchFirework(window.innerWidth * 0.5, window.innerHeight * 0.2, true);
      setTimeout(() => launchFirework(window.innerWidth * 0.2, window.innerHeight * 0.28, false), 160);
      setTimeout(() => launchFirework(window.innerWidth * 0.8, window.innerHeight * 0.27, false), 300);
    });
  }

  if (fwCloseBtn) {
    fwCloseBtn.addEventListener("click", stopFireworksShow);
  }

  window.addEventListener("resize", () => {
    if (fwRunning) resizeFireworksCanvas();
  });

  // ---------------- Songs Playlist (Default: ♥ Darkhaast | Option 2: সবটাই তুমি — Bangla EDM) ----------------
  const SONGS = {
    darkhaast: {
      id: "darkhaast",
      title: "♥ Darkhaast",
      shortTitle: "Darkhaast ♥",
      subtitle: "Tu Meri Baahon Mein Duniya Bhula De",
      full: "LMnJp_dSdnw",
      lyrics: "j-CXd_qc4CY",
    },
    "sobtai-tumi": {
      id: "sobtai-tumi",
      title: "🎧 সবটাই তুমি (EDM)",
      shortTitle: "সবটাই তুমি (EDM) 🎧",
      subtitle: "Shobtai Tumi • Arifur Rahman Jony & ZAYEM",
      full: "2xjXa080rMk",
      lyrics: "ItDZSzPOKzs",
    },
  };

  let currentSongId = "darkhaast";
  let currentVersion = "full";
  let currentVideoId = SONGS[currentSongId][currentVersion];
  let ytPlayer = null;
  let ytReady = false;
  let isMuted = false;
  let isPlaying = false;
  let wantAutoPlay = true;
  let firstGestureBound = true;
  let toastTimer = null;

  function getCurrentSong() {
    return SONGS[currentSongId] || SONGS.darkhaast;
  }

  function syncSongUI() {
    const song = getCurrentSong();
    if (musicPanelTitle) musicPanelTitle.textContent = song.title;
    if (musicPanelSubtitle) musicPanelSubtitle.textContent = song.subtitle;
    if (hubSongTitle) hubSongTitle.textContent = song.title;
    if (hubSongSub) hubSongSub.textContent = song.subtitle;
    if (musicExtLink) musicExtLink.href = `https://www.youtube.com/watch?v=${currentVideoId}`;

    songSwitchBtns.forEach((btn) => {
      const active = btn.dataset.songId === currentSongId;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    musicTabs.forEach((tab) => {
      const ver = tab.dataset.version === "lyrics" ? "lyrics" : "full";
      tab.dataset.videoId = song[ver];
      const active = ver === currentVersion;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
  }

  function switchSong(songId, version = "full", notify = true) {
    if (!SONGS[songId]) return;
    currentSongId = songId;
    currentVersion = version === "lyrics" ? "lyrics" : "full";
    const song = getCurrentSong();
    currentVideoId = song[currentVersion];
    syncSongUI();

    if (ytReady && ytPlayer) {
      try {
        ytPlayer.loadVideoById({ videoId: currentVideoId });
        if (isMuted) ytPlayer.mute();
        else {
          ytPlayer.unMute();
          ytPlayer.setVolume(80);
          ytPlayer.playVideo();
        }
        updatePlayingUI(!isMuted);
        musicStatus.textContent = isMuted ? "Muted 🔇" : `Playing ${song.shortTitle}`;
      } catch {
        // ignore
      }
    } else {
      wantAutoPlay = true;
      if (musicStatus) {
        musicStatus.textContent = isMuted ? "Muted 🔇" : `Starting ${song.shortTitle}...`;
      }
    }

    if (notify) showToast(`Playing ${song.shortTitle}`, 1800);
  }

  function showToast(msg, duration = 3000) {
    audioToast.textContent = msg;
    audioToast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      audioToast.classList.remove("is-visible");
    }, duration);
  }

  function updateMuteUI() {
    audioMuteBtn.classList.toggle("is-muted", isMuted);
    audioMuteBtn.setAttribute("aria-pressed", String(isMuted));
    muteIcon.textContent = isMuted ? "🔇" : "🔊";
    muteLabel.textContent = isMuted ? "Unmute" : "Mute";
    if (hubMuteIcon) hubMuteIcon.textContent = isMuted ? "🔇" : "🔊";
    if (hubVinyl) hubVinyl.classList.toggle("is-spinning", isPlaying && !isMuted);
  }

  function updatePlayingUI(playing) {
    isPlaying = playing;
    audioToggle.classList.toggle("is-playing", playing && !isMuted);
    if (hubVinyl) hubVinyl.classList.toggle("is-spinning", playing && !isMuted);
  }

  function initYouTubePlayer() {
    const playerVars = {
      autoplay: 1,
      rel: 0,
      playsinline: 1,
      modestbranding: 1,
      loop: 1,
      playlist: currentVideoId,
      controls: 1,
    };
    if (window.location.protocol.startsWith("http")) {
      playerVars.origin = window.location.origin;
    }

    const create = () => {
      if (ytPlayer || !window.YT || !window.YT.Player) return;
      ytPlayer = new window.YT.Player("yt-player-host", {
        videoId: currentVideoId,
        playerVars,
        events: {
          onReady: (e) => {
            ytReady = true;
            e.target.setVolume(80);
            if (wantAutoPlay && !isMuted) {
              e.target.unMute();
              e.target.playVideo();
            }
          },
          onStateChange: (e) => {
            if (e.data === window.YT.PlayerState.PLAYING) {
              wantAutoPlay = false;
              updatePlayingUI(true);
              musicStatus.textContent = isMuted ? "Muted 🔇" : `Playing ${getCurrentSong().shortTitle}`;
            } else if (e.data === window.YT.PlayerState.PAUSED) {
              updatePlayingUI(false);
              musicStatus.textContent = "Paused • Tap ▶ to play";
            } else if (e.data === window.YT.PlayerState.ENDED) {
              e.target.playVideo();
            }
          },
          onError: () => {
            musicStatus.textContent = "Tap Open ↗ to play song";
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      create();
      return;
    }

    window.onYouTubeIframeAPIReady = create;
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    tag.async = true;
    document.head.appendChild(tag);
  }

  function ensureMusicPlaying() {
    if (isMuted) return;
    if (ytReady && ytPlayer && !isPlaying) {
      try {
        ytPlayer.unMute();
        ytPlayer.setVolume(80);
        ytPlayer.playVideo();
        updatePlayingUI(true);
        musicStatus.textContent = `Playing ${getCurrentSong().shortTitle}`;
      } catch {
        // ignore
      }
    } else if (!ytReady) {
      wantAutoPlay = true;
    }
  }

  // Fallback for browsers that require 1st tap before unmuted audio starts
  function onFirstUserGesture() {
    if (!firstGestureBound) return;
    firstGestureBound = false;
    ensureMusicPlaying();
  }
  document.addEventListener("pointerdown", onFirstUserGesture, { once: true, passive: true });
  document.addEventListener("keydown", onFirstUserGesture, { once: true, passive: true });

  audioMuteBtn.addEventListener("click", () => {
    isMuted = !isMuted;
    updateMuteUI();

    if (ytReady && ytPlayer) {
      try {
        if (isMuted) {
          ytPlayer.mute();
          musicStatus.textContent = "Muted 🔇";
        } else {
          ytPlayer.unMute();
          ytPlayer.setVolume(80);
          ytPlayer.playVideo();
          updatePlayingUI(true);
          musicStatus.textContent = `Playing ${getCurrentSong().shortTitle}`;
        }
      } catch {
        // Ignore player error
      }
    } else if (!isMuted) {
      wantAutoPlay = true;
    }

    updatePlayingUI(isPlaying);
    showToast(isMuted ? "Song muted 🔇" : "Song unmuted 🔊", 1800);
  });

  songSwitchBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      switchSong(btn.dataset.songId, "full", true);
    });
  });

  musicTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const ver = tab.dataset.version === "lyrics" ? "lyrics" : "full";
      switchSong(currentSongId, ver, false);
    });
  });

  audioToggle.addEventListener("click", () => {
    const willOpen = !musicPanel.classList.contains("is-open");
    musicPanel.classList.toggle("is-open", willOpen);
    musicPanel.setAttribute("aria-hidden", String(!willOpen));
    audioToggle.setAttribute("aria-expanded", String(willOpen));
  });

  musicPanelClose.addEventListener("click", () => {
    musicPanel.classList.remove("is-open");
    musicPanel.setAttribute("aria-hidden", "true");
    audioToggle.setAttribute("aria-expanded", "false");
  });

  if (hubSongMute) {
    hubSongMute.addEventListener("click", () => audioMuteBtn.click());
  }

  if (hubSongOpen) {
    hubSongOpen.addEventListener("click", () => audioToggle.click());
  }

  // ---------------- Starfield & Cute Floating Cartoon Hearts ----------------
  const starCanvas = document.getElementById("starfield");
  const starCtx = starCanvas.getContext("2d");
  const confettiCanvas = document.getElementById("confetti-canvas");
  const confettiCtx = confettiCanvas.getContext("2d");

  let stars = [];
  let floaters = [];
  let width = 0;
  let height = 0;

  function resizeCanvases() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;

    [starCanvas, confettiCanvas].forEach((canvas) => {
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    });

    starCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    confettiCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initStars();
  }

  function initStars() {
    const count = Math.min(115, Math.floor((width * height) / 10000));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2 + 0.6,
      baseAlpha: Math.random() * 0.55 + 0.25,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.02 + 0.008,
      tint: Math.random() > 0.65 ? "255, 226, 138" : Math.random() > 0.4 ? "255, 184, 210" : "255, 250, 244",
    }));

    const floaterCount = Math.min(20, Math.floor(width / 58));
    floaters = Array.from({ length: floaterCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 3.2 + 2.2,
      vy: -(Math.random() * 0.34 + 0.14),
      vx: (Math.random() - 0.5) * 0.2,
      alpha: Math.random() * 0.35 + 0.12,
      color: Math.random() > 0.45 ? "255, 143, 179" : "255, 216, 120",
    }));
  }

  function drawMiniHeart(ctx, x, y, size, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, size * 0.35);
    ctx.bezierCurveTo(-size, -size * 0.45, -size * 0.55, -size * 1.2, 0, -size * 0.38);
    ctx.bezierCurveTo(size * 0.55, -size * 1.2, size, -size * 0.45, 0, size * 0.35);
    ctx.fill();
    ctx.restore();
  }

  function renderStarfield() {
    starCtx.clearRect(0, 0, width, height);

    for (const s of stars) {
      if (!prefersReducedMotion) s.phase += s.speed;
      const alpha = s.baseAlpha + Math.sin(s.phase) * 0.26;
      starCtx.fillStyle = `rgba(${s.tint}, ${Math.max(0.08, alpha)})`;
      starCtx.beginPath();
      starCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      starCtx.fill();
    }

    for (const f of floaters) {
      if (!prefersReducedMotion) {
        f.y += f.vy;
        f.x += f.vx;
        if (f.y < -14) {
          f.y = height + 14;
          f.x = Math.random() * width;
        }
        if (f.x < -14) f.x = width + 14;
        if (f.x > width + 14) f.x = -14;
      }
      drawMiniHeart(starCtx, f.x, f.y, f.r, `rgba(${f.color}, ${f.alpha})`);
    }

    requestAnimationFrame(renderStarfield);
  }

  // ---------------- Celebratory Heart & Confetti Burst ----------------
  const CONFETTI_COLORS = ["#ff6f96", "#ff9eb5", "#ffd166", "#ffe28a", "#c8f2e4", "#ffffff"];
  let particles = [];
  let confettiRunning = false;

  function burstConfetti(x, y, count = 80, power = 1) {
    if (prefersReducedMotion) return;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (Math.random() * 8.2 + 2.8) * power;
      const roll = Math.random();
      const shape = roll > 0.55 ? "heart" : roll > 0.3 ? "star" : "rect";

      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (Math.random() * 4.8 + 1.8) * power,
        size: Math.random() * 6.5 + 4,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.24,
        gravity: 0.14 + Math.random() * 0.08,
        drag: 0.985,
        alpha: 1,
        decay: Math.random() * 0.011 + 0.008,
        shape,
      });
    }

    if (!confettiRunning) {
      confettiRunning = true;
      requestAnimationFrame(stepConfetti);
    }
  }

  function drawStar(ctx, size) {
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const outer = (i * Math.PI) / 2;
      const inner = outer + Math.PI / 4;
      ctx.lineTo(Math.cos(outer) * size, Math.sin(outer) * size);
      ctx.lineTo(Math.cos(inner) * (size * 0.38), Math.sin(inner) * (size * 0.38));
    }
    ctx.closePath();
    ctx.fill();
  }

  function stepConfetti() {
    confettiCtx.clearRect(0, 0, width, height);
    particles = particles.filter((p) => p.alpha > 0.02);

    for (const p of particles) {
      p.vx *= p.drag;
      p.vy *= p.drag;
      p.vy += p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotSpeed;
      p.alpha -= p.decay;

      confettiCtx.save();
      confettiCtx.globalAlpha = Math.max(0, p.alpha);
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate(p.rotation);
      confettiCtx.fillStyle = p.color;

      if (p.shape === "heart") {
        drawMiniHeart(confettiCtx, 0, 0, p.size * 0.95, p.color);
      } else if (p.shape === "star") {
        drawStar(confettiCtx, p.size * 0.95);
      } else {
        confettiCtx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.62);
      }

      confettiCtx.restore();
    }

    if (particles.length > 0) {
      requestAnimationFrame(stepConfetti);
    } else {
      confettiRunning = false;
      confettiCtx.clearRect(0, 0, width, height);
    }
  }

  // ---------------- Boot ----------------
  window.addEventListener("resize", resizeCanvases);
  initDeckDots();
  paintDeckCard(0);
  syncSongUI();
  updateStarUnlockUI();
  initYouTubePlayer();
  updateMuteUI();
  resizeCanvases();
  renderStarfield();
  setBowDraw(0);
  showStage(stageLogin);
})();
