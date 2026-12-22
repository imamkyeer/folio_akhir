/**
 * script.js - Logika Gabungan untuk index.html, english.html, hobi.html, dan kitab.html
 */

document.addEventListener("DOMContentLoaded", () => {
  injectMotionStyles();
  initResponsiveMobileTabletFix();
  initTwoWayIndexHobiNav();
  initPreloader();
  initScrollTop();
  initIndexAnimations();
  initSkillLeftCarousel();
  initRevealAndSkillBars();
  initHobiGallery();
  initPhotoProfileLightbox();
});

/* =====================================================================
 * 0. STYLE ANIMASI GERAK KE KIRI & EFEK CARD
 * ===================================================================== */
function injectMotionStyles() {
  if (document.getElementById("dynamic-card-motion-style")) return;

  const style = document.createElement("style");
  style.id = "dynamic-card-motion-style";
  style.textContent = `
    @keyframes driftLeftSmooth {
      0%, 100% {
        transform: translateX(0px);
      }
      50% {
        transform: translateX(-10px);
      }
    }

    @keyframes pulseLeftStrong {
      0%, 100% {
        transform: translateX(0px);
      }
      50% {
        transform: translateX(-14px);
      }
    }

    @keyframes indexCardPop {
      0% {
        opacity: 0;
        transform: translateY(24px) translateX(10px) scale(0.97);
      }
      100% {
        opacity: 1;
        transform: translateY(0) translateX(0) scale(1);
      }
    }

    @keyframes indexCardBob {
      0%, 100% {
        transform: translateY(0px) translateX(0px);
      }
      50% {
        transform: translateY(-6px) translateX(-4px);
      }
    }

    @keyframes marqueeLeftLoop {
      0% {
        transform: translateX(0%);
      }
      100% {
        transform: translateX(-50%);
      }
    }

    .index-page .card,
    .index-page .anim-card,
    .english-page .card,
    .english-page .anim-card {
      opacity: 0;
      transform: translateY(24px) translateX(10px) scale(0.97);
      transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease;
    }

    .index-page .card.js-card-visible,
    .index-page .anim-card.js-card-visible,
    .english-page .card.js-card-visible,
    .english-page .anim-card.js-card-visible {
      opacity: 1;
      animation:
        indexCardPop 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards,
        indexCardBob 4.8s ease-in-out 0.65s infinite;
    }

    .index-page .card:hover,
    .index-page .anim-card:hover,
    .english-page .card:hover,
    .english-page .anim-card:hover {
      animation-play-state: paused;
      transform: translateY(-8px) translateX(-6px);
    }

    .index-page .card h1,
    .index-page .card h2,
    .index-page .card h3,
    .index-page .card h4,
    .index-page .card h5,
    .index-page .card h6,
    .index-page .card p,
    .index-page .card span:not(.marquee-track *),
    .index-page .card a,
    .index-page .anim-card h1,
    .index-page .anim-card h2,
    .index-page .anim-card h3,
    .index-page .anim-card h4,
    .index-page .anim-card h5,
    .index-page .anim-card h6,
    .index-page .anim-card p,
    .index-page .anim-card span:not(.marquee-track *),
    .index-page .anim-card a,
    .english-page .card h1,
    .english-page .card h2,
    .english-page .card h3,
    .english-page .card h4,
    .english-page .card h5,
    .english-page .card h6,
    .english-page .card p,
    .english-page .card span:not(.marquee-track *),
    .english-page .card a,
    .english-page .anim-card h1,
    .english-page .anim-card h2,
    .english-page .anim-card h3,
    .english-page .anim-card h4,
    .english-page .anim-card h5,
    .english-page .anim-card h6,
    .english-page .anim-card p,
    .english-page .anim-card span:not(.marquee-track *),
    .english-page .anim-card a,
    .sport-card h3,
    .sport-card p,
    .sport-card .card-text-bob {
      display: inline-block;
      will-change: transform;
      animation: driftLeftSmooth 3.2s ease-in-out infinite;
    }

    .index-page .card:hover h1,
    .index-page .card:hover h2,
    .index-page .card:hover h3,
    .index-page .card:hover h4,
    .index-page .card:hover h5,
    .index-page .card:hover h6,
    .index-page .card:hover p,
    .index-page .card:hover span:not(.marquee-track *),
    .index-page .card:hover a,
    .index-page .anim-card:hover h1,
    .index-page .anim-card:hover h2,
    .index-page .anim-card:hover h3,
    .index-page .anim-card:hover h4,
    .index-page .anim-card:hover h5,
    .index-page .anim-card:hover h6,
    .index-page .anim-card:hover p,
    .index-page .anim-card:hover span:not(.marquee-track *),
    .index-page .anim-card:hover a,
    .english-page .card:hover h1,
    .english-page .card:hover h2,
    .english-page .card:hover h3,
    .english-page .card:hover h4,
    .english-page .card:hover h5,
    .english-page .card:hover h6,
    .english-page .card:hover p,
    .english-page .card:hover span:not(.marquee-track *),
    .english-page .card:hover a,
    .english-page .anim-card:hover h1,
    .english-page .anim-card:hover h2,
    .english-page .anim-card:hover h3,
    .english-page .anim-card:hover h4,
    .english-page .anim-card:hover h5,
    .english-page .anim-card:hover h6,
    .english-page .anim-card:hover p,
    .english-page .anim-card:hover span:not(.marquee-track *),
    .english-page .anim-card:hover a,
    .sport-card:hover h3,
    .sport-card:hover p,
    .sport-card:hover .card-text-bob {
      animation: pulseLeftStrong 1.4s ease-in-out infinite;
    }

    .index-page .marquee-track,
    .english-page .marquee-track,
    .sport-card .marquee-track,
    .marquee-track {
      display: flex !important;
      width: max-content !important;
      will-change: transform;
      animation: marqueeLeftLoop 10s linear infinite !important;
    }

    .marquee-track span.pr-4 {
      display: inline-block !important;
      animation: none !important;
      transform: none !important;
    }
  `;
  document.head.appendChild(style);
}

