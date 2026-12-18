"use strict";

const COLLECTIONS = [
  {
    id: "col-arca-pendopo",
    title: "Pendopo Prasasti & Arca Batu",
    subtitle: "Arca & Relief · Ruang Terbuka Museum Trowulan",
    category: "Arca & Relief",
    period: "Abad XIII–XV Masehi",
    material: "Batu Andesit",
    location: "Pendopo Utama, Sektor Tengah",
    inventory: "[DATA CONTOH] INV-MT-014",
    image: "assets/images/slide-arca.jpg",
    alt: "Pendopo utama Museum Trowulan yang menyimpan arca batu dan prasasti andesit era Majapahit",
    summary:
      "Himpunan arca dewa, fragmen bangunan suci, serta prasasti batu andesit yang ditata terbuka untuk kajian epigrafi dan ikonografi Majapahit.",
    details:
      "Pendopo terbuka ini melindungi kelompok artefak batu besar dari berbagai situs di Jawa Timur. Pengunjung dapat mengamati pahatan prasasti beraksara Kawi serta ragam arca bercorak Hindu-Buddha yang mencerminkan sinkretisme masa keemasan Majapahit."
  },
  {
    id: "col-terakota-tempayan",
    title: "Tembikar & Gerabah Terakota",
    subtitle: "Terakota & Keramik · Galeri Tertutup A",
    category: "Terakota & Keramik",
    period: "Abad XIV–XV Masehi",
    material: "Tanah Liat Bakar (Terakota)",
    location: "Vitrin Galeri Timur",
    inventory: "[DATA CONTOH] INV-MT-087",
    image: "assets/images/slide-terakota.jpg",
    alt: "Deretan tempayan terakota dan fragmen tembikar era Majapahit di ruang pamer Museum Trowulan",
    summary:
      "Tempayan penyimpanan air, celengan terakota, dan wadah rumah tangga yang menunjukkan kepiawaian perajin tanah liat di kota kuno Trowulan.",
    details:
      "Industri terakota merupakan ciri khas permukiman perkotaan Majapahit. Di galeri ini tersimpan tempayan berukuran besar dengan motif garis geometris hingga miniatur figurin manusia dan binatang yang ditemukan di sekitar situs pemukiman kuno."
  },
  {
    id: "col-prasasti-dwarapala",
    title: "Arca Penjaga & Ruang Edukasi Prasasti",
    subtitle: "Prasasti & Naskah · Zona Studi Koleksi",
    category: "Prasasti & Naskah",
    period: "Abad XIV Masehi",
    material: "Batu Andesit & Panel Epigrafi",
    location: "Selasar Koleksi Selatan",
    inventory: "[DATA CONTOH] INV-MT-112",
    image: "assets/images/slide-museum.jpg",
    alt: "Pelajar mempelajari arca penjaga batu dan panel informasi sejarah di Museum Trowulan",
    summary:
      "Arca penjaga gerbang bergaya Majapahit beserta papan informasi transkripsi prasasti untuk mendukung pembelajaran sejarah pelajar dan peneliti.",
    details:
      "Zona studi koleksi memadukan artefak batu berukuran monumental dengan panduan pembacaan aksara dan terjemahan ringkas isi prasasti, sehingga pelajar dapat memahami struktur sosial, hukum, dan tata kelola wilayah Kerajaan Majapahit."
  }
];

