const buttons = document.querySelectorAll("[data-scroll]");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.getElementById("navLinks");
const platformMenu = document.getElementById("platformMenu");
const MOBILE_HERO_COLOR_MAX_WIDTH = 991;
let mobileHeroRandomColorApplied = false;
const NAV_STYLE = "sharp"; // "pill" | "soft" | "sharp"
const PURCHASE_KEYS = {
  uefn: "purchase_uefn",
  verse: "purchase_verse",
};

document.body?.classList.add(`nav-style-${NAV_STYLE}`);

const clearMobileHeroTitleRandomColors = () => {
  const beginnerChip = document.getElementById("heroTitleBeginner");
  const intermediateChip = document.getElementById("heroTitleIntermediate");
  const amp = document.querySelector(".hero-main-title > .amp-stack");
  const beginnerText = document.querySelector("#heroTitleBeginner .hero-title-text");
  const intermediateText = document.querySelector("#heroTitleIntermediate .hero-title-text");
  [beginnerChip, intermediateChip, amp].forEach((node) => {
    if (!(node instanceof HTMLElement)) return;
    node.style.removeProperty("background");
    node.style.removeProperty("box-shadow");
  });
  [beginnerText, intermediateText, amp].forEach((node) => {
    if (!(node instanceof HTMLElement)) return;
    node.style.removeProperty("text-shadow");
  });
};

const applyMobileHeroTitleRandomColors = () => {
  const beginnerChip = document.getElementById("heroTitleBeginner");
  const intermediateChip = document.getElementById("heroTitleIntermediate");
  const amp = document.querySelector(".hero-main-title > .amp-stack");
  const beginnerText = document.querySelector("#heroTitleBeginner .hero-title-text");
  const intermediateText = document.querySelector("#heroTitleIntermediate .hero-title-text");
  if (!beginnerChip || !intermediateChip || !beginnerText || !intermediateText || !amp) return;

  const isMobile = window.matchMedia(`(max-width: ${MOBILE_HERO_COLOR_MAX_WIDTH}px)`).matches;
  if (!isMobile) {
    clearMobileHeroTitleRandomColors();
    mobileHeroRandomColorApplied = false;
    return;
  }
  if (mobileHeroRandomColorApplied) return;

  const bgFromHue = (hue) => `linear-gradient(135deg, hsl(${hue} 88% 52%), hsl(${(hue + 28) % 360} 86% 58%))`;
  const beginnerBg = bgFromHue(Math.floor(Math.random() * 360));
  const ampBg = bgFromHue(Math.floor(Math.random() * 360));
  const intermediateBg = bgFromHue(Math.floor(Math.random() * 360));

  beginnerChip.style.setProperty("background", beginnerBg, "important");
  beginnerChip.style.setProperty("box-shadow", "0 8px 18px rgba(0,0,0,.28)", "important");
  beginnerText.style.setProperty("text-shadow", "0 1px 0 rgba(0,0,0,.45)", "important");

  amp.style.setProperty("background", ampBg, "important");
  amp.style.setProperty("box-shadow", "0 6px 14px rgba(0,0,0,.24)", "important");
  amp.style.setProperty("text-shadow", "0 1px 0 rgba(0,0,0,.45)", "important");

  intermediateChip.style.setProperty("background", intermediateBg, "important");
  intermediateChip.style.setProperty("box-shadow", "0 8px 18px rgba(0,0,0,.28)", "important");
  intermediateText.style.setProperty("text-shadow", "0 1px 0 rgba(0,0,0,.45)", "important");

  mobileHeroRandomColorApplied = true;
};

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.querySelector(button.dataset.scroll);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

navToggle?.addEventListener("click", () => {
  if (!navLinks) return;
  const isOpen = !(
    navLinks.classList.contains("is-open") ||
    navLinks.classList.contains("open") ||
    navLinks.classList.contains("show")
  );
  navLinks.classList.toggle("is-open", isOpen);
  navLinks.classList.toggle("open", isOpen);
  navLinks.classList.toggle("show", isOpen);
  navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
});

const closeNavMenu = () => {
  if (!navLinks || !navToggle) return;
  navLinks.classList.remove("is-open");
  navLinks.classList.remove("open");
  navLinks.classList.remove("show");
  navToggle.setAttribute("aria-expanded", "false");
};

window.addEventListener("resize", () => {
  if (window.innerWidth > 1100) {
    closeNavMenu();
  }
});

navLinks?.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  if (target.closest("a")) {
    closeNavMenu();
  }
});

const isSurfaceDuoViewport = () =>
  window.matchMedia(
    "(width: 540px) and (height: 720px), (width: 720px) and (height: 540px)"
  ).matches;

if (navToggle && navLinks && platformMenu) {
  // Keep menu interactions simple on Surface Duo and prevent overlay overlap.
  navToggle.addEventListener("click", () => {
    if (!isSurfaceDuoViewport()) return;
    const navIsOpen =
      navLinks.classList.contains("is-open") ||
      navLinks.classList.contains("open") ||
      navLinks.classList.contains("show");
    if (navIsOpen) {
      platformMenu.removeAttribute("open");
    }
  });

  const summary = platformMenu.querySelector("summary");
  summary?.addEventListener("click", () => {
    if (!isSurfaceDuoViewport()) return;
    closeNavMenu();
  });

  const duoPlatformLink = document.querySelector(".duo-platform-link");
  duoPlatformLink?.addEventListener("click", (event) => {
    if (!isSurfaceDuoViewport()) return;
    event.preventDefault();
    closeNavMenu();
    platformMenu.setAttribute("open", "");
    platformMenu.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

const injectResponsiveSafetyCss = () => {
  if (document.getElementById("responsive-safety-css")) return;
  const style = document.createElement("style");
  style.id = "responsive-safety-css";
  style.textContent = `
    @media (max-width: 1366px) {
      html, body { overflow-x: clip !important; }
      img, video, canvas, iframe, svg { max-width: 100% !important; height: auto !important; }
      .latest-wrap, .news-blog-main, .sns-experimental-main, .creator-main,
      .legal-main, .paid-main, .purchase-main, .article-main,
      .install-main, .install-admin-main, .profile-admin-main, .notice-admin-main {
        width: 100% !important;
        max-width: 100% !important;
        margin-left: 0 !important;
        margin-right: 0 !important;
        padding-left: 8px !important;
        padding-right: 8px !important;
        box-sizing: border-box !important;
      }
      .latest-wrap *, .news-blog-main *, .sns-experimental-main *, .creator-main *,
      .legal-main *, .paid-main *, .purchase-main *, .article-main *,
      .install-main *, .install-admin-main *, .profile-admin-main *, .notice-admin-main * {
        min-width: 0 !important;
        overflow-wrap: break-word !important;
      }
    }

    @media (max-width: 1100px) {
      .hero, .sns-hero-x, .sns-grid-x, .creator-stats-layout,
      .creator-island-grid, .board-grid, .top-gallery-grid,
      .install-grid, .install-two-column, .install-admin-grid, .notice-admin-grid {
        grid-template-columns: 1fr !important;
      }
      .article-main { grid-template-columns: 1fr !important; }
    }

    .platform-page .beginner-grid {
      display: grid !important;
      grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    }

    @media (max-width: 1100px) {
      .nav-toggle { display: inline-flex !important; }
      .nav-links {
        display: none !important;
        width: 100% !important;
        flex-direction: column !important;
        grid-template-columns: 1fr !important;
        gap: 8px !important;
        white-space: normal !important;
      }
      .nav-links.is-open, .nav-links.show, .nav-links.open { display: flex !important; }
      .nav-links a {
        width: 100% !important;
        justify-content: center !important;
        text-align: center !important;
        white-space: normal !important;
      }
      .latest-header .nav-brand, .news-blog-header .nav-brand, .sns-header .nav-brand {
        display: flex !important;
      }
    }

    @media (max-width: 700px) {
      .platform-page .beginner-grid {
        grid-template-columns: 1fr !important;
      }
    }

    @media (max-width: 820px) {
      .compact-grid, .grid.faq, .legal-link-grid, .feature-gallery {
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
      }
    }

    @media (max-width: 700px) {
      .compact-grid, .grid.faq, .legal-link-grid, .feature-gallery, .micro-steps {
        grid-template-columns: 1fr !important;
      }
      h1 { font-size: clamp(1.2rem, 6vw, 1.8rem) !important; line-height: 1.42 !important; }
      p, li { line-height: 1.7 !important; }
      .hero-brand-logos { position: static !important; margin: 10px 0 !important; flex-wrap: wrap !important; }
    }
  `;
  document.head.appendChild(style);
};

// Disabled to prevent cross-device style bleed between PC/iPhone/iPad tuning.
// injectResponsiveSafetyCss();

const applyViewportProfile = () => {
  const w = window.innerWidth;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  let profile = "desktop";
  if (w <= 375) profile = "iphone-se";
  else if (w <= 599) profile = "phone-wide";
  else if (w <= 767) profile = "fold-duo";
  else if (w <= 912) profile = "ipad-portrait";
  else if (w <= 1024) profile = "nest-hub";
  else if (w <= 1279 && !coarse) profile = "pc";
  else if (w <= 1366 && coarse) profile = "nest-hub-max";
  document.documentElement.setAttribute("data-vp", profile);
  document.body?.setAttribute("data-vp", profile);
};

applyViewportProfile();
applyMobileHeroTitleRandomColors();
window.addEventListener("resize", applyViewportProfile);
window.addEventListener("resize", applyMobileHeroTitleRandomColors);
const isPlatformPage = document.body?.classList.contains("platform-page") ?? false;

const injectScrollFixCss = () => {
  if (document.getElementById("scroll-reach-fix-css")) return;
  const style = document.createElement("style");
  style.id = "scroll-reach-fix-css";
  style.textContent = `
    html, body {
      height: auto !important;
      min-height: 100% !important;
      overflow-x: hidden !important;
      overflow-y: auto !important;
      -webkit-overflow-scrolling: touch !important;
    }

    body {
      position: static !important;
      padding-bottom: 10vh !important;
    }

    main, header, footer, section, article,
    .site-header, .site-footer,
    .latest-wrap, .news-blog-main, .sns-main, .creator-main, .legal-main,
    .contact-main, .install-main, .purchase-main, .article-main, .platform-guide-wrap {
      height: auto !important;
      min-height: 0 !important;
      max-height: none !important;
      overflow: visible !important;
    }

    .site-footer {
      margin-bottom: 4vh !important;
    }
  `;
  document.head.appendChild(style);
};

const forceFooterReachability = () => {
  const spacerId = "footerReachSpacer";
  const existingSpacer = document.getElementById(spacerId);

  const setImportant = (el, prop, value) => {
    if (!el) return;
    el.style.setProperty(prop, value, "important");
  };

  setImportant(document.documentElement, "height", "auto");
  setImportant(document.documentElement, "min-height", "100%");
  setImportant(document.documentElement, "overflow-y", "auto");
  setImportant(document.documentElement, "overflow-x", "hidden");
  setImportant(document.body, "height", "auto");
  setImportant(document.body, "min-height", "100%");
  setImportant(document.body, "overflow-y", "auto");
  setImportant(document.body, "overflow-x", "hidden");

  document.querySelectorAll(
    ".site-header, main, .section, .section-frame, .site-footer, .latest-wrap, .news-blog-main, .creator-main, .legal-main"
  ).forEach((el) => {
    setImportant(el, "height", "auto");
    setImportant(el, "min-height", "0");
    setImportant(el, "max-height", "none");
    setImportant(el, "overflow", "visible");
  });

  // If transformed/positioned content is visually lower than document height,
  // add only the missing scroll space so the page end is always reachable.
  // Platform pages are static and have dense CSS overrides, so keep this list
  // narrow to avoid costly full-DOM scans during resize.
  const platformCandidateSelector =
    ".site-header, main, .section, .section-frame, .platform-guide-wrap, .platform-guide-links, .platform-guide-grid, .platform-visual-grid, .article-footer-back, .site-footer";
  const genericCandidateSelector =
    ".site-header, main, .section, .section-frame, .site-footer, .latest-wrap, .news-blog-main, .creator-main, .legal-main, .profile-main, .sns-main";
  const candidates = Array.from(
    document.body.querySelectorAll(
      isPlatformPage ? platformCandidateSelector : genericCandidateSelector
    )
  );
  const lastChild = document.body.lastElementChild;
  if (lastChild && !candidates.includes(lastChild)) candidates.push(lastChild);

  let visualBottom = 0;
  candidates.forEach((el) => {
    if (!(el instanceof HTMLElement)) return;
    const cs = window.getComputedStyle(el);
    if (cs.position === "fixed") return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) return;
    visualBottom = Math.max(visualBottom, Math.ceil(rect.bottom + window.scrollY));
  });

  if (visualBottom === 0) {
    existingSpacer?.remove();
    return;
  }

  const docHeight = Math.max(
    document.documentElement.scrollHeight,
    document.body.scrollHeight
  );
  const missing = Math.max(0, visualBottom - docHeight + 24);
  const isIpadAirOrPro = window.matchMedia(
    "(width: 820px) and (height: 1180px), " +
    "(width: 1180px) and (height: 820px), " +
    "(width: 834px) and (height: 1194px), " +
    "(width: 1194px) and (height: 834px), " +
    "(width: 1024px) and (height: 1366px), " +
    "(width: 1366px) and (height: 1024px)"
  ).matches;
  const isSurfacePro7 = window.matchMedia(
    "(width: 912px) and (height: 1368px), " +
    "(width: 1368px) and (height: 912px)"
  ).matches;
  const minReserve = isSurfacePro7
    ? Math.max(260, Math.round(window.innerHeight * 0.26))
    : isIpadAirOrPro
    ? Math.max(180, Math.round(window.innerHeight * 0.2))
    : Math.max(100, Math.round(window.innerHeight * 0.12));
  const need = Math.max(missing, minReserve);

  const spacer = existingSpacer || document.createElement("div");
  spacer.id = spacerId;
  spacer.setAttribute("aria-hidden", "true");
  spacer.style.height = `${need}px`;
  spacer.style.width = "100%";
  spacer.style.pointerEvents = "none";
  if (!existingSpacer) document.body.appendChild(spacer);
};

injectScrollFixCss();
forceFooterReachability();
window.addEventListener("resize", forceFooterReachability);
window.addEventListener("orientationchange", forceFooterReachability);
window.addEventListener("load", forceFooterReachability);
setTimeout(forceFooterReachability, 60);
setTimeout(forceFooterReachability, 260);
setTimeout(forceFooterReachability, 640);
let footerReachRaf = 0;
const scheduleFooterReachability = () => {
  if (footerReachRaf) cancelAnimationFrame(footerReachRaf);
  footerReachRaf = requestAnimationFrame(() => {
    footerReachRaf = 0;
    forceFooterReachability();
  });
};

const footerReachObserver = new MutationObserver(() => {
  scheduleFooterReachability();
});
// Platform pages are mostly static; continuous subtree observation can cause
// layout thrash while resizing devtools/device emulation.
if (!isPlatformPage) {
  footerReachObserver.observe(document.body, {
    childList: true,
    subtree: true,
  });
}

const enforcePlatformBeginnerGrid = () => {
  const grids = document.querySelectorAll(".platform-page .beginner-grid");
  if (!grids.length) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  const near = (value, target, tolerance) =>
    Math.abs(value - target) <= tolerance;
  const isNestHubOrMax =
    (near(w, 1024, 140) && near(h, 600, 140)) ||
    (near(w, 600, 140) && near(h, 1024, 140)) ||
    (near(w, 1280, 180) && near(h, 800, 180)) ||
    (near(w, 800, 180) && near(h, 1280, 180));
  const oneColumn = window.matchMedia("(max-width: 700px)").matches;
  grids.forEach((grid) => {
    grid.style.display = "grid";
    grid.style.gridTemplateColumns =
      oneColumn && !isNestHubOrMax ? "1fr" : "repeat(2, minmax(0, 1fr))";
    grid.style.width = "100%";
    grid.style.marginLeft = "auto";
    grid.style.marginRight = "auto";
    grid.style.justifyContent = "center";
    grid.style.alignItems = "stretch";
  });

  if (isNestHubOrMax) {
    document
      .querySelectorAll(".platform-page .platform-beginner-pack")
      .forEach((pack) => {
        pack.style.display = "block";
        pack.style.width = "min(100%, 1120px)";
        pack.style.marginLeft = "auto";
        pack.style.marginRight = "auto";
      });
    document.querySelectorAll(".platform-page .beginner-card").forEach((card) => {
      card.style.width = "100%";
      card.style.margin = "0";
    });
  }
};

enforcePlatformBeginnerGrid();
window.addEventListener("resize", enforcePlatformBeginnerGrid);

const purchaseButton = document.getElementById("purchaseButton");
if (purchaseButton) {
  purchaseButton.addEventListener("click", () => {
    alert("ここで決済サービスへ遷移します。連携URLに置き換えてください。");
  });
}

const filterButtons = document.querySelectorAll("[data-filter]");
const filterCards = document.querySelectorAll("[data-level][data-type]");
const creatorMobileToggle = document.querySelector(".creator-mobile-toggle");
const creatorCoverMenu = document.getElementById("creatorCoverMenu");

creatorMobileToggle?.addEventListener("click", () => {
  if (!creatorCoverMenu) return;
  const isOpen = creatorCoverMenu.classList.toggle("is-open");
  creatorMobileToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("is-active"));
    button.classList.add("is-active");
    const filter = button.dataset.filter;

    filterCards.forEach((card) => {
      const level = card.dataset.level;
      const type = card.dataset.type;
      const visible =
        filter === "all" || filter === level || filter === type;
      card.style.display = visible ? "block" : "none";
    });
  });
});

const ADMIN_PASSWORD = "toranobu0808";
const STORAGE_KEY = "jsls_notes";
const SHORTS_KEY = "jsls_short_latest";
const SHORTS_ARCHIVE_KEY = "jsls_short_archive";
const SHORTS_META_KEY = "jsls_short_meta";
const UEFN_KEY = "jsls_uefn_articles";
const VERSE_KEY = "jsls_verse_articles";
const FORTNITE_KEY = "jsls_fortnite_articles";
const ADMIN_KEY = "jsls_admin";

const clampNumber = (value, min, max) => {
  if (!Number.isFinite(value)) return null;
  return Math.min(max, Math.max(min, value));
};

const MEDIA_DB = "jsls_media";
const MEDIA_STORE = "blobs";

