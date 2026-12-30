/* ============================================================
   Happy New Year 2027, Moon — Interactive Controller
   Pure Vanilla JS (No external frameworks)
   ============================================================ */

(() => {
  "use strict";

  const EXACT_PASSWORD = "2024";

  // 10 Memories mapped to assets/pic1.jpg ... assets/pic10.jpg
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

  const loginForm = document.getElementById("login-form");
  const loginCard = loginForm.closest(".login-card");
  const nameInput = document.getElementById("input-name");
  const passwordInput = document.getElementById("input-password");
  const togglePasswordBtn = document.getElementById("toggle-password");
  const loginError = document.getElementById("login-error");

  const giftBox = document.getElementById("gift-box");
  const giftPrompt = document.getElementById("gift-prompt");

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
  const bgAudio = document.getElementById("bg-audio");
  const audioToast = document.getElementById("audio-toast");
  const musicPanel = document.getElementById("music-panel");
  const musicPanelClose = document.getElementById("music-panel-close");
  const musicStatus = document.getElementById("music-status");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------------- Stage Navigation ----------------
  function showStage(target) {
    [stageLogin, stageGift, stageHub].forEach((stage) => {
      const isActive = stage === target;
      stage.classList.toggle("stage--active", isActive);
      stage.setAttribute("aria-hidden", String(!isActive));
      if (isActive) {
        stage.scrollTop = 0;
      }
    });
    replayGiftBtn.classList.toggle("hidden", target !== stageHub);
  }

  // ---------------- Stage 1: Login Logic ----------------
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
    // Trigger reflow for repeat shake
    void loginCard.offsetWidth;
    loginCard.classList.add("shake");
  }

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const enteredName = nameInput.value.trim();
    const enteredPassword = passwordInput.value.trim();

    if (!enteredName) {
      showLoginError("Please write your lovely name first, Moon.");
      nameInput.focus();
      return;
    }

    if (enteredPassword !== EXACT_PASSWORD) {
      showLoginError("Oops! Wrong year, my love. Try the year our story began.");
      passwordInput.select();
      return;
    }

    loginError.textContent = "";
    const rect = loginCard.getBoundingClientRect();
    burstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 34, 0.72);
    resetGiftBox();
    showStage(stageGift);
  });

  [nameInput, passwordInput].forEach((input) => {
    input.addEventListener("input", () => {
      if (loginError.textContent) loginError.textContent = "";
    });
  });

  // ---------------- Stage 2: Gift Box Reveal ----------------
  let giftOpened = false;
  let giftTransitionTimer = null;

  function resetGiftBox() {
    clearTimeout(giftTransitionTimer);
    giftOpened = false;
    giftBox.classList.remove("is-opening", "is-open");
    giftBox.disabled = false;
    giftPrompt.style.opacity = "";
    giftPrompt.innerHTML =
      '<span class="sparkle-dot"></span> Tap the gift box to open your surprise <span class="sparkle-dot"></span>';
  }

  giftBox.addEventListener("click", () => {
    if (giftOpened) return;
    giftOpened = true;
    giftBox.disabled = true;
    giftBox.classList.add("is-opening");
    giftPrompt.textContent = "Opening your New Year 2027 surprise...";

    const boxRect = giftBox.getBoundingClientRect();
    const originX = boxRect.left + boxRect.width / 2;
    const originY = boxRect.top + boxRect.height * 0.36;

    setTimeout(() => {
      giftBox.classList.add("is-open");
      burstConfetti(originX, originY, 120, 1.15);

      setTimeout(() => {
        burstConfetti(originX - 90, originY - 30, 50, 0.9);
        burstConfetti(originX + 90, originY - 30, 50, 0.9);
      }, 260);

      giftTransitionTimer = setTimeout(() => {
        showStage(stageHub);
      }, 1450);
    }, 290);
  });

  replayGiftBtn.addEventListener("click", () => {
    closeAllModals();
    resetGiftBox();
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
    trigger.addEventListener("click", () => {
      openModal(trigger.dataset.openModal);
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((closer) => {
    closer.addEventListener("click", () => {
      closeModal(closer.closest(".modal"));
    });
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

  // Mobile swipe navigation inside lightbox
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

  // Global keyboard shortcuts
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
    burstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 72, 0.92);
    sealPromiseBtn.classList.add("is-sealed");
    sealPromiseBtn.querySelector(".bn").textContent = "চিরদিন তোমারই আছি ♥";
    sealConfirmation.textContent = "আমাদের ভালোবাসার প্রতিশ্রুতি আজ আরও গভীর হলো, Moon।";
    sealConfirmation.classList.add("is-visible");
  });

  // ---------------- Floating Music Player (Local MP3 -> Official Darkhaast YouTube Embed) ----------------
  const DARKHAAST_VIDEO_ID = "LMnJp_dSdnw";
  let isPlaying = false;
  let usingLocalAudio = false;
  let ytApiLoaded = false;
  let ytPlayer = null;
  let ytReady = false;
  let localAudioChecked = false;
  let hasLocalAudio = false;
  let toastTimer = null;

  function showToast(msg, duration = 3200) {
    audioToast.textContent = msg;
    audioToast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      audioToast.classList.remove("is-visible");
    }, duration);
  }

  function updateAudioUI(playing) {
    isPlaying = playing;
    audioToggle.classList.toggle("is-playing", playing);
    audioToggle.setAttribute("aria-pressed", String(playing));
  }

  function setMusicPanelOpen(open) {
    musicPanel.classList.toggle("is-open", open);
    musicPanel.setAttribute("aria-hidden", String(!open));
  }

  function ensureYouTubePlayer() {
    if (ytPlayer) {
      if (ytReady) ytPlayer.playVideo();
      return;
    }

    const mountContainer = document.getElementById("yt-player");
    if (!mountContainer) return;

    const createPlayer = () => {
      if (ytPlayer || !window.YT || !window.YT.Player) return;
      ytPlayer = new window.YT.Player("yt-player", {
        videoId: DARKHAAST_VIDEO_ID,
        playerVars: {
          autoplay: 1,
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
          loop: 1,
          playlist: DARKHAAST_VIDEO_ID,
        },
        events: {
          onReady: (e) => {
            ytReady = true;
            e.target.setVolume(75);
            e.target.playVideo();
            musicStatus.textContent = "Playing Darkhaast ♥";
          },
          onStateChange: (e) => {
            if (e.data === window.YT.PlayerState.PLAYING) {
              updateAudioUI(true);
              musicStatus.textContent = "Playing Darkhaast ♥";
            } else if (e.data === window.YT.PlayerState.PAUSED) {
              updateAudioUI(false);
              musicStatus.textContent = "Paused • Tap play to resume";
            } else if (e.data === window.YT.PlayerState.ENDED) {
              e.target.playVideo();
            }
          },
          onError: () => {
            updateAudioUI(false);
            musicStatus.textContent = "Tap YouTube ↗ to play song";
            showToast("Embed blocked here — open Darkhaast via YouTube ↗", 4200);
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      createPlayer();
      return;
    }

    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevReady === "function") prevReady();
      createPlayer();
    };

    if (!ytApiLoaded) {
      ytApiLoaded = true;
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.onerror = () => {
        musicStatus.textContent = "Tap YouTube ↗ to play song";
      };
      document.head.appendChild(script);
    }
  }

  async function tryLocalSong() {
    if (localAudioChecked && !hasLocalAudio) return false;
    try {
      bgAudio.volume = 0.6;
      await bgAudio.play();
      localAudioChecked = true;
      hasLocalAudio = true;
      usingLocalAudio = true;
      updateAudioUI(true);
      showToast("Playing Darkhaast ♥", 2200);
      return true;
    } catch {
      localAudioChecked = true;
      hasLocalAudio = false;
      usingLocalAudio = false;
      return false;
    }
  }

  audioToggle.addEventListener("click", async () => {
    if (usingLocalAudio) {
      if (isPlaying) {
        bgAudio.pause();
        updateAudioUI(false);
      } else {
        await tryLocalSong();
      }
      return;
    }

    // Try local assets/song.mp3 first only once; otherwise open official Darkhaast player
    if (!localAudioChecked) {
      const playedLocal = await tryLocalSong();
      if (playedLocal) return;
    }

    const willOpen = !musicPanel.classList.contains("is-open");
    setMusicPanelOpen(willOpen);

    if (willOpen) {
      ensureYouTubePlayer();
      if (ytReady && ytPlayer) {
        ytPlayer.playVideo();
      } else {
        musicStatus.textContent = "Loading Darkhaast...";
      }
    } else if (ytReady && ytPlayer && isPlaying) {
      // Keep music softly playing while minimized so Moon can read the letter & browse photos!
      showToast("Darkhaast is playing ♥", 2200);
    }
  });

  musicPanelClose.addEventListener("click", () => {
    setMusicPanelOpen(false);
    if (isPlaying) {
      showToast("Playing in background • Tap Darkhaast to open", 2600);
    }
  });

  // ---------------- Ambient Twinkling Starfield & Particles ----------------
  const starCanvas = document.getElementById("starfield");
  const starCtx = starCanvas.getContext("2d");
  let stars = [];
  let floaters = [];
  let shootingStar = null;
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
    const count = Math.min(130, Math.floor((width * height) / 9500));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.45 + 0.35,
      baseAlpha: Math.random() * 0.55 + 0.18,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.018 + 0.006,
      tint:
        Math.random() > 0.72
          ? "245, 214, 152"
          : Math.random() > 0.5
          ? "232, 180, 170"
          : "220, 224, 236",
    }));

    const floaterCount = Math.min(26, Math.floor(width / 46));
    floaters = Array.from({ length: floaterCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.2 + 0.9,
      vy: -(Math.random() * 0.28 + 0.1),
      vx: (Math.random() - 0.5) * 0.18,
      alpha: Math.random() * 0.32 + 0.08,
      isHeart: Math.random() > 0.72,
      color: Math.random() > 0.5 ? "229, 190, 120" : "218, 156, 146",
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
      const alpha = s.baseAlpha + Math.sin(s.phase) * 0.28;
      starCtx.fillStyle = `rgba(${s.tint}, ${Math.max(0.05, alpha)})`;
      starCtx.beginPath();
      starCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      starCtx.fill();
    }

    for (const f of floaters) {
      if (!prefersReducedMotion) {
        f.y += f.vy;
        f.x += f.vx;
        if (f.y < -12) {
          f.y = height + 12;
          f.x = Math.random() * width;
        }
        if (f.x < -12) f.x = width + 12;
        if (f.x > width + 12) f.x = -12;
      }

      if (f.isHeart) {
        drawMiniHeart(starCtx, f.x, f.y, f.r * 2.2, `rgba(${f.color}, ${f.alpha * 0.9})`);
      } else {
        starCtx.fillStyle = `rgba(${f.color}, ${f.alpha})`;
        starCtx.beginPath();
        starCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        starCtx.fill();
      }
    }

    // Occasional delicate shooting star
    if (!prefersReducedMotion) {
      if (!shootingStar && Math.random() < 0.0022) {
        shootingStar = {
          x: Math.random() * width * 0.75,
          y: Math.random() * height * 0.35,
          vx: 8 + Math.random() * 4,
          vy: 3.8 + Math.random() * 2,
          life: 1,
        };
      }
      if (shootingStar) {
        const grad = starCtx.createLinearGradient(
          shootingStar.x,
          shootingStar.y,
          shootingStar.x - shootingStar.vx * 11,
          shootingStar.y - shootingStar.vy * 11
        );
        grad.addColorStop(0, `rgba(247, 224, 176, ${shootingStar.life * 0.85})`);
        grad.addColorStop(1, "rgba(247, 224, 176, 0)");
        starCtx.strokeStyle = grad;
        starCtx.lineWidth = 1.6;
        starCtx.beginPath();
        starCtx.moveTo(shootingStar.x, shootingStar.y);
        starCtx.lineTo(
          shootingStar.x - shootingStar.vx * 11,
          shootingStar.y - shootingStar.vy * 11
        );
        starCtx.stroke();

        shootingStar.x += shootingStar.vx;
        shootingStar.y += shootingStar.vy;
        shootingStar.life -= 0.025;
        if (shootingStar.life <= 0) shootingStar = null;
      }
    }

    requestAnimationFrame(renderStarfield);
  }

  // ---------------- Golden Confetti / Sparkle Burst ----------------
  const confettiCanvas = document.getElementById("confetti-canvas");
  const confettiCtx = confettiCanvas.getContext("2d");
  const CONFETTI_COLORS = ["#f8e5bd", "#e5be78", "#d49a51", "#eab4aa", "#d89c92", "#dce0ea"];
  let particles = [];
  let confettiRunning = false;

  function burstConfetti(x, y, count = 80, power = 1) {
    if (prefersReducedMotion) return;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (Math.random() * 7.8 + 2.6) * power;
      const shapeRoll = Math.random();
      const shape = shapeRoll > 0.78 ? "heart" : shapeRoll > 0.52 ? "star" : "rect";

      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (Math.random() * 4.5 + 1.8) * power,
        size: Math.random() * 6 + 3.5,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.24,
        gravity: 0.14 + Math.random() * 0.07,
        drag: 0.985,
        alpha: 1,
        decay: Math.random() * 0.01 + 0.008,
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
      ctx.lineTo(Math.cos(inner) * (size * 0.35), Math.sin(inner) * (size * 0.35));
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
        drawMiniHeart(confettiCtx, 0, 0, p.size * 0.9, p.color);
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
  showStage(stageLogin);
})();