const ARTICLES = [
  {
    id: "art-bajangratu",
    title: "Arsitektur Candi Bajang Ratu",
    subtitle: "Arsitektur · Gerbang Paduraksa Majapahit",
    date: "14 Desember 2026",
    image: "assets/images/card-bajangratu.jpg",
    alt: "Candi Bajang Ratu berstruktur bata merah menjulang di tengah taman kawasan Trowulan",
    summary:
      "Menelusuri teknik susun bata merah tanpa perekat semen serta relief Sri Tanjung pada gerbang paduraksa peninggalan abad ke-14 di Trowulan.",
    content: [
      "Candi Bajang Ratu merupakan bangunan gerbang tipe paduraksa yang seluruh struktur utamanya disusun menggunakan bata merah berukuran besar. Dalam arsitektur klasik Majapahit, teknik gosok bata memungkinkan sambungan antarbatu bata menempel rapat tanpa adukan kapur maupun semen modern.",
      "Secara historis, bangunan ini kerap dikaitkan dengan penghormatan terhadap Raja Jayanegara yang mangkat pada tahun 1328 Masehi. Relief Sri Tanjung dan kisah Ramayana yang terpahat pada bagian kaki dan sayap gerbang melambangkan penyucian serta perjalanan spiritual.",
      "Di portal E-KATAMA, dokumentasi visual Candi Bajang Ratu menjadi rujukan penting bagi pelajar arsitektur Nusantara untuk memahami proporsi atap bersusun dan ragam hias kala di puncak ambang pintu."
    ]
  },
  {
    id: "art-canditikus",
    title: "Tata Air Suci di Candi Tikus",
    subtitle: "Hidrologi Kuno · Situs Petirtaan Trowulan",
    date: "10 Desember 2026",
    image: "assets/images/card-tikus.jpg",
    alt: "Struktur menara bata merah Candi Tikus yang berada di cekungan petirtaan kuno Trowulan",
    summary:
      "Struktur petirtaan berundak di bawah permukaan tanah yang memadukan fungsi ritual keagamaan dan pengelolaan sumber air permukiman kuno.",
    content: [
      "Ditemukan kembali pada awal abad ke-20, Candi Tikus menampilkan rancangan petirtaan (kolam pemandian suci) dengan bangunan induk berbentuk replika Gunung Mahameru di tengah kolam. Saluran air masuk dan keluar terhubung ke sistem drainase terakota di sekitarnya.",
      "Pada dinding kolam berteras terdapat pancuran air (jaladwara) berbentuk padma dan makara yang terbuat dari batu andesit. Perpaduan batu andesit pada pancuran dan bata merah pada dinding kolam memperlihatkan efisiensi pemilihan material sesuai ketahanan terhadap aliran air.",
      "Temuan di sekitar Candi Tikus memperkuat bukti bahwa masyarakat Majapahit memiliki perencanaan tata guna air yang matang baik untuk upacara maupun kebutuhan harian kota."
    ]
  },
  {
    id: "art-kolamsegaran",
    title: "Kolam Segaran & Tata Kota Kuno",
    subtitle: "Tata Kota · Ibu Kota Majapahit",
    date: "04 Desember 2026",
    image: "assets/images/hero-trowulan.jpg",
    alt: "Pemandangan luas Kolam Segaran dengan dinding bata merah di kawasan arkeologis Trowulan",
    summary:
      "Waduk bata merah seluas beberapa hektare ini menjadi bukti kecanggihan rekayasa tata ruang dan cadangan air ibu kota Majapahit di Trowulan.",
    content: [
      "Kolam Segaran adalah salah satu struktur reservoir kuno terbesar yang masih bertahan di kawasan Trowulan. Dinding kelilingnya disusun rapi dari bata merah berundak dengan saluran pemasukan di sisi selatan dan saluran pembuangan di sisi barat laut.",
      "Selain berfungsi sebagai penampung air saat musim hujan dan penyeimbang iklim mikro kawasan permukiman padat, catatan tradisi lokal menyebutkan kolam ini juga berperan dalam jamuan kehormatan bagi tamu kerajaan.",
      "Melalui arsip E-KATAMA, peta sebaran kanal serta foto kondisi Kolam Segaran terdokumentasi agar generasi muda dapat melihat keterkaitan antara museum dan situs cagar budaya di lapangan."
    ]
  }
];

const VIRTUAL_ZONES = [
  {
    id: "zone-pendopo",
    name: "Zona 1: Pendopo Prasasti & Arca",
    image: "assets/images/slide-arca.jpg",
    description:
      "Ruang semi-terbuka di bagian depan museum yang menampung koleksi prasasti batu beraksara Kawi dan arca andesit berukuran monumental.",
    highlights: [
      "Prasasti batu andesit era Raja Hayam Wuruk",
      "Arca dewa-dewi dan fragmen kala-makara candi",
      "Kumpulan umpak batu penyangga tiang kayu bangunan Majapahit"
    ]
  },
  {
    id: "zone-terakota",
    name: "Zona 2: Galeri Terakota & Keramik",
    image: "assets/images/slide-terakota.jpg",
    description:
      "Galeri tertutup berpendingin ruangan yang menyimpan artefak tanah liat bakar khas Trowulan serta keramik asing jalur perdagangan maritim.",
    highlights: [
      "Tempayan besar dengan ukiran geometris Majapahit",
      "Celengan terakota berbentuk babi hutan dan figurin wajah",
      "Porselen Dinasti Yuan dan Ming dari jaringan dagang Nusantara"
    ]
  },
  {
    id: "zone-situs",
    name: "Zona 3: Peta Situs Kawasan Trowulan",
    image: "assets/images/card-bajangratu.jpg",
    description:
      "Integrasi antara koleksi di dalam gedung museum dengan monumen bata merah terbuka di sekitarnya seperti Gapura Wringin Lawang, Candi Bajang Ratu, dan Kolam Segaran.",
    highlights: [
      "Gapura Wringin Lawang (gerbang candi bentar)",
      "Candi Bajang Ratu (gerbang paduraksa abad XIV)",
      "Petirtaan Candi Tikus dan Waduk Kolam Segaran"
    ]
  }
];