const openMediaDb = () =>
  new Promise((resolve, reject) => {
    const request = indexedDB.open(MEDIA_DB, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(MEDIA_STORE)) {
        db.createObjectStore(MEDIA_STORE, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

const saveMediaBlob = async (type, blob) => {
  const db = await openMediaDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(MEDIA_STORE, "readwrite");
    const store = tx.objectStore(MEDIA_STORE);
    const id = `${type}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    store.put({ id, type, blob, createdAt: Date.now() });
    tx.oncomplete = () => resolve(id);
    tx.onerror = () => reject(tx.error);
  });
};

const loadMediaBlob = async (id) => {
  const db = await openMediaDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(MEDIA_STORE, "readonly");
    const store = tx.objectStore(MEDIA_STORE);
    const req = store.get(id);
    req.onsuccess = () => resolve(req.result?.blob || null);
    req.onerror = () => reject(req.error);
  });
};

const getIdbKey = (value) => {
  if (!value) return "";
  if (!value.startsWith("idb:")) return "";
  return value.split(":").slice(2).join(":");
};

const applyImageSource = async (img, value) => {
  if (!img) return;
  if (!value) {
    img.removeAttribute("src");
    img.classList.remove("is-visible");
    return;
  }
  if (value.startsWith("idb:image:")) {
    const key = getIdbKey(value);
    const blob = await loadMediaBlob(key);
    if (!blob) return;
    img.src = URL.createObjectURL(blob);
    img.classList.add("is-visible");
    return;
  }
  img.src = value;
  img.classList.add("is-visible");
};

const notesList = document.getElementById("notesList");
const notesEmpty = document.getElementById("notesEmpty");
const notesPager = document.getElementById("notesPager");
const uefnNewList = document.getElementById("uefnNewList");
const uefnNewEmpty = document.getElementById("uefnNewEmpty");
const uefnNewPager = document.getElementById("uefnNewPager");
const uefnPaidList = document.getElementById("uefnPaidList");
const uefnPaidEmpty = document.getElementById("uefnPaidEmpty");
const uefnPaidPager = document.getElementById("uefnPaidPager");
const adminToggle = document.getElementById("adminToggle");
const adminLogout = document.getElementById("adminLogout");
const adminPanel = document.getElementById("adminPanel");
const adminLoginSection = document.getElementById("adminLoginSection");
const adminLoginForm = document.getElementById("adminLoginForm");
const adminPassword = document.getElementById("adminPassword");
const newPostButton = document.getElementById("newPostButton");
const postCreateEditor = document.getElementById("postCreateEditor");
const postEditEditor = document.getElementById("postEditEditor");
const postCreateSlot = document.getElementById("postCreateSlot");
const postEditSlot = document.getElementById("postEditSlot");
const paidPostEditor = document.getElementById("paidPostEditor");
const paidPostEditorUefnSlot = document.getElementById("paidPostEditorUefnSlot");
const paidPostEditorVerseSlot = document.getElementById("paidPostEditorVerseSlot");
const postEditorFormWrapper = document.getElementById("postEditorFormWrapper");
const postForm = document.getElementById("postForm");
const postId = document.getElementById("postId");
const postListTitle = document.getElementById("postListTitle");
const postListTitle2 = document.getElementById("postListTitle2");
let postListVideo =
  document.getElementById("postListVideoV4") ||
  document.getElementById("postListVideoV3") ||
  document.getElementById("postListVideoV2") ||
  document.getElementById("postListVideo");
const postListPurchaseLabel = document.getElementById("postListPurchaseLabelV4");
const postListPrice =
  document.getElementById("postListPriceV2") ||
  document.getElementById("postListPrice");
const postListPriceInc = document.getElementById("postListPriceInc");
const postListPriceDec = document.getElementById("postListPriceDec");
const postListVideoHeading = document.getElementById("postListVideoHeading");
const postListTitle2Size = document.getElementById("postListTitle2Size");
const postListSubheading = document.getElementById("postListSubheading");
const postListBullets = document.getElementById("postListBullets");
const postListImage1 = document.getElementById("postListImage1");
const postListImage2 = document.getElementById("postListImage2");
const postListImage3 = document.getElementById("postListImage3");
const postListImage4 = document.getElementById("postListImage4");
const postListImage5 = document.getElementById("postListImage5");
const postListImage6 = document.getElementById("postListImage6");
const postDetailTitle = document.getElementById("postDetailTitle");
const postDetailLink1 = document.getElementById("postDetailLink1");
const postDetailLink2 = document.getElementById("postDetailLink2");
const postDetailLink3 = document.getElementById("postDetailLink3");
const postDetailLink4 = document.getElementById("postDetailLink4");
const postDetailImage1 = document.getElementById("postDetailImage1");
const postDetailImage2 = document.getElementById("postDetailImage2");
const postDetailImage3 = document.getElementById("postDetailImage3");
const postDetailImage4 = document.getElementById("postDetailImage4");
const postStatus = document.getElementById("postStatus");
const postDetailBody = document.getElementById("postDetailBody");
const postListSave = document.getElementById("postListSave");
const postListCancel = document.getElementById("postListCancel");
const postDetailSave = document.getElementById("postDetailSave");
const postDetailCancel = document.getElementById("postDetailCancel");
const postListStatus = document.getElementById("postListStatus");
const postDetailStatus = document.getElementById("postDetailStatus");
const cancelEdit = document.getElementById("cancelEdit");
const paidPostForm = document.getElementById("paidPostForm");
const paidPostId = document.getElementById("paidPostId");
const paidDetailTitle = document.getElementById("paidDetailTitle");
const paidDetailVideo = document.getElementById("paidDetailVideo");
const paidRecommendedPlace = document.getElementById("paidRecommendedPlace");
const paidGalleryItems = document.getElementById("paidGalleryItems");
const paidGalleryAdd = document.getElementById("paidGalleryAdd");
const paidSaveStateView = document.getElementById("paidSaveStateView");
const paidDetailSave = document.getElementById("paidDetailSave");
const paidDetailPreview = document.getElementById("paidDetailPreview");
const paidDetailCancel = document.getElementById("paidDetailCancel");
const paidDetailClose = document.getElementById("paidDetailClose");
const paidDetailStatus = document.getElementById("paidDetailStatus");
const paidPreviewWrap = document.getElementById("paidPreviewWrap");
const paidPreviewFrame = document.getElementById("paidPreviewFrame");
const paidEditorBadge = document.getElementById("paidEditorBadge");
const shortsFeatured = document.getElementById("shortsFeatured");
const newShortButton = document.getElementById("newShortButton");
const shortEditor = document.getElementById("shortEditor");
const shortForm = document.getElementById("shortForm");
const shortId = document.getElementById("shortId");
const shortTitle = document.getElementById("shortTitle");
const shortVideo = document.getElementById("shortVideo");
const shortMainThumb = document.getElementById("shortMainThumb");
const shortThumbTL = document.getElementById("shortThumbTL");
const shortThumbTR = document.getElementById("shortThumbTR");
const shortThumbBR = document.getElementById("shortThumbBR");
const shortThumbBL = document.getElementById("shortThumbBL");
const shortIsland = document.getElementById("shortIsland");
const shortTitleSize = document.getElementById("shortTitleSize");
const shortSummarySize = document.getElementById("shortSummarySize");
const shortStatus = document.getElementById("shortStatus");
const shortSummary = document.getElementById("shortSummary");
const cancelShortEdit = document.getElementById("cancelShortEdit");
const shortsAdminEmpty = document.getElementById("shortsAdminEmpty");
const shortsAdminCurrent = document.getElementById("shortsAdminCurrent");
const deleteShortButton = document.getElementById("deleteShortButton");
const shortsArchive = document.getElementById("shortsArchive");
const shortsArchiveEmpty = document.getElementById("shortsArchiveEmpty");
const shortsArchivePager = document.getElementById("shortsArchivePager");
const newShortArchiveButton = document.getElementById("newShortArchiveButton");
const shortArchiveEditor = document.getElementById("shortArchiveEditor");
const shortArchiveForm = document.getElementById("shortArchiveForm");
const shortArchiveId = document.getElementById("shortArchiveId");
const shortArchiveTitle = document.getElementById("shortArchiveTitle");
const shortArchiveIsland = document.getElementById("shortArchiveIsland");
const shortArchiveTitleSize = document.getElementById("shortArchiveTitleSize");
const shortArchiveSummarySize = document.getElementById("shortArchiveSummarySize");
const shortArchiveMainThumb = document.getElementById("shortArchiveMainThumb");
const shortArchiveHeading = document.getElementById("shortArchiveHeading");
const shortArchiveDetailIsland = document.getElementById("shortArchiveDetailIsland");
const shortArchiveHeadingSize = document.getElementById("shortArchiveHeadingSize");
const shortArchiveBodySize = document.getElementById("shortArchiveBodySize");
const shortArchiveBody = document.getElementById("shortArchiveBody");
const shortArchiveVideo = document.getElementById("shortArchiveVideo");
const shortArchiveImage1 = document.getElementById("shortArchiveImage1");
const shortArchiveImage2 = document.getElementById("shortArchiveImage2");
const shortArchiveStatus = document.getElementById("shortArchiveStatus");
const shortArchiveSummary = document.getElementById("shortArchiveSummary");
const shortArchiveDetailSave = document.getElementById("shortArchiveDetailSave");
const shortArchiveDetailCancel = document.getElementById("shortArchiveDetailCancel");
const shortArchiveDetailSection = document.getElementById("shortArchiveDetailSection");
const shortArchiveDetailStatus = document.getElementById("shortArchiveDetailStatus");
const shortArchiveSaveNew = document.getElementById("shortArchiveSaveNew");
const shortArchiveSaveEdit = document.getElementById("shortArchiveSaveEdit");
const cancelShortArchiveEdit = document.getElementById("cancelShortArchiveEdit");
const shortsArchiveAdminList = document.getElementById("shortsArchiveAdminList");
const shortsArchiveAdminEmpty = document.getElementById("shortsArchiveAdminEmpty");
const shortsArchiveAdminPager = document.getElementById("shortsArchiveAdminPager");
const thumbDrops = document.querySelectorAll(".thumb-drop");
const thumbClearButtons = document.querySelectorAll("[data-clear]");
let purchaseModal = document.getElementById("purchaseModal");
let purchaseConfirm = document.getElementById("purchaseConfirm");
let purchaseCancel = document.getElementById("purchaseCancel");
let purchasePrice = document.getElementById("purchasePrice");
const shortsTitle = document.getElementById("shortsTitle");
const shortsDesc = document.getElementById("shortsDesc");
const shortsInfo = document.getElementById("shortsInfo");
const shortsExtras = document.getElementById("shortsExtras");
const shortThumbTLView = document.getElementById("shortThumbTLView");
const shortThumbTRView = document.getElementById("shortThumbTRView");
const shortThumbBRView = document.getElementById("shortThumbBRView");
const shortThumbBLView = document.getElementById("shortThumbBLView");
const shortMainThumbView = document.getElementById("shortMainThumbView");
const uefnList = document.getElementById("uefnList");
const uefnEmpty = document.getElementById("uefnEmpty");
const uefnPager = document.getElementById("uefnPager");
const uefnCompactList = document.getElementById("uefnCompactList");
const uefnCompactEmpty = document.getElementById("uefnCompactEmpty");
const uefnCompactPager = document.getElementById("uefnCompactPager");
const uefnNewIndexList = document.getElementById("uefnNewIndexList");
const uefnNewIndexEmpty = document.getElementById("uefnNewIndexEmpty");
const uefnNewIndexPager = document.getElementById("uefnNewIndexPager");
const uefnSortNew = document.getElementById("uefnSortNew");
const uefnSortOld = document.getElementById("uefnSortOld");
const verseList = document.getElementById("verseList");
const verseEmpty = document.getElementById("verseEmpty");
const versePager = document.getElementById("versePager");
const verseCompactList = document.getElementById("verseCompactList");
const verseCompactEmpty = document.getElementById("verseCompactEmpty");
const verseCompactPager = document.getElementById("verseCompactPager");
const verseNotesList = document.getElementById("verseNotesList");
const verseNotesEmpty = document.getElementById("verseNotesEmpty");
const verseNotesPager = document.getElementById("verseNotesPager");
const versePaidList = document.getElementById("versePaidList");
const versePaidEmpty = document.getElementById("versePaidEmpty");
const versePaidPager = document.getElementById("versePaidPager");
const uefnCount = document.getElementById("uefnCount");
const verseCount = document.getElementById("verseCount");
const newVersePostButton = document.getElementById("newVersePostButton");
const versePostEditor = document.getElementById("versePostEditor");
const versePostForm = document.getElementById("versePostForm");
const versePostId = document.getElementById("versePostId");
const versePostTitle = document.getElementById("versePostTitle");
const versePostLink1 = document.getElementById("versePostLink1");
const versePostLink2 = document.getElementById("versePostLink2");
const versePostLink3 = document.getElementById("versePostLink3");
const versePostLink4 = document.getElementById("versePostLink4");
const versePostImage1 = document.getElementById("versePostImage1");
const versePostImage2 = document.getElementById("versePostImage2");
const versePostDemoVideo = document.getElementById("versePostDemoVideo");
const versePostPrice = document.getElementById("versePostPrice");
const versePostPriceInc = document.getElementById("versePostPriceInc");
const versePostPriceDec = document.getElementById("versePostPriceDec");
const versePostPurchaseLabel = document.getElementById("versePostPurchaseLabel");
const versePostStatus = document.getElementById("versePostStatus");
const versePostSummary = document.getElementById("versePostSummary");
const cancelVersePostEdit = document.getElementById("cancelVersePostEdit");
const fortniteList = document.getElementById("fortniteList");
const fortniteEmpty = document.getElementById("fortniteEmpty");
const fortnitePager = document.getElementById("fortnitePager");

const ARTICLE_PAGE_SIZE = 6;
const NOTES_PAGE_SIZE = 4;
const UEFN_COMPACT_PAGE_SIZE = 4;
const ARCHIVE_PAGE_SIZE = 4;
const UEFN_TITLE_MAX_CHARS = 24;
const UEFN_CONTENT_MAX_CHARS = 88;
const articlePageState = {
  uefn: 1,
  verse: 1,
  fortnite: 1,
  uefnCompact: 1,
  verseCompact: 1,
  notes: 1,
  verseNotes: 1,
  shortsArchive: 1,
  shortsArchiveAdmin: 1,
  uefnNewAdmin: 1,
  uefnNewIndex: 1,
  uefnNewIndexSort: "new",
  uefnPaidAdmin: 1,
  versePaidAdmin: 1,
};

const isAdmin = () => sessionStorage.getItem(ADMIN_KEY) === "true";
const toggleAdminEditorsSection = () => {
  if (!adminLoginSection) return;
  const admin = isAdmin();
  if (!admin) {
    adminLoginSection.classList.remove("is-hidden");
    return;
  }
  const postVisible =
    (postCreateEditor && !postCreateEditor.classList.contains("is-hidden")) ||
    (postEditEditor && !postEditEditor.classList.contains("is-hidden"));
  const verseVisible = versePostEditor && !versePostEditor.classList.contains("is-hidden");
  adminLoginSection.classList.toggle("is-hidden", !(postVisible || verseVisible));
};
const editorFieldsReady = () =>
  postForm &&
  postId &&
  postListTitle &&
  postListPrice &&
  postListPurchaseLabel &&
  postListVideoHeading &&
  postListTitle2Size;

const paidFieldsReady = () =>
  paidPostForm &&
  paidPostId &&
  paidDetailTitle &&
  paidDetailVideo &&
  paidRecommendedPlace &&
  paidGalleryItems &&
  paidGalleryAdd &&
  paidDetailSave &&
  paidDetailCancel &&
  paidDetailClose;

const PAID_GALLERY_MAX = 22;
let paidGalleryInputCounter = 0;

const sanitizePaidGallery = (gallery) => {
  if (!Array.isArray(gallery)) return [];
  return gallery
    .map((entry) => {
      if (!entry) return null;
      if (typeof entry === "string") {
        const image = entry.trim();
        return image ? { image, caption: "" } : null;
      }
      const image = String(entry.image || "").trim();
      const caption = String(entry.caption || "").trim();
      if (!image && !caption) return null;
      return { image, caption };
    })
    .filter(Boolean)
    .slice(0, PAID_GALLERY_MAX);
};

const createPaidGalleryRow = (entry = {}, index = 0) => {
  paidGalleryInputCounter += 1;
  const imageInputId = `paidGalleryImage_${paidGalleryInputCounter}`;
  const row = document.createElement("div");
  row.className = "paid-gallery-row";
  row.dataset.index = String(index + 1);
  row.dataset.inputId = imageInputId;
  row.innerHTML = `
    <label class="field wide-field">
      <span>画像${index + 1}</span>
      <input id="${imageInputId}" class="wide-input heading-left paid-gallery-image" type="text" maxlength="4000" />
    </label>
    <img id="${imageInputId}Preview" class="thumb-preview paid-gallery-preview" alt="画像プレビュー" />
    <div class="thumb-drop paid-gallery-drop" data-input="${imageInputId}" data-accept="image/">ここに画像をドラッグ&ドロップ（クリック挿入可）</div>
    <button class="ghost small-ghost field-clear paid-gallery-clear" type="button" data-clear="${imageInputId}">画像をクリア</button>
    <label class="field wide-field">
      <span>説明文</span>
      <textarea class="heading-left paid-gallery-caption paid-recommended-copy" rows="4" maxlength="400" style="text-align:left !important; text-align-last:left !important; text-indent:0 !important; direction:ltr !important; unicode-bidi:plaintext !important; padding-left:14px !important;"></textarea>
    </label>
    <button class="ghost paid-gallery-remove" type="button">このセットを削除</button>
  `;
  const imageInput = row.querySelector(".paid-gallery-image");
  if (imageInput) imageInput.value = entry.image || "";
  return row;
};

const initPaidGalleryRowMedia = (row) => {
  if (!(row instanceof HTMLElement)) return;
  const drop = row.querySelector(".paid-gallery-drop");
  if (drop instanceof HTMLElement && !drop.dataset.bound) {
    setupThumbDrop(drop);
    drop.dataset.bound = "true";
  }
  const caption = row.querySelector(".paid-gallery-caption");
  if (caption instanceof HTMLTextAreaElement && !caption.dataset.leftBound) {
    bindPaidTextareaLeftStart(caption);
    caption.dataset.leftBound = "true";
  }
};

const updatePaidGalleryButtonState = () => {
  if (!paidGalleryAdd || !paidGalleryItems) return;
  const count = paidGalleryItems.querySelectorAll(".paid-gallery-row").length;
  paidGalleryAdd.disabled = count >= PAID_GALLERY_MAX;
  paidGalleryAdd.textContent =
    count >= PAID_GALLERY_MAX ? "最大22セットです" : "画像+解説を追加";
};

const renderPaidGalleryRows = (gallery = []) => {
  if (!paidGalleryItems) return;
  const safeGallery = Array.isArray(gallery)
    ? gallery
        .slice(0, PAID_GALLERY_MAX)
        .map((entry) => {
          if (typeof entry === "string") {
            return { image: entry, caption: "" };
          }
          return {
            image: String(entry?.image || ""),
            caption: String(entry?.caption || ""),
          };
        })
    : [];
  paidGalleryItems.innerHTML = "";
  const rows = safeGallery.length > 0 ? safeGallery : [{ image: "", caption: "" }];
  rows.forEach((entry, index) => {
    const row = createPaidGalleryRow(entry, index);
    paidGalleryItems.appendChild(row);
    initPaidGalleryRowMedia(row);
  });
  renumberPaidGalleryRows();
  updatePaidGalleryButtonState();
};

const collectPaidGalleryRows = () => {
  if (!paidGalleryItems) return [];
  return sanitizePaidGallery(
    [...paidGalleryItems.querySelectorAll(".paid-gallery-row")].map((row) => ({
      image: row.querySelector(".paid-gallery-image")?.value || "",
      caption: row.querySelector(".paid-gallery-caption")?.value || "",
    }))
  );
};

const collectPaidGalleryRowsRaw = () => {
  if (!paidGalleryItems) return [];
  return [...paidGalleryItems.querySelectorAll(".paid-gallery-row")].map((row) => ({
    image: (row.querySelector(".paid-gallery-image")?.value || "").trim(),
    caption: (row.querySelector(".paid-gallery-caption")?.value || "").trim(),
  }));
};

const renumberPaidGalleryRows = () => {
  if (!paidGalleryItems) return;
  const rows = [...paidGalleryItems.querySelectorAll(".paid-gallery-row")];
  rows.forEach((row, index) => {
    row.dataset.index = String(index + 1);
    const labels = row.querySelectorAll("label > span");
    if (labels[0]) labels[0].textContent = `画像${index + 1}`;
  });
};

const setInputValue = (input, value) => {
  if (!input) return;
  input.value = value || "";
  input.dispatchEvent(new Event("input", { bubbles: true }));
};

const enforcePaidTextareaLeftStart = (el) => {
  if (!(el instanceof HTMLTextAreaElement)) return;
  el.setAttribute("dir", "ltr");
  el.style.setProperty("text-align", "left", "important");
  el.style.setProperty("text-align-last", "left", "important");
  el.style.setProperty("text-indent", "0", "important");
  el.style.setProperty("direction", "ltr", "important");
  el.style.setProperty("unicode-bidi", "plaintext", "important");
  el.style.setProperty("padding-left", "14px", "important");
};

const bindPaidTextareaLeftStart = (el) => {
  if (!(el instanceof HTMLTextAreaElement)) return;
  const apply = () => enforcePaidTextareaLeftStart(el);
  [
    "focus",
    "input",
    "click",
    "keyup",
    "compositionstart",
    "compositionupdate",
    "compositionend",
  ].forEach((eventName) => {
    el.addEventListener(eventName, apply);
  });
  apply();
};

const enforcePaidInputLeftStart = (el) => {
  if (!(el instanceof HTMLInputElement)) return;
  const type = (el.type || "").toLowerCase();
  if (type === "hidden" || type === "file") return;
  el.setAttribute("dir", "ltr");
  el.style.setProperty("text-align", "left", "important");
  el.style.setProperty("text-align-last", "left", "important");
  el.style.setProperty("text-indent", "0", "important");
  el.style.setProperty("direction", "ltr", "important");
  el.style.setProperty("unicode-bidi", "plaintext", "important");
  el.style.setProperty("padding-left", "14px", "important");
};

const enforcePaidEditorLeftStartAll = () => {
  if (!paidPostEditor) return;
  paidPostEditor
    .querySelectorAll('input:not([type="hidden"]):not([type="file"]), textarea')
    .forEach((el) => {
      if (el instanceof HTMLTextAreaElement) {
        enforcePaidTextareaLeftStart(el);
      } else if (el instanceof HTMLInputElement) {
        enforcePaidInputLeftStart(el);
      }
    });
};

const bindPaidEditorLeftStartGuards = () => {
  if (!paidPostEditor || paidPostEditor.dataset.leftGuardBound === "true") return;
  const apply = () => enforcePaidEditorLeftStartAll();
  [
    "focus",
    "input",
    "click",
    "keyup",
    "compositionstart",
    "compositionupdate",
    "compositionend",
  ].forEach((eventName) => {
    paidPostEditor.addEventListener(eventName, apply, true);
  });
  const observer = new MutationObserver(() => apply());
  observer.observe(paidPostEditor, { childList: true, subtree: true });
  paidPostEditor.dataset.leftGuardBound = "true";
  apply();
};

const attachMaxLengthGuard = (input, maxChars, label) => {
  if (!input || !Number.isFinite(maxChars) || maxChars <= 0) return;
  input.setAttribute("maxlength", String(maxChars));
  let alertLock = false;
  const notify = () => {
    if (alertLock) return;
    alertLock = true;
    alert(`${label}は${maxChars}文字まで入力できます。`);
    setTimeout(() => {
      alertLock = false;
    }, 250);
  };

  input.addEventListener("beforeinput", (event) => {
    if (!(event instanceof InputEvent)) return;
    const type = event.inputType || "";
    if (type.startsWith("delete") || type.startsWith("history")) return;
    const current = input.value || "";
    const start = input.selectionStart ?? current.length;
    const end = input.selectionEnd ?? current.length;
    const insertText = event.data ?? "";
    const nextLength = current.length - (end - start) + insertText.length;
    if (nextLength > maxChars) {
      event.preventDefault();
      notify();
    }
  });
};

const mountPaidEditorBySource = (source = "uefn") => {
  if (!paidPostEditor) return;
  const target =
    source === "verse"
      ? paidPostEditorVerseSlot || paidPostEditorUefnSlot
      : paidPostEditorUefnSlot || paidPostEditorVerseSlot;
  if (!target) return;
  if (paidPostEditor.parentElement !== target) {
    target.appendChild(paidPostEditor);
  }
};

const ensurePaidEditorSlotSpace = (source = "uefn") => {
  const activeSlot =
    source === "verse" ? paidPostEditorVerseSlot || paidPostEditorUefnSlot : paidPostEditorUefnSlot || paidPostEditorVerseSlot;
  const inactiveSlot =
    source === "verse" ? paidPostEditorUefnSlot : paidPostEditorVerseSlot;
  if (inactiveSlot) {
    inactiveSlot.classList.remove("is-open");
    inactiveSlot.style.removeProperty("min-height");
  }
  if (!activeSlot || !paidPostEditor) return;
  const safeHeight = Math.max(paidPostEditor.scrollHeight + 28, 640);
  activeSlot.classList.add("is-open");
  activeSlot.style.setProperty("min-height", `${safeHeight}px`);
};



const bindPriceField = (input) => {
  if (!input) return;
  const field = input.closest(".price-field");
  if (!field) return;
  const update = () => field.classList.toggle("has-value", input.value.trim() !== "");
  input.addEventListener("input", update);
  update();
};

const bindPriceStepperFor = (input, incButton, decButton) => {
  if (!input) return;
  const stepAttr = Number(input.getAttribute("step"));
  const minAttr = Number(input.getAttribute("min"));
  const step = Number.isFinite(stepAttr) && stepAttr > 0 ? stepAttr : 1;
  const min = Number.isFinite(minAttr) ? minAttr : 0;
  const adjust = (dir) => {
    const current = Number(input.value || 0);
    const safeCurrent = Number.isFinite(current) ? current : 0;
    let next = safeCurrent + step * dir;
    if (Number.isFinite(min)) next = Math.max(min, next);
    input.value = String(next);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  };
  incButton?.addEventListener("click", () => adjust(1));
  decButton?.addEventListener("click", () => adjust(-1));
};

const enforceTechContentLeftStart = () => {
  if (!postListTitle2) return;
  postListTitle2.style.setProperty("margin-left", "auto", "important");
  postListTitle2.style.setProperty("margin-right", "auto", "important");
  postListTitle2.style.setProperty("display", "block", "important");
  postListTitle2.style.setProperty("text-align", "left", "important");
  postListTitle2.style.setProperty("text-align-last", "left", "important");
  postListTitle2.style.setProperty("text-indent", "0", "important");
  postListTitle2.style.setProperty("direction", "ltr", "important");
};

const enforceListHeaderInputsLeftStart = () => {
  if (postListPrice) {
    postListPrice.style.setProperty("margin-left", "auto", "important");
    postListPrice.style.setProperty("margin-right", "auto", "important");
    postListPrice.style.setProperty("display", "block", "important");
    postListPrice.style.setProperty("text-align", "center", "important");
    postListPrice.style.setProperty("text-align-last", "center", "important");
    postListPrice.style.setProperty("text-indent", "0", "important");
    postListPrice.style.setProperty("direction", "ltr", "important");
  }
  if (postListPurchaseLabel) {
    postListPurchaseLabel.style.setProperty("margin-left", "auto", "important");
    postListPurchaseLabel.style.setProperty("margin-right", "auto", "important");
    postListPurchaseLabel.style.setProperty("display", "block", "important");
    postListPurchaseLabel.style.setProperty("text-align", "left", "important");
    postListPurchaseLabel.style.setProperty("text-align-last", "left", "important");
    postListPurchaseLabel.style.setProperty("text-indent", "0", "important");
    postListPurchaseLabel.style.setProperty("direction", "ltr", "important");
  }
};

const enforceVerseHeaderInputsStyle = () => {
  if (versePostPrice) {
    versePostPrice.style.setProperty("margin-left", "auto", "important");
    versePostPrice.style.setProperty("margin-right", "auto", "important");
    versePostPrice.style.setProperty("display", "block", "important");
    versePostPrice.style.setProperty("text-align", "center", "important");
    versePostPrice.style.setProperty("text-align-last", "center", "important");
    versePostPrice.style.setProperty("text-indent", "0", "important");
    versePostPrice.style.setProperty("direction", "ltr", "important");
  }
  if (versePostPurchaseLabel) {
    versePostPurchaseLabel.style.setProperty("margin-left", "auto", "important");
    versePostPurchaseLabel.style.setProperty("margin-right", "auto", "important");
    versePostPurchaseLabel.style.setProperty("display", "block", "important");
    versePostPurchaseLabel.style.setProperty("text-align", "left", "important");
    versePostPurchaseLabel.style.setProperty("text-align-last", "left", "important");
    versePostPurchaseLabel.style.setProperty("text-indent", "0", "important");
    versePostPurchaseLabel.style.setProperty("direction", "ltr", "important");
  }
  if (versePostSummary) {
    versePostSummary.style.setProperty("margin-left", "auto", "important");
    versePostSummary.style.setProperty("margin-right", "auto", "important");
    versePostSummary.style.setProperty("display", "block", "important");
    versePostSummary.style.setProperty("text-align", "left", "important");
    versePostSummary.style.setProperty("text-align-last", "left", "important");
    versePostSummary.style.setProperty("text-indent", "0", "important");
    versePostSummary.style.setProperty("direction", "ltr", "important");
  }
};

attachMaxLengthGuard(postListTitle, UEFN_TITLE_MAX_CHARS, "タイトル");
attachMaxLengthGuard(postListTitle2, UEFN_CONTENT_MAX_CHARS, "技術内容");
attachMaxLengthGuard(versePostTitle, UEFN_TITLE_MAX_CHARS, "タイトル");
attachMaxLengthGuard(versePostSummary, UEFN_CONTENT_MAX_CHARS, "技術内容");
enforceTechContentLeftStart();
enforceListHeaderInputsLeftStart();
enforceVerseHeaderInputsStyle();
bindPaidTextareaLeftStart(paidRecommendedPlace);
bindPaidEditorLeftStartGuards();
[
  "focus",
  "input",
  "click",
  "keyup",
  "compositionstart",
  "compositionupdate",
  "compositionend",
].forEach((eventName) => {
  postListTitle2?.addEventListener(eventName, enforceTechContentLeftStart);
  postListPrice?.addEventListener(eventName, enforceListHeaderInputsLeftStart);
  postListPurchaseLabel?.addEventListener(eventName, enforceListHeaderInputsLeftStart);
  versePostPrice?.addEventListener(eventName, enforceVerseHeaderInputsStyle);
  versePostPurchaseLabel?.addEventListener(eventName, enforceVerseHeaderInputsStyle);
  versePostSummary?.addEventListener(eventName, enforceVerseHeaderInputsStyle);
});

const fillListFields = (post) => {
  setInputValue(postListTitle, post?.listTitle || post?.title || "");
  setInputValue(postListTitle2, post?.listTitle2 || "");
  enforceTechContentLeftStart();
  setInputValue(postListSubheading, post?.listSubheading || "");
  setInputValue(
    postListBullets,
    Array.isArray(post?.listBullets) ? post.listBullets.join("\n") : ""
  );
  setInputValue(postListVideo, post?.listVideo || "");
  setInputValue(postListPrice, post?.listPrice || "");
  setInputValue(postListPurchaseLabel, post?.listPurchaseLabel || "");
  enforceListHeaderInputsLeftStart();
  setInputValue(postListVideoHeading, post?.listVideoHeading || "");
  setInputValue(postListTitle2Size, post?.listTitle2Size || "");
  setInputValue(postListImage1, post?.listImages?.[0] || post?.images?.[0] || "");
  setInputValue(postListImage2, post?.listImages?.[1] || post?.images?.[1] || "");
  setInputValue(postListImage3, post?.listImages?.[2] || post?.images?.[2] || "");
  setInputValue(postListImage4, post?.listImages?.[3] || post?.images?.[3] || "");
  setInputValue(postListImage5, post?.listImages?.[4] || post?.images?.[4] || "");
  setInputValue(postListImage6, post?.listImages?.[5] || post?.images?.[5] || "");
};

const fillDetailFields = (post) => {
  setInputValue(postDetailTitle, post?.detailTitle || post?.title || "");
  setInputValue(postDetailLink1, post?.detailLinks?.[0] || post?.links?.[0] || "");
  setInputValue(postDetailLink2, post?.detailLinks?.[1] || post?.links?.[1] || "");
  setInputValue(postDetailLink3, post?.detailLinks?.[2] || post?.links?.[2] || "");
  setInputValue(postDetailLink4, post?.detailLinks?.[3] || post?.links?.[3] || "");
  setInputValue(postDetailImage1, post?.detailImages?.[0] || post?.images?.[0] || "");
  setInputValue(postDetailImage2, post?.detailImages?.[1] || post?.images?.[1] || "");
  setInputValue(postDetailImage3, post?.detailImages?.[2] || post?.images?.[2] || "");
  setInputValue(postDetailImage4, post?.detailImages?.[3] || post?.images?.[3] || "");
  setInputValue(postDetailBody, post?.detailBody || post?.body || "");
};

const fillPaidFields = (post) => {
  setInputValue(paidDetailTitle, post?.paidTitle || post?.detailTitle || post?.title || "");
  setInputValue(paidDetailVideo, post?.paidVideo || post?.detailVideo || post?.listVideo || "");
  setInputValue(
    paidRecommendedPlace,
    post?.paidRecommendedPlace || post?.listSubheading || post?.detailBody || post?.body || ""
  );
  enforcePaidTextareaLeftStart(paidRecommendedPlace);
  const fallbackGallery = Array.isArray(post?.detailImages)
    ? post.detailImages.map((image) => ({ image, caption: "" }))
    : Array.isArray(post?.images)
    ? post.images.map((image) => ({ image, caption: "" }))
    : [];
  renderPaidGalleryRows(post?.paidGallery || fallbackGallery);
  enforcePaidEditorLeftStartAll();
  if (paidSaveStateView) {
    paidSaveStateView.value = post?.paidReady ? "作成済み" : "未保存";
  }
  if (paidDetailStatus) {
    paidDetailStatus.textContent = "";
    paidDetailStatus.classList.remove("is-visible");
  }
};

const resetPaidFields = () => {
  setInputValue(paidDetailTitle, "");
  setInputValue(paidDetailVideo, "");
  setInputValue(paidRecommendedPlace, "");
  enforcePaidTextareaLeftStart(paidRecommendedPlace);
  renderPaidGalleryRows([{ image: "", caption: "" }]);
  enforcePaidEditorLeftStartAll();
  if (paidSaveStateView) paidSaveStateView.value = "未保存";
  if (paidDetailStatus) {
    paidDetailStatus.textContent = "";
    paidDetailStatus.classList.remove("is-visible");
  }
};

const shortFieldsReady = () =>
  shortForm &&
  shortId &&
  shortTitle &&
  shortVideo &&
  shortMainThumb &&
  shortThumbTL &&
  shortThumbTR &&
  shortThumbBR &&
  shortThumbBL &&
  shortIsland &&
  shortTitleSize &&
  shortSummarySize &&
  shortStatus &&
  shortSummary;

const getPosts = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    console.error("Failed to load notes.", error);
    return [];
  }
};

const countPublishedItems = (key) => {
  try {
    const raw = localStorage.getItem(key);
    const items = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(items)) return 0;
    return items.filter((item) => (item?.status || "published") === "published").length;
  } catch (error) {
    return 0;
  }
};

const syncHeroCountsFromStorage = () => {
  if (uefnCount) {
    const next = String(
      Math.max(countPublishedItems(STORAGE_KEY), countPublishedItems(UEFN_KEY))
    );
    if (uefnCount.textContent !== next) uefnCount.textContent = next;
  }
  if (verseCount) {
    const next = String(countPublishedItems(VERSE_KEY));
    if (verseCount.textContent !== next) verseCount.textContent = next;
  }
};

const saveToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    if (key === STORAGE_KEY || key === UEFN_KEY || key === VERSE_KEY) {
      syncHeroCountsFromStorage();
      window.setTimeout(syncHeroCountsFromStorage, 0);
    }
    window.dispatchEvent(
      new CustomEvent("codex:storage-updated", {
        detail: { key },
      })
    );
    return true;
  } catch (error) {
    console.error("Failed to save to storage.", error);
    showSaveToast("保存できませんでした");
    return false;
  }
};

const savePosts = (posts) => saveToStorage(STORAGE_KEY, posts);

const getShort = () => {
  try {
    const raw = localStorage.getItem(SHORTS_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.error("Failed to load short.", error);
    return null;
  }
};

const saveShort = (short) => saveToStorage(SHORTS_KEY, short);

const getShortArchive = () => {
  try {
    const raw = localStorage.getItem(SHORTS_ARCHIVE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    console.error("Failed to load short archive.", error);
    return [];
  }
};

const saveShortArchive = (items) => saveToStorage(SHORTS_ARCHIVE_KEY, items);

const getShortsMeta = () => {
  try {
    const raw = localStorage.getItem(SHORTS_META_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.error("Failed to load shorts meta.", error);
    return null;
  }
};

const saveShortsMeta = (meta) => saveToStorage(SHORTS_META_KEY, meta);

const clearShortsMeta = () => {
  localStorage.removeItem(SHORTS_META_KEY);
};

const getArticles = (key) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    console.error("Failed to load articles.", error);
    return [];
  }
};

const saveArticles = (key, items) => saveToStorage(key, items);

const formatDate = (iso) => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("ja-JP", { dateStyle: "medium" });
};

const normalizeIslandCode = (value) => (value || "").replace(/\D/g, "").slice(0, 12);

const formatIslandCode = (value) => {
  const digits = normalizeIslandCode(value);
  if (!digits) return "";
  return digits.replace(/(\d{4})(?=\d)/g, "$1-");
};

const formatIndexBadge = (num) => {
  const circled = [
    "①",
    "②",
    "③",
    "④",
    "⑤",
    "⑥",
    "⑦",
    "⑧",
    "⑨",
    "⑩",
    "⑪",
    "⑫",
    "⑬",
    "⑭",
    "⑮",
    "⑯",
    "⑰",
    "⑱",
    "⑲",
    "⑳",
  ];
  if (!Number.isFinite(num) || num <= 0) return "";
  if (num <= circled.length) return circled[num - 1];
  return `${num}`;
};

const getUefnNewItems = () =>
  getPosts()
    .filter((post) => post.createdViaNew === true)
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

const hasPaidContent = (post) => post?.paidReady === true;

const getUefnPaidItems = () =>
  getPosts()
    .filter((post) => hasPaidContent(post))
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

const getUefnNewNumberById = (id) => {
  if (!id) return 0;
  const items = getUefnNewItems();
  const index = items.findIndex((item) => item.id === id);
  return index >= 0 ? index + 1 : 0;
};

const getVerseItems = () =>
  getArticles(VERSE_KEY).sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

const getVersePaidItems = () =>
  getArticles(VERSE_KEY)
    .filter((item) => hasPaidContent(item))
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

const getVerseNumberById = (id) => {
  if (!id) return 0;
  const items = getVerseItems();
  const index = items.findIndex((item) => item.id === id);
  return index >= 0 ? index + 1 : 0;
};

const clearPaidContentFields = (post) => ({
  ...post,
  paidTitle: "",
  paidVideo: "",
  paidRecommendedPlace: "",
  paidGallery: [],
  detailTitle: "",
  detailBody: "",
  detailImages: [],
  detailLinks: [],
  listSubheading: "",
  listBullets: [],
  paidReady: false,
  updatedAt: new Date().toISOString(),
});

const rerenderUefnAdminViews = () => {
  renderNotes();
  renderUefnNewAdminList();
  renderUefnNewIndex();
  renderUefnCompact();
  renderUefnPaidAdminList();
};

const rerenderVerseAdminViews = () => {
  renderVerseNotes();
  renderVersePaidAdminList();
  renderArticles("verse");
  renderVerseCompact();
};

const deleteUefnPostById = (id) => {
  const updated = getPosts().filter((item) => item.id !== id);
  if (!savePosts(updated)) return false;
  if (paidPostId?.value === id) {
    paidPostId.value = "";
    closePaidEditor();
  }
  rerenderUefnAdminViews();
  return true;
};

const confirmCriticalUefnDelete = (post) => {
  const label = (post?.listTitle || post?.title || "この記事").trim();
  const warned = confirm(
    `重要: 「${label}」を削除すると、番号・記事本体・紐づく有料記事データがすべて消えます。削除しますか？`
  );
  if (!warned) return false;
  const keyword = "削除";
  const input = prompt(
    `本当に削除する場合は「${keyword}」と入力してください。\n※この操作は元に戻せません。`
  );
  return (input || "").trim() === keyword;
};

const updateUefnPaidContentById = (id, clearOnly = false) => {
  const posts = getPosts();
  const index = posts.findIndex((item) => item.id === id);
  if (index < 0) return false;
  posts[index] = clearOnly ? clearPaidContentFields(posts[index]) : posts[index];
  if (!savePosts(posts)) return false;
  rerenderUefnAdminViews();
  return true;
};

const updateVersePaidContentById = (id, clearOnly = false) => {
  const items = getArticles(VERSE_KEY);
  const index = items.findIndex((item) => item.id === id);
  if (index < 0) return false;
  items[index] = clearOnly ? clearPaidContentFields(items[index]) : items[index];
  if (!saveArticles(VERSE_KEY, items)) return false;
  rerenderVerseAdminViews();
  return true;
};

const paidEditorState = {
  source: "uefn",
  id: "",
};

const setAdminUI = () => {
  const admin = isAdmin();
  adminToggle?.classList.toggle("is-hidden", admin);
  adminLogout?.classList.toggle("is-hidden", !admin);
  newPostButton?.classList.toggle("is-hidden", !admin);
  adminPanel?.classList.toggle("is-hidden", admin);
  toggleAdminEditorsSection();
  newShortButton?.classList.toggle("is-hidden", !admin);
  deleteShortButton?.classList.toggle("is-hidden", !admin);
  newShortArchiveButton?.classList.toggle("is-hidden", !admin);
  newVersePostButton?.classList.toggle("is-hidden", !admin);
  if (!admin) {
    shortEditor?.classList.add("is-hidden");
  }
  if (!admin) {
    postCreateEditor?.classList.add("is-hidden");
    postEditEditor?.classList.add("is-hidden");
    paidPostEditor?.classList.add("is-hidden");
  }
  if (!admin) {
    versePostEditor?.classList.add("is-hidden");
  }
  if (!admin) {
    shortArchiveEditor?.classList.add("is-hidden");
  }
};

const resetEditor = () => {
  if (!editorFieldsReady()) return;
  postId.value = "";
  fillListFields(null);
  fillDetailFields(null);
  if (postStatus) postStatus.value = "published";
};

const moveEditorForm = (targetSlot) => {
  if (!postForm || !targetSlot) return;
  if (postForm.parentElement !== targetSlot) {
    targetSlot.appendChild(postForm);
  }
};

const openCreateEditor = () => {
  if (!isAdmin() || !editorFieldsReady()) return;
  adminLoginSection?.classList.remove("is-hidden");
  mountPaidEditorBySource("uefn");
  resetEditor();
  moveEditorForm(postCreateSlot);
  postEditEditor?.classList.add("is-hidden");
  paidPostEditor?.classList.add("is-hidden");
  postCreateEditor?.classList.remove("is-hidden");
  postCreateEditor?.scrollIntoView({ behavior: "smooth", block: "start" });
};

const openEditEditor = (post) => {
  if (!isAdmin() || !editorFieldsReady()) return;
  adminLoginSection?.classList.remove("is-hidden");
  mountPaidEditorBySource("uefn");
  if (post) {
    postId.value = post.id;
    fillListFields(post);
    fillDetailFields(post);
    if (postStatus) postStatus.value = post.status || "published";
  } else {
    resetEditor();
  }
  moveEditorForm(postEditSlot);
  postCreateEditor?.classList.add("is-hidden");
  paidPostEditor?.classList.add("is-hidden");
  postEditEditor?.classList.remove("is-hidden");
  postEditEditor?.scrollIntoView({ behavior: "smooth", block: "start" });
};

const openPaidEditor = (post, source = "uefn", options = {}) => {
  if (!isAdmin() || !paidFieldsReady() || !post) return;
  const reset = options?.reset === true;
  adminLoginSection?.classList.remove("is-hidden");
  paidEditorState.source = source === "verse" ? "verse" : "uefn";
  paidEditorState.id = post.id || "";
  mountPaidEditorBySource(paidEditorState.source);
  paidPostId.value = post.id;
  const number =
    paidEditorState.source === "verse"
      ? getVerseNumberById(post.id)
      : getUefnNewNumberById(post.id);
  if (paidEditorBadge) {
    paidEditorBadge.textContent = formatIndexBadge(number) || "①";
  }
  if (reset) {
    resetPaidFields();
  } else {
    fillPaidFields(post);
  }
  enforcePaidEditorLeftStartAll();
  postCreateEditor?.classList.add("is-hidden");
  postEditEditor?.classList.add("is-hidden");
  if (paidPostEditor) {
    paidPostEditor.classList.remove("is-hidden");
    paidPostEditor.style.setProperty("display", "block", "important");
  }
  ensurePaidEditorSlotSpace(paidEditorState.source);
  paidPostEditor?.scrollIntoView({ behavior: "smooth", block: "start" });
};

const closePaidEditor = () => {
  paidEditorState.source = "uefn";
  paidEditorState.id = "";
  if (paidDetailStatus) {
    paidDetailStatus.textContent = "";
    paidDetailStatus.classList.remove("is-visible");
  }
  if (paidSaveStateView) paidSaveStateView.value = "未保存";
  if (paidPreviewFrame) paidPreviewFrame.removeAttribute("src");
  paidPreviewWrap?.classList.add("is-hidden");
  if (paidPostEditor) {
    paidPostEditor.classList.add("is-hidden");
    paidPostEditor.style.removeProperty("display");
  }
  paidPostEditorUefnSlot?.classList.remove("is-open");
  paidPostEditorVerseSlot?.classList.remove("is-open");
  paidPostEditorUefnSlot?.style.removeProperty("min-height");
  paidPostEditorVerseSlot?.style.removeProperty("min-height");
};

const closeEditor = () => {
  postCreateEditor?.classList.add("is-hidden");
  postEditEditor?.classList.add("is-hidden");
  paidPostEditor?.classList.add("is-hidden");
  if (postEditorFormWrapper && postForm) {
    postEditorFormWrapper.appendChild(postForm);
  }
  resetEditor();
  toggleAdminEditorsSection();
};

const upsertPost = (updates) => {
  const now = new Date().toISOString();
  const posts = getPosts();
  const existingIndex = posts.findIndex((post) => post.id === postId.value);
  const base =
    existingIndex >= 0
      ? posts[existingIndex]
      : {
          id: `${Date.now().toString(36)}-${Math.random()
            .toString(36)
            .slice(2, 8)}`,
          createdAt: now,
        };

  const merged = {
    ...base,
    ...updates,
    status: postStatus?.value || base.status || "published",
    tags: "",
    updatedAt: now,
  };

  if (!merged.listTitle && merged.detailTitle) merged.listTitle = merged.detailTitle;
  if (!merged.detailTitle && merged.listTitle) merged.detailTitle = merged.listTitle;
  if (!merged.title) merged.title = merged.detailTitle || merged.listTitle || "";
  if (!merged.detailBody && merged.body) merged.detailBody = merged.body;
  if (!merged.body && merged.detailBody) merged.body = merged.detailBody;
  if (!merged.detailImages && merged.images) merged.detailImages = merged.images;
  if (!merged.images && merged.detailImages) merged.images = merged.detailImages;
  if (!merged.listImages && merged.images) merged.listImages = merged.images;
  if (!merged.detailLinks && merged.links) merged.detailLinks = merged.links;
  if (!merged.links && merged.detailLinks) merged.links = merged.detailLinks;

  if (existingIndex >= 0) {
    posts[existingIndex] = merged;
  } else {
    posts.push(merged);
  }

  if (!savePosts(posts)) return null;
  postId.value = merged.id;
  return merged;
};

const flashSaveStatus = (el, message) => {
  if (!el) return;
  el.textContent = message || "保存しました ✓";
  el.classList.add("is-visible");
  clearTimeout(el.dataset.timerId);
  const timerId = setTimeout(() => {
    el.classList.remove("is-visible");
  }, 2400);
  el.dataset.timerId = String(timerId);
};

const purchaseKey = (type, id) => {
  const base = PURCHASE_KEYS[type];
  if (!base || !id) return "";
  return `${base}_${id}`;
};

const buildMockStripeUrl = (type, id, redirect, price, title) => {
  const params = new URLSearchParams();
  if (type) params.set("type", type);
  if (id) params.set("id", id);
  if (redirect) params.set("redirect", redirect);
  if (price) params.set("price", price);
  if (title) params.set("title", title);
  return `mock-stripe.html?${params.toString()}`;
};

const setPurchased = (type, id) => {
  const key = purchaseKey(type, id);
  if (!key) return;
  localStorage.setItem(key, "true");
};

const hasPurchased = (type, id) => {
  const key = purchaseKey(type, id);
  if (!key) return false;
  return localStorage.getItem(key) === "true";
};

const resolvePurchaseTarget = (type, id, target) => {
  if (target) return target;
  if (type && id) {
    return `article.html?type=${encodeURIComponent(type)}&id=${encodeURIComponent(id)}`;
  }
  return "index.html";
};

const ensurePurchaseModal = () => {
  if (purchaseModal) return purchaseModal;
  const modal = document.createElement("div");
  modal.id = "purchaseModal";
  modal.className = "modal is-hidden";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-labelledby", "purchaseModalTitle");
  modal.innerHTML = `
    <div class="modal-card purchase-modal-card">
      <p class="modal-kicker">PURCHASE CHECK</p>
      <h3 id="purchaseModalTitle">内容を確認して次へ進みますか？</h3>
      <p class="modal-copy">購入後、この有料記事ページを開きます。タイトルと価格を確認してから進んでください。</p>
      <p id="purchasePrice" class="modal-price is-hidden"></p>
      <div class="modal-actions">
        <button id="purchaseConfirm" class="cta" type="button">購入する</button>
        <button id="purchaseCancel" class="ghost" type="button">キャンセル</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  purchaseModal = modal;
  purchaseConfirm = document.getElementById("purchaseConfirm");
  purchaseCancel = document.getElementById("purchaseCancel");
  purchasePrice = document.getElementById("purchasePrice");
  purchaseConfirm?.addEventListener("click", () => {
    const type = purchaseModal?.dataset.type || "";
    const target = purchaseModal?.dataset.target || "";
    const id = purchaseModal?.dataset.id || "";
    const nextTarget = resolvePurchaseTarget(type, id, target);
    if (type && id) setPurchased(type, id);
    closePurchaseModal();
    location.href = nextTarget;
  });
  purchaseCancel?.addEventListener("click", () => closePurchaseModal());
  purchaseModal?.addEventListener("click", (event) => {
    if (event.target === purchaseModal) closePurchaseModal();
  });
  return purchaseModal;
};

const openPurchaseModal = (type, target, id) => {
  ensurePurchaseModal();
  let price = "";
  let title = "";
  if (type === "uefn") {
    const item = getPosts().find((post) => post.id === id);
    price = item?.listPrice || "";
    title = item?.title || "";
  } else if (type === "verse") {
    const item = getArticles(VERSE_KEY).find((post) => post.id === id);
    price = item?.listPrice || "";
    title = item?.title || "";
  }
  if (!purchaseModal) return;
  purchaseModal.dataset.type = type || "";
  purchaseModal.dataset.target = target || "";
  purchaseModal.dataset.id = id || "";
  purchaseModal.dataset.price = price || "";
  purchaseModal.dataset.title = title || "";
  purchaseModal.classList.remove("is-hidden");
  if (purchasePrice) {
    if (price) {
      const value = Number(price);
      const label = Number.isFinite(value)
        ? `¥${value.toLocaleString()}`
        : `¥${price}`;
      purchasePrice.textContent = `価格: ${label}`;
      purchasePrice.classList.remove("is-hidden");
    } else {
      purchasePrice.textContent = "";
      purchasePrice.classList.add("is-hidden");
    }
  }
  if (purchaseConfirm) {
    const hue = Math.floor(Math.random() * 360);
    purchaseConfirm.style.background = `linear-gradient(135deg, hsl(${hue}, 90%, 55%), hsl(${(hue + 60) % 360}, 90%, 60%))`;
    purchaseConfirm.style.boxShadow = `0 16px 32px hsla(${hue}, 90%, 55%, 0.35)`;
  }
};

const closePurchaseModal = () => {
  purchaseModal?.classList.add("is-hidden");
};

const handlePaidGate = () => {
  const path = location.pathname || "";
  const main = document.querySelector("main");
  if (!main) return;
  if (path.endsWith("paid-uefn.html") || path.endsWith("paid-verse.html")) {
    return;
  }
  if (!path.endsWith("article.html")) return;
  const params = new URLSearchParams(location.search);
  const type = params.get("type") || "";
  const id = params.get("id") || "";
  if (!type || !id) return;
  if (type !== "uefn" && type !== "verse") return;
  if (hasPurchased(type, id)) return;
  main.innerHTML = "";
  const gate = document.createElement("div");
  gate.className = "paid-gate";
  const title = document.createElement("h2");
  title.textContent = "購入が必要です";
  const body = document.createElement("p");
  body.textContent = "このページは購入者のみ閲覧できます。";
  const actions = document.createElement("div");
  actions.className = "paid-actions";
  const back = document.createElement("a");
  back.className = "ghost";
  back.href = "index.html";
  back.textContent = "トップに戻る";
  const test = document.createElement("button");
  test.className = "cta";
  test.type = "button";
  test.textContent = "仮購入で開く";
  test.addEventListener("click", () => {
    setPurchased(type, id);
    location.reload();
  });
  actions.appendChild(test);
  actions.appendChild(back);
  gate.appendChild(title);
  gate.appendChild(body);
  gate.appendChild(actions);
  main.appendChild(gate);
};

const applyRandomSaveColor = (button) => {
  if (!button) return;
  const hue = Math.floor(Math.random() * 360);
  const bg = `linear-gradient(135deg, hsl(${hue}, 85%, 62%), hsl(${(hue + 35) % 360}, 85%, 52%))`;
  button.style.background = bg;
  button.style.boxShadow = `0 0 18px hsla(${hue}, 85%, 62%, 0.55), 0 0 36px hsla(${hue}, 85%, 62%, 0.35)`;
};

const resetShortEditor = () => {
  if (!shortFieldsReady()) return;
  shortId.value = "";
  shortTitle.value = "";
  shortVideo.value = "";
  shortMainThumb.value = "";
  shortThumbTL.value = "";
  shortThumbTR.value = "";
  shortThumbBR.value = "";
  shortThumbBL.value = "";
  shortIsland.value = "";
  shortTitleSize.value = "";
  shortSummarySize.value = "";
  shortStatus.value = "published";
  shortSummary.value = "";
};

const openShortEditor = (short) => {
  if (!isAdmin() || !shortEditor || !shortFieldsReady()) return;
  if (short) {
    shortId.value = short.id;
    shortTitle.value = short.title;
    shortVideo.value = short.videoUrl;
    shortMainThumb.value = short.mainThumb || "";
    shortThumbTL.value = short.thumbCorners?.tl || "";
    shortThumbTR.value = short.thumbCorners?.tr || "";
    shortThumbBR.value = short.thumbCorners?.br || "";
    shortThumbBL.value = short.thumbCorners?.bl || "";
    shortIsland.value = formatIslandCode(short.islandCode || "");
    shortTitleSize.value = short.titleSize || "";
    shortSummarySize.value = short.summarySize || "";
    shortStatus.value = short.status || "published";
    shortSummary.value = short.summary || "";
  } else {
    resetShortEditor();
  }
  shortEditor.classList.remove("is-hidden");
};

const closeShortEditor = () => {
  if (!shortEditor) return;
  shortEditor.classList.add("is-hidden");
  resetShortEditor();
};

const shortArchiveFieldsReady = () =>
  shortArchiveForm &&
  shortArchiveId &&
  shortArchiveTitle &&
  shortArchiveIsland &&
  shortArchiveTitleSize &&
  shortArchiveSummarySize &&
  shortArchiveMainThumb &&
  shortArchiveStatus &&
  shortArchiveSummary;

const shortArchiveEditorReady = () =>
  shortArchiveEditor && shortArchiveId && shortArchiveTitle && shortArchiveSummary;

const shortArchiveDetailFieldsReady = () =>
  shortArchiveId &&
  shortArchiveHeading &&
  shortArchiveBody &&
  shortArchiveVideo &&
  shortArchiveImage1 &&
  shortArchiveImage2;

const resetShortArchiveEditor = () => {
  if (!shortArchiveFieldsReady()) return;
  shortArchiveId.value = "";
  shortArchiveTitle.value = "";
  shortArchiveIsland.value = "";
  shortArchiveTitleSize.value = "";
  shortArchiveSummarySize.value = "";
  shortArchiveMainThumb.value = "";
  shortArchiveHeading.value = "";
  if (shortArchiveDetailIsland) shortArchiveDetailIsland.value = "";
  if (shortArchiveHeadingSize) shortArchiveHeadingSize.value = "";
  if (shortArchiveBodySize) shortArchiveBodySize.value = "";
  shortArchiveBody.value = "";
  shortArchiveVideo.value = "";
  shortArchiveImage1.value = "";
  shortArchiveImage2.value = "";
  shortArchiveStatus.value = "published";
  shortArchiveSummary.value = "";
};

const toggleShortArchiveDetailSection = (enabled) => {
  if (!shortArchiveDetailSection) return;
  shortArchiveDetailSection.classList.toggle("is-hidden", !enabled);
};

const toggleShortArchiveSaveButtons = (isEditing) => {
  if (shortArchiveSaveNew) {
    shortArchiveSaveNew.classList.toggle("is-hidden", isEditing);
  }
  if (shortArchiveSaveEdit) {
    shortArchiveSaveEdit.classList.toggle("is-hidden", !isEditing);
  }
  if (cancelShortArchiveEdit) {
    cancelShortArchiveEdit.classList.toggle(
      "is-hidden",
      !shortArchiveEditor || shortArchiveEditor.classList.contains("is-hidden")
    );
  }
};

const readValue = (el) => (el ? el.value.trim() : "");
const readNumber = (el) =>
  el ? clampNumber(parseInt(el.value, 10), 1, 100) : undefined;

const islandThemes = [
  {
    bg: "linear-gradient(120deg, #fff1b8, #ffd1fb)",
    label: "#5c2b4b",
    code: "linear-gradient(90deg, #ff6b6b, #ffa94d, #f9f871)",
  },
  {
    bg: "linear-gradient(120deg, #b6ffea, #c2e9ff)",
    label: "#0b3d46",
    code: "linear-gradient(90deg, #2affc7, #4cd7ff, #7c6bff)",
  },
  {
    bg: "linear-gradient(120deg, #ffe1f0, #fff3b0)",
    label: "#4b2342",
    code: "linear-gradient(90deg, #ff5fd8, #ffb347, #ffe66d)",
  },
  {
    bg: "linear-gradient(120deg, #c7ffd8, #bfe9ff)",
    label: "#17403a",
    code: "linear-gradient(90deg, #2ee6a6, #4aa8ff, #8f7cff)",
  },
  {
    bg: "linear-gradient(120deg, #ffe7c7, #ffd6ff)",
    label: "#4a2b1a",
    code: "linear-gradient(90deg, #ff7b54, #ffb26b, #b6ffce)",
  },
  {
    bg: "linear-gradient(120deg, #d6f0ff, #ffe0b2)",
    label: "#1d2a44",
    code: "linear-gradient(90deg, #45b7ff, #9b5cff, #ffc65c)",
  },
];

const pickIslandTheme = (index) => {
  const shuffled = islandThemes
    .map((theme) => ({ theme, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map((entry) => entry.theme);
  return shuffled[index % shuffled.length] || islandThemes[0];
};

const getShortArchiveFormValues = () => ({
  title: readValue(shortArchiveTitle),
  summary: readValue(shortArchiveSummary),
  body: readValue(shortArchiveBody),
  detailIslandCode: normalizeIslandCode(readValue(shortArchiveDetailIsland)),
  islandCode: normalizeIslandCode(readValue(shortArchiveIsland)),
  titleSize: readNumber(shortArchiveTitleSize),
  summarySize: readNumber(shortArchiveSummarySize),
  mainThumb: readValue(shortArchiveMainThumb),
  heading: readValue(shortArchiveHeading),
  headingSize: readNumber(shortArchiveHeadingSize),
  bodySize: readNumber(shortArchiveBodySize),
  detailVideo: readValue(shortArchiveVideo),
  thumbCorners: undefined,
  detailImages: [readValue(shortArchiveImage1), readValue(shortArchiveImage2)],
  status: shortArchiveStatus ? shortArchiveStatus.value : "published",
});

const openShortArchiveEditor = (item, sourceButton) => {
  if (!isAdmin() || !shortArchiveEditorReady()) return;
  if (item) {
    shortArchiveId.value = item.id;
    shortArchiveTitle.value = item.title || "";
    if (shortArchiveIsland) shortArchiveIsland.value = formatIslandCode(item.islandCode || "");
    if (shortArchiveTitleSize) shortArchiveTitleSize.value = item.titleSize || "";
    if (shortArchiveSummarySize) shortArchiveSummarySize.value = item.summarySize || "";
    if (shortArchiveMainThumb) shortArchiveMainThumb.value = item.mainThumb || "";
    if (shortArchiveHeading) shortArchiveHeading.value = item.heading || "";
    if (shortArchiveDetailIsland) shortArchiveDetailIsland.value = formatIslandCode(item.detailIslandCode || "");
    if (shortArchiveHeadingSize) shortArchiveHeadingSize.value = item.headingSize || "";
    if (shortArchiveBodySize) shortArchiveBodySize.value = item.bodySize || "";
    if (shortArchiveBody) shortArchiveBody.value = item.body || "";
    if (shortArchiveVideo) shortArchiveVideo.value = item.detailVideo || "";
    if (shortArchiveImage1) shortArchiveImage1.value = item.detailImages?.[0] || "";
    if (shortArchiveImage2) shortArchiveImage2.value = item.detailImages?.[1] || "";
    if (shortArchiveStatus) shortArchiveStatus.value = item.status || "published";
    shortArchiveSummary.value = item.summary || "";
    toggleShortArchiveDetailSection(true);
    toggleShortArchiveSaveButtons(true);
    cancelShortArchiveEdit?.classList.remove("is-hidden");
  } else {
    resetShortArchiveEditor();
    toggleShortArchiveDetailSection(false);
    toggleShortArchiveSaveButtons(false);
    cancelShortArchiveEdit?.classList.remove("is-hidden");
  }
  shortArchiveEditor.classList.remove("is-hidden");
  shortArchiveEditor.scrollIntoView({ behavior: "smooth", block: "start" });
  shortArchiveEditor.classList.add("flash-focus");
  window.setTimeout(() => {
    shortArchiveEditor.classList.remove("flash-focus");
  }, 900);
  if (shortsArchiveAdminList) {
    shortsArchiveAdminList
      .querySelectorAll(".short-card.is-active")
      .forEach((node) => node.classList.remove("is-active"));
  }
  if (sourceButton instanceof HTMLElement) {
    const card = sourceButton.closest(".short-card");
    if (card) card.classList.add("is-active");
  }
};

const openShortArchiveEditorById = (id, sourceButton) => {
  const item = getShortArchive().find((entry) => entry.id === id);
  if (!item) return;
  openShortArchiveEditor(item, sourceButton);
};

const closeShortArchiveEditor = () => {
  if (!shortArchiveEditor) return;
  shortArchiveEditor.classList.add("is-hidden");
  resetShortArchiveEditor();
  toggleShortArchiveDetailSection(false);
  toggleShortArchiveSaveButtons(false);
  cancelShortArchiveEdit?.classList.add("is-hidden");
};

const verseFieldsReady = () =>
  versePostForm &&
  versePostId &&
  versePostTitle &&
  versePostDemoVideo &&
  versePostPrice &&
  versePostPurchaseLabel &&
  versePostStatus &&
  versePostSummary;

const resetVerseEditor = () => {
  if (!verseFieldsReady()) return;
  versePostId.value = "";
  versePostTitle.value = "";
  versePostDemoVideo.value = "";
  versePostPrice.value = "";
  versePostPurchaseLabel.value = "";
  versePostStatus.value = "published";
  versePostSummary.value = "";
  enforceVerseHeaderInputsStyle();
};

const openVerseEditor = (item) => {
  if (!isAdmin() || !versePostEditor || !verseFieldsReady()) return;
  adminLoginSection?.classList.remove("is-hidden");
  if (item) {
    versePostId.value = item.id;
    versePostTitle.value = item.listTitle || item.title || "";
    versePostDemoVideo.value = item.listVideo || "";
    versePostPrice.value = item.listPrice || "";
    versePostPurchaseLabel.value = item.listPurchaseLabel || "";
    versePostStatus.value = item.status || "published";
    versePostSummary.value = item.listTitle2 || item.summary || "";
  } else {
    resetVerseEditor();
  }
  enforceVerseHeaderInputsStyle();
  versePostEditor.classList.remove("is-hidden");
  versePostEditor.scrollIntoView({ behavior: "smooth", block: "start" });
};

const closeVerseEditor = () => {
  if (!versePostEditor) return;
  versePostEditor.classList.add("is-hidden");
  resetVerseEditor();
  toggleAdminEditorsSection();
};

const resizeImageFile = (file, maxSize = 1200, quality = 0.85) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const ratio = Math.min(maxSize / img.width, maxSize / img.height, 1);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * ratio);
        canvas.height = Math.round(img.height * ratio);
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(reader.result);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL("image/jpeg", quality);
        resolve(dataUrl);
      };
      img.onerror = () => resolve(reader.result);
      img.src = String(reader.result || "");
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

const setupThumbDrop = (drop) => {
  const inputId = drop.dataset.input;
  if (!inputId) return;
  let targetInput = document.getElementById(inputId);
  if (!targetInput) {
    targetInput = document.createElement("input");
    targetInput.type = "hidden";
    targetInput.id = inputId;
    if (postForm) {
      postForm.appendChild(targetInput);
    } else {
      drop.parentElement?.appendChild(targetInput);
    }
    if (
      inputId === "postListVideoV4" ||
      inputId === "postListVideoV3" ||
      inputId === "postListVideoV2" ||
      inputId === "postListVideo"
    ) {
      postListVideo = targetInput;
    }
  }
  const preview = document.getElementById(`${inputId}Preview`);
  if (!preview) return;
  const acceptType = drop.dataset.accept || "image/";

  const fileInput = document.createElement("input");
  fileInput.type = "file";
  if (acceptType.startsWith("video/")) {
    fileInput.accept = "video/*,.mp4,.webm,.mov,.m4v,.avi";
  } else {
    fileInput.accept = "image/*,.jpg,.jpeg,.png,.webp,.gif,.bmp,.svg,.heic,.heif";
  }
  fileInput.className = "is-hidden";
  drop.appendChild(fileInput);

  const updatePreview = async (value) => {
    if (!value) {
      preview.removeAttribute("src");
      preview.classList.remove("is-visible");
      return;
    }
    if (preview.tagName === "VIDEO") {
      if (value.startsWith("idb:video:")) {
        const key = getIdbKey(value);
        const blob = await loadMediaBlob(key);
        if (!blob) return;
        preview.src = URL.createObjectURL(blob);
        preview.classList.add("is-visible");
        return;
      }
      preview.src = value;
      preview.classList.add("is-visible");
      return;
    }
    if (preview.tagName === "IMG") {
      await applyImageSource(preview, value);
      return;
    }
    preview.src = value;
    preview.classList.add("is-visible");
  };

  const handleFiles = async (files) => {
    const file = files && files[0];
    if (!file) return;
    if (acceptType && file.type && !file.type.startsWith(acceptType)) {
      alert("対応していないファイル形式です。");
      return;
    }
    try {
      if (acceptType.startsWith("video/")) {
        const id = await saveMediaBlob("video", file);
        targetInput.value = `idb:video:${id}`;
        await updatePreview(targetInput.value);
        return;
      }
      if (acceptType.startsWith("image/")) {
        const id = await saveMediaBlob("image", file);
        targetInput.value = `idb:image:${id}`;
        await updatePreview(targetInput.value);
        return;
      }
      const reader = new FileReader();
      const dataUrl = await new Promise((resolve, reject) => {
        reader.onload = () => resolve(String(reader.result || ""));
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      targetInput.value = dataUrl;
      await updatePreview(targetInput.value);
    } catch (error) {
      console.error("Failed to read file.", error);
      alert("ファイルの読み込みに失敗しました。");
    }
  };

  drop.addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", () => handleFiles(fileInput.files));

  drop.addEventListener("dragover", (event) => {
    event.preventDefault();
    drop.classList.add("is-active");
  });

  drop.addEventListener("dragleave", () => {
    drop.classList.remove("is-active");
  });

  drop.addEventListener("drop", (event) => {
    event.preventDefault();
    drop.classList.remove("is-active");
    handleFiles(event.dataTransfer.files);
  });

  targetInput.addEventListener("input", () => updatePreview(targetInput.value));
  updatePreview(targetInput.value.trim());
};

const showSaveToast = (message) => {
  const text = message || "保存しました ✓";
  let toast = document.getElementById("saveToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "saveToast";
    toast.className = "save-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.textContent = text;
  toast.classList.add("is-visible");
  clearTimeout(toast.dataset.timerId);
  const timerId = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2600);
  toast.dataset.timerId = String(timerId);
};

const articleConfigs = {
  uefn: {
    key: UEFN_KEY,
    list: uefnList,
    empty: uefnEmpty,
    pager: uefnPager,
  },
  verse: {
    key: VERSE_KEY,
    list: verseList,
    empty: verseEmpty,
    pager: versePager,
  },
  fortnite: {
    key: FORTNITE_KEY,
    list: fortniteList,
    empty: fortniteEmpty,
    pager: fortnitePager,
  },
};

const createTagElement = (tag) => {
  const span = document.createElement("span");
  span.className = "note-tag";
  span.textContent = tag;
  return span;
};

const updateHeroCounts = () => {
  syncHeroCountsFromStorage();
};

const renderNotes = () => {
  updateHeroCounts();
  if (!notesList) return;
  notesList.innerHTML = "";
  const posts = getPosts();
  const admin = isAdmin();
  const visiblePosts = admin
    ? posts
    : posts.filter((post) => post.status === "published");
  const sorted = [...visiblePosts].sort(
    (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
  );
  const totalPages = Math.max(1, Math.ceil(sorted.length / NOTES_PAGE_SIZE));
  if (articlePageState.notes > totalPages) {
    articlePageState.notes = totalPages;
  }
  const page = articlePageState.notes || 1;
  const start = (page - 1) * NOTES_PAGE_SIZE;
  const pageItems = sorted.slice(start, start + NOTES_PAGE_SIZE);

  notesEmpty?.classList.toggle("is-hidden", pageItems.length > 0);

  pageItems.forEach((post) => {
    const listTitle = post.listTitle || post.title || "";
    const listImages = Array.isArray(post.listImages)
      ? post.listImages.filter(Boolean)
      : [];
    const detailImages = Array.isArray(post.detailImages)
      ? post.detailImages.filter(Boolean)
      : Array.isArray(post.images)
      ? post.images.filter(Boolean)
      : [];
    const card = document.createElement("article");
    card.className = "card note-card";
    const accent = `hsl(${Math.floor(Math.random() * 360)}, 85%, 70%)`;
    card.style.setProperty("--note-accent", accent);
    const blockHue = Math.floor(Math.random() * 360);
    card.style.setProperty("--bullets-bg", `hsla(${blockHue}, 45%, 98%, 0.6)`);
    card.style.setProperty("--bullets-border", `hsla(${blockHue}, 45%, 70%, 0.35)`);

    const mediaImages = listImages.length > 0 ? listImages : detailImages;
    const pick = mediaImages.length > 0 ? mediaImages.slice(0, 6) : post.thumbUrl ? [post.thumbUrl] : [];
    const meta = document.createElement("div");
    meta.className = "note-meta";

    const date = document.createElement("span");
    date.className = "note-date";
    date.textContent = `更新: ${formatDate(post.updatedAt)}`;
    meta.appendChild(date);

    if (admin && post.status === "draft") {
      const status = document.createElement("span");
      status.className = "status-badge draft";
      status.textContent = "下書き";
      meta.appendChild(status);
    }

    if (post.tags) {
      const tags = document.createElement("div");
      tags.className = "note-tags";
      post.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean)
        .forEach((tag) => tags.appendChild(createTagElement(tag)));
      if (tags.childNodes.length > 0) meta.appendChild(tags);
    }

    const title = document.createElement("h3");
    title.textContent = listTitle;
    card.appendChild(title);
    if (item.listTitle2) {
      const sub = document.createElement("div");
      sub.className = "note-title-sub";
      sub.textContent = item.listTitle2;
      card.appendChild(sub);
    }

    if (post.listVideo) {
      if (post.listVideoHeading) {
        const heading = document.createElement("div");
        heading.className = "note-video-heading";
        heading.textContent = post.listVideoHeading;
        if (post.listVideoHeadingSize) {
          heading.style.fontSize = `${post.listVideoHeadingSize}px`;
        }
        card.appendChild(heading);
      }
      const video = document.createElement("video");
      video.className = "note-video";
      video.src = post.listVideo;
      video.controls = true;
      video.playsInline = true;
      card.appendChild(video);
    }

    if (pick.length > 0) {
      const media = document.createElement("div");
      media.className = "note-media";
      if (pick.length === 1) {
        media.classList.add("single");
      } else if (pick.length === 2) {
        media.classList.add("double");
      } else if (pick.length <= 4) {
        media.classList.add("quad");
      } else {
        media.classList.add("hex");
      }
      pick.forEach((url) => {
        const img = document.createElement("img");
        img.className = "note-thumb";
        img.alt = listTitle;
        applyImageSource(img, url);
        media.appendChild(img);
      });
      card.appendChild(media);
    }

    if (post.listSubheading || (Array.isArray(post.listBullets) && post.listBullets.length > 0)) {
      const block = document.createElement("div");
      block.className = "bullets-block";
      if (post.listSubheading) {
        const sub = document.createElement("div");
        sub.className = "note-subheading";
        sub.textContent = post.listSubheading;
        block.appendChild(sub);
      }
      if (Array.isArray(post.listBullets) && post.listBullets.length > 0) {
        const list = document.createElement("ul");
        list.className = "note-bullets";
        post.listBullets.slice(0, 8).forEach((text) => {
          const li = document.createElement("li");
          li.textContent = text;
          list.appendChild(li);
        });
        block.appendChild(list);
      }
      card.appendChild(block);
    }

    card.appendChild(meta);

    const actions = document.createElement("div");
    actions.className = "note-actions";

    if (admin) {
      const edit = document.createElement("button");
      edit.className = "ghost";
      edit.type = "button";
      edit.dataset.action = "edit";
      edit.dataset.id = post.id;
      edit.textContent = "編集";
      actions.appendChild(edit);

      const remove = document.createElement("button");
      remove.className = "ghost";
      remove.type = "button";
      remove.dataset.action = "delete";
      remove.dataset.id = post.id;
      remove.textContent = "削除";
      actions.appendChild(remove);
    }

    if (actions.childNodes.length > 0) {
      card.appendChild(actions);
    }

    notesList.appendChild(card);
  });

  if (notesPager) {
    notesPager.innerHTML = "";
    if (totalPages > 1) {
      for (let i = 1; i <= totalPages; i += 1) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.dataset.section = "notes";
        btn.dataset.page = i.toString();
        btn.textContent = i;
        if (i === page) btn.classList.add("is-active");
        notesPager.appendChild(btn);
      }
    }
  }
};

const renderUefnNewAdminList = () => {
  if (!uefnNewList || !uefnNewEmpty || !uefnNewPager) return;
  const admin = isAdmin();
  const items = getUefnNewItems();
  const totalPages = Math.max(1, Math.ceil(items.length / NOTES_PAGE_SIZE));
  if (articlePageState.uefnNewAdmin > totalPages) {
    articlePageState.uefnNewAdmin = totalPages;
  }
  const page = articlePageState.uefnNewAdmin || 1;
  const start = (page - 1) * NOTES_PAGE_SIZE;
  const pageItems = items.slice(start, start + NOTES_PAGE_SIZE);
  uefnNewList.innerHTML = "";
  pageItems.forEach((post) => {
    const card = document.createElement("article");
    card.className = "card note-card";

    const badge = document.createElement("div");
    badge.className = "note-index-badge";
    badge.textContent = formatIndexBadge(getUefnNewNumberById(post.id));
    card.appendChild(badge);

    const title = document.createElement("h3");
    title.textContent = post.listTitle || post.title || "";
    card.appendChild(title);
    if (post.listTitle2) {
      const sub = document.createElement("div");
      sub.className = "note-title-sub";
      sub.textContent = post.listTitle2;
      if (post.listTitle2Size) {
        sub.style.fontSize = `${post.listTitle2Size}px`;
      }
      card.appendChild(sub);
    }

    const date = document.createElement("span");
    date.className = "note-date admin-only-date";
    date.textContent = `更新: ${formatDate(post.updatedAt)}`;
    const hue = Math.floor(Math.random() * 360);
    date.style.color = `hsl(${hue}, 85%, 70%)`;
    date.style.textShadow = `0 0 10px hsla(${hue}, 85%, 70%, 0.6)`;
    card.appendChild(date);

    const paidReady = hasPaidContent(post);
    const paidStatus = document.createElement("div");
    paidStatus.className = "note-paid-status";
    paidStatus.textContent = paidReady ? "有料ページ: 作成済み" : "有料ページ: 未作成";
    card.appendChild(paidStatus);

    if (post.listVideoHeading) {
      const heading = document.createElement("div");
      heading.className = "note-video-heading";
      heading.textContent = post.listVideoHeading;
      // heading size is not configurable now
      card.appendChild(heading);
    }

    if (post.listVideo) {
      const video = document.createElement("video");
      video.className = "note-video";
      applyVideoSource(video, post.listVideo);
      video.controls = true;
      video.playsInline = true;
      card.appendChild(video);
    }

    const actions = document.createElement("div");
    actions.className = "note-actions";

    const edit = document.createElement("button");
    edit.className = "ghost";
    edit.type = "button";
    edit.dataset.action = "edit";
    edit.dataset.id = post.id;
    edit.textContent = "編集";
    if (!admin) {
      edit.disabled = true;
      edit.classList.add("is-disabled");
    }
    actions.appendChild(edit);

    const remove = document.createElement("button");
    remove.className = "ghost";
    remove.type = "button";
    remove.dataset.action = "delete";
    remove.dataset.id = post.id;
    remove.textContent = "削除";
    if (!admin) {
      remove.disabled = true;
      remove.classList.add("is-disabled");
    }
    actions.appendChild(remove);

    card.appendChild(actions);

    const paidActions = document.createElement("div");
    paidActions.className = "note-actions note-actions-stack";

    if (!hasPaidContent(post)) {
      const paidManage = document.createElement("button");
      paidManage.className = "ghost";
      paidManage.type = "button";
      paidManage.dataset.action = "paid-create";
      paidManage.dataset.id = post.id;
      paidManage.textContent = "有料記事を作成";
      if (!admin) {
        paidManage.disabled = true;
        paidManage.classList.add("is-disabled");
      }
      paidActions.appendChild(paidManage);
    }

    if (paidActions.childElementCount > 0) {
      card.appendChild(paidActions);
    }
    uefnNewList.appendChild(card);
  });

  uefnNewEmpty.classList.toggle("is-hidden", items.length > 0);
  uefnNewPager.innerHTML = "";
  if (totalPages > 1 || items.length > 0) {
    for (let i = 1; i <= totalPages; i += 1) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.section = "uefnNewAdmin";
      btn.dataset.page = i.toString();
      btn.textContent = i;
      if (i === page) btn.classList.add("is-active");
      uefnNewPager.appendChild(btn);
    }
  }
};

const renderUefnPaidAdminList = () => {
  if (!uefnPaidList || !uefnPaidEmpty || !uefnPaidPager) return;
  const admin = isAdmin();
  const items = getUefnPaidItems();
  const totalPages = Math.max(1, Math.ceil(items.length / NOTES_PAGE_SIZE));
  if (articlePageState.uefnPaidAdmin > totalPages) {
    articlePageState.uefnPaidAdmin = totalPages;
  }
  const page = articlePageState.uefnPaidAdmin || 1;
  const start = (page - 1) * NOTES_PAGE_SIZE;
  const pageItems = items.slice(start, start + NOTES_PAGE_SIZE);
  uefnPaidList.innerHTML = "";
  pageItems.forEach((post, index) => {
    const card = document.createElement("article");
    card.className = "card note-card";

    const badge = document.createElement("div");
    badge.className = "note-index-badge";
    badge.textContent = formatIndexBadge(start + index + 1);
    card.appendChild(badge);

    const title = document.createElement("h3");
    title.textContent = post.listTitle || post.title || "";
    card.appendChild(title);

    const date = document.createElement("span");
    date.className = "note-date admin-only-date";
    date.textContent = `更新: ${formatDate(post.updatedAt)}`;
    const hue = Math.floor(Math.random() * 360);
    date.style.color = `hsl(${hue}, 85%, 70%)`;
    date.style.textShadow = `0 0 10px hsla(${hue}, 85%, 70%, 0.6)`;
    card.appendChild(date);

    const actions = document.createElement("div");
    actions.className = "note-actions";

    const edit = document.createElement("button");
    edit.className = "ghost";
    edit.type = "button";
    edit.dataset.action = "paid-edit";
    edit.dataset.id = post.id;
    edit.textContent = "有料記事を開く";
    if (!admin) {
      edit.disabled = true;
      edit.classList.add("is-disabled");
    }
    actions.appendChild(edit);

    const remove = document.createElement("button");
    remove.className = "ghost";
    remove.type = "button";
    remove.dataset.action = "paid-delete";
    remove.dataset.id = post.id;
    remove.textContent = "このページの有料記事を削除";
    if (!admin) {
      remove.disabled = true;
      remove.classList.add("is-disabled");
    }
    actions.appendChild(remove);

    card.appendChild(actions);
    uefnPaidList.appendChild(card);
  });

  uefnPaidEmpty.classList.toggle("is-hidden", items.length > 0);
  uefnPaidPager.innerHTML = "";
  if (totalPages > 1 || items.length > 0) {
    for (let i = 1; i <= totalPages; i += 1) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.section = "uefnPaidAdmin";
      btn.dataset.page = i.toString();
      btn.textContent = i;
      if (i === page) btn.classList.add("is-active");
      uefnPaidPager.appendChild(btn);
    }
  }
};

const renderVersePaidAdminList = () => {
  if (!versePaidList || !versePaidEmpty || !versePaidPager) return;
  const admin = isAdmin();
  const items = getVersePaidItems();
  const totalPages = Math.max(1, Math.ceil(items.length / NOTES_PAGE_SIZE));
  if (articlePageState.versePaidAdmin > totalPages) {
    articlePageState.versePaidAdmin = totalPages;
  }
  const page = articlePageState.versePaidAdmin || 1;
  const start = (page - 1) * NOTES_PAGE_SIZE;
  const pageItems = items.slice(start, start + NOTES_PAGE_SIZE);
  versePaidList.innerHTML = "";
  pageItems.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "card note-card";

    const badge = document.createElement("div");
    badge.className = "note-index-badge";
    badge.textContent = formatIndexBadge(start + index + 1);
    card.appendChild(badge);

    const title = document.createElement("h3");
    title.textContent = item.listTitle || item.title || "";
    card.appendChild(title);

    const date = document.createElement("span");
    date.className = "note-date admin-only-date";
    date.textContent = `更新: ${formatDate(item.updatedAt)}`;
    card.appendChild(date);

    const actions = document.createElement("div");
    actions.className = "note-actions";

    const edit = document.createElement("button");
    edit.className = "ghost";
    edit.type = "button";
    edit.dataset.action = "verse-paid-edit";
    edit.dataset.id = item.id;
    edit.textContent = "有料記事を開く";
    if (!admin) {
      edit.disabled = true;
      edit.classList.add("is-disabled");
    }
    actions.appendChild(edit);

    const remove = document.createElement("button");
    remove.className = "ghost";
    remove.type = "button";
    remove.dataset.action = "verse-paid-delete";
    remove.dataset.id = item.id;
    remove.textContent = "このページの有料記事を削除";
    if (!admin) {
      remove.disabled = true;
      remove.classList.add("is-disabled");
    }
    actions.appendChild(remove);

    card.appendChild(actions);
    versePaidList.appendChild(card);
  });

  versePaidEmpty.classList.toggle("is-hidden", items.length > 0);
  versePaidPager.innerHTML = "";
  if (totalPages > 1 || items.length > 0) {
    for (let i = 1; i <= totalPages; i += 1) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.section = "versePaidAdmin";
      btn.dataset.page = i.toString();
      btn.textContent = i;
      if (i === page) btn.classList.add("is-active");
      versePaidPager.appendChild(btn);
    }
  }
};

const buildArticleLink = (type, id) =>
  `article.html?type=${encodeURIComponent(type)}&id=${encodeURIComponent(id)}`;

const createCompactMissing = (text, className = "") => {
  const el = document.createElement("p");
  el.className = `note compact-missing ${className}`.trim();
  el.textContent = text;
  return el;
};

const getCompactPriceMeta = (rawPrice) => {
  const numeric = Number(rawPrice);
  if (Number.isFinite(numeric) && numeric >= 0) {
    const normalized = Math.trunc(numeric);
    const digits = String(normalized).length;
    return {
      text: `¥${normalized.toLocaleString("ja-JP")}`,
      isWide: digits >= 5,
    };
  }
  const raw = String(rawPrice || "").trim();
  const digits = raw.replace(/\D/g, "").length;
  return {
    text: raw ? `¥${raw}` : "¥0",
    isWide: digits >= 5,
  };
};


const getYouTubeId = (url) => {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) {
      return parsed.pathname.replace("/", "");
    }
    if (parsed.pathname.startsWith("/shorts/")) {
      return parsed.pathname.split("/")[2];
    }
    if (parsed.searchParams.get("v")) {
      return parsed.searchParams.get("v");
    }
  } catch (error) {
    return null;
  }
  return null;
};