/* =====================================================================
 * 0B. KERAPIAN TAMPILAN MODE HP & TABLET
 * ===================================================================== */
function initResponsiveMobileTabletFix() {
  if (document.getElementById("responsive-mobile-tablet-style")) return;

  const style = document.createElement("style");
  style.id = "responsive-mobile-tablet-style";
  style.textContent = `
    html, body {
      max-width: 100%;
      overflow-x: hidden;
    }

    @media (max-width: 1024px) {
      main.main {
        padding-top: 5.5rem !important;
        padding-left: 0.875rem !important;
        padding-right: 0.875rem !important;
      }

      .glass-panel {
        border-radius: 20px !important;
        padding: 1.25rem !important;
      }

      #biodata-modal-card {
        max-height: 90vh;
        overflow-y: auto;
      }
    }

    @media (max-width: 640px) {
      header .title {
        font-size: 0.7rem !important;
      }

      #hero h2 {
        font-size: 2.5rem !important;
        line-height: 1.1 !important;
      }

      .anim-card {
        max-width: 100% !important;
      }

      .skill-orbit-item {
        width: 16.5rem !important;
      }
    }
  `;
  document.head.appendChild(style);
}

/* =====================================================================
 * 0C. KONEKSI DUA ARAH ANTARA index.html DAN hobi.html
 * ===================================================================== */
function initTwoWayIndexHobiNav() {
  const isHobiPage =
    Boolean(document.getElementById("gallery-grid")) ||
    window.location.pathname.toLowerCase().includes("hobi");

  if (!isHobiPage) {
    // Di index.html: pastikan link Hobi dan tombol pada kartu hobi mengarah ke hobi.html
    document.querySelectorAll('a[href="#hobbies"]').forEach((link) => {
      link.setAttribute("href", "hobi.html");
    });

    const hobbiesSection = document.getElementById("hobbies");
    if (hobbiesSection && !hobbiesSection.querySelector('a[href="hobi.html"]')) {
      const actionWrap = hobbiesSection.querySelector(".mt-5");
      if (actionWrap) {
        const hobiBtn = document.createElement("a");
        hobiBtn.href = "hobi.html";
        hobiBtn.className =
          "card-text-bob card-title-move inline-flex rounded-full border border-red-400/60 bg-black/50 px-5 py-2 text-xs font-bold text-white transition hover:bg-red-600";
        hobiBtn.textContent = "Buka Galeri Hobi";
        actionWrap.prepend(hobiBtn);
      }
    }
    return;
  }

  // Di hobi.html: tambahkan bar navigasi cepat agar mudah kembali ke index.html & english.html
  if (document.getElementById("hobi-quick-nav")) return;

  const navBar = document.createElement("div");
  navBar.id = "hobi-quick-nav";
  navBar.className =
    "sticky top-2 z-40 mx-auto mb-6 flex max-w-6xl flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-700/80 bg-slate-900/90 px-4 py-2.5 text-xs text-white shadow-xl backdrop-blur-md";
  navBar.innerHTML = `
    <span class="font-semibold text-slate-200">Halaman Hobi • Terhubung dengan Index</span>
    <div class="flex flex-wrap items-center gap-2">
      <a href="index.html" class="rounded-full bg-rose-600 px-3.5 py-1.5 font-semibold text-white transition hover:bg-rose-500">Kembali ke Index</a>
      <a href="index.html#hobbies" class="rounded-full border border-slate-600 bg-slate-800/80 px-3.5 py-1.5 font-semibold text-slate-200 transition hover:bg-slate-700">Ringkasan Hobi</a>
      <a href="english.html" class="rounded-full border border-slate-600 bg-slate-800/80 px-3.5 py-1.5 font-semibold text-slate-200 transition hover:bg-slate-700">English Page</a>
    </div>
  `;

  const mainEl = document.querySelector("main") || document.body;
  mainEl.prepend(navBar);
}

/* =====================================================================
 * 1. PRELOADER TULANG
 * ===================================================================== */
function initPreloader() {
  const preloader = document.getElementById("bone-preloader");
  const percentEl = document.getElementById("loader-percent");
  if (!preloader) return;

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 18) + 8;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      if (percentEl) percentEl.textContent = "100%";
      setTimeout(() => {
        preloader.classList.add("fade-out");
        setTimeout(() => preloader.remove(), 650);
      }, 220);
    } else if (percentEl) {
      percentEl.textContent = progress + "%";
    }
  }, 90);
}

/* =====================================================================
 * 2. TOMBOL SCROLL TO TOP
 * ===================================================================== */