const PHOTO_CREDITS = [
  {
    title: "Gapura Wringin Lawang (Hero)",
    artist: "Adhi hendrana jayawardhana",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Situs_cagar_budaya_Gapura_Wringin_lawang.jpg"
  },
  {
    title: "Artefak Pendopo Museum Trowulan",
    artist: "Anandajoti Bhikkhu",
    license: "CC BY 2.0",
    url: "https://commons.wikimedia.org/wiki/File:032_Artefacts,_Museum_Mojopahit_(40386063522).jpg"
  },
  {
    title: "Tembikar Era Majapahit",
    artist: "Risanprasetyo / Febri Ady Prasetyo",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Tembikar_era_Majapahit_di_Museum_Trowulan.jpg"
  },
  {
    title: "Koleksi & Ruang Edukasi Museum Trowulan",
    artist: "Gunawan Kartapranata",
    license: "CC BY-SA 3.0",
    url: "https://commons.wikimedia.org/wiki/File:Trowulan_Museum_3.jpg"
  },
  {
    title: "Candi Bajang Ratu Majapahit",
    artist: "Jean-Marc Astesana",
    license: "CC BY-SA 2.0",
    url: "https://commons.wikimedia.org/wiki/File:Candi_Bajangratu_Majapahit_(38451474292).jpg"
  },
  {
    title: "Candi Tikus Trowulan",
    artist: "Ya, saya inBaliTimur",
    license: "CC BY-SA 2.0",
    url: "https://commons.wikimedia.org/wiki/File:Candi_Tikus_(33996801434).jpg"
  },
  {
    title: "Kolam Segaran Trowulan",
    artist: "Ramada Febrian",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Kolam_Segaran_di_Kawasan_Arkeologis_Trowulan_Mojokerto.jpg"
  }
];

/* =========================================================
   STATE MANAGEMENT
   ========================================================= */
const STORAGE_KEY = "ekatama_saved_articles_v1";
const THEME_KEY = "ekatama_theme_v1";

const state = {
  activeFilter: "Semua",
  slideIndex: 0,
  showSavedOnly: false,
  savedIds: [],
  storageError: false,
  theme: "light",
  lastFocusedElement: null
};

function loadSavedIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    state.storageError = true;
    return [];
  }
}

function saveIdsToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.savedIds));
    state.storageError = false;
  } catch {
    state.storageError = true;
    setArchiveState(
      "error",
      "Penyimpanan lokal tidak tersedia. Daftar artikel tersimpan hanya aktif selama sesi ini."
    );
  }
}

function loadThemePreference() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark" || saved === "light") return saved;
  } catch {
    // Fallback to light if storage is blocked
  }
  return "light";
}

/* =========================================================
   DOM REFERENCES
   ========================================================= */