const createMediaElement = (short) => {
  const media = document.createElement("div");
  media.className = "featured-media";
  if (!short || !short.videoUrl) {
    media.classList.add("placeholder");
    media.textContent = "最新ショート動画を準備中";
    return media;
  }

  const youtubeId = getYouTubeId(short.videoUrl);
  if (youtubeId) {
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube.com/embed/${youtubeId}`;
    iframe.title = short.title || "Game Short";
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;
    media.appendChild(iframe);
    return media;
  }

  if (short.videoUrl.startsWith("idb:video:")) {
    const video = document.createElement("video");
    video.controls = true;
    video.playsInline = true;
    video.loop = true;
    const key = getIdbKey(short.videoUrl);
    loadMediaBlob(key).then((blob) => {
      if (!blob) return;
      video.src = URL.createObjectURL(blob);
    });
    media.appendChild(video);
    return media;
  }

  if (short.videoUrl.endsWith(".mp4")) {
    const video = document.createElement("video");
    video.src = short.videoUrl;
    video.controls = true;
    video.playsInline = true;
    video.loop = true;
    media.appendChild(video);
    return media;
  }

  const fallback = document.createElement("div");
  fallback.className = "featured-media placeholder";
  fallback.textContent = "動画URLの形式に対応していません";
  return fallback;
};

const applyVideoSource = async (video, value) => {
  if (!video || !value) return;
  if (value.startsWith("idb:video:")) {
    const key = getIdbKey(value);
    const blob = await loadMediaBlob(key);
    if (!blob) return;
    video.src = URL.createObjectURL(blob);
    return;
  }
  video.src = value;
};

const renderShortsIndex = () => {
  if (!shortsFeatured) return;
  const featured = getShort();
  shortsFeatured.innerHTML = "";
  const cornerViews = [
    { el: shortThumbTLView, url: featured?.thumbCorners?.tl },
    { el: shortThumbTRView, url: featured?.thumbCorners?.tr },
    { el: shortThumbBRView, url: featured?.thumbCorners?.br },
    { el: shortThumbBLView, url: featured?.thumbCorners?.bl },
  ];
  cornerViews.forEach(({ el, url }) => {
    if (!el) return;
    applyImageSource(el, url);
  });
  if (shortMainThumbView) {
    applyImageSource(shortMainThumbView, featured?.mainThumb || "");
  }
  if (featured && featured.status === "published") {
    const media = createMediaElement(featured);
    if (media) shortsFeatured.appendChild(media);
    if (shortsInfo) {
      shortsInfo.innerHTML = "";
      const textFrame = document.createElement("div");
      textFrame.className = "shorts-text-frame";
      const title = document.createElement("h3");
      const rawTitle = featured.title || "";
      const isClubTitle =
        rawTitle.includes("あなた") && rawTitle.includes("悪者") && rawTitle.includes("クラブ編");
      let displayTitle = rawTitle;
      if (isClubTitle) {
        displayTitle = displayTitle.replace(
          /あなた\s*[Vv][Ss]?\s*悪者\s*[〜~\- ]*（?クラブ編）?/g,
          "あなた vs 悪者（クラブ編）〜Club Edition〜"
        );
        displayTitle = displayTitle.replace(/You\s*vs\.?\s*The[^\n]*/gi, "").trim();
      }
      const lines = displayTitle
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean);
      const normalizedLines = [];
      let hasClubEditionLine = false;
      lines.forEach((line) => {
        if (/^you\s*vs\.?/i.test(line)) return;
        if (/club\s*edition/i.test(line)) {
          if (hasClubEditionLine) return;
          hasClubEditionLine = true;
          normalizedLines.push("〜Club Edition〜");
          return;
        }
        normalizedLines.push(line);
      });
      if (isClubTitle) {
        title.textContent = "";
        const main = document.createElement("span");
        main.className = "shorts-title-line shorts-title-line-nowrap";
        main.textContent = "あなた vs 悪者（クラブ編）";
        const sub = document.createElement("span");
        sub.className = "shorts-title-line";
        sub.textContent = "〜Club Edition〜";
        title.appendChild(main);
        title.appendChild(document.createElement("br"));
        title.appendChild(sub);
      } else if (normalizedLines.length > 1) {
        title.textContent = "";
        normalizedLines.forEach((line, idx) => {
          const span = document.createElement("span");
          span.className = "shorts-title-line";
          if (idx === 0 && line.includes("あなた") && line.includes("悪者")) {
            span.classList.add("shorts-title-line-nowrap");
          }
          span.textContent = line;
          title.appendChild(span);
          if (idx < normalizedLines.length - 1) {
            title.appendChild(document.createElement("br"));
          }
        });
      } else {
        title.textContent = normalizedLines[0] || displayTitle;
      }
      const isPcViewport = window.matchMedia("(min-width: 1200px)").matches;
      if (featured.titleSize && isPcViewport) {
        title.style.setProperty("font-size", `${featured.titleSize}px`, "important");
      }
      textFrame.appendChild(title);
      const summary = document.createElement("p");
      summary.className = "note";
      const noWrapLead = "ある平和な一日。";
      const summaryText = featured.summary || "";
      if (summaryText.includes(noWrapLead)) {
        const leadIndex = summaryText.indexOf(noWrapLead);
        const beforeLead = summaryText.slice(0, leadIndex);
        const afterLead = summaryText.slice(leadIndex + noWrapLead.length);
        if (beforeLead) summary.appendChild(document.createTextNode(beforeLead));
        const leadSpan = document.createElement("span");
        leadSpan.className = "summary-nowrap";
        leadSpan.textContent = noWrapLead;
        summary.appendChild(leadSpan);
        if (afterLead) summary.appendChild(document.createTextNode(afterLead));
      } else {
        summary.textContent = summaryText;
      }
      if (featured.summarySize && isPcViewport) {
        summary.style.setProperty("font-size", `${featured.summarySize}px`, "important");
      }
      textFrame.appendChild(summary);
      shortsInfo.appendChild(textFrame);
    }
    if (shortsExtras) {
      shortsExtras.innerHTML = "";
      if (featured.islandCode) {
        const code = document.createElement("p");
        code.className = "shorts-island";
        const label = document.createElement("span");
        label.className = "shorts-island-label";
        label.textContent = "島コード：";
        const digits = document.createElement("span");
        digits.className = "shorts-island-code";
        digits.textContent = formatIslandCode(featured.islandCode);
        code.appendChild(label);
        code.appendChild(digits);
        shortsExtras.appendChild(code);
      }
    }
  } else {
    const placeholder = document.createElement("div");
    placeholder.className = "featured-media placeholder";
    placeholder.textContent = "最新ショート動画を準備中";
    shortsFeatured.appendChild(placeholder);
    if (shortsInfo) {
      shortsInfo.innerHTML = "";
      const textFrame = document.createElement("div");
      textFrame.className = "shorts-text-frame";
      const title = document.createElement("h3");
      title.textContent = "公開前のタイトル";
      textFrame.appendChild(title);
      const summary = document.createElement("p");
      summary.className = "note";
      summary.textContent = "管理者ページから動画と情報を更新できます。";
      textFrame.appendChild(summary);
      shortsInfo.appendChild(textFrame);
    }
    if (shortsExtras) {
      shortsExtras.innerHTML = "";
    }
  }
};

const renderShortsAdmin = () => {
  if (!shortsAdminCurrent) return;
  const featured = getShort();
  shortsAdminCurrent.innerHTML = "";
  shortsAdminEmpty?.classList.toggle(
    "is-hidden",
    featured && featured.status === "published"
  );
  if (!newShortButton) return;
  newShortButton.textContent = featured ? "編集する" : "最新動画を挿入";
  deleteShortButton?.classList.toggle("is-hidden", !featured);

  const renderAdminCard = (short) => {
    const card = document.createElement("div");
    card.className = "short-card";
    const media = document.createElement("div");
    media.className = "short-thumb";
    const videoId = getYouTubeId(short.videoUrl);
    if (videoId) {
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube.com/embed/${videoId}`;
      iframe.title = short.title || "Short video";
      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      media.appendChild(iframe);
    } else if (short.videoUrl && short.videoUrl.startsWith("idb:video:")) {
      const video = document.createElement("video");
      video.controls = true;
      video.playsInline = true;
      const key = getIdbKey(short.videoUrl);
      loadMediaBlob(key).then((blob) => {
        if (!blob) return;
        video.src = URL.createObjectURL(blob);
      });
      media.appendChild(video);
    } else if (short.videoUrl && short.videoUrl.endsWith(".mp4")) {
      const video = document.createElement("video");
      video.src = short.videoUrl;
      video.controls = true;
      video.playsInline = true;
      media.appendChild(video);
    } else if (short.thumbUrl) {
      const img = document.createElement("img");
      applyImageSource(img, short.thumbUrl);
      img.alt = short.title;
      media.appendChild(img);
    } else {
      media.textContent = "No Video";
    }
    card.appendChild(media);

    const info = document.createElement("div");
    info.className = "short-info";
    const title = document.createElement("h4");
    title.textContent = short.title;
    info.appendChild(title);
    const meta = document.createElement("div");
    meta.className = "short-meta";
    const published = document.createElement("span");
    published.textContent = `公開: ${formatDate(short.createdAt)}`;
    const updated = document.createElement("span");
    updated.textContent = `更新: ${formatDate(short.updatedAt)}`;
    meta.appendChild(published);
    meta.appendChild(updated);
    info.appendChild(meta);

    card.appendChild(info);
    return card;
  };

  if (featured) {
    shortsAdminCurrent.appendChild(renderAdminCard(featured));
  }
};