function initScrollTop() {
  const scrollTopBtn = document.getElementById("scroll-top");
  if (!scrollTopBtn) return;

  const toggleScrollTop = () => {
    if (window.scrollY > 200) {
      scrollTopBtn.classList.add("active");
    } else {
      scrollTopBtn.classList.remove("active");
    }
  };

  window.addEventListener("scroll", toggleScrollTop);
  toggleScrollTop();

  scrollTopBtn.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* =====================================================================
 * 2B. ANIMASI CARD & TULISAN DI index.html & english.html
 * ===================================================================== */
function initIndexAnimations() {
  const cards = document.querySelectorAll(
    ".index-page .card, .index-page .anim-card, .english-page .card, .english-page .anim-card"
  );
  if (cards.length === 0) return;

  cards.forEach((card, idx) => {
    card.style.animationDelay = `${(idx % 4) * 90}ms, ${(idx % 4) * 350}ms`;

    const textNodes = card.querySelectorAll(
      "h1, h2, h3, h4, h5, h6, p, span:not(.marquee-track *), a"
    );
    textNodes.forEach((node, tIdx) => {
      if (node.closest(".marquee-track")) return;
      node.style.animationDelay = `${(tIdx % 4) * 180}ms`;
    });
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("js-card-visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );

    cards.forEach((card) => observer.observe(card));
  } else {
    cards.forEach((card) => card.classList.add("js-card-visible"));
  }
}

/* =====================================================================
 * 2C. SKILL / PELAJARAN BERPUTAR KE KIRI & BERHENTI SAAT DIPILIH
 * ===================================================================== */
function initSkillLeftCarousel() {
  const track = document.getElementById("skill-left-track");
  if (!track) return;

  const originalItems = Array.from(track.querySelectorAll(".skill-orbit-item"));
  if (originalItems.length === 0) return;

  originalItems.forEach((item) => {
    const clone = item.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    track.appendChild(clone);
  });

  if (!document.getElementById("skill-left-orbit-style")) {
    const style = document.createElement("style");
    style.id = "skill-left-orbit-style";
    style.textContent = `
      @keyframes rotateSkillLeft {
        0% {
          transform: translateX(0%);
        }
        100% {
          transform: translateX(-50%);
        }
      }

      .skill-left-track {
        display: flex;
        width: max-content;
        animation: rotateSkillLeft 20s linear infinite;
        will-change: transform;
      }

      .skill-left-track.is-paused {
        animation-play-state: paused !important;
      }

      .skill-orbit-item.is-selected {
        border-color: #ef4444 !important;
        background: rgba(153, 27, 27, 0.35) !important;
        box-shadow: 0 0 24px rgba(239, 68, 68, 0.45) !important;
        transform: translateY(-4px);
      }
    `;
    document.head.appendChild(style);
  }

  const badgeEl = document.getElementById("selected-skill-badge");
  const titleEl = document.getElementById("chosen-skill-title");
  const percentEl = document.getElementById("chosen-skill-percent");
  const resumeBtn = document.getElementById("resume-skill-btn");

  let isLockedBySelection = false;

  const pauseTrack = () => {
    track.classList.add("is-paused");
    if (badgeEl && !isLockedBySelection) {
      badgeEl.textContent = "Status: Dijeda (Diarahkan/Difokuskan)";
    }
  };

  const resumeTrack = () => {
    if (isLockedBySelection) return;
    track.classList.remove("is-paused");
    if (badgeEl) {
      badgeEl.textContent = "Status: Berputar ke Kiri";
    }
  };

  const selectItem = (el) => {
    const name = el.getAttribute("data-skill-name") || "Skill";
    const level = el.getAttribute("data-skill-level") || "";

    track.querySelectorAll(".skill-orbit-item").forEach((card) => {
      card.classList.remove("is-selected");
    });

    const matchingCards = track.querySelectorAll(
      `.skill-orbit-item[data-skill-name="${name}"]`
    );
    matchingCards.forEach((card) => card.classList.add("is-selected"));

    isLockedBySelection = true;
    track.classList.add("is-paused");

    if (badgeEl) {
      badgeEl.textContent = `Berhenti: ${name} Dipilih`;
    }
    if (titleEl) {
      titleEl.textContent = name;
    }
    if (percentEl) {
      percentEl.textContent = level;
      percentEl.classList.remove("hidden");
    }
  };

  track.querySelectorAll(".skill-orbit-item").forEach((item) => {
    item.addEventListener("mouseenter", pauseTrack);
    item.addEventListener("mouseleave", resumeTrack);
    item.addEventListener("focusin", pauseTrack);
    item.addEventListener("focusout", resumeTrack);
    item.addEventListener("click", () => selectItem(item));
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectItem(item);
      }
    });
  });

  if (resumeBtn) {
    resumeBtn.addEventListener("click", () => {
      isLockedBySelection = false;
      track.querySelectorAll(".skill-orbit-item").forEach((card) => {
        card.classList.remove("is-selected");
      });
      if (titleEl) titleEl.textContent = "Belum ada yang dipilih";
      if (percentEl) percentEl.classList.add("hidden");
      resumeTrack();
    });
  }
}

/* =====================================================================
 * 3. ANIMASI SKILL BAR & REVEAL
 * ===================================================================== */