const dom = {
  dropdownBtn: document.getElementById("koleksiDropdownBtn"),
  dropdownMenu: document.getElementById("koleksiDropdownMenu"),
  hamburgerBtn: document.getElementById("hamburgerBtn"),
  mobileDrawer: document.getElementById("mobileDrawer"),
  themeToggleBtn: document.getElementById("themeToggleBtn"),
  openSearchBtn: document.getElementById("openSearchBtn"),
  openVirtualBtn: document.getElementById("openVirtualBtn"),
  openServiceBtn: document.getElementById("openServiceBtn"),
  aboutServiceLink: document.getElementById("aboutServiceLink"),
  filterPills: document.querySelectorAll(".filter-pill"),
  carouselTrack: document.getElementById("carouselTrack"),
  carouselPrev: document.getElementById("carouselPrev"),
  carouselNext: document.getElementById("carouselNext"),
  carouselDots: document.getElementById("carouselDots"),
  slideTitle: document.getElementById("slideTitle"),
  slideSubtitle: document.getElementById("slideSubtitle"),
  slideDesc: document.getElementById("slideDesc"),
  inspectSlideBtn: document.getElementById("inspectSlideBtn"),
  recentArticlesList: document.getElementById("recentArticlesList"),
  articlesGrid: document.getElementById("articlesGrid"),
  toggleSavedFilterBtn: document.getElementById("toggleSavedFilterBtn"),
  savedCount: document.getElementById("savedCount"),
  archiveStateBanner: document.getElementById("archiveStateBanner"),
  emptySavedMsg: document.getElementById("emptySavedMsg"),
  openCreditsBtn: document.getElementById("openCreditsBtn"),
  footerCreditsLink: document.getElementById("footerCreditsLink"),
  modalBackdrop: document.getElementById("modalBackdrop"),
  modalDialog: document.getElementById("modalDialog"),
  modalTitle: document.getElementById("modalTitle"),
  modalBody: document.getElementById("modalBody"),
  modalCloseBtn: document.getElementById("modalCloseBtn"),
  liveToast: document.getElementById("liveToast")
};

/* =========================================================
   TOAST NOTIFICATION
   ========================================================= */
let toastTimer = null;
function showToast(message) {
  dom.liveToast.textContent = message;
  dom.liveToast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    dom.liveToast.hidden = true;
  }, 3200);
}

function setArchiveState(kind, message = "") {
  if (!dom.archiveStateBanner) return;
  dom.archiveStateBanner.classList.remove("is-loading", "is-error");
  if (kind === "ready" || !message) {
    dom.archiveStateBanner.hidden = true;
    dom.archiveStateBanner.textContent = "";
    return;
  }
  dom.archiveStateBanner.classList.add(kind === "error" ? "is-error" : "is-loading");
  dom.archiveStateBanner.textContent = message;
  dom.archiveStateBanner.hidden = false;
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  state.theme = isDark ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", state.theme);
  if (dom.themeToggleBtn) {
    dom.themeToggleBtn.setAttribute("aria-pressed", String(isDark));
    dom.themeToggleBtn.setAttribute(
      "aria-label",
      isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap"
    );
    const sun = dom.themeToggleBtn.querySelector(".theme-icon-sun");
    const moon = dom.themeToggleBtn.querySelector(".theme-icon-moon");
    if (sun) sun.hidden = isDark;
    if (moon) moon.hidden = !isDark;
  }
  try {
    localStorage.setItem(THEME_KEY, state.theme);
  } catch {
    // Ignore storage error for theme preference
  }
}

if (dom.themeToggleBtn) {
  dom.themeToggleBtn.addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
    showToast(state.theme === "dark" ? "Mode gelap diaktifkan." : "Mode terang diaktifkan.");
  });
}

/* =========================================================
   HEADER DROPDOWN & MOBILE DRAWER
   ========================================================= */
function setDropdownOpen(open) {
  dom.dropdownBtn.setAttribute("aria-expanded", String(open));
  dom.dropdownMenu.hidden = !open;
}

function setMobileDrawerOpen(open) {
  dom.hamburgerBtn.setAttribute("aria-expanded", String(open));
  dom.mobileDrawer.hidden = !open;
}

dom.dropdownBtn.addEventListener("click", () => {
  const isOpen = dom.dropdownBtn.getAttribute("aria-expanded") === "true";
  setDropdownOpen(!isOpen);
});

dom.hamburgerBtn.addEventListener("click", () => {
  const isOpen = dom.hamburgerBtn.getAttribute("aria-expanded") === "true";
  setMobileDrawerOpen(!isOpen);
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".nav-dropdown-wrap")) {
    setDropdownOpen(false);
  }
});

document.querySelectorAll(".dropdown-item, .mobile-cat-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const category = btn.dataset.category;
    applyCategoryFilter(category);
    setDropdownOpen(false);
    setMobileDrawerOpen(false);
    document.getElementById("koleksi").scrollIntoView({ behavior: "smooth" });
  });
});

document.querySelectorAll(".mobile-nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    setMobileDrawerOpen(false);
  });
});

/* =========================================================
   CAROUSEL / SLIDER & CATEGORY FILTERING
   ========================================================= */
function getFilteredCollections() {
  if (state.activeFilter === "Semua") return COLLECTIONS;
  return COLLECTIONS.filter((item) => item.category === state.activeFilter);
}