const renderShortsMeta = () => {
  const meta = getShortsMeta();
  if (shortsTitle) {
    shortsTitle.textContent = meta?.title ?? "";
    shortsTitle.style.removeProperty("font-size");
    shortsTitle.style.removeProperty("line-height");
  }
  if (shortsDesc) {
    shortsDesc.textContent = meta?.desc ?? "";
  }
};

const renderShortArchiveIndex = () => {
  if (!shortsArchive || !shortsArchivePager || !shortsArchiveEmpty) return;
  const items = getShortArchive();
  const sorted = [...items].sort(
    (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
  );
  const totalPages = Math.max(1, Math.ceil(sorted.length / ARCHIVE_PAGE_SIZE));
  if (articlePageState.shortsArchive > totalPages) {
    articlePageState.shortsArchive = totalPages;
  }
  const page = articlePageState.shortsArchive || 1;
  const start = (page - 1) * ARCHIVE_PAGE_SIZE;
  const pageItems = sorted.slice(start, start + ARCHIVE_PAGE_SIZE);

  shortsArchive.innerHTML = "";
  pageItems.forEach((item) => {
    const card = document.createElement("a");
    card.className = "card short-card";
    card.href = buildArticleLink("game", item.id);
    const thumb = document.createElement("div");
    thumb.className = "short-thumb";
    const archiveThumb = item.mainThumb || item.thumbUrl;
    if (archiveThumb) {
      const img = document.createElement("img");
      applyImageSource(img, archiveThumb);
      img.alt = item.title;
      thumb.appendChild(img);
    } else {
      thumb.textContent = "No Image";
    }
    card.appendChild(thumb);

    const info = document.createElement("div");
    info.className = "short-info";
    const title = document.createElement("h4");
    title.textContent = item.title;
    if (item.titleSize) {
      title.style.fontSize = `${item.titleSize}px`;
    }
    info.appendChild(title);
    // summary is now shown on the click-through page, not in the index list
    if (item.islandCode) {
      const code = document.createElement("p");
      code.className = "shorts-island";
      const label = document.createElement("span");
      label.className = "shorts-island-label";
      label.textContent = "島コード：";
      const digits = document.createElement("span");
      digits.className = "shorts-island-code";
      digits.textContent = formatIslandCode(item.islandCode);
      code.appendChild(label);
      code.appendChild(digits);
      info.appendChild(code);
    }
    card.appendChild(info);
    shortsArchive.appendChild(card);
  });

  shortsArchiveEmpty.classList.toggle("is-hidden", pageItems.length > 0);
  shortsArchivePager.innerHTML = "";
  if (totalPages > 1) {
    for (let i = 1; i <= totalPages; i += 1) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.section = "shortsArchive";
      btn.dataset.page = i.toString();
      btn.textContent = i;
      if (i === page) btn.classList.add("is-active");
      shortsArchivePager.appendChild(btn);
    }
  }
};