function initRevealAndSkillBars() {
  const skillStats = document.querySelectorAll(".skill-stat");
  if (skillStats.length > 0 && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const container = entry.target;
          const target = parseInt(container.getAttribute("data-target") || "0", 10);
          const bar = container.querySelector(".skill-bar");
          const percentText = container.querySelector(".skill-percent");

          if (bar) {
            bar.style.width = target + "%";
            bar.setAttribute("aria-valuenow", String(target));
          }

          if (percentText) {
            let current = 0;
            const stepTime = 20;
            const step = Math.max(1, Math.ceil(target / (1000 / stepTime)));
            const timer = setInterval(() => {
              current += step;
              if (current >= target) {
                current = target;
                clearInterval(timer);
              }
              percentText.textContent = current + "%";
            }, stepTime);
          }

          obs.unobserve(container);
        });
      },
      { threshold: 0.25 }
    );

    skillStats.forEach((stat) => observer.observe(stat));
  }
}

/* =====================================================================
 * 4. GALERI INTERAKTIF BASKET & FUTSAL (hobi.html)
 * ===================================================================== */
function initHobiGallery() {
  const galleryGrid = document.getElementById("gallery-grid");
  if (!galleryGrid) return;

  let mediaItems = [
    {
      id: "item-1",
      title: "Buzzer Beater 3-Pointer Sparring",
      category: "basket",
      type: "photo",
      date: "2026-12-10",
      description:
        "Tembakan tiga angka penentu kemenangan di detik-detik terakhir kuarter keempat saat sparring akhir pekan.",
      src: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80",
      fallbackSrc:
        "https://placehold.co/800x500/1e293b/f97316?text=Basket+3-Pointer",
    },
    {
      id: "item-2",
      title: "Highlight Latihan Finishing & Dribble Futsal",
      category: "futsal",
      type: "video",
      date: "2026-12-08",
      description:
        "Rekaman sesi latihan kontrol bola cepat, umpan satu-dua (wall pass), dan akurasi tendangan ke sudut gawang.",
      src: "https://assets.mixkit.co/videos/preview/mixkit-soccer-player-juggling-the-ball-43476-large.mp4",
      poster:
        "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "item-3",
      title: "Turnamen Futsal Antar Komunitas",
      category: "futsal",
      type: "photo",
      date: "2026-12-01",
      description:
        "Suasana lapangan indoor sebelum kick-off babak semifinal. Kerja sama tim yang solid membawa kami lolos ke final!",
      src: "https://images.unsplash.com/photo-1518604666860-9ed391f76460?auto=format&fit=crop&w=900&q=80",
      fallbackSrc:
        "https://placehold.co/800x500/1e293b/10b981?text=Turnamen+Futsal",
    },
    {
      id: "item-4",
      title: "Drill Layup & Fast Break Sore Hari",
      category: "basket",
      type: "video",
      date: "2026-11-25",
      description:
        "Video latihan kecepatan transisi serangan balik dan penyelesaian layup tangan kanan maupun kiri di lapangan outdoor.",
      src: "https://assets.mixkit.co/videos/preview/mixkit-basketball-player-dribbling-the-ball-43468-large.mp4",
      poster:
        "https://images.unsplash.com/photo-1505666287802-931dc83948e9?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "item-5",
      title: "Slam Dunk Session di Lapangan Outdoor",
      category: "basket",
      type: "photo",
      date: "2026-11-18",
      description:
        "Momen lompatan terbaik saat latihan fisik dan vertical jump bersama teman-teman komunitas basket.",
      src: "https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=900&q=80",
      fallbackSrc:
        "https://placehold.co/800x500/1e293b/f97316?text=Slam+Dunk+Session",
    },
    {
      id: "item-6",
      title: "Kick-Off Malam Minggu Bersama Tim",
      category: "futsal",
      type: "photo",
      date: "2026-11-12",
      description:
        "Fun futsal rutin setiap malam minggu untuk menjaga stamina dan kekompakan lini pertahanan.",
      src: "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&w=900&q=80",
      fallbackSrc:
        "https://placehold.co/800x500/1e293b/10b981?text=Fun+Futsal+Malam",
    },
  ];

  let currentCategory = "all";
  let currentType = "all";
  let searchQuery = "";

  const emptyState = document.getElementById("empty-state");
  const searchInput = document.getElementById("search-input");
  const addModal = document.getElementById("add-modal");
  const previewModal = document.getElementById("preview-modal");
  const addMediaForm = document.getElementById("add-media-form");
  const mediaFileInput = document.getElementById("media-file-input");

  function formatTanggal(dateStr) {
    if (!dateStr) return "";
    const bulan = [
      "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
      "Jul", "Agu", "Sep", "Okt", "Nov", "Des",
    ];
    const parts = dateStr.split("-");
    if (parts.length !== 3) return dateStr;
    return `${parseInt(parts[2], 10)} ${bulan[parseInt(parts[1], 10) - 1] || ""} ${parts[0]}`;
  }

  function updateStats() {
    const totalEl = document.getElementById("stat-total");
    const basketEl = document.getElementById("stat-basket");
    const futsalEl = document.getElementById("stat-futsal");
    if (totalEl) totalEl.textContent = mediaItems.length;
    if (basketEl)
      basketEl.textContent = mediaItems.filter(
        (i) => i.category === "basket"
      ).length;
    if (futsalEl)
      futsalEl.textContent = mediaItems.filter(
        (i) => i.category === "futsal"
      ).length;
  }

  function renderGallery() {
    updateStats();

    const filteredItems = mediaItems.filter((item) => {
      const matchCat =
        currentCategory === "all" || item.category === currentCategory;
      const matchType = currentType === "all" || item.type === currentType;
      const matchSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchType && matchSearch;
    });

    galleryGrid.innerHTML = "";

    if (filteredItems.length === 0) {
      galleryGrid.classList.add("hidden");
      if (emptyState) {
        emptyState.classList.remove("hidden");
        emptyState.classList.add("flex");
      }
      return;
    }

    galleryGrid.classList.remove("hidden");
    if (emptyState) {
      emptyState.classList.add("hidden");
      emptyState.classList.remove("flex");
    }

    filteredItems.forEach((item, index) => {
      const isBasket = item.category === "basket";
      const badgeBg = isBasket
        ? "bg-basket/90 text-white shadow-basket/30"
        : "bg-futsal/90 text-white shadow-futsal/30";
      const borderHover = isBasket
        ? "hover:border-basket/70 hover:shadow-basket/20"
        : "hover:border-futsal/70 hover:shadow-futsal/20";
      const iconSport = isBasket
        ? "fa-solid fa-basketball"
        : "fa-regular fa-futbol";
      const labelSport = isBasket ? "Basket" : "Futsal";

      const card = document.createElement("article");
      card.className = `sport-card group relative bg-cardbg border border-slate-800/90 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl ${borderHover} transition-all duration-300 flex flex-col cursor-pointer hover:-translate-y-2 hover:scale-[1.015]`;
      card.style.animationDelay = `${index * 80}ms, ${index * 350}ms`;

      card.onclick = (e) => {
        if (e.target.closest(".delete-btn")) return;
        window.openPreviewModal(item.id);
      };

      const mediaThumbnailHTML =
        item.type === "photo"
          ? `<img src="${item.src}" alt="${item.title}" onerror="this.onerror=null; this.src='${item.fallbackSrc || "https://placehold.co/800x500/1e293b/94a3b8?text=Foto+Olahraga"}';" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">`
          : `<video src="${item.src}" ${item.poster ? `poster="${item.poster}"` : ""} muted playsinline preload="metadata" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"></video>
             <div class="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors flex items-center justify-center">
               <div class="w-14 h-14 rounded-full bg-white/25 backdrop-blur-md border border-white/40 flex items-center justify-center text-white text-xl shadow-xl transition-transform duration-300 group-hover:scale-110">
                 <i class="fa-solid fa-play ml-1"></i>
               </div>
             </div>`;

      const tickerText = `${labelSport.toUpperCase()} • ${item.title.toUpperCase()} • ${formatTanggal(item.date)} • `;

      card.innerHTML = `
        <div class="card-shine z-20"></div>
        <div class="relative aspect-[16/10] w-full bg-slate-900 overflow-hidden">
          ${mediaThumbnailHTML}
          <div class="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/70 to-transparent pointer-events-none"></div>
          <div class="absolute top-3.5 left-3.5 flex items-center gap-2 z-10">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg backdrop-blur-sm ${badgeBg}">
              <i class="${iconSport} animate-spin" style="animation-duration: 7s;"></i> ${labelSport}
            </span>
            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-black/60 text-slate-200 backdrop-blur-sm border border-white/10">
              <i class="fa-solid ${item.type === "video" ? "fa-video text-amber-400" : "fa-camera text-sky-400"} text-[10px]"></i> ${item.type === "video" ? "Video" : "Foto"}
            </span>
          </div>
          <button onclick="deleteMedia('${item.id}')" title="Hapus Momen" class="delete-btn z-10 absolute top-3.5 right-3.5 w-8 h-8 rounded-xl bg-black/60 hover:bg-rose-600 text-slate-300 hover:text-white backdrop-blur-sm border border-white/10 flex items-center justify-center opacity-80 sm:opacity-0 group-hover:opacity-100 transition-all duration-200 cursor-pointer">
            <i class="fa-regular fa-trash-can text-xs"></i>
          </button>
        </div>
        <div class="overflow-hidden border-y border-slate-800/80 bg-darkbg/60 py-1.5">
          <div class="marquee-track text-[11px] font-semibold tracking-wider ${isBasket ? "text-basket-light" : "text-futsal-light"}">
            <span class="pr-4">${tickerText.repeat(3)}</span>
            <span class="pr-4">${tickerText.repeat(3)}</span>
          </div>
        </div>
        <div class="p-5 flex-grow flex flex-col justify-between">
          <div>
            <div class="flex items-center gap-2 text-xs text-slate-400 mb-2 card-text-bob card-desc-move">
              <i class="fa-regular fa-calendar"></i><span>${formatTanggal(item.date)}</span>
            </div>
            <h3 class="font-display font-bold text-lg text-white group-hover:text-slate-100 line-clamp-1 mb-2 card-text-bob card-title-move">${item.title}</h3>
            <p class="text-slate-400 text-sm line-clamp-2 leading-relaxed card-text-bob card-desc-move">${item.description}</p>
          </div>
          <div class="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold">
            <span class="${isBasket ? "text-basket" : "text-futsal"} card-text-bob card-title-move group-hover:underline">${item.type === "video" ? "Putar Video Highlight" : "Lihat Foto Penuh"}</span>
            <i class="fa-solid fa-arrow-right text-slate-500 group-hover:translate-x-2 transition-transform duration-300"></i>
          </div>
        </div>
      `;

      galleryGrid.appendChild(card);
    });
  }

  document.querySelectorAll(".cat-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".cat-btn").forEach((b) => {
        b.className =
          "cat-btn px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 bg-cardbg text-slate-300 border border-slate-800 hover:text-white flex items-center gap-2 cursor-pointer";
      });

      const cat = btn.getAttribute("data-category");
      currentCategory = cat;

      if (cat === "all") {
        btn.className =
          "cat-btn active px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 bg-white text-darkbg shadow-md cursor-pointer";
      } else if (cat === "basket") {
        btn.className =
          "cat-btn active px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 bg-basket text-white shadow-lg shadow-basket/25 flex items-center gap-2 cursor-pointer";
        const icon = btn.querySelector("i");
        if (icon) icon.className = "fa-solid fa-basketball text-white";
      } else if (cat === "futsal") {
        btn.className =
          "cat-btn active px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 bg-futsal text-white shadow-lg shadow-futsal/25 flex items-center gap-2 cursor-pointer";
        const icon = btn.querySelector("i");
        if (icon) icon.className = "fa-regular fa-futbol text-white";
      }

      document
        .querySelectorAll(".cat-btn:not(.active)")
        .forEach((inactiveBtn) => {
          const c = inactiveBtn.getAttribute("data-category");
          const icon = inactiveBtn.querySelector("i");
          if (!icon) return;
          if (c === "basket") icon.className = "fa-solid fa-basketball text-basket";
          if (c === "futsal") icon.className = "fa-regular fa-futbol text-futsal";
        });

      renderGallery();
    });
  });

  document.querySelectorAll(".type-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".type-btn").forEach((b) => {
        b.classList.remove("active", "bg-slate-700", "text-white");
        b.classList.add("text-slate-400");
      });
      btn.classList.add("active", "bg-slate-700", "text-white");
      btn.classList.remove("text-slate-400");
      currentType = btn.getAttribute("data-type");
      renderGallery();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderGallery();
    });
  }

  window.openPreviewModal = function (id) {
    const item = mediaItems.find((m) => m.id === id);
    if (!item || !previewModal) return;

    const isBasket = item.category === "basket";
    const badgeEl = document.getElementById("preview-badge");
    if (badgeEl) {
      badgeEl.className = `inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${isBasket ? "bg-basket text-white" : "bg-futsal text-white"}`;
      badgeEl.innerHTML = `<i class="${isBasket ? "fa-solid fa-basketball" : "fa-regular fa-futbol"}"></i> ${isBasket ? "Basket" : "Futsal"}`;
    }

    const dateEl = document.getElementById("preview-date");
    const titleEl = document.getElementById("preview-title");
    const descEl = document.getElementById("preview-desc");
    const mediaContainer = document.getElementById("preview-media-container");

    if (dateEl) dateEl.innerHTML = `<i class="fa-regular fa-calendar mr-1"></i> ${formatTanggal(item.date)}`;
    if (titleEl) titleEl.textContent = item.title;
    if (descEl) descEl.textContent = item.description;

    if (mediaContainer) {
      mediaContainer.innerHTML =
        item.type === "photo"
          ? `<img src="${item.src}" alt="${item.title}" onerror="this.onerror=null; this.src='${item.fallbackSrc || "https://placehold.co/1000x700/1e293b/94a3b8?text=Foto+Olahraga"}';" class="max-w-full max-h-[60vh] object-contain">`
          : `<video src="${item.src}" controls autoplay playsinline class="w-full max-h-[60vh] bg-black focus:outline-none"></video>`;
    }

    previewModal.classList.remove("hidden");
    previewModal.classList.add("flex");
    document.body.style.overflow = "hidden";
  };

  window.closePreviewModal = function () {
    const mediaContainer = document.getElementById("preview-media-container");
    if (mediaContainer) mediaContainer.innerHTML = "";
    if (previewModal) {
      previewModal.classList.add("hidden");
      previewModal.classList.remove("flex");
    }
    document.body.style.overflow = "";
  };

  window.openAddModal = function () {
    if (!addModal) return;
    const dateInput = document.getElementById("media-date");
    if (dateInput) dateInput.value = new Date().toISOString().split("T")[0];
    addModal.classList.remove("hidden");
    addModal.classList.add("flex");
    document.body.style.overflow = "hidden";
  };

  window.closeAddModal = function () {
    if (addModal) {
      addModal.classList.add("hidden");
      addModal.classList.remove("flex");
    }
    document.body.style.overflow = "";
    if (addMediaForm) addMediaForm.reset();
    const uploadPlaceholder = document.getElementById("upload-placeholder");
    const fileSelectedInfo = document.getElementById("file-selected-info");
    if (uploadPlaceholder) uploadPlaceholder.classList.remove("hidden");
    if (fileSelectedInfo) {
      fileSelectedInfo.classList.add("hidden");
      fileSelectedInfo.classList.remove("flex");
    }
  };

  if (mediaFileInput) {
    mediaFileInput.addEventListener("change", function () {
      if (this.files && this.files[0]) {
        const file = this.files[0];
        const nameEl = document.getElementById("selected-filename");
        const sizeEl = document.getElementById("selected-filesize");
        const uploadPlaceholder = document.getElementById("upload-placeholder");
        const fileSelectedInfo = document.getElementById("file-selected-info");
        if (nameEl) nameEl.textContent = file.name;
        if (sizeEl) {
          sizeEl.textContent = `${(file.size / (1024 * 1024)).toFixed(2)} MB • ${file.type.startsWith("video") ? "Video" : "Foto"}`;
        }
        if (uploadPlaceholder) uploadPlaceholder.classList.add("hidden");
        if (fileSelectedInfo) {
          fileSelectedInfo.classList.remove("hidden");
          fileSelectedInfo.classList.add("flex");
        }
      }
    });
  }

  if (addMediaForm) {
    addMediaForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const file = mediaFileInput && mediaFileInput.files ? mediaFileInput.files[0] : null;
      if (!file) {
        showToast("Silakan pilih file foto atau video terlebih dahulu!", "error");
        return;
      }

      const checkedCat = document.querySelector('input[name="category"]:checked');
      const category = checkedCat ? checkedCat.value : "basket";
      const titleInput = document.getElementById("media-title");
      const dateInput = document.getElementById("media-date");
      const descInput = document.getElementById("media-desc");

      const newItem = {
        id: "item-" + Date.now(),
        title: titleInput ? titleInput.value.trim() : "Momen Baru",
        category,
        type: file.type.startsWith("video/") ? "video" : "photo",
        date: dateInput ? dateInput.value : new Date().toISOString().split("T")[0],
        description: descInput ? descInput.value.trim() : "",
        src: URL.createObjectURL(file),
      };

      mediaItems.unshift(newItem);
      window.closeAddModal();
      renderGallery();
      showToast(
        `Momen ${category === "basket" ? "Basket" : "Futsal"} berhasil ditambahkan!`,
        "success"
      );
    });
  }

  window.deleteMedia = function (id) {
    const index = mediaItems.findIndex((item) => item.id === id);
    if (index !== -1) {
      const deletedTitle = mediaItems[index].title;
      if (mediaItems[index].src.startsWith("blob:")) {
        URL.revokeObjectURL(mediaItems[index].src);
      }
      mediaItems.splice(index, 1);
      renderGallery();
      showToast(`"${deletedTitle}" telah dihapus.`, "info");
    }
  };

  function showToast(message, type = "success") {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const toast = document.createElement("div");

    let icon = "fa-circle-check text-emerald-400";
    let border = "border-emerald-500/40";
    if (type === "error") {
      icon = "fa-circle-exclamation text-rose-400";
      border = "border-rose-500/40";
    } else if (type === "info") {
      icon = "fa-trash-can text-amber-400";
      border = "border-amber-500/40";
    }

    toast.className = `flex items-center gap-3 px-4 py-3 rounded-2xl bg-cardbg/95 backdrop-blur-md border ${border} text-white text-sm shadow-2xl transform transition-all duration-300 translate-y-4 opacity-0`;
    toast.innerHTML = `<i class="fa-solid ${icon} text-base"></i><span class="font-medium">${message}</span>`;

    container.appendChild(toast);
    requestAnimationFrame(() =>
      toast.classList.remove("translate-y-4", "opacity-0")
    );
    setTimeout(() => {
      toast.classList.add("translate-y-4", "opacity-0");
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (previewModal && !previewModal.classList.contains("hidden"))
        window.closePreviewModal();
      if (addModal && !addModal.classList.contains("hidden"))
        window.closeAddModal();
    }
  });

  renderGallery();
}