function applyCategoryFilter(category) {
  state.activeFilter = category;
  state.slideIndex = 0;

  dom.filterPills.forEach((pill) => {
    const active = pill.dataset.filter === category;
    pill.classList.toggle("is-active", active);
    pill.setAttribute("aria-selected", String(active));
  });

  renderCarousel();
}

dom.filterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    applyCategoryFilter(pill.dataset.filter);
  });
});

function renderCarousel() {
  const items = getFilteredCollections();
  if (state.slideIndex >= items.length) state.slideIndex = 0;

  dom.carouselTrack.innerHTML = items
    .map(
      (item) => `
      <div class="carousel-slide">
        <img src="${item.image}" alt="${item.alt}" width="1280" height="800">
      </div>
    `
    )
    .join("");

  dom.carouselDots.innerHTML = items
    .map(
      (item, idx) => `
      <button
        type="button"
        class="carousel-dot ${idx === state.slideIndex ? "is-active" : ""}"
        role="tab"
        aria-selected="${idx === state.slideIndex}"
        aria-label="Lihat slide ${idx + 1}: ${item.title}"
        data-slide="${idx}"
      ></button>
    `
    )
    .join("");

  dom.carouselDots.querySelectorAll(".carousel-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      state.slideIndex = Number(dot.dataset.slide);
      updateCarouselPosition();
    });
  });

  updateCarouselPosition();
}

function updateCarouselPosition() {
  const items = getFilteredCollections();
  const activeItem = items[state.slideIndex] || items[0];
  if (!activeItem) return;

  dom.carouselTrack.style.transform = `translateX(-${state.slideIndex * 100}%)`;
  dom.slideTitle.textContent = activeItem.title;
  dom.slideSubtitle.textContent = activeItem.subtitle;
  dom.slideDesc.textContent = activeItem.summary;

  dom.carouselDots.querySelectorAll(".carousel-dot").forEach((dot, idx) => {
    const isActive = idx === state.slideIndex;
    dot.classList.toggle("is-active", isActive);
    dot.setAttribute("aria-selected", String(isActive));
  });

  const singleSlide = items.length <= 1;
  dom.carouselPrev.hidden = singleSlide;
  dom.carouselNext.hidden = singleSlide;
}

dom.carouselPrev.addEventListener("click", () => {
  const items = getFilteredCollections();
  state.slideIndex = (state.slideIndex - 1 + items.length) % items.length;
  updateCarouselPosition();
});

dom.carouselNext.addEventListener("click", () => {
  const items = getFilteredCollections();
  state.slideIndex = (state.slideIndex + 1) % items.length;
  updateCarouselPosition();
});

dom.inspectSlideBtn.addEventListener("click", () => {
  const items = getFilteredCollections();
  const current = items[state.slideIndex];
  if (current) openCollectionModal(current);
});

/* =========================================================
   SIDEBAR RECENT ARTICLES & 3-COLUMN ARTICLE CARDS
   ========================================================= */
function renderRecentArticlesSidebar() {
  dom.recentArticlesList.innerHTML = ARTICLES.map(
    (art) => `
    <li>
      <button type="button" class="recent-item-btn" data-article-id="${art.id}">
        <span class="recent-item-meta">${art.date}</span>
        <span class="recent-item-title">${art.title}</span>
        <span class="recent-item-excerpt">${art.summary.slice(0, 74)}...</span>
      </button>
    </li>
  `
  ).join("");

  dom.recentArticlesList.querySelectorAll(".recent-item-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const article = ARTICLES.find((a) => a.id === btn.dataset.articleId);
      if (article) openArticleModal(article);
    });
  });
}