const renderShortArchiveAdmin = () => {
  if (!shortsArchiveAdminList || !shortsArchiveAdminPager || !shortsArchiveAdminEmpty) {
    return;
  }
  const items = getShortArchive().sort(
    (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
  );
  const totalPages = Math.max(1, Math.ceil(items.length / ARCHIVE_PAGE_SIZE));
  if (articlePageState.shortsArchiveAdmin > totalPages) {
    articlePageState.shortsArchiveAdmin = totalPages;
  }
  const page = articlePageState.shortsArchiveAdmin || 1;
  const start = (page - 1) * ARCHIVE_PAGE_SIZE;
  const pageItems = items.slice(start, start + ARCHIVE_PAGE_SIZE);

  shortsArchiveAdminList.innerHTML = "";
  pageItems.forEach((item) => {
    const card = document.createElement("div");
    card.className = "short-card";
    const thumb = document.createElement("div");
    thumb.className = "short-thumb";
    const archiveThumb = item.mainThumb || item.thumbUrl;
    if (archiveThumb) {
      const img = document.createElement("img");
      applyImageSource(img, archiveThumb);
      img.alt = item.title;
      thumb.appendChild(img);
    } else {
      thumb.textContent = "No Image";
    }
    card.appendChild(thumb);

    const info = document.createElement("div");
    info.className = "short-info";
    const title = document.createElement("h4");
    title.textContent = item.title;
    if (item.titleSize) {
      title.style.fontSize = `${item.titleSize}px`;
    }
    info.appendChild(title);
    const meta = document.createElement("div");
    meta.className = "short-meta";
    const published = document.createElement("span");
    published.textContent = `公開: ${formatDate(item.createdAt)}`;
    const updated = document.createElement("span");
    updated.textContent = `更新: ${formatDate(item.updatedAt)}`;
    meta.appendChild(published);
    meta.appendChild(updated);
    info.appendChild(meta);
    const actions = document.createElement("div");
    actions.className = "note-actions";
    const edit = document.createElement("button");
    edit.className = "ghost";
    edit.type = "button";
    edit.dataset.action = "short-archive-edit";
    edit.dataset.id = item.id;
    edit.textContent = "編集";
    edit.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (!isAdmin()) return;
      openShortArchiveEditorById(item.id, edit);
    });
    actions.appendChild(edit);
    const remove = document.createElement("button");
    remove.className = "ghost";
    remove.type = "button";
    remove.dataset.action = "short-archive-delete";
    remove.dataset.id = item.id;
    remove.textContent = "削除";
    remove.addEventListener("click", () => {
      if (!isAdmin()) return;
      if (!confirm("このショート動画を削除しますか？")) return;
      const updated = getShortArchive().filter((entry) => entry.id !== item.id);
      saveShortArchive(updated);
      renderShortArchiveAdmin();
      renderShortArchiveIndex();
    });
    actions.appendChild(remove);
    info.appendChild(actions);
    card.appendChild(info);
    shortsArchiveAdminList.appendChild(card);
  });

  shortsArchiveAdminEmpty.classList.toggle("is-hidden", pageItems.length > 0);
  shortsArchiveAdminPager.innerHTML = "";
  if (totalPages > 1) {
    for (let i = 1; i <= totalPages; i += 1) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.section = "shortsArchiveAdmin";
      btn.dataset.page = i.toString();
      btn.textContent = i;
      if (i === page) btn.classList.add("is-active");
      shortsArchiveAdminPager.appendChild(btn);
    }
  }
};

