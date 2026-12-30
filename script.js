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

  // 10 Real Memories (assets/pic1.jpg ... assets/pic10.jpg)
  const MEMORIES = [
    {
      src: "assets/pic1.jpg",
      caption: "সবুজ ছায়ার নিচে তোমার পাশে দাঁড়িয়ে থাকা এই মুহূর্তটাই আমার শান্তি।",
      sub: "Under the shade of trees",
      focus: "center 72%",
      tilt: "-2.2deg",
      tapeTilt: "-3deg",
      small: false,
    },
    {
      src: "assets/pic2.jpg",
      caption: "রোদের মতো উষ্ণ তোমার আলিঙ্গন — আমার সবচেয়ে নিরাপদ আশ্রয়।",
      sub: "Golden hour with you",
      focus: "center 38%",
      tilt: "1.8deg",
      tapeTilt: "2.5deg",
      small: false,
    },
    {
      src: "assets/pic3.jpg",
      caption: "যেখানে ছায়াও আমাদের হাত ছাড়ে না, সেখানে আমি কীভাবে ছাড়ি?",
      sub: "Two shadows, one heart",
      focus: "center 55%",
      tilt: "-1.4deg",
      tapeTilt: "1.5deg",
      small: false,
    },
    {
      src: "assets/pic4.jpg",
      caption: "তোমার ওই লাজুক হাসিটা আজও আমার হৃদয়ে দোলা দেয়।",
      sub: "That shy little smile",
      focus: "center 35%",
      tilt: "2.4deg",
      tapeTilt: "-2deg",
      small: true,
    },
    {
      src: "assets/pic5.jpg",
      caption: "সেই দিনের মতোই আজও তোমার দিকে তাকালে পুরো পৃথিবী থেমে যায়।",
      sub: "Where our forever smiled",
      focus: "center 76%",
      tilt: "-2deg",
      tapeTilt: "3deg",
      small: false,
    },
    {
      src: "assets/pic6.jpg",
      caption: "সাদাকালো ছবিতেও তোমার সাথে আমার ভালোবাসা সবচেয়ে রঙিন।",
      sub: "Timeless in black & white",
      focus: "center 58%",
      tilt: "1.5deg",
      tapeTilt: "-3.5deg",
      small: true,
    },
    {
      src: "assets/pic7.jpg",
      caption: "তোমার চোখের দিকে তাকালেই আমি আমার ঘর খুঁজে পাই, জান।",
      sub: "My favorite view",
      focus: "center 40%",
      tilt: "-1.8deg",
      tapeTilt: "2deg",
      small: false,
    },
    {
      src: "assets/pic8.jpg",
      caption: "আমার কাঁধে তোমার মাথা রেখে তাকানো — এর চেয়ে সুন্দর কিছু নেই।",
      sub: "My peace, my home",
      focus: "center 36%",
      tilt: "2.1deg",
      tapeTilt: "-1.5deg",
      small: false,
    },
    {
      src: "assets/pic9.jpg",
      caption: "বৃষ্টিভেজা দিনে রিকশায় বসে তোমার পাশে পথ চলাই আমার সুখ।",
      sub: "Every ride with you",
      focus: "center 40%",
      tilt: "-2.3deg",
      tapeTilt: "2.8deg",
      small: false,
    },
    {
      src: "assets/pic10.jpg",
      caption: "এই হাতটা ধরেই ২০২৭ আর বাকি সারা জীবন পার করতে চাই।",
      sub: "Always holding your hand",
      focus: "center 44%",
      tilt: "1.4deg",
      tapeTilt: "-2.2deg",
      small: false,
    },
  ];

  // ---------------- DOM References ----------------
  const stageLogin = document.getElementById("stage-login");
  const stageGift = document.getElementById("stage-gift");
  const stageHub = document.getElementById("stage-hub");
  const replayGiftBtn = document.getElementById("replay-gift-btn");

  const gatePrompt = document.getElementById("gate-prompt");
  const gatePassword = document.getElementById("gate-password");
  const btnYes = document.getElementById("btn-yes");
  const btnNo = document.getElementById("btn-no");
  const noTease = document.getElementById("no-tease");

  const loginForm = document.getElementById("login-form");
  const loginCard = document.querySelector(".login-card");
  const nameInput = document.getElementById("input-name");
  const passwordInput = document.getElementById("input-password");
  const togglePasswordBtn = document.getElementById("toggle-password");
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

  const polaroidGrid = document.getElementById("polaroid-grid");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxText = document.getElementById("lightbox-text");
  const lightboxSub = document.getElementById("lightbox-sub");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  const sealPromiseBtn = document.getElementById("seal-promise-btn");
  const sealConfirmation = document.getElementById("seal-confirmation");

  const audioToggle = document.getElementById("audio-toggle");
  const musicPanel = document.getElementById("music-panel");
  const musicPanelClose = document.getElementById("music-panel-close");
  const musicIframe = document.getElementById("music-iframe");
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

    const dx = (Math.random() - 0.5) * 110;
    const dy = (Math.random() - 0.5) * 34;
    const shrink = Math.max(0.72, 1 - noClicks * 0.06);
    btnNo.style.transform = `translate(${dx}px, ${dy}px) scale(${shrink})`;

    const yesGrow = Math.min(1.22, 1 + noClicks * 0.05);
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
    gatePrompt.classList.add("hidden");
    gatePassword.classList.remove("hidden");
    setTimeout(() => nameInput.focus(), 120);
  });

  // ---------------- Stage 1B: Password Unlock ("2024") ----------------
  togglePasswordBtn.addEventListener("click", () => {
    const isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    togglePasswordBtn.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
    togglePasswordBtn.querySelector(".eye-open").classList.toggle("hidden", isHidden);
    togglePasswordBtn.querySelector(".eye-closed").classList.toggle("hidden", !isHidden);
  });

  function showLoginError(message) {
    loginError.textContent = message;
    loginCard.classList.remove("shake");
    void loginCard.offsetWidth;
    loginCard.classList.add("shake");
  }

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const enteredName = nameInput.value.trim();
    const enteredPassword = passwordInput.value.trim();

    if (!enteredName) {
      showLoginError("Write your cute name first, Moon! 🌙");
      nameInput.focus();
      return;
    }

    if (enteredPassword !== EXACT_PASSWORD) {
      showLoginError("Oops! Wrong year, jaan! Try the year our relation started 💕");
      passwordInput.select();
      return;
    }

    loginError.textContent = "";
    const rect = loginCard.getBoundingClientRect();
    burstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 46, 0.8);
    resetArcheryGame();
    showStage(stageGift);
  });

  [nameInput, passwordInput].forEach((input) => {
    input.addEventListener("input", () => {
      if (loginError.textContent) loginError.textContent = "";
    });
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
    archeryArena.setPointerCapture(e.pointerId);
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

  // ---------------- Stage 4: 10-Photo Polaroid Gallery & Lightbox ----------------
  let currentPhotoIndex = 0;

  function renderGallery() {
    const fragment = document.createDocumentFragment();
    MEMORIES.forEach((memory, index) => {
      const figure = document.createElement("figure");
      figure.className = "polaroid";
      figure.style.setProperty("--tilt", memory.tilt);
      figure.style.setProperty("--tape-tilt", memory.tapeTilt);
      figure.style.setProperty("--focus", memory.focus);
      figure.setAttribute("role", "button");
      figure.setAttribute("tabindex", "0");
      figure.setAttribute("aria-label", `Memory ${index + 1}: ${memory.sub}`);

      figure.innerHTML = `
        <div class="polaroid__media">
          <img src="${memory.src}" alt="${memory.sub}" loading="lazy" decoding="async" />
          <span class="polaroid__index">${String(index + 1).padStart(2, "0")}</span>
        </div>
        <figcaption class="polaroid__caption">
          <span>${memory.caption}</span>
          <span class="polaroid__sub">${memory.sub}</span>
        </figcaption>
      `;

      figure.addEventListener("click", () => openLightbox(index));
      figure.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(index);
        }
      });

      fragment.appendChild(figure);
    });

    polaroidGrid.appendChild(fragment);
  }

  function updateLightboxContent(index) {
    currentPhotoIndex = (index + MEMORIES.length) % MEMORIES.length;
    const item = MEMORIES[currentPhotoIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.sub;
    lightboxImg.classList.toggle("is-small-photo", Boolean(item.small));
    lightboxCounter.textContent = `${currentPhotoIndex + 1} / ${MEMORIES.length}`;
    lightboxText.textContent = item.caption;
    lightboxSub.textContent = item.sub;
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
    if (e.key === "Escape" && activeModal) {
      closeModal(activeModal);
    }
  });

  // ---------------- Modal 3: Seal Promise Button ----------------
  sealPromiseBtn.addEventListener("click", () => {
    const rect = sealPromiseBtn.getBoundingClientRect();
    burstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 76, 0.94);
    playPopSound();
    sealPromiseBtn.classList.add("is-sealed");
    sealPromiseBtn.querySelector(".bn").textContent = "চিরদিন তোমারই আছি ♥";
    sealConfirmation.textContent = "আমাদের ভালোবাসার প্রতিশ্রুতি আজ আরও গভীর হলো, Moon! 💖";
    sealConfirmation.classList.add("is-visible");
  });

  // ---------------- Working Floating Darkhaast Player (Direct YouTube Embed) ----------------
  let currentVideoId = "LMnJp_dSdnw";
  let iframeLoaded = false;
  let toastTimer = null;

  function showToast(msg, duration = 3000) {
    audioToast.textContent = msg;
    audioToast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      audioToast.classList.remove("is-visible");
    }, duration);
  }

  function loadYouTubeTrack(videoId, autoplay = true) {
    currentVideoId = videoId;
    const params = new URLSearchParams({
      rel: "0",
      playsinline: "1",
      modestbranding: "1",
      loop: "1",
      playlist: videoId,
      autoplay: autoplay ? "1" : "0",
    });
    musicIframe.src = `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
    musicExtLink.href = `https://www.youtube.com/watch?v=${videoId}`;
    iframeLoaded = true;
    musicStatus.textContent = autoplay ? "Press ▶ if paused" : "Ready to play ♥";
    audioToggle.classList.add("is-playing");
    audioToggle.setAttribute("aria-pressed", "true");
  }

  musicTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      musicTabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      loadYouTubeTrack(tab.dataset.videoId, true);
    });
  });

  audioToggle.addEventListener("click", () => {
    const willOpen = !musicPanel.classList.contains("is-open");
    musicPanel.classList.toggle("is-open", willOpen);
    musicPanel.setAttribute("aria-hidden", String(!willOpen));

    if (willOpen && !iframeLoaded) {
      // Load synchronously right inside click gesture so autoplay works cleanly
      loadYouTubeTrack(currentVideoId, true);
      showToast("Playing Darkhaast — Tu Meri Baahon Mein 🎵", 2800);
    }
  });

  musicPanelClose.addEventListener("click", () => {
    musicPanel.classList.remove("is-open");
    musicPanel.setAttribute("aria-hidden", "true");
    showToast("Tap Darkhaast anytime to open player 🎵", 2200);
  });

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
  renderGallery();
  resizeCanvases();
  renderStarfield();
  setBowDraw(0);
  showStage(stageLogin);
})();