function renderArticleCards() {
  try {
    setArchiveState("loading", "Memuat daftar artikel museum...");
    dom.savedCount.textContent = String(state.savedIds.length);

    const visibleArticles = state.showSavedOnly
      ? ARTICLES.filter((art) => state.savedIds.includes(art.id))
      : ARTICLES;

    dom.emptySavedMsg.hidden = visibleArticles.length > 0;

    dom.articlesGrid.innerHTML = visibleArticles
      .map((art) => {
        const isSaved = state.savedIds.includes(art.id);
        return `
      <article class="article-card">
        <div class="article-card-media">
          <img src="${art.image}" alt="${art.alt}" width="1280" height="960" loading="lazy">
        </div>
        <div class="article-card-content">
          <h3 class="card-headline">${art.title}</h3>
          <p class="card-subheadline">${art.subtitle}</p>
          <p class="card-body">${art.summary}</p>
          <div class="article-card-actions">
            <button
              type="button"
              class="btn btn-secondary save-article-btn"
              data-article-id="${art.id}"
              aria-pressed="${isSaved}"
            >
              ${isSaved ? "Tersimpan" : "Simpan"}
            </button>
            <button
              type="button"
              class="btn btn-primary read-article-btn"
              data-article-id="${art.id}"
            >
              Baca Artikel
            </button>
          </div>
        </div>
      </article>
    `;
      })
      .join("");

    dom.articlesGrid.querySelectorAll(".save-article-btn").forEach((btn) => {
      btn.addEventListener("click", () => toggleSaveArticle(btn.dataset.articleId));
    });

    dom.articlesGrid.querySelectorAll(".read-article-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const article = ARTICLES.find((a) => a.id === btn.dataset.articleId);
        if (article) openArticleModal(article);
      });
    });

    if (state.storageError) {
      setArchiveState(
        "error",
        "Penyimpanan lokal tidak tersedia. Daftar artikel tersimpan hanya aktif selama sesi ini."
      );
    } else {
      setArchiveState("ready");
    }
  } catch {
    setArchiveState("error", "Terjadi kendala saat memuat artikel museum. Silakan muat ulang halaman.");
  }
}

function toggleSaveArticle(articleId) {
  const exists = state.savedIds.includes(articleId);
  if (exists) {
    state.savedIds = state.savedIds.filter((id) => id !== articleId);
    showToast("Artikel dihapus dari daftar tersimpan.");
  } else {
    state.savedIds = [...state.savedIds, articleId];
    showToast("Artikel disimpan ke daftar bacaan.");
  }
  saveIdsToStorage();
  renderArticleCards();
}

dom.toggleSavedFilterBtn.addEventListener("click", () => {
  state.showSavedOnly = !state.showSavedOnly;
  dom.toggleSavedFilterBtn.setAttribute("aria-pressed", String(state.showSavedOnly));
  renderArticleCards();
});

/* =========================================================
   INLINE HYPERLINKS IN TENTANG MUSEUM
   ========================================================= */
document.querySelectorAll("[data-filter-jump]").forEach((link) => {
  link.addEventListener("click", () => {
    applyCategoryFilter(link.dataset.filterJump);
  });
});

document.querySelectorAll("[data-jump-search]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    openSearchModal(link.dataset.jumpSearch);
  });
});

/* =========================================================
   MODAL DIALOG SYSTEM
   ========================================================= */
function openModal(title, htmlContent) {
  state.lastFocusedElement = document.activeElement;
  dom.modalTitle.textContent = title;
  dom.modalBody.innerHTML = htmlContent;
  dom.modalBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
  dom.modalCloseBtn.focus();
}

function closeModal() {
  dom.modalBackdrop.hidden = true;
  document.body.style.overflow = "";
  if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
    state.lastFocusedElement.focus();
  }
}

dom.modalCloseBtn.addEventListener("click", closeModal);
dom.modalBackdrop.addEventListener("click", (event) => {
  if (event.target === dom.modalBackdrop) closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (!dom.modalBackdrop.hidden) closeModal();
    setDropdownOpen(false);
    setMobileDrawerOpen(false);
  }
});

/* 1. Collection Detail Modal */
function openCollectionModal(col) {
  openModal(
    col.title,
    `
    <img src="${col.image}" alt="${col.alt}" class="modal-cover">
    <p class="card-subheadline">${col.subtitle}</p>
    <div class="modal-meta-list">
      <div class="modal-meta-item"><strong>Periode</strong>${col.period}</div>
      <div class="modal-meta-item"><strong>Material</strong>${col.material}</div>
      <div class="modal-meta-item"><strong>Lokasi Ruang</strong>${col.location}</div>
      <div class="modal-meta-item"><strong>Nomor Inventaris</strong>${col.inventory}</div>
    </div>
    <p>${col.details}</p>
    `
  );
}

/* 2. Article Reader Modal */
function openArticleModal(art) {
  const paragraphs = art.content.map((p) => `<p>${p}</p>`).join("");
  openModal(
    art.title,
    `
    <img src="${art.image}" alt="${art.alt}" class="modal-cover">
    <p class="card-subheadline">${art.subtitle} · ${art.date}</p>
    <div style="margin-top: 14px;">${paragraphs}</div>
    `
  );
}