const buildArticleCard = (item) => {
  const card = document.createElement("article");
  card.className = "card article-card";

  const title = document.createElement("h3");
  title.textContent = item.title;
  card.appendChild(title);

  const summary = document.createElement("p");
  summary.className = "note";
  summary.textContent = item.summary;
  card.appendChild(summary);

  const meta = document.createElement("div");
  meta.className = "article-meta";
  const date = document.createElement("span");
  date.textContent = `更新: ${formatDate(item.updatedAt)}`;
  meta.appendChild(date);
  card.appendChild(meta);

  if (item.tags) {
    const tags = document.createElement("div");
    tags.className = "note-tags";
    item.tags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean)
      .forEach((tag) => tags.appendChild(createTagElement(tag)));
    if (tags.childNodes.length > 0) card.appendChild(tags);
  }

  if (item.link) {
    const link = document.createElement("a");
    link.className = "ghost";
    link.href = item.link;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "記事を開く";
    card.appendChild(link);
  }

  return card;
};

const renderArticles = (sectionKey) => {
  const config = articleConfigs[sectionKey];
  if (!config?.list || !config?.pager || !config?.empty) return;

  const items = getArticles(config.key).filter(
    (item) => item.status === "published"
  );
  const totalPages = Math.max(1, Math.ceil(items.length / ARTICLE_PAGE_SIZE));
  if (articlePageState[sectionKey] > totalPages) {
    articlePageState[sectionKey] = totalPages;
  }
  const page = articlePageState[sectionKey] || 1;
  const start = (page - 1) * ARTICLE_PAGE_SIZE;
  const visible = items
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(start, start + ARTICLE_PAGE_SIZE);

  config.list.innerHTML = "";
  visible.forEach((item) => config.list.appendChild(buildArticleCard(item)));
  config.empty.classList.toggle("is-hidden", visible.length > 0);

  config.pager.innerHTML = "";
  if (totalPages > 1) {
    for (let i = 1; i <= totalPages; i += 1) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.section = sectionKey;
      btn.dataset.page = i.toString();
      btn.textContent = i;
      if (i === page) btn.classList.add("is-active");
      config.pager.appendChild(btn);
    }
  }
};

const renderUefnCompact = () => {
  if (!uefnCompactList || !uefnCompactPager || !uefnCompactEmpty) return;
  const items = getUefnNewItems().filter((item) => item.status === "published");
  const totalPages = Math.max(1, Math.ceil(items.length / UEFN_COMPACT_PAGE_SIZE));
  if (articlePageState.uefnCompact > totalPages) {
    articlePageState.uefnCompact = totalPages;
  }
  const page = articlePageState.uefnCompact || 1;
  const start = (page - 1) * UEFN_COMPACT_PAGE_SIZE;
  const visible = items
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(start, start + UEFN_COMPACT_PAGE_SIZE);

  uefnCompactList.innerHTML = "";
  visible.forEach((item) => {
    const link = document.createElement("a");
    link.className = "card compact-card";
    link.href = buildArticleLink("uefn", item.id);

    const title = document.createElement("h3");
    title.textContent = item.listTitle || item.title || "";
    link.appendChild(title);

    if (item.listVideo) {
      const video = document.createElement("video");
      video.className = "compact-video";
      applyVideoSource(video, item.listVideo);
      video.controls = true;
      video.playsInline = true;
      link.appendChild(video);
    } else {
      link.appendChild(
        createCompactMissing("動画はありません。", "compact-missing-video compact-missing--video")
      );
    }

    if (item.listTitle2) {
      const content = document.createElement("p");
      content.className = "note";
      content.textContent = item.listTitle2;
      link.appendChild(content);
    } else {
      link.appendChild(
        createCompactMissing("内容はありません。", "compact-missing--summary")
      );
    }

    if (item.listPrice) {
      const price = document.createElement("div");
      const meta = getCompactPriceMeta(item.listPrice);
      price.className = `compact-price${meta.isWide ? " compact-price--wide" : ""}`;
      price.textContent = meta.text;
      link.appendChild(price);
    } else {
      link.appendChild(
        createCompactMissing("料金はありません。", "compact-missing--price")
      );
    }


    const buy = document.createElement("button");
    buy.className = "cta demo-purchase";
    buy.type = "button";
    buy.dataset.purchase = "uefn";
    buy.dataset.id = item.id;
    buy.dataset.target = buildArticleLink("uefn", item.id);
    const hue = Math.floor(Math.random() * 360);
    buy.style.background = `linear-gradient(135deg, hsl(${hue}, 90%, 55%), hsl(${(hue + 60) % 360}, 90%, 60%))`;
    buy.style.boxShadow = `0 16px 32px hsla(${hue}, 90%, 55%, 0.35)`;
    buy.textContent = item.listPurchaseLabel || "購入する";
    link.appendChild(buy);
    if (isAdmin()) {
      const remove = document.createElement("button");
      remove.className = "ghost compact-delete";
      remove.type = "button";
      remove.dataset.action = "delete";
      remove.dataset.id = item.id;
      remove.textContent = "削除";
      link.appendChild(remove);
    }
    uefnCompactList.appendChild(link);
  });
  uefnCompactEmpty.classList.toggle("is-hidden", visible.length > 0);

  uefnCompactPager.innerHTML = "";
  if (totalPages > 1) {
    for (let i = 1; i <= totalPages; i += 1) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.section = "uefnCompact";
      btn.dataset.page = i.toString();
      btn.textContent = i;
      if (i === page) btn.classList.add("is-active");
      uefnCompactPager.appendChild(btn);
    }
  }
};

const renderUefnNewIndex = () => {
  if (!uefnNewIndexList || !uefnNewIndexEmpty || !uefnNewIndexPager) return;
  const items = getPosts().filter(
    (item) => item.status === "published" && item.createdViaNew === true
  );
  const sortOrder = articlePageState.uefnNewIndexSort || "new";
  items.sort((a, b) => {
    const diff = new Date(b.updatedAt) - new Date(a.updatedAt);
    return sortOrder === "old" ? -diff : diff;
  });
  const totalPages = Math.max(1, Math.ceil(items.length / UEFN_COMPACT_PAGE_SIZE));
  if (articlePageState.uefnNewIndex > totalPages) {
    articlePageState.uefnNewIndex = totalPages;
  }
  const page = articlePageState.uefnNewIndex || 1;
  const start = (page - 1) * UEFN_COMPACT_PAGE_SIZE;
  const pageItems = items.slice(start, start + UEFN_COMPACT_PAGE_SIZE);
  uefnNewIndexList.innerHTML = "";
  pageItems.forEach((item) => {
    const card = document.createElement("div");
    card.className = "card compact-card";
    const title = document.createElement("h3");
    title.textContent = item.listTitle || item.title || "";
    card.appendChild(title);

    if (item.listVideo) {
      const video = document.createElement("video");
      video.className = "compact-video";
      applyVideoSource(video, item.listVideo);
      video.controls = true;
      video.playsInline = true;
      card.appendChild(video);
    } else {
      card.appendChild(
        createCompactMissing("動画はありません。", "compact-missing-video compact-missing--video")
      );
    }

    if (item.listTitle2) {
      const content = document.createElement("p");
      content.className = "note";
      content.textContent = item.listTitle2;
      card.appendChild(content);
    } else {
      card.appendChild(
        createCompactMissing("内容はありません。", "compact-missing--summary")
      );
    }

    if (item.listPrice) {
      const price = document.createElement("div");
      const meta = getCompactPriceMeta(item.listPrice);
      price.className = `compact-price${meta.isWide ? " compact-price--wide" : ""}`;
      price.textContent = meta.text;
      card.appendChild(price);
    } else {
      card.appendChild(
        createCompactMissing("料金はありません。", "compact-missing--price")
      );
    }

    const buy = document.createElement("button");
    buy.className = "cta demo-purchase";
    buy.type = "button";
    buy.dataset.purchase = "uefn";
    buy.dataset.id = item.id;
    buy.dataset.target = buildArticleLink("uefn", item.id);
    const hue = Math.floor(Math.random() * 360);
    buy.style.background = `linear-gradient(135deg, hsl(${hue}, 90%, 55%), hsl(${(hue + 60) % 360}, 90%, 60%))`;
    buy.style.boxShadow = `0 16px 32px hsla(${hue}, 90%, 55%, 0.35)`;
    buy.textContent = item.listPurchaseLabel || "購入する";
    card.appendChild(buy);

    if (item.updatedAt) {
      const date = document.createElement("div");
      date.className = "note-date index-date";
      date.textContent = `最新更新日: ${formatDate(item.updatedAt)}`;
      card.appendChild(date);
    }
    uefnNewIndexList.appendChild(card);
  });
  uefnNewIndexEmpty.classList.toggle("is-hidden", items.length > 0);
  uefnNewIndexPager.innerHTML = "";
  if (totalPages > 1) {
    for (let i = 1; i <= totalPages; i += 1) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.section = "uefnNewIndex";
      btn.dataset.page = i.toString();
      btn.textContent = i;
      if (i === page) btn.classList.add("is-active");
      uefnNewIndexPager.appendChild(btn);
    }
  }
};

const updateUefnSortButtons = () => {
  if (!uefnSortNew || !uefnSortOld) return;
  const order = articlePageState.uefnNewIndexSort || "new";
  uefnSortNew.classList.toggle("is-active", order === "new");
  uefnSortOld.classList.toggle("is-active", order === "old");
};

const renderVerseCompact = () => {
  if (!verseCompactList || !verseCompactPager || !verseCompactEmpty) return;
  const items = getArticles(VERSE_KEY).filter(
    (item) => item.status === "published"
  );
  const totalPages = Math.max(1, Math.ceil(items.length / UEFN_COMPACT_PAGE_SIZE));
  if (articlePageState.verseCompact > totalPages) {
    articlePageState.verseCompact = totalPages;
  }
  const page = articlePageState.verseCompact || 1;
  const start = (page - 1) * UEFN_COMPACT_PAGE_SIZE;
  const visible = items
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(start, start + UEFN_COMPACT_PAGE_SIZE);

  verseCompactList.innerHTML = "";
  visible.forEach((item) => {
    const link = document.createElement("div");
    link.className = "card compact-card";

    const title = document.createElement("h3");
    title.textContent = item.listTitle || item.title || "";
    link.appendChild(title);

    if (item.listVideo) {
      const video = document.createElement("video");
      video.className = "compact-video";
      applyVideoSource(video, item.listVideo);
      video.controls = true;
      video.playsInline = true;
      link.appendChild(video);
    } else {
      link.appendChild(
        createCompactMissing("動画はありません。", "compact-missing-video compact-missing--video")
      );
    }

    if (item.listTitle2) {
      const summary = document.createElement("p");
      summary.className = "note";
      summary.textContent = item.listTitle2;
      link.appendChild(summary);
    } else {
      link.appendChild(
        createCompactMissing("内容はありません。", "compact-missing--summary")
      );
    }

    if (item.listPrice) {
      const price = document.createElement("div");
      const meta = getCompactPriceMeta(item.listPrice);
      price.className = `compact-price${meta.isWide ? " compact-price--wide" : ""}`;
      price.textContent = meta.text;
      link.appendChild(price);
    } else {
      link.appendChild(
        createCompactMissing("料金はありません。", "compact-missing--price")
      );
    }

    const buy = document.createElement("button");
    buy.className = "cta demo-purchase";
    buy.type = "button";
    buy.dataset.purchase = "verse";
    buy.dataset.id = item.id;
    buy.dataset.target = buildArticleLink("verse", item.id);
    const hue = Math.floor(Math.random() * 360);
    buy.style.background = `linear-gradient(135deg, hsl(${hue}, 90%, 55%), hsl(${(hue + 60) % 360}, 90%, 60%))`;
    buy.style.boxShadow = `0 16px 32px hsla(${hue}, 90%, 55%, 0.35)`;
    buy.textContent = item.listPurchaseLabel || "購入する";
    link.appendChild(buy);

    if (item.updatedAt) {
      const date = document.createElement("div");
      date.className = "note-date index-date";
      date.textContent = `最新更新日: ${formatDate(item.updatedAt)}`;
      link.appendChild(date);
    }

    if (isAdmin()) {
      const remove = document.createElement("button");
      remove.className = "ghost compact-delete";
      remove.type = "button";
      remove.dataset.action = "verse-delete";
      remove.dataset.id = item.id;
      remove.textContent = "削除";
      link.appendChild(remove);
    }
    verseCompactList.appendChild(link);
  });
  verseCompactEmpty.classList.toggle("is-hidden", visible.length > 0);

  verseCompactPager.innerHTML = "";
  if (totalPages > 1) {
    for (let i = 1; i <= totalPages; i += 1) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.section = "verseCompact";
      btn.dataset.page = i.toString();
      btn.textContent = i;
      if (i === page) btn.classList.add("is-active");
      verseCompactPager.appendChild(btn);
    }
  }
};