/* =====================================================================
 * 5. FOTO KELUAR BINGKAI BERANIMASI + PENJELASAN DATA DIRI (index.html)
 * ===================================================================== */
function initPhotoProfileLightbox() {
  const isIndex =
    document.body.classList.contains("index-page") ||
    Boolean(document.getElementById("hero"));
  if (!isIndex) return;

  if (!document.getElementById("photo-popout-style")) {
    const style = document.createElement("style");
    style.id = "photo-popout-style";
    style.textContent = `
      @keyframes photoBreakOut {
        0% {
          opacity: 0;
          transform: scale(0.62) translateY(28px) rotate(-3deg);
        }
        65% {
          opacity: 1;
          transform: scale(1.04) translateY(-6px) rotate(0.8deg);
        }
        100% {
          opacity: 1;
          transform: scale(1) translateY(0) rotate(0deg);
        }
      }

      @keyframes bioPanelSlideIn {
        0% {
          opacity: 0;
          transform: translateX(24px);
        }
        100% {
          opacity: 1;
          transform: translateX(0);
        }
      }

      .photo-popout-enter {
        animation: photoBreakOut 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }

      .bio-panel-enter {
        animation: bioPanelSlideIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both;
      }
    `;
    document.head.appendChild(style);
  }

  let modal = document.getElementById("photo-biodata-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "photo-biodata-modal";
    modal.className =
      "fixed inset-0 z-[100000] hidden items-center justify-center bg-black/90 p-4 backdrop-blur-md transition-opacity duration-300";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Detail Foto dan Data Diri");

    modal.innerHTML = `
      <div id="biodata-modal-card" class="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-3xl border border-red-500/40 bg-[#120b0e]/95 text-white shadow-2xl md:grid-cols-12">
        <button
          type="button"
          id="close-biodata-modal"
          aria-label="Tutup tampilan foto dan data diri"
          class="absolute top-4 right-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-red-400/50 bg-red-950/80 text-white transition hover:scale-105 hover:bg-red-600"
        >
          <i class="bi bi-x-lg"></i>
        </button>

        <div class="photo-popout-enter flex items-center justify-center bg-black/70 p-5 md:col-span-6">
          <img
            id="biodata-modal-img"
            src=""
            alt=""
            class="max-h-[68vh] w-auto max-w-full rounded-2xl border border-red-500/30 object-contain shadow-xl"
          />
        </div>

        <div class="bio-panel-enter flex flex-col justify-center p-6 sm:p-8 md:col-span-6">
          <span
            id="biodata-tag"
            class="mb-2 inline-flex w-fit rounded-full border border-red-500/35 bg-red-950/70 px-3 py-1 text-[11px] font-semibold tracking-wider text-red-200 uppercase"
          >
            Profil & Data Diri
          </span>
          <h3 id="biodata-name" class="mb-1 text-2xl font-extrabold text-white">
            Imam,S,D
          </h3>
          <p id="biodata-role" class="mb-4 text-xs font-medium text-red-300">
            Santri Kelas-11 • HSI Boarding School Purworejo
          </p>

          <p id="biodata-summary" class="mb-5 text-xs leading-relaxed text-white/80 sm:text-sm"></p>

          <dl class="space-y-2.5 border-t border-red-500/20 pt-4 text-xs">
            <div class="flex justify-between gap-3">
              <dt class="text-white/55">Nama</dt>
              <dd id="bio-nama" class="text-right font-semibold text-white">Imam,S,D</dd>
            </div>
            <div class="flex justify-between gap-3">
              <dt class="text-white/55">Jenjang / Kelas</dt>
              <dd id="bio-kelas" class="text-right font-semibold text-white">Santri • Kelas-11</dd>
            </div>
            <div class="flex justify-between gap-3">
              <dt class="text-white/55">Sekolah</dt>
              <dd id="bio-sekolah" class="text-right font-semibold text-white">HSI Boarding School Purworejo</dd>
            </div>
            <div class="flex justify-between gap-3">
              <dt class="text-white/55">Domisili / Asal</dt>
              <dd id="bio-lokasi" class="text-right font-semibold text-white">Bekasi, Tambun</dd>
            </div>
            <div class="flex justify-between gap-3">
              <dt class="text-white/55">Minat & Hobi</dt>
              <dd id="bio-hobi" class="text-right font-semibold text-red-200">HTML & CSS, UI/UX, Futsal, Basket</dd>
            </div>
            <div class="flex justify-between gap-3">
              <dt class="text-white/55">Cita-cita</dt>
              <dd id="bio-cita" class="text-right font-semibold text-white">Programmer bermanfaat & membahagiakan orangtua</dd>
            </div>
          </dl>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  const modalImg = document.getElementById("biodata-modal-img");
  const photoBox = modal.querySelector(".photo-popout-enter");
  const bioBox = modal.querySelector(".bio-panel-enter");
  const tagEl = document.getElementById("biodata-tag");
  const summaryEl = document.getElementById("biodata-summary");
  const hobiEl = document.getElementById("bio-hobi");
  const closeBtn = document.getElementById("close-biodata-modal");

  function getPhotoBioInfo(img) {
    const section = img.closest("section");
    const sectionId = section ? section.id : "";

    if (sectionId === "about") {
      return {
        tag: "Tentang Imam • Profil & Kreativitas",
        summary:
          "Pelajar & santri yang gemar mengeksplorasi tampilan antarmuka bersih, identitas visual, dan pengalaman pengguna yang nyaman.",
        hobi: "UI/UX Exploration, Desain Visual, Futsal & Basket",
      };
    }
    if (sectionId === "hobbies") {
      return {
        tag: "Hobi & Aktivitas Harian",
        summary:
          "Menjaga kebugaran, kekompakan, dan ketangkasan melalui futsal serta basket, sambil melatih ketelitian lewat eksperimen UI web.",
        hobi: "Futsal, Basket & Eksperimen UI",
      };
    }
    if (sectionId === "portfolio") {
      return {
        tag: "Karya & Proyek Santri",
        summary:
          "Dokumentasi proses belajar Imam,S,D di HSI Boarding School Purworejo mulai dari literasi kitab, branding, hingga pengembangan web dasar.",
        hobi: "Belajar HTML & CSS, Literasi Kitab, Futsal & Basket",
      };
    }
    return {
      tag: "Data Diri Utama • Santri HSI",
      summary:
        "Imam,S,D adalah santri Kelas-11 di HSI Boarding School Purworejo yang menyukai teknologi, belajar HTML & CSS dasar, serta bercita-cita menjadi programmer yang bermanfaat dan membahagiakan kedua orangtua.",
      hobi: "HTML & CSS Dasar, Futsal, Basket",
    };
  }

  function replayAnim(el, className) {
    if (!el) return;
    el.classList.remove(className);
    void el.offsetWidth;
    el.classList.add(className);
  }

  function openPhotoBiodata(img) {
    const info = getPhotoBioInfo(img);
    if (modalImg) {
      modalImg.src = img.currentSrc || img.src;
      modalImg.alt = img.alt || "Foto Imam,S,D";
    }
    if (tagEl) tagEl.textContent = info.tag;
    if (summaryEl) summaryEl.textContent = info.summary;
    if (hobiEl) hobiEl.textContent = info.hobi;

    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.style.overflow = "hidden";

    replayAnim(photoBox, "photo-popout-enter");
    replayAnim(bioBox, "bio-panel-enter");
  }

  function closePhotoBiodata() {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "";
    if (modalImg) modalImg.src = "";
  }

  document.querySelectorAll("main img").forEach((img) => {
    img.style.cursor = "zoom-in";
    img.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      openPhotoBiodata(img);
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closePhotoBiodata);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closePhotoBiodata();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
      closePhotoBiodata();
    }
  });
}