/* 3. Interactive Search Modal (Cari Koleksi) */
function openSearchModal(initialQuery = "") {
  openModal(
    "Cari Koleksi & Artikel Arsip",
    `
    <div class="search-input-wrap">
      <input
        type="search"
        id="modalSearchInput"
        class="search-input"
        placeholder="Ketik kata kunci: arca, terakota, prasasti, candi..."
        value="${initialQuery}"
        aria-label="Kata kunci pencarian koleksi"
      >
      <button type="button" class="btn btn-secondary" id="clearSearchBtn">Bersihkan</button>
    </div>
    <div class="search-results" id="modalSearchResults"></div>
    `
  );

  const input = document.getElementById("modalSearchInput");
  const clearBtn = document.getElementById("clearSearchBtn");
  const resultsBox = document.getElementById("modalSearchResults");

  function renderResults(queryText) {
    const q = queryText.trim().toLowerCase();
    const matchedCols = COLLECTIONS.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q)
    );
    const matchedArts = ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.subtitle.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q)
    );

    if (matchedCols.length === 0 && matchedArts.length === 0) {
      resultsBox.innerHTML = `
        <p style="padding: 16px; background: var(--bg-page); border-radius: 10px; margin: 0;">
          Tidak ditemukan arsip atau artikel untuk kata kunci "<strong>${queryText}</strong>". Coba kata lain seperti <em>arca</em>, <em>terakota</em>, atau <em>candi</em>.
        </p>
      `;
      return;
    }

    const colButtons = matchedCols
      .map(
        (c) => `
      <button type="button" class="search-result-btn" data-open-col="${c.id}">
        <span class="search-result-type">Koleksi · ${c.category}</span>
        <span class="search-result-title">${c.title}</span>
        <span class="search-result-desc">${c.summary}</span>
      </button>
    `
      )
      .join("");

    const artButtons = matchedArts
      .map(
        (a) => `
      <button type="button" class="search-result-btn" data-open-art="${a.id}">
        <span class="search-result-type">Artikel · ${a.date}</span>
        <span class="search-result-title">${a.title}</span>
        <span class="search-result-desc">${a.summary}</span>
      </button>
    `
      )
      .join("");

    resultsBox.innerHTML = colButtons + artButtons;

    resultsBox.querySelectorAll("[data-open-col]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const col = COLLECTIONS.find((c) => c.id === btn.dataset.openCol);
        if (col) openCollectionModal(col);
      });
    });

    resultsBox.querySelectorAll("[data-open-art]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const art = ARTICLES.find((a) => a.id === btn.dataset.openArt);
        if (art) openArticleModal(art);
      });
    });
  }

  input.addEventListener("input", () => renderResults(input.value));
  clearBtn.addEventListener("click", () => {
    input.value = "";
    renderResults("");
    input.focus();
  });

  renderResults(initialQuery);
  input.focus();
}

dom.openSearchBtn.addEventListener("click", () => openSearchModal(""));

/* 4. Interactive Virtual Museum Explorer */
function openVirtualMuseumModal() {
  openModal(
    "Jelajahi Virtual Museum Trowulan",
    `
    <p style="margin-top: 0;">Pilih zona ruangan di bawah ini untuk meninjau koleksi unggulan secara virtual:</p>
    <div class="zone-tabs" role="tablist" aria-label="Zona Virtual Museum">
      ${VIRTUAL_ZONES.map(
        (z, i) => `
        <button type="button" class="zone-tab ${i === 0 ? "is-active" : ""}" role="tab" aria-selected="${i === 0}" data-zone-id="${z.id}">
          ${z.name.split(":")[0]}
        </button>
      `
      ).join("")}
    </div>
    <div id="virtualZoneStage"></div>
    `
  );

  const stage = document.getElementById("virtualZoneStage");
  const tabs = dom.modalBody.querySelectorAll(".zone-tab");

  function renderZone(zoneId) {
    const zone = VIRTUAL_ZONES.find((z) => z.id === zoneId) || VIRTUAL_ZONES[0];
    tabs.forEach((t) => {
      const active = t.dataset.zoneId === zone.id;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });

    stage.innerHTML = `
      <img src="${zone.image}" alt="${zone.name}" class="modal-cover">
      <h3 class="card-headline" style="margin-bottom: 6px;">${zone.name}</h3>
      <p style="margin-top: 0;">${zone.description}</p>
      <p style="font-weight: 600; margin-bottom: 6px;">Objek Sorotan di Zona Ini:</p>
      <ul style="margin-top: 0; padding-left: 20px;">
        ${zone.highlights.map((h) => `<li>${h}</li>`).join("")}
      </ul>
    `;
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => renderZone(tab.dataset.zoneId));
  });

  renderZone(VIRTUAL_ZONES[0].id);
}