const renderVerseNotes = () => {
  updateHeroCounts();
  if (!verseNotesList || !verseNotesPager || !verseNotesEmpty) return;
  const admin = isAdmin();
  const items = getVerseItems();
  const totalPages = Math.max(1, Math.ceil(items.length / NOTES_PAGE_SIZE));
  if (articlePageState.verseNotes > totalPages) {
    articlePageState.verseNotes = totalPages;
  }
  const page = articlePageState.verseNotes || 1;
  const start = (page - 1) * NOTES_PAGE_SIZE;
  const pageItems = items.slice(start, start + NOTES_PAGE_SIZE);

  verseNotesList.innerHTML = "";
  pageItems.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card note-card";

    const badge = document.createElement("div");
    badge.className = "note-index-badge";
    badge.textContent = formatIndexBadge(getVerseNumberById(item.id));
    card.appendChild(badge);

    const title = document.createElement("h3");
    title.textContent = item.listTitle || item.title || "";
    card.appendChild(title);

    if (item.listTitle2) {
      const sub = document.createElement("div");
      sub.className = "note-title-sub";
      sub.textContent = item.listTitle2;
      card.appendChild(sub);
    }

    if (item.listVideo) {
      const video = document.createElement("video");
      video.className = "note-video";
      applyVideoSource(video, item.listVideo);
      video.controls = true;
      video.playsInline = true;
      card.appendChild(video);
    }

    const date = document.createElement("span");
    date.className = "note-date admin-only-date";
    date.textContent = `更新: ${formatDate(item.updatedAt)}`;
    const hue = Math.floor(Math.random() * 360);
    date.style.color = `hsl(${hue}, 85%, 70%)`;
    date.style.textShadow = `0 0 10px hsla(${hue}, 85%, 70%, 0.6)`;
    card.appendChild(date);

    const paidReady = hasPaidContent(item);
    const paidStatus = document.createElement("div");
    paidStatus.className = "note-paid-status";
    paidStatus.textContent = paidReady ? "有料ページ: 作成済み" : "有料ページ: 未作成";
    card.appendChild(paidStatus);

    const actions = document.createElement("div");
    actions.className = "note-actions";
    const edit = document.createElement("button");
    edit.className = "ghost";
    edit.type = "button";
    edit.dataset.action = "verse-edit";
    edit.dataset.id = item.id;
    edit.textContent = "編集";
    if (!admin) {
      edit.disabled = true;
      edit.classList.add("is-disabled");
    }
    actions.appendChild(edit);

    const remove = document.createElement("button");
    remove.className = "ghost";
    remove.type = "button";
    remove.dataset.action = "verse-delete";
    remove.dataset.id = item.id;
    remove.textContent = "削除";
    if (!admin) {
      remove.disabled = true;
      remove.classList.add("is-disabled");
    }
    actions.appendChild(remove);
    card.appendChild(actions);

    if (!hasPaidContent(item)) {
      const paidActions = document.createElement("div");
      paidActions.className = "note-actions note-actions-stack";

      const paidCreate = document.createElement("button");
      paidCreate.className = "ghost";
      paidCreate.type = "button";
      paidCreate.dataset.action = "verse-paid-create";
      paidCreate.dataset.id = item.id;
      paidCreate.textContent = "有料記事を作成";
      paidCreate.disabled = false;
      paidCreate.classList.remove("is-disabled");
      paidCreate.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        if (!isAdmin()) {
          alert("編集・削除するには管理者ログインが必要です。");
          adminLoginSection?.classList.remove("is-hidden");
          adminLoginSection?.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
        openPaidEditor(item, "verse", { reset: true });
      });
      paidActions.appendChild(paidCreate);

      card.appendChild(paidActions);
    }

    verseNotesList.appendChild(card);
  });

  verseNotesEmpty.classList.toggle("is-hidden", items.length > 0);
  verseNotesPager.innerHTML = "";
  if (totalPages > 1 || items.length > 0) {
    for (let i = 1; i <= totalPages; i += 1) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.section = "verseNotes";
      btn.dataset.page = i.toString();
      btn.textContent = i;
      if (i === page) btn.classList.add("is-active");
      verseNotesPager.appendChild(btn);
    }
  }
};

adminToggle?.addEventListener("click", () => {
  adminPanel?.classList.toggle("is-hidden");
});

adminLogout?.addEventListener("click", () => {
  sessionStorage.removeItem(ADMIN_KEY);
  setAdminUI();
  renderNotes();
  renderUefnNewAdminList();
  renderUefnPaidAdminList();
  renderVerseNotes();
  renderVersePaidAdminList();
});

adminLoginForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!adminPassword) return;
  if (adminPassword.value === ADMIN_PASSWORD) {
    sessionStorage.setItem(ADMIN_KEY, "true");
    adminPassword.value = "";
    setAdminUI();
    renderNotes();
    renderUefnNewAdminList();
    renderUefnPaidAdminList();
    renderVerseNotes();
    renderVersePaidAdminList();
  } else {
    alert("パスワードが違います。");
  }
});

newPostButton?.addEventListener("click", () => openCreateEditor());

cancelEdit?.addEventListener("click", () => closeEditor());

postForm?.addEventListener("submit", (event) => {
  event.preventDefault();
});

document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  const button = target.closest(".demo-purchase");
  if (!(button instanceof HTMLElement)) return;
  event.preventDefault();
  event.stopPropagation();
  const type = button.dataset.purchase || "";
  const dest = button.dataset.target || "";
  const id = button.dataset.id || "";
  openPurchaseModal(type, dest, id);
});

purchaseConfirm?.addEventListener("click", () => {
  const type = purchaseModal?.dataset.type || "";
  const target = purchaseModal?.dataset.target || "";
  const id = purchaseModal?.dataset.id || "";
  const nextTarget = resolvePurchaseTarget(type, id, target);
  if (type && id) setPurchased(type, id);
  closePurchaseModal();
  location.href = nextTarget;
});

purchaseCancel?.addEventListener("click", () => closePurchaseModal());
purchaseModal?.addEventListener("click", (event) => {
  if (event.target === purchaseModal) closePurchaseModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (!purchaseModal || purchaseModal.classList.contains("is-hidden")) return;
  closePurchaseModal();
});

postListSave?.addEventListener("click", () => {
  if (!isAdmin() || !editorFieldsReady()) return;
  const listTitle = postListTitle?.value.trim() || "";
  if (!listTitle) return;
  const listTitle2 = postListTitle2?.value.trim() || "";
  const listTitle2Size = postListTitle2Size?.value.trim() || "";
  const listVideo = postListVideo?.value.trim() || "";
  const listPrice = postListPrice?.value.trim() || "";
  const listPurchaseLabel = postListPurchaseLabel?.value.trim() || "";
  const listVideoHeading = postListVideoHeading?.value.trim() || "";
  const isNew = !postId.value;
  const saved = upsertPost({
    listTitle,
    listTitle2,
    listTitle2Size,
    listVideo,
    listPrice,
    listPurchaseLabel,
    listVideoHeading,
    ...(isNew ? { createdViaNew: true } : {}),
  });
  if (!saved) return;
  renderNotes();
  renderUefnNewAdminList();
  renderUefnPaidAdminList();
  renderUefnNewIndex();
  renderUefnCompact();
  showSaveToast("保存しました");
  closeEditor();
});

postListCancel?.addEventListener("click", () => {
  if (!editorFieldsReady()) return;
  closeEditor();
});

postDetailSave?.addEventListener("click", () => {
  if (!isAdmin() || !editorFieldsReady()) return;
  const detailTitle = postDetailTitle.value.trim();
  const detailBody = postDetailBody.value.trim();
  if (!detailTitle || !detailBody) return;
  const listSubheading = postListSubheading.value.trim();
  const listBullets = postListBullets.value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  const listVideo = postListVideo?.value.trim() || "";
  const listPrice = postListPrice.value.trim();
  const listPurchaseLabel = postListPurchaseLabel.value.trim();
  const listVideoHeading = postListVideoHeading.value.trim();
  const detailImages = [
    postDetailImage1.value,
    postDetailImage2.value,
    postDetailImage3.value,
    postDetailImage4.value,
  ]
    .map((url) => url.trim())
    .filter(Boolean);
  const detailLinks = [
    postDetailLink1.value,
    postDetailLink2.value,
    postDetailLink3.value,
    postDetailLink4.value,
  ]
    .map((link) => link.trim())
    .filter(Boolean);
  const saved = upsertPost({
    detailTitle,
    detailLinks,
    detailImages,
    detailBody,
    listSubheading,
    listBullets,
    listVideo,
    listPrice,
    listPurchaseLabel,
    listVideoHeading,
    title: detailTitle,
    links: detailLinks,
    images: detailImages,
    body: detailBody,
  });
  if (!saved) return;
  renderNotes();
  renderUefnCompact();
  showSaveToast("保存しました");
  closeEditor();
});

postDetailCancel?.addEventListener("click", () => {
  if (!editorFieldsReady()) return;
  closeEditor();
});

paidDetailSave?.addEventListener("click", () => {
  if (!isAdmin() || !paidFieldsReady()) return;
  const id = paidEditorState.id || paidPostId.value;
  if (!id) return;
  const source = paidEditorState.source === "verse" ? "verse" : "uefn";
  const items = source === "verse" ? getArticles(VERSE_KEY) : getPosts();
  const index = items.findIndex((item) => item.id === id);
  if (index < 0) return;
  const detailTitle = paidDetailTitle.value.trim();
  const paidVideo = paidDetailVideo.value.trim();
  const paidRecommended = paidRecommendedPlace.value.trim();
  const paidGallery = collectPaidGalleryRows();
  const detailImages = paidGallery.map((entry) => entry.image).filter(Boolean);
  const detailLinks = paidVideo ? [paidVideo] : [];
  const detailBody = paidRecommended;
  const now = new Date().toISOString();
  const base = items[index];
  const next = {
    ...base,
    paidTitle: detailTitle,
    paidVideo,
    paidRecommendedPlace: paidRecommended,
    paidGallery,
    detailTitle,
    detailBody,
    detailImages,
    detailLinks,
    listSubheading: paidRecommended,
    listBullets: paidGallery
      .map((entry, idx) => (entry.caption ? `画像${idx + 1}: ${entry.caption}` : ""))
      .filter(Boolean),
    paidReady: true,
    updatedAt: now,
  };
  items[index] = next;
  if (source === "verse") {
    if (!saveArticles(VERSE_KEY, items)) return;
    rerenderVerseAdminViews();
  } else {
    if (!savePosts(items)) return;
    rerenderUefnAdminViews();
  }
  const previewType = source === "verse" ? "verse" : "uefn";
  if (paidPreviewFrame) {
    paidPreviewFrame.src = `${buildArticleLink(previewType, id)}&preview=${Date.now()}`;
    paidPreviewWrap?.classList.remove("is-hidden");
  }
  if (paidSaveStateView) paidSaveStateView.value = "作成済み";
  flashSaveStatus(paidDetailStatus, "有料記事を保存しました");
  showSaveToast("保存しました");
});

paidDetailPreview?.addEventListener("click", () => {
  const id = paidEditorState.id || paidPostId?.value || "";
  if (!id) return;
  const previewType = paidEditorState.source === "verse" ? "verse" : "uefn";
  if (!paidPreviewFrame) return;
  paidPreviewFrame.src = `${buildArticleLink(previewType, id)}&preview=${Date.now()}`;
  paidPreviewWrap?.classList.remove("is-hidden");
  paidPreviewWrap?.scrollIntoView({ behavior: "smooth", block: "start" });
});

paidDetailCancel?.addEventListener("click", () => closePaidEditor());
paidDetailClose?.addEventListener("click", () => closePaidEditor());

paidGalleryAdd?.addEventListener("click", () => {
  if (!paidGalleryItems) return;
  const rowCount = paidGalleryItems.querySelectorAll(".paid-gallery-row").length;
  if (rowCount >= PAID_GALLERY_MAX) return;
  paidGalleryItems.appendChild(createPaidGalleryRow({ image: "", caption: "" }, rowCount));
  initPaidGalleryRowMedia(paidGalleryItems.lastElementChild);
  renumberPaidGalleryRows();
  updatePaidGalleryButtonState();
  paidGalleryItems.lastElementChild
    ?.querySelector(".paid-gallery-image")
    ?.focus({ preventScroll: true });
});

paidGalleryItems?.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  if (!target.classList.contains("paid-gallery-remove")) return;
  const row = target.closest(".paid-gallery-row");
  if (!row || !paidGalleryItems) return;
  row.remove();
  if (paidGalleryItems.querySelectorAll(".paid-gallery-row").length === 0) {
    renderPaidGalleryRows([{ image: "", caption: "" }]);
    return;
  }
  const remaining = collectPaidGalleryRowsRaw();
  renderPaidGalleryRows(remaining);
  renumberPaidGalleryRows();
});

paidGalleryItems?.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  if (!target.classList.contains("paid-gallery-clear")) return;
  const inputId = target.dataset.clear;
  if (!inputId) return;
  const input = document.getElementById(inputId);
  const preview = document.getElementById(`${inputId}Preview`);
  if (input) {
    input.value = "";
    input.dispatchEvent(new Event("input", { bubbles: true }));
  }
  if (preview instanceof HTMLImageElement) {
    preview.removeAttribute("src");
    preview.classList.remove("is-visible");
  }
});

cancelShortEdit?.addEventListener("click", () => closeShortEditor());

newShortButton?.addEventListener("click", () => openShortEditor(getShort()));

shortIsland?.addEventListener("input", () => {
  shortIsland.value = formatIslandCode(shortIsland.value);
});

shortArchiveIsland?.addEventListener("input", () => {
  shortArchiveIsland.value = formatIslandCode(shortArchiveIsland.value);
});

shortArchiveDetailIsland?.addEventListener("input", () => {
  shortArchiveDetailIsland.value = formatIslandCode(shortArchiveDetailIsland.value);
});

deleteShortButton?.addEventListener("click", () => {
  if (!isAdmin()) return;
  if (!getShort()) return;
  if (!confirm("このショート動画を削除しますか？")) return;
  localStorage.removeItem(SHORTS_KEY);
  renderShortsAdmin();
  renderShortsIndex();
});


newShortArchiveButton?.addEventListener("click", () => openShortArchiveEditor());

cancelShortArchiveEdit?.addEventListener("click", () => closeShortArchiveEditor());

shortArchiveForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!isAdmin() || !shortArchiveFieldsReady()) return;

  const now = new Date().toISOString();
  const items = getShortArchive();
  const existingIndex = items.findIndex(
    (item) => item.id === shortArchiveId.value
  );
  const values = getShortArchiveFormValues();
  if (!values.title || !values.summary) return;
  const next = {
    id:
      existingIndex >= 0
        ? items[existingIndex].id
        : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    title: values.title,
    summary: values.summary,
    body: values.body,
    islandCode: values.islandCode,
    titleSize: values.titleSize,
    summarySize: values.summarySize,
    mainThumb: values.mainThumb,
    heading: values.heading,
    headingSize: values.headingSize,
    bodySize: values.bodySize,
    detailVideo: values.detailVideo,
    thumbCorners: undefined,
    detailImages: values.detailImages,
    detailIslandCode: values.detailIslandCode,
    status: values.status,
    createdAt: existingIndex >= 0 ? items[existingIndex].createdAt : now,
    updatedAt: now,
  };

  if (existingIndex >= 0) {
    items[existingIndex] = next;
  } else {
    items.push(next);
  }

  if (!saveShortArchive(items)) return;
  closeShortArchiveEditor();
  renderShortArchiveAdmin();
  renderShortArchiveIndex();
  toggleShortArchiveDetailSection(true);
  toggleShortArchiveSaveButtons(true);
  showSaveToast("保存しました");
});

shortArchiveDetailSave?.addEventListener("click", () => {
  if (!isAdmin() || !shortArchiveDetailFieldsReady()) return;
  const now = new Date().toISOString();
  const items = getShortArchive();
  const existingIndex = items.findIndex((item) => item.id === shortArchiveId.value);
  if (existingIndex < 0) {
    showSaveToast("先に一覧を保存してください");
    return;
  }
  const values = getShortArchiveFormValues();
  if (!values.title || !values.summary) return;
  const base = items[existingIndex];
  const next = {
    ...base,
    body: values.body,
    heading: values.heading,
    headingSize: values.headingSize,
    bodySize: values.bodySize,
    detailVideo: values.detailVideo,
    thumbCorners: values.thumbCorners,
    detailImages: values.detailImages,
    detailIslandCode: values.detailIslandCode,
    updatedAt: now,
  };
  items[existingIndex] = next;
  if (!saveShortArchive(items)) return;
  renderShortArchiveAdmin();
  renderShortArchiveIndex();
  if (shortArchiveDetailStatus) {
    shortArchiveDetailStatus.textContent = "保存しました ✓";
    shortArchiveDetailStatus.classList.add("is-visible");
  }
  showSaveToast("保存しました");
  closeShortArchiveEditor();
});

shortArchiveDetailCancel?.addEventListener("click", () => {
  if (!shortArchiveDetailFieldsReady()) return;
  const current = getShortArchive().find((item) => item.id === shortArchiveId.value);
  if (!current) return;
  shortArchiveHeading.value = current.heading || "";
  if (shortArchiveDetailIsland) shortArchiveDetailIsland.value = formatIslandCode(current.detailIslandCode || "");
  if (shortArchiveHeadingSize) shortArchiveHeadingSize.value = current.headingSize || "";
  if (shortArchiveBodySize) shortArchiveBodySize.value = current.bodySize || "";
  shortArchiveBody.value = current.body || "";
  shortArchiveVideo.value = current.detailVideo || "";
  shortArchiveImage1.value = current.detailImages?.[0] || "";
  shortArchiveImage2.value = current.detailImages?.[1] || "";
  if (shortArchiveDetailStatus) {
    shortArchiveDetailStatus.textContent = "変更を取り消しました";
    shortArchiveDetailStatus.classList.add("is-visible");
  }
  closeShortArchiveEditor();
});

document.addEventListener(
  "click",
  (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const button = target.closest('[data-action="short-archive-edit"]');
    if (!(button instanceof HTMLElement)) return;
    if (!shortsArchiveAdminList || !shortsArchiveAdminList.contains(button)) return;
    if (!isAdmin()) return;
    const id = button.dataset.id;
    if (!id) return;
    openShortArchiveEditorById(id, button);
  },
  true
);

shortForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!isAdmin() || !shortFieldsReady()) return;

  const title = shortTitle.value.trim();
  const summary = shortSummary.value.trim();
  const videoUrl = shortVideo.value.trim();
  const titleSize = clampNumber(parseInt(shortTitleSize.value, 10), 1, 100);
  const summarySize = clampNumber(parseInt(shortSummarySize.value, 10), 1, 100);
  if (!title || !summary || !videoUrl) return;
  if (videoUrl.startsWith("data:video") && videoUrl.length > 2000000) {
    // data: URL の巨大保存は localStorage 制限に引っかかるためブロック
    alert("動画が大きすぎて保存できません。URLを使ってください。");
    return;
  }

  const now = new Date().toISOString();
  const current = getShort();
  const isPublishUpdate =
    !current ||
    current.title !== title ||
    current.summary !== summary ||
    current.islandCode !== normalizeIslandCode(shortIsland.value) ||
    current.titleSize !== titleSize ||
    current.summarySize !== summarySize;
  const next = {
    id: current?.id || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    title,
    summary,
    videoUrl,
    thumbCorners: {
      tl: shortThumbTL.value.trim(),
      tr: shortThumbTR.value.trim(),
      br: shortThumbBR.value.trim(),
      bl: shortThumbBL.value.trim(),
    },
    mainThumb: shortMainThumb.value.trim(),
    islandCode: normalizeIslandCode(shortIsland.value),
    titleSize,
    summarySize,
    status: shortStatus.value,
    createdAt: isPublishUpdate ? now : current?.createdAt || now,
    updatedAt: now,
  };

  if (!saveShort(next)) return;
  closeShortEditor();
  renderShortsAdmin();
  renderShortsIndex();
  showSaveToast("保存しました");
});

// shorts meta editor removed

newVersePostButton?.addEventListener("click", () => openVerseEditor());

cancelVersePostEdit?.addEventListener("click", () => closeVerseEditor());

versePostForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!isAdmin() || !verseFieldsReady()) return;

  const now = new Date().toISOString();
  const items = getArticles(VERSE_KEY);
  const existingIndex = items.findIndex(
    (item) => item.id === versePostId.value
  );
  const current = existingIndex >= 0 ? items[existingIndex] : null;
  const title = versePostTitle.value.trim();
  const summary = versePostSummary.value.trim();
  const listVideo = versePostDemoVideo.value.trim();
  const listPrice = versePostPrice.value.trim();
  const listPurchaseLabel = versePostPurchaseLabel.value.trim();
  if (!title) return;

  const next = {
    id:
      existingIndex >= 0
        ? items[existingIndex].id
        : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    title,
    summary,
    listTitle: title,
    listTitle2: summary,
    links: current?.links || [],
    images: current?.images || [],
    listVideo,
    listPrice,
    listPurchaseLabel,
    tags: "",
    status: versePostStatus.value,
    createdAt: existingIndex >= 0 ? items[existingIndex].createdAt : now,
    updatedAt: now,
  };

  if (existingIndex >= 0) {
    items[existingIndex] = next;
  } else {
    items.push(next);
  }

  if (!saveArticles(VERSE_KEY, items)) return;
  closeVerseEditor();
  renderVerseNotes();
  renderArticles("verse");
  renderVerseCompact();
  showSaveToast("保存しました");
});

notesList?.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  const action = target.dataset.action;
  const id = target.dataset.id;
  if (!action || !id) return;

  const posts = getPosts();
  const post = posts.find((item) => item.id === id);
  if (!post) return;

  if (action === "toggle") {
    const card = target.closest(".note-card");
    const body = card?.querySelector(".note-body");
    if (!(body instanceof HTMLElement)) return;
    body.classList.toggle("is-expanded");
    target.textContent = body.classList.contains("is-expanded")
      ? "閉じる"
      : "続きを読む";
    return;
  }

  if (!isAdmin()) return;

  if (action === "edit") {
    openEditEditor(post);
  }

  if (action === "delete") {
    if (!confirmCriticalUefnDelete(post)) return;
    deleteUefnPostById(id);
  }
});

uefnCompactList?.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  const button = target.closest("button[data-action]");
  if (!(button instanceof HTMLButtonElement)) return;
  if (!uefnCompactList.contains(button)) return;
  const action = button.dataset.action;
  const id = button.dataset.id;
  if (!action || !id) return;
  if (!isAdmin()) return;
  if (action !== "delete") return;
  event.preventDefault();
  event.stopPropagation();
  const post = getPosts().find((item) => item.id === id);
  if (!post) return;
  if (!confirmCriticalUefnDelete(post)) return;
  deleteUefnPostById(id);
});

uefnNewList?.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  const button = target.closest("button[data-action]");
  if (!(button instanceof HTMLButtonElement)) return;
  if (!uefnNewList.contains(button)) return;
  const action = button.dataset.action;
  const id = button.dataset.id;
  if (!action || !id) return;
  const posts = getPosts();
  const post = posts.find((item) => item.id === id);
  if (!post) return;
  if (!isAdmin()) {
    alert("編集・削除するには管理者ログインが必要です。");
    adminLoginSection?.classList.remove("is-hidden");
    adminLoginSection?.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  if (action === "edit") {
    openEditEditor(post);
  }

  if (action === "delete") {
    if (!confirmCriticalUefnDelete(post)) return;
    deleteUefnPostById(id);
  }

  if (action === "paid-create") {
    if (hasPaidContent(post)) {
      openPaidEditor(post, "uefn");
    } else {
      openPaidEditor(post, "uefn", { reset: true });
    }
  }

  if (action === "paid-edit") {
    openPaidEditor(post);
  }

});

uefnPaidList?.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  const button = target.closest("button[data-action]");
  if (!(button instanceof HTMLButtonElement)) return;
  if (!uefnPaidList.contains(button)) return;
  const action = button.dataset.action;
  const id = button.dataset.id;
  if (!action || !id) return;
  const posts = getPosts();
  const post = posts.find((item) => item.id === id);
  if (!post) return;
  if (!isAdmin()) {
    alert("編集・削除するには管理者ログインが必要です。");
    adminLoginSection?.classList.remove("is-hidden");
    adminLoginSection?.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  if (action === "paid-edit") {
    openPaidEditor(post);
  }

  if (action === "paid-delete") {
    if (!confirm("有料ページの内容だけ削除しますか？")) return;
    updateUefnPaidContentById(id, true);
  }
});

