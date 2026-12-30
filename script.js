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

  const sealPromiseBtn = document.getElementById("seal-promise-btn");
  const promiseMainContent = document.getElementById("promise-main-content");
  const loveExplosion = document.getElementById("love-explosion");
  const loveBackBtn = document.getElementById("love-back-btn");

  const fallingStarsLayer = document.getElementById("falling-stars-layer");
  const starScorePill = document.getElementById("star-score-pill");
  const starScoreCount = document.getElementById("star-score-count");

  const chatLockView = document.getElementById("chat-lock-view");
  const chatLockForm = document.getElementById("chat-lock-form");
  const chatPasswordInput = document.getElementById("chat-password-input");
  const chatLockError = document.getElementById("chat-lock-error");
  const chatRoomView = document.getElementById("chat-room-view");
  const chatMessagesEl = document.getElementById("chat-messages");
  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");
  const chatClearBtn = document.getElementById("chat-clear-btn");
  const chatRelockBtn = document.getElementById("chat-relock-btn");
  const chatChips = document.querySelectorAll(".chat-chip");

  const audioToggle = document.getElementById("audio-toggle");
  const audioMuteBtn = document.getElementById("audio-mute-btn");
  const muteIcon = document.getElementById("mute-icon");
  const muteLabel = document.getElementById("mute-label");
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
    replayGiftBtn.classList.toggle("hidden", target !== stageHub);
    if (target === stageHub) startFallingStars();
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

  // ---------------- Stage 1: Hanging Lamp Pull Cord ("Dori") ----------------
  let isLampOn = false;
  let cordPulling = false;
  let cordStartY = 0;
  let cordStretch = 0;
  let suppressCordClick = false;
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
    lampCordLine.style.height = `${BASE_CORD_HEIGHT + 22}px`;
    setTimeout(() => {
      lampCordLine.style.height = "";
    }, 170);
    setLampState(!isLampOn);
  }

  lampCordBtn.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    cordPulling = true;
    cordStartY = e.clientY;
    cordStretch = 0;
    suppressCordClick = false;
    lampCordLine.style.transition = "none";
    try {
      lampCordBtn.setPointerCapture(e.pointerId);
    } catch {
      // ignore if browser blocks pointer capture
    }
  });

  lampCordBtn.addEventListener("pointermove", (e) => {
    if (!cordPulling) return;
    e.stopPropagation();
    cordStretch = Math.max(0, Math.min(54, e.clientY - cordStartY));
    lampCordLine.style.height = `${BASE_CORD_HEIGHT + cordStretch}px`;
  });

  function finishCordPull(e) {
    if (!cordPulling) return;
    if (e) e.stopPropagation();
    cordPulling = false;
    lampCordLine.style.transition = "";
    lampCordLine.style.height = "";
    if (cordStretch > 10) {
      suppressCordClick = true;
      setLampState(!isLampOn);
    }
    cordStretch = 0;
  }

  lampCordBtn.addEventListener("pointerup", finishCordPull);
  lampCordBtn.addEventListener("pointercancel", finishCordPull);
  lampCordBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (suppressCordClick) {
      suppressCordClick = false;
      return;
    }
    toggleLamp();
  });

  lampFixture.addEventListener("click", (e) => {
    if (e.target.closest("#lamp-cord-btn")) return;
    toggleLamp();
  });
  lampFixture.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleLamp();
    }
  });

  // ---------------- Stage 1A: Cute Cat Couple YES / NO ----------------
  const NO_MESSAGES = [
    "Are u sure, Moon? 🥺",
    "Hey! Don't press NO! 🐱",
    "Pleaseee? It's for u! 💕",
    "Only YES unlocks the cute surprise! 😘",
    "Okay I'm hiding NO now! 😝",
  ];
  let noClicks = 0;

  function dodgeNoButton() {
    noClicks += 1;
    const msg = NO_MESSAGES[Math.min(noClicks - 1, NO_MESSAGES.length - 1)];
    noTease.textContent = msg;

    const maxX = Math.min(64, Math.max(24, (window.innerWidth - 260) * 0.45));
    const dx = (Math.random() - 0.5) * maxX * 2;
    const dy = (Math.random() - 0.5) * 26;
    const shrink = Math.max(0.75, 1 - noClicks * 0.05);
    btnNo.style.transform = `translate(${dx}px, ${dy}px) scale(${shrink})`;

    const yesGrow = Math.min(1.18, 1 + noClicks * 0.04);
    btnYes.style.transform = `scale(${yesGrow})`;
  }

  btnNo.addEventListener("click", dodgeNoButton);
  btnNo.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "mouse" && noClicks > 0 && noClicks < 5) {
      dodgeNoButton();
    }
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

  // ---------------- Stage 2: Interactive Cupid Bow & Arrow Heart Pop ----------------
  const BOW_ORIGIN = { x: 135, y: 240 };
  const HEART_CENTER = { x: 455, y: 112 };
  const BASE_ANGLE_DEG = (Math.atan2(HEART_CENTER.y - BOW_ORIGIN.y, HEART_CENTER.x - BOW_ORIGIN.x) * 180) / Math.PI;
  const BASE_DIST = Math.hypot(HEART_CENTER.x - BOW_ORIGIN.x, HEART_CENTER.y - BOW_ORIGIN.y);

  let isPulling = false;
  let pullStartX = 0;
  let pullStartY = 0;
  let pullAmount = 0;
  let arrowShot = false;
  let arrowAnimId = null;

  function setBowDraw(amount) {
    pullAmount = Math.max(0, Math.min(58, amount));
    const stringMidX = -8 - pullAmount * 0.92;
    bowString.setAttribute("points", `-8,-68 ${stringMidX},0 -8,68`);

    const rad = (BASE_ANGLE_DEG * Math.PI) / 180;
    const ax = BOW_ORIGIN.x - Math.cos(rad) * pullAmount;
    const ay = BOW_ORIGIN.y - Math.sin(rad) * pullAmount;
    arrowSprite.setAttribute("transform", `translate(${ax}, ${ay}) rotate(${BASE_ANGLE_DEG})`);

    aimGuide.setAttribute("opacity", pullAmount > 4 ? String(Math.min(0.85, pullAmount / 48)) : "0");
  }

  function resetArcheryGame() {
    cancelAnimationFrame(arrowAnimId);
    isPulling = false;
    arrowShot = false;
    targetHeart.classList.remove("is-hit");
    popBurst.classList.remove("is-bursting");
    wishReveal.classList.add("hidden");
    archeryControls.classList.remove("hidden");
    arrowTitle.textContent = "Shoot the Heart! 💘";
    arrowSprite.setAttribute("opacity", "1");
    setBowDraw(0);
    shootBtn.disabled = false;
  }

  function fireArrow(startPull = 38) {
    if (arrowShot) return;
    arrowShot = true;
    isPulling = false;
    shootBtn.disabled = true;
    aimGuide.setAttribute("opacity", "0");

    // Snap string back cleanly
    bowString.setAttribute("points", "-8,-68 4,0 -8,68");
    setTimeout(() => {
      bowString.setAttribute("points", "-8,-68 -8,0 -8,68");
    }, 90);

    const rad = (BASE_ANGLE_DEG * Math.PI) / 180;
    const startDist = -startPull;
    const endDist = BASE_DIST - 26;
    const duration = 360;
    const startTime = performance.now();

    function step(now) {
      const t = Math.min(1, (now - startTime) / duration);
      // Fast confident arrow easing
      const eased = 1 - Math.pow(1 - t, 2.2);
      const dist = startDist + (endDist - startDist) * eased;
      const x = BOW_ORIGIN.x + Math.cos(rad) * dist;
      const y = BOW_ORIGIN.y + Math.sin(rad) * dist;
      arrowSprite.setAttribute("transform", `translate(${x}, ${y}) rotate(${BASE_ANGLE_DEG})`);

      if (t < 1) {
        arrowAnimId = requestAnimationFrame(step);
      } else {
        onHeartHit();
      }
    }

    arrowAnimId = requestAnimationFrame(step);
  }

  function onHeartHit() {
    playPopSound();
    targetHeart.classList.add("is-hit");
    popBurst.classList.add("is-bursting");
    arrowSprite.setAttribute("opacity", "0");

    // Fire big celebratory heart & confetti burst from exact screen coordinates of heart!
    const svgRect = archerySvg.getBoundingClientRect();
    const scaleX = svgRect.width / 600;
    const scaleY = svgRect.height / 340;
    const hitX = svgRect.left + HEART_CENTER.x * scaleX;
    const hitY = svgRect.top + HEART_CENTER.y * scaleY;

    burstConfetti(hitX, hitY, 130, 1.15);
    setTimeout(() => {
      burstConfetti(svgRect.left + svgRect.width * 0.5, svgRect.top + svgRect.height * 0.45, 70, 0.9);
    }, 240);

    setTimeout(() => {
      arrowTitle.textContent = "Happy New Year 2027! 🎉";
      archeryControls.classList.add("hidden");
      wishReveal.classList.remove("hidden");
    }, 460);
  }

  archeryArena.addEventListener("pointerdown", (e) => {
    if (arrowShot) return;
    isPulling = true;
    pullStartX = e.clientX;
    pullStartY = e.clientY;
    try {
      archeryArena.setPointerCapture(e.pointerId);
    } catch {
      // fallback safely on mobile browsers without pointer capture
    }
    setBowDraw(14);
  });

  archeryArena.addEventListener("pointermove", (e) => {
    if (!isPulling || arrowShot) return;
    const dx = pullStartX - e.clientX;
    const dy = e.clientY - pullStartY;
    const dist = Math.max(0, dx * 0.72 + dy * 0.58 + 14);
    setBowDraw(dist);
  });

  function releasePull() {
    if (!isPulling || arrowShot) return;
    isPulling = false;
    if (pullAmount >= 18) {
      fireArrow(pullAmount);
    } else {
      // Gentle quick click still shoots nicely if they tapped!
      fireArrow(32);
    }
  }

  archeryArena.addEventListener("pointerup", releasePull);
  archeryArena.addEventListener("pointercancel", () => {
    isPulling = false;
    setBowDraw(0);
  });

  shootBtn.addEventListener("click", () => {
    if (arrowShot) return;
    setBowDraw(48);
    setTimeout(() => fireArrow(48), 180);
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

  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    activeModal = modal;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    const dialog = modal.querySelector(".modal__dialog");
    if (dialog) dialog.scrollTop = 0;
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    if (activeModal === modal) activeModal = null;
  }

  function closeAllModals() {
    closeLightbox();
    document.querySelectorAll(".modal.is-open").forEach(closeModal);
  }

  document.querySelectorAll("[data-open-modal]").forEach((trigger) => {
    trigger.addEventListener("click", () => openModal(trigger.dataset.openModal));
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

  document.querySelectorAll('[data-open-modal="modal-letter"]').forEach((btn) => {
    btn.addEventListener("click", resetEnvelopeState);
  });

  // ---------------- Modal 3: Full-Modal Animated "I LOVE YOU jan" Reveal ----------------
  function resetPromiseModal() {
    promiseMainContent.classList.remove("hidden");
    loveExplosion.classList.add("hidden");
  }

  sealPromiseBtn.addEventListener("click", () => {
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
    closeModal(document.getElementById("modal-promise"));
    setTimeout(resetPromiseModal, 360);
  });

  // Also reset when reopening promise card
  document.querySelectorAll('[data-open-modal="modal-promise"]').forEach((btn) => {
    btn.addEventListener("click", resetPromiseModal);
  });

  // ---------------- Interactive Catchable Falling Stars on Stage 3 Hub ----------------
  const STAR_WISHES = [
    "I love you! 💖",
    "Forever Moon 🌙",
    "Make a wish! ✨",
    "তুমি আমার শান্তি!",
    "So lucky to have u!",
    "হাতটা ছাড়ো না ♥",
    "Happy 2027, jan! 🎉",
  ];
  const STAR_ICONS = ["⭐", "🌟", "✨", "💫"];
  let starTimer = null;
  let caughtStars = 0;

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

  function spawnFallingStar() {
    if (!stageHub.classList.contains("stage--active") || !fallingStarsLayer) return;
    if (fallingStarsLayer.children.length >= 7) return;

    const star = document.createElement("button");
    star.type = "button";
    star.className = "catch-star";
    star.setAttribute("aria-label", "Catch falling star");
    star.textContent = STAR_ICONS[Math.floor(Math.random() * STAR_ICONS.length)];

    const startX = 6 + Math.random() * 88;
    const drift = (Math.random() > 0.5 ? -1 : 1) * (40 + Math.random() * 90);
    const dur = 5.6 + Math.random() * 4.2;
    const tailAngle = drift < 0 ? 18 : -18;

    star.style.left = `${startX}vw`;
    star.style.setProperty("--drift-x", `${drift}px`);
    star.style.setProperty("--fall-dur", `${dur}s`);
    star.style.setProperty("--tail-angle", `${tailAngle}deg`);

    let caught = false;
    const catchIt = (e) => {
      if (caught) return;
      caught = true;
      e.stopPropagation();

      const rect = star.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      star.classList.add("is-caught");
      caughtStars += 1;
      starScoreCount.textContent = String(caughtStars);
      starScorePill.classList.remove("is-bump");
      void starScorePill.offsetWidth;
      starScorePill.classList.add("is-bump");
      setTimeout(() => starScorePill.classList.remove("is-bump"), 220);

      playStarChime();
      burstConfetti(cx, cy, 24, 0.72);

      // Floating cute wish text right where she caught the star
      const wish = document.createElement("span");
      wish.className = "star-wish-float bn";
      wish.textContent = STAR_WISHES[Math.floor(Math.random() * STAR_WISHES.length)];
      wish.style.left = `${Math.min(window.innerWidth - 80, Math.max(80, cx))}px`;
      wish.style.top = `${Math.max(40, cy - 10)}px`;
      document.body.appendChild(wish);
      setTimeout(() => wish.remove(), 1100);

      setTimeout(() => star.remove(), 360);
    };

    star.addEventListener("pointerdown", catchIt);
    star.addEventListener("click", catchIt);
    star.addEventListener("animationend", () => {
      if (!caught) star.remove();
    });

    fallingStarsLayer.appendChild(star);
  }

  function startFallingStars() {
    if (prefersReducedMotion || starTimer) return;
    // Spawn a couple right away so Moon sees stars falling immediately!
    spawnFallingStar();
    setTimeout(spawnFallingStar, 520);
    starTimer = setInterval(spawnFallingStar, 1450);
  }

  function stopFallingStars() {
    clearInterval(starTimer);
    starTimer = null;
    if (fallingStarsLayer) fallingStarsLayer.innerHTML = "";
  }

  // ---------------- Modal 4: Cute Password-Gated Chat Room ("ভালোবাসলে কি বলবা?" -> "i love you") ----------------
  const CHAT_STORAGE_KEY = "moon_2027_love_chat_v1";
  const CHAT_PASSWORD = "i love you";
  let chatUnlocked = false;

  const DEFAULT_MESSAGES = [
    {
      sender: "him",
      text: "হেই Moon! এই ছোট্ট চ্যাট রুমটা শুধু আমাদের দুজনের জন্য বানিয়েছি 🌙💖",
      time: "12:00 AM",
    },
    {
      sender: "him",
      text: "মনে আছে? পৃথিবী থেকে মহাকাশ যত বড়, আমার ভালোবাসাও তত বড় — তুমি যা লিখতে চাও, এখানে লিখো জান!",
      time: "12:01 AM",
    },
  ];

  const SWEET_REPLIES = [
    "আমিও তোমায় অনেক অনেক ভালোবাসি, আমার জান! 💖",
    "তোমার প্রতিটা কথা আমার মনে শান্তি দেয়, Moon 🌙",
    "সারাজীবন এভাবেই আমার পাশে থাকো, কখনো ছেড়ো না 🥺♥",
    "তোমার সাথে দেখা করার জন্য মনটা ছটফট করছে!",
    "উফ! এত কিউট কেন তুমি? আমার কলিজাটা 😘",
    "২০২৭ হোক শুধু তোমার আর আমার সবচেয়ে সুন্দর বছর ✨",
  ];

  function getNowTime() {
    try {
      return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    } catch {
      return "Now";
    }
  }

  function loadMessages() {
    try {
      const raw = localStorage.getItem(CHAT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [...DEFAULT_MESSAGES];
  }

  function saveMessages(list) {
    try {
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(list));
    } catch {
      // ignore storage errors
    }
  }

  let chatHistory = loadMessages();

  function renderChatMessages() {
    chatMessagesEl.innerHTML = "";
    chatHistory.forEach((msg) => {
      const bubble = document.createElement("div");
      bubble.className = `chat-bubble bn chat-bubble--${msg.sender === "moon" ? "moon" : "him"}`;
      const textNode = document.createTextNode(msg.text);
      const timeSpan = document.createElement("span");
      timeSpan.className = "chat-bubble__time";
      timeSpan.textContent = msg.time || "";
      bubble.appendChild(textNode);
      bubble.appendChild(timeSpan);
      chatMessagesEl.appendChild(bubble);
    });
    chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
  }

  function showChatLock() {
    chatUnlocked = false;
    chatLockView.classList.remove("hidden");
    chatRoomView.classList.add("hidden");
    chatLockError.textContent = "";
    chatPasswordInput.value = "";
  }

  function showChatRoom() {
    chatUnlocked = true;
    chatLockView.classList.add("hidden");
    chatRoomView.classList.remove("hidden");
    renderChatMessages();
    setTimeout(() => chatInput.focus(), 140);
  }

  function sendChatMessage(rawText) {
    const text = rawText.trim();
    if (!text) return;

    chatHistory.push({ sender: "moon", text, time: getNowTime() });
    saveMessages(chatHistory);
    renderChatMessages();
    chatInput.value = "";

    const r = chatRoomView.getBoundingClientRect();
    burstConfetti(r.left + r.width / 2, r.bottom - 70, 14, 0.55);

    setTimeout(() => {
      const reply = SWEET_REPLIES[Math.floor(Math.random() * SWEET_REPLIES.length)];
      chatHistory.push({ sender: "him", text: reply, time: getNowTime() });
      saveMessages(chatHistory);
      renderChatMessages();
      playStarChime();
    }, 680);
  }

  chatLockForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const cleaned = chatPasswordInput.value.trim().toLowerCase().replace(/\s+/g, " ");
    if (cleaned !== CHAT_PASSWORD) {
      chatLockError.textContent = "উঁহু! ঠিকমতো লিখো জান, ভালোবাসলে কী বলো? 🥺";
      chatPasswordInput.classList.remove("shake");
      void chatPasswordInput.offsetWidth;
      chatPasswordInput.classList.add("shake");
      playCuteBoop();
      return;
    }

    chatLockError.textContent = "";
    playPopSound();
    const r = chatLockForm.getBoundingClientRect();
    burstConfetti(r.left + r.width / 2, r.top + r.height / 2, 56, 0.85);
    showChatRoom();
  });

  chatPasswordInput.addEventListener("input", () => {
    if (chatLockError.textContent) chatLockError.textContent = "";
  });

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    sendChatMessage(chatInput.value);
  });

  chatChips.forEach((chip) => {
    chip.addEventListener("click", () => sendChatMessage(chip.dataset.quickMsg));
  });

  chatClearBtn.addEventListener("click", () => {
    chatHistory = [...DEFAULT_MESSAGES];
    saveMessages(chatHistory);
    renderChatMessages();
    showToast("Chat reset ♥", 1800);
  });

  chatRelockBtn.addEventListener("click", showChatLock);

  document.querySelectorAll('[data-open-modal="modal-chat"]').forEach((btn) => {
    btn.addEventListener("click", () => {
      if (chatUnlocked) showChatRoom();
      else showChatLock();
    });
  });

  // ---------------- Auto-Start Darkhaast Immediately on Page Load + First Interaction Fallback ----------------
  let currentVideoId = "LMnJp_dSdnw";
  let ytPlayer = null;
  let ytReady = false;
  let isMuted = false;
  let isPlaying = false;
  let wantAutoPlay = true;
  let firstGestureBound = true;
  let toastTimer = null;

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
              musicStatus.textContent = isMuted ? "Muted 🔇" : "Playing Darkhaast ♥";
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
        musicStatus.textContent = "Playing Darkhaast ♥";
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
          musicStatus.textContent = "Playing Darkhaast ♥";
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

  musicTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      musicTabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");

      currentVideoId = tab.dataset.videoId;
      musicExtLink.href = `https://www.youtube.com/watch?v=${currentVideoId}`;
      if (ytReady && ytPlayer) {
        ytPlayer.loadVideoById({ videoId: currentVideoId });
        if (isMuted) ytPlayer.mute();
        else ytPlayer.unMute();
      } else {
        wantAutoPlay = true;
      }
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
  initYouTubePlayer();
  updateMuteUI();
  resizeCanvases();
  renderStarfield();
  setBowDraw(0);
  showStage(stageLogin);
})();