dom.openVirtualBtn.addEventListener("click", openVirtualMuseumModal);

/* 5. Interactive Visitor Service & Ticket Estimator */
function openServiceModal() {
  openModal(
    "Informasi Layanan & Tiket Museum",
    `
    <div class="modal-meta-list" style="margin-top: 0;">
      <div class="modal-meta-item"><strong>Jam Buka</strong>Selasa–Minggu, 08.00–16.00 WIB (Senin Tutup)</div>
      <div class="modal-meta-item"><strong>Lokasi</strong>Jl. Pendopo Agung, Trowulan, Mojokerto</div>
    </div>
    <h3 class="card-headline" style="font-size: 1.125rem; margin-bottom: 6px;">Simulasi Estimasi Tiket Masuk</h3>
    <p class="card-body" style="margin-top: 0;">[TARIF REFERENSI] Tarif resmi mengikuti ketentuan retribusi daerah di loket Museum Trowulan.</p>
    <div class="ticket-calc">
      <div class="ticket-field">
        <label for="qtyPelajar">Pelajar / Anak (Rp 3.000)</label>
        <input type="number" id="qtyPelajar" min="0" max="100" value="0">
      </div>
      <div class="ticket-field">
        <label for="qtyUmum">Umum Domestik (Rp 5.000)</label>
        <input type="number" id="qtyUmum" min="0" max="100" value="2">
      </div>
      <div class="ticket-field">
        <label for="qtyAsing">Mancanegara (Rp 10.000)</label>
        <input type="number" id="qtyAsing" min="0" max="100" value="0">
      </div>
    </div>
    <div class="ticket-total-box" id="ticketTotalBox">
      Total Pengunjung: <strong>2 orang</strong> · Estimasi Retribusi: <strong>Rp 10.000</strong>
    </div>
    `
  );

  const inputs = ["qtyPelajar", "qtyUmum", "qtyAsing"].map((id) => document.getElementById(id));
  const totalBox = document.getElementById("ticketTotalBox");

  function updateEstimate() {
    const p = Math.max(0, Number(inputs[0].value) || 0);
    const u = Math.max(0, Number(inputs[1].value) || 0);
    const a = Math.max(0, Number(inputs[2].value) || 0);
    const count = p + u + a;
    const total = p * 3000 + u * 5000 + a * 10000;
    totalBox.innerHTML = `Total Pengunjung: <strong>${count} orang</strong> · Estimasi Retribusi: <strong>Rp ${total.toLocaleString("id-ID")}</strong>`;
  }

  inputs.forEach((inp) => inp.addEventListener("input", updateEstimate));
}

dom.openServiceBtn.addEventListener("click", openServiceModal);
dom.aboutServiceLink.addEventListener("click", openServiceModal);

/* 6. Photo Credits Modal */
function openCreditsModal() {
  openModal(
    "Kredit Foto Arsip Wikimedia Commons",
    `
    <p style="margin-top: 0;">Seluruh dokumentasi fotografi pada halaman ini bersumber dari koleksi lisensi terbuka Wikimedia Commons:</p>
    <ul class="credits-list">
      ${PHOTO_CREDITS.map(
        (c) => `
        <li>
          <strong>${c.title}</strong><br>
          Fotografer: ${c.artist} · Lisensi: ${c.license}<br>
          <a href="${c.url}" target="_blank" rel="noopener noreferrer" class="inline-link">Buka halaman berkas sumber</a>
        </li>
      `
      ).join("")}
    </ul>
    `
  );
}

dom.openCreditsBtn.addEventListener("click", (e) => {
  e.preventDefault();
  openCreditsModal();
});
dom.footerCreditsLink.addEventListener("click", openCreditsModal);

document.querySelectorAll("[data-toast]").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    showToast(el.dataset.toast);
  });
});

/* =========================================================
   INITIALIZE PAGE
   ========================================================= */
state.savedIds = loadSavedIds();
applyTheme(loadThemePreference());
renderCarousel();
renderRecentArticlesSidebar();
renderArticleCards();