verseNotesList?.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  const button = target.closest("button[data-action]");
  if (!(button instanceof HTMLButtonElement)) return;
  if (!verseNotesList.contains(button)) return;
  const action = button.dataset.action;
  const id = button.dataset.id;
  if (!action || !id) return;
  if (!isAdmin()) {
    alert("編集・削除するには管理者ログインが必要です。");
    adminLoginSection?.classList.remove("is-hidden");
    adminLoginSection?.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  const items = getArticles(VERSE_KEY);
  const item = items.find((entry) => entry.id === id);
  if (!item) return;

  if (action === "verse-edit") {
    openVerseEditor(item);
  }

  if (action === "verse-paid-create") {
    if (hasPaidContent(item)) {
      openPaidEditor(item, "verse");
    } else {
      openPaidEditor(item, "verse", { reset: true });
    }
  }

  if (action === "verse-delete") {
    if (!confirm("この記事を削除しますか？")) return;
    const updated = items.filter((entry) => entry.id !== id);
    saveArticles(VERSE_KEY, updated);
    renderVerseNotes();
    renderVersePaidAdminList();
    renderArticles("verse");
    renderVerseCompact();
  }
});

versePaidList?.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  const button = target.closest("button[data-action]");
  if (!(button instanceof HTMLButtonElement)) return;
  if (!versePaidList.contains(button)) return;
  const action = button.dataset.action;
  const id = button.dataset.id;
  if (!action || !id) return;
  if (!isAdmin()) return;
  const item = getArticles(VERSE_KEY).find((entry) => entry.id === id);
  if (!item) return;

  if (action === "verse-paid-edit") {
    openPaidEditor(item, "verse");
  }

  if (action === "verse-paid-delete") {
    if (!confirm("有料ページの内容だけ削除しますか？")) return;
    updateVersePaidContentById(id, true);
  }
});

// Fallback: ensure paid-create buttons always open editor even when list wrappers/styles change.
document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  const button = target.closest("button[data-action='paid-create'], button[data-action='verse-paid-create']");
  if (!(button instanceof HTMLButtonElement)) return;
  if (button.disabled) return;
  const action = button.dataset.action || "";
  const id = button.dataset.id || "";
  if (!id) return;
  if (!isAdmin()) {
    alert("編集・削除するには管理者ログインが必要です。");
    adminLoginSection?.classList.remove("is-hidden");
    adminLoginSection?.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  if (action === "paid-create") {
    event.preventDefault();
    event.stopPropagation();
    const post = getPosts().find((entry) => entry.id === id);
    if (!post) return;
    if (hasPaidContent(post)) {
      openPaidEditor(post, "uefn");
    } else {
      openPaidEditor(post, "uefn", { reset: true });
    }
  }
  if (action === "verse-paid-create") {
    event.preventDefault();
    event.stopPropagation();
    const item = getArticles(VERSE_KEY).find((entry) => entry.id === id);
    if (!item) return;
    if (hasPaidContent(item)) {
      openPaidEditor(item, "verse");
    } else {
      openPaidEditor(item, "verse", { reset: true });
    }
  }
});

verseCompactList?.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  const button = target.closest("button[data-action]");
  if (!(button instanceof HTMLButtonElement)) return;
  if (!verseCompactList.contains(button)) return;
  const action = button.dataset.action;
  const id = button.dataset.id;
  if (!action || !id) return;
  if (!isAdmin()) return;
  if (action !== "verse-delete") return;
  event.preventDefault();
  event.stopPropagation();
  if (!confirm("この記事を削除しますか？")) return;
  const items = getArticles(VERSE_KEY).filter((item) => item.id !== id);
  saveArticles(VERSE_KEY, items);
  renderVerseNotes();
  renderArticles("verse");
  renderVerseCompact();
});

shortsArchiveAdminList?.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  const button = target.closest("button[data-action]");
  if (!(button instanceof HTMLButtonElement)) return;
  if (!shortsArchiveAdminList.contains(button)) return;
  const action = button.dataset.action;
  const id = button.dataset.id;
  if (!action || !id) return;
  if (!isAdmin()) return;

  if (action === "short-archive-edit") {
    if (shortArchiveEditor && !shortArchiveEditor.classList.contains("is-hidden")) {
      if (!shortArchiveId.value) {
        closeShortArchiveEditor();
      }
    }
    openShortArchiveEditorById(id, button);
  }

  if (action === "short-archive-delete") {
    if (!confirm("このショート動画を削除しますか？")) return;
    const updated = getShortArchive().filter((entry) => entry.id !== id);
    saveShortArchive(updated);
    renderShortArchiveAdmin();
    renderShortArchiveIndex();
  }
});

const handlePagerClick = (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  const section = target.dataset.section;
  const page = Number(target.dataset.page);
  if (!section || Number.isNaN(page)) return;
  articlePageState[section] = page;
  if (section === "uefnCompact") {
    renderUefnCompact();
  } else if (section === "verseCompact") {
    renderVerseCompact();
  } else if (section === "notes") {
    renderNotes();
  } else if (section === "verseNotes") {
    renderVerseNotes();
  } else if (section === "shortsArchive") {
    renderShortArchiveIndex();
  } else if (section === "shortsArchiveAdmin") {
    renderShortArchiveAdmin();
  } else if (section === "uefnNewAdmin") {
    renderUefnNewAdminList();
  } else if (section === "uefnNewIndex") {
    renderUefnNewIndex();
  } else if (section === "uefnPaidAdmin") {
    renderUefnPaidAdminList();
  } else if (section === "versePaidAdmin") {
    renderVersePaidAdminList();
  } else {
    renderArticles(section);
  }
};

uefnPager?.addEventListener("click", handlePagerClick);
versePager?.addEventListener("click", handlePagerClick);
fortnitePager?.addEventListener("click", handlePagerClick);
uefnCompactPager?.addEventListener("click", handlePagerClick);
verseCompactPager?.addEventListener("click", handlePagerClick);
notesPager?.addEventListener("click", handlePagerClick);
verseNotesPager?.addEventListener("click", handlePagerClick);
shortsArchivePager?.addEventListener("click", handlePagerClick);
shortsArchiveAdminPager?.addEventListener("click", handlePagerClick);
uefnNewPager?.addEventListener("click", handlePagerClick);
uefnNewIndexPager?.addEventListener("click", handlePagerClick);
uefnPaidPager?.addEventListener("click", handlePagerClick);
versePaidPager?.addEventListener("click", handlePagerClick);

uefnSortNew?.addEventListener("click", () => {
  articlePageState.uefnNewIndexSort = "new";
  articlePageState.uefnNewIndex = 1;
  updateUefnSortButtons();
  renderUefnNewIndex();
});

uefnSortOld?.addEventListener("click", () => {
  articlePageState.uefnNewIndexSort = "old";
  articlePageState.uefnNewIndex = 1;
  updateUefnSortButtons();
  renderUefnNewIndex();
});

setAdminUI();
renderNotes();
renderShortsIndex();
renderShortsAdmin();
renderShortsMeta();
renderShortArchiveIndex();
renderShortArchiveAdmin();
renderArticles("uefn");
renderArticles("verse");

let shortsResponsiveRerenderTimer = null;
window.addEventListener("resize", () => {
  if (!shortsFeatured) return;
  if (shortsResponsiveRerenderTimer) {
    clearTimeout(shortsResponsiveRerenderTimer);
  }
  shortsResponsiveRerenderTimer = setTimeout(() => {
    renderShortsIndex();
  }, 80);
});

const PROFILE_KEY = "jsls_profile_data";

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const textToHtml = (value) => escapeHtml(value).replace(/\n/g, "<br>");
const normalizeSnsTitle = (value) => {
  const raw = String(value || "").trim();
  if (!raw) return raw;
  if (/^x\s*\/\s*twitter$/i.test(raw)) return "X / Twitter";
  return raw;
};

const parseLines = (value) =>
  String(value)
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

const getProfileData = () => {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (error) {
    console.warn("profile data parse failed", error);
    return null;
  }
};

const saveProfileData = (data) => {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(data));
    window.dispatchEvent(new CustomEvent("codex:profile-updated"));
    return true;
  } catch (error) {
    console.warn("profile data save failed", error);
    return false;
  }
};

const applyProfileList = (listEl, items) => {
  if (!listEl || !Array.isArray(items)) return;
  listEl.innerHTML = "";
  items.forEach((item) => {
    const li = document.createElement("li");
    if (String(item).includes("<br")) {
      li.innerHTML = escapeHtml(item).replace(/&lt;br\s*\/?&gt;/gi, "<br>");
    } else {
      li.textContent = item;
    }
    listEl.appendChild(li);
  });
};

const applyProfileText = (el, value) => {
  if (!el || typeof value !== "string") return;
  el.innerHTML = textToHtml(value);
};

const applyProfileTags = (el, tags) => {
  if (!el || !Array.isArray(tags)) return;
  el.innerHTML = "";
  tags.forEach((tag) => {
    const span = document.createElement("span");
    span.textContent = tag;
    el.appendChild(span);
  });
};

const applyProfileImage = async (imgEl, value) => {
  if (!(imgEl instanceof HTMLImageElement)) return;
  if (!imgEl.dataset.defaultSrc) {
    imgEl.dataset.defaultSrc = imgEl.getAttribute("src") || "";
  }
  const fallback = imgEl.dataset.defaultSrc || "";
  const raw = String(value || "").trim();
  if (!raw) {
    if (fallback) imgEl.src = fallback;
    return;
  }

  let imageSrc = raw;
  if (raw.startsWith("idb:image:")) {
    const key = getIdbKey(raw);
    const blob = await loadMediaBlob(key);
    if (!blob) {
      if (fallback) imgEl.src = fallback;
      return;
    }
    imageSrc = URL.createObjectURL(blob);
  }
  imgEl.src = imageSrc;
};

const applyProfileData = (data) => {
  if (!data) return;
  const profileName = document.getElementById("profileName");
  const profileCreatorCode = document.getElementById("profileCreatorCode");
  const profileLocation = document.getElementById("profileLocation");
  const profileFocus = document.getElementById("profileFocus");
  if (profileName && typeof data.name === "string" && data.name.trim()) {
    profileName.textContent = data.name;
  }
  if (profileCreatorCode && typeof data.creatorCode === "string" && data.creatorCode.trim()) {
    profileCreatorCode.textContent = data.creatorCode;
  }
  if (profileLocation && typeof data.location === "string" && data.location.trim()) {
    profileLocation.textContent = data.location;
  }
  if (profileFocus && typeof data.focus === "string" && data.focus.trim()) {
    profileFocus.textContent = data.focus;
  }
  applyProfileText(document.getElementById("profileHeroBio"), data.heroBio);
  applyProfileTags(document.getElementById("profileTags"), data.tags);
  applyProfileText(document.getElementById("profileIntro"), data.intro);
  applyProfileText(document.getElementById("profileContent"), data.content);
  applyProfileList(document.getElementById("profileHistory"), data.history);
  applyProfileList(document.getElementById("profileWorks"), data.works);
  applyProfileList(document.getElementById("profileSkills"), data.skills);
  applyProfileList(document.getElementById("profileHobbies"), data.hobbies);
  applyProfileImage(document.getElementById("profileAvatar"), data.avatarImage);
  applyProfileImage(document.getElementById("profileSlotImage"), data.slotImage);

  const normalizedUefnLabel = data.uefnLabel === "UEFN（公開中記事）" ? "UEFN" : data.uefnLabel;
  const normalizedVerseLabel = data.verseLabel === "Verse（公開中記事）" ? "Verse" : data.verseLabel;
  const uefnLabel = document.getElementById("uefnLabel");
  const verseLabel = document.getElementById("verseLabel");
  if (uefnLabel && normalizedUefnLabel) uefnLabel.textContent = normalizedUefnLabel;
  if (verseLabel && normalizedVerseLabel) verseLabel.textContent = normalizedVerseLabel;

  const cards = document.querySelectorAll("[data-sns-card]");
  cards.forEach((card, index) => {
    const cfg = data.sns?.[index] || {};
    const title = card.querySelector(".sns-title");
    if (title && cfg.title) title.textContent = normalizeSnsTitle(cfg.title);

    const links = card.querySelectorAll("[data-sns-link]");
    const linkData = [cfg.link1, cfg.link2];
    links.forEach((link, idx) => {
      if (!link.dataset.defaultLabel) {
        link.dataset.defaultLabel = link.textContent.trim() || `リンク ${idx + 1}`;
      }
      const url = linkData[idx]?.trim();
      if (url) {
        link.href = url;
        link.textContent = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.title = `リンクを開く: ${url}`;
        link.classList.add("is-live-link");
        link.classList.remove("is-hidden");
      } else {
        link.href = "#";
        link.textContent = link.dataset.defaultLabel;
        link.removeAttribute("target");
        link.removeAttribute("rel");
        link.removeAttribute("title");
        link.classList.remove("is-live-link");
        link.classList.add("is-hidden");
      }
    });

    const thumb = card.querySelector("[data-sns-thumb]");
    if (thumb) {
      if (!thumb.dataset.defaultSvg) {
        thumb.dataset.defaultSvg = thumb.innerHTML;
      }
      if (cfg.image) {
        const renderThumbImage = async () => {
          thumb.innerHTML = "";
          const img = document.createElement("img");
          let imageSrc = cfg.image;
          if (cfg.image.startsWith("idb:image:")) {
            const key = getIdbKey(cfg.image);
            const blob = await loadMediaBlob(key);
            if (!blob) return;
            imageSrc = URL.createObjectURL(blob);
          }
          img.src = imageSrc;
          img.alt = cfg.title || "SNS image";
          img.loading = "lazy";
          thumb.appendChild(img);
          thumb.classList.add("has-image");
        };
        renderThumbImage();
      } else if (thumb.dataset.defaultSvg) {
        thumb.innerHTML = thumb.dataset.defaultSvg;
        thumb.classList.remove("has-image");
      }
    }
  });
};

const initProfilePage = () => {
  const data = getProfileData() || { sns: [] };
  applyProfileData(data);
};

const initProfileAdmin = () => {
  if (!document.body?.classList.contains("profile-admin-page")) return;

  const inputs = {
    name: document.getElementById("profileNameInput"),
    heroBio: document.getElementById("profileHeroBioInput"),
    tags: document.getElementById("profileTagsInput"),
    creatorCode: document.getElementById("profileCreatorCodeInput"),
    location: document.getElementById("profileLocationInput"),
    focus: document.getElementById("profileFocusInput"),
    avatarImage: document.getElementById("profileAvatarInput"),
    slotImage: document.getElementById("profileSlotImageInput"),
    intro: document.getElementById("profileIntroInput"),
    history: document.getElementById("profileHistoryInput"),
    content: document.getElementById("profileContentInput"),
    uefnLabel: document.getElementById("uefnLabelInput"),
    verseLabel: document.getElementById("verseLabelInput"),
    works: document.getElementById("profileWorksInput"),
    skills: document.getElementById("profileSkillsInput"),
    hobbies: document.getElementById("profileHobbiesInput"),
    sns: [0, 1, 2, 3].map((index) => ({
      title: document.getElementById(`snsTitle${index}`),
      link1: document.getElementById(`snsLink${index}_1`),
      link2: document.getElementById(`snsLink${index}_2`),
      image: document.getElementById(`snsImage${index}`),
    })),
  };

  const collect = () => ({
    name: inputs.name?.value || "",
    heroBio: inputs.heroBio?.value || "",
    tags: parseLines(inputs.tags?.value || ""),
    creatorCode: inputs.creatorCode?.value || "",
    location: inputs.location?.value || "",
    focus: inputs.focus?.value || "",
    avatarImage: inputs.avatarImage?.value || "",
    slotImage: inputs.slotImage?.value || "",
    intro: inputs.intro?.value || "",
    history: parseLines(inputs.history?.value || ""),
    content: inputs.content?.value || "",
    uefnLabel: inputs.uefnLabel?.value || "",
    verseLabel: inputs.verseLabel?.value || "",
    works: parseLines(inputs.works?.value || ""),
    skills: parseLines(inputs.skills?.value || ""),
    hobbies: parseLines(inputs.hobbies?.value || ""),
    sns: inputs.sns.map((item) => ({
      title: normalizeSnsTitle(item.title?.value || ""),
      link1: item.link1?.value || "",
      link2: item.link2?.value || "",
      image: item.image?.value || "",
    })),
  });

  const fill = (data) => {
    if (!data) return;
    const normalizedUefnLabel = data.uefnLabel === "UEFN（公開中記事）" ? "UEFN" : data.uefnLabel;
    const normalizedVerseLabel = data.verseLabel === "Verse（公開中記事）" ? "Verse" : data.verseLabel;
    if (inputs.name) inputs.name.value = data.name || "TORANOBU_GAME";
    if (inputs.heroBio) inputs.heroBio.value = data.heroBio || "UEFN / Verse の実体験をもとに、再現できる技術記事を販売しています。";
    if (inputs.tags) inputs.tags.value = (data.tags || ["UEFN", "Verse", "技術記事", "簡単実装"]).join("\n");
    if (inputs.creatorCode) inputs.creatorCode.value = data.creatorCode || "toranobu_game";
    if (inputs.location) inputs.location.value = data.location || "Japan";
    if (inputs.focus) inputs.focus.value = data.focus || "UEFN / Verse";
    if (inputs.avatarImage) inputs.avatarImage.value = data.avatarImage || "Downloads/TORANOBU_Icon_X.jpg";
    if (inputs.slotImage) inputs.slotImage.value = data.slotImage || "Image/SpongeBob.jpg";
    if (inputs.intro) inputs.intro.value = data.intro || "";
    if (inputs.history) inputs.history.value = (data.history || []).join("\n");
    if (inputs.content) inputs.content.value = data.content || "";
    if (inputs.uefnLabel) inputs.uefnLabel.value = normalizedUefnLabel || "UEFN";
    if (inputs.verseLabel) inputs.verseLabel.value = normalizedVerseLabel || "Verse";
    if (inputs.works) inputs.works.value = (data.works || []).join("\n");
    if (inputs.skills) inputs.skills.value = (data.skills || []).join("\n");
    if (inputs.hobbies) inputs.hobbies.value = (data.hobbies || []).join("\n");
    inputs.sns.forEach((item, index) => {
      const cfg = data.sns?.[index];
      if (!cfg) return;
      if (item.title) item.title.value = normalizeSnsTitle(cfg.title || "");
      if (item.link1) item.link1.value = cfg.link1 || "";
      if (item.link2) item.link2.value = cfg.link2 || "";
      if (item.image) item.image.value = cfg.image || "";
    });
  };

  const defaults = collect();
  const saved = getProfileData();
  if (saved) {
    fill(saved);
  }

  document.querySelectorAll(".profile-save").forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = collect();
      if (saveProfileData(data)) {
        applyProfileData(data);
        alert("保存しました");
      }
    });
  });

  document.querySelectorAll(".profile-cancel").forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = getProfileData() || defaults;
      fill(data);
    });
  });
};

initProfileAdmin();
initProfilePage();
const HERO_COUNT_SYNC_KEYS = new Set([STORAGE_KEY, UEFN_KEY, VERSE_KEY]);
let heroCountHeartbeatTimer = null;
const refreshHeroCountsRealtime = () => {
  updateHeroCounts();
};
const startHeroCountHeartbeat = () => {
  if (!uefnCount && !verseCount) return;
  if (heroCountHeartbeatTimer) return;
  heroCountHeartbeatTimer = window.setInterval(refreshHeroCountsRealtime, 700);
  window.addEventListener("focus", refreshHeroCountsRealtime);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      refreshHeroCountsRealtime();
    }
  });
};
renderArticles("fortnite");
renderUefnCompact();
renderVerseCompact();
updateUefnSortButtons();
renderVerseNotes();
renderVersePaidAdminList();
renderUefnNewAdminList();
renderUefnNewIndex();
renderUefnPaidAdminList();
refreshHeroCountsRealtime();
startHeroCountHeartbeat();
thumbDrops.forEach(setupThumbDrop);
handlePaidGate();
applyRandomSaveColor(postListSave);
applyRandomSaveColor(postDetailSave);
bindPriceField(postListPrice);
bindPriceField(versePostPrice);
bindPriceStepperFor(postListPrice, postListPriceInc, postListPriceDec);
bindPriceStepperFor(versePostPrice, versePostPriceInc, versePostPriceDec);
thumbClearButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const inputId = button.dataset.clear;
    if (!inputId) return;
    const input = document.getElementById(inputId);
    const preview = document.getElementById(`${inputId}Preview`);
    if (input) {
      input.value = "";
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }
    if (preview) {
      if (preview.tagName === "VIDEO") {
        preview.pause?.();
        preview.load?.();
      }
      preview.removeAttribute("src");
      preview.classList.remove("is-visible");
    }
  });
});

window.addEventListener("storage", (event) => {
  if (event.key === SHORTS_ARCHIVE_KEY) {
    renderShortArchiveIndex();
  }
  if (event.key && HERO_COUNT_SYNC_KEYS.has(event.key)) {
    refreshHeroCountsRealtime();
  }
  if (event.key === PROFILE_KEY) {
    const data = getProfileData() || { sns: [] };
    applyProfileData(data);
  }
});

window.addEventListener("codex:profile-updated", () => {
  const data = getProfileData() || { sns: [] };
  applyProfileData(data);
});

window.addEventListener("codex:storage-updated", (event) => {
  const key = event?.detail?.key;
  if (key && HERO_COUNT_SYNC_KEYS.has(key)) {
    refreshHeroCountsRealtime();
  }
});

const setRandomHoverColor = (card) => {
  if (!card) return;
  const hue = Math.floor(Math.random() * 360);
  card.style.setProperty(
    "--hover-accent",
    `hsla(${hue}, 80%, 70%, 0.18)`
  );
  card.style.setProperty(
    "--hover-border",
    `hsla(${hue}, 85%, 65%, 0.55)`
  );
};

document.addEventListener(
  "pointerover",
  (event) => {
    const card = event.target.closest(".short-card, .compact-card");
    if (!card) return;
    if (card.contains(event.relatedTarget)) return;
    setRandomHoverColor(card);
  },
  true
);

document.addEventListener(
  "focusin",
  (event) => {
    const card = event.target.closest(".short-card, .compact-card");
    if (!card) return;
    setRandomHoverColor(card);
  },
  true
);
