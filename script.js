/* ==========================================================================
   FRAME ARCHIVE — 포트폴리오 인터랙션
   - 헤더 스크롤 상태 / 모바일 메뉴
   - 와이드 작업 데이터 렌더링, 필터, 상세 모달
   - 프리뷰 영상 IntersectionObserver 재생/일시정지
   - Krea 스타일 커브드 가로 캐러셀
   - 하단 플로팅 내비
   - 히어로 등장, 스크롤 리빌, 마이크로 인터랙션

   작업 제목·설명·외부 링크를 바꾸려면 아래 WORKS 배열만 수정하면 됩니다.
   YouTube / Google Drive 링크는 각 항목의 externalUrl 에 붙여 넣으세요.
   ========================================================================== */

(() => {
  "use strict";

  window.__motionBooted = true;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  if (reduceMotion) {
    document.documentElement.classList.remove("motion-ready");
  } else {
    document.documentElement.classList.add("motion-ready");
  }

  // 와이드스크린 작업 6편. 제목, 설명, 파일 경로, 외부 링크를 여기서 관리합니다.
  const WORKS = [
    {
      id: "work-1",
      code: "W-01",
      title: "HAU 침구 브랜드 광고",
      description: "침구 브랜드의 촉감과 공간 무드를 정돈된 조명과 컷 리듬으로 담아낸 커머셜 필름입니다.",
      duration: "0:30",
      type: "Commercial / Brand Film",
      video: "assets/videos/work-1.mp4",
      preview: "assets/videos/preview-1.mp4",
      poster: "assets/videos/poster-1.jpg",
      externalUrl: "",
      externalLabel: "외부 링크로 보기"
    },
    {
      id: "work-2",
      code: "W-02",
      title: "일상·출근길 스토리 필름",
      description: "하루의 시작과 이동 장면을 따라가며 제품이 일상에 스며드는 방식을 보여주는 라이프스타일 필름입니다.",
      duration: "0:21",
      type: "Narrative / Lifestyle",
      video: "assets/videos/work-2.mp4",
      preview: "assets/videos/preview-2.mp4",
      poster: "assets/videos/poster-2.jpg",
      externalUrl: "",
      externalLabel: "외부 링크로 보기"
    },
    {
      id: "work-3",
      code: "W-03",
      title: "핑크 리본 뷰티 광고",
      description: "핑크 리본 모티프와 뷰티 디테일을 중심으로 제품의 첫인상을 선명하게 남기는 커머셜입니다.",
      duration: "0:23",
      type: "Beauty / Commercial",
      video: "assets/videos/work-3.mp4",
      preview: "assets/videos/preview-3.mp4",
      poster: "assets/videos/poster-3.jpg",
      externalUrl: "",
      externalLabel: "외부 링크로 보기"
    },
    {
      id: "work-4",
      code: "W-04",
      title: "뷰티 디바이스 커머셜",
      description: "뷰티 디바이스의 형태, 사용감, 마감 디테일을 제품 필름 문법으로 정리한 대표 쇼릴 작업입니다.",
      duration: "0:17",
      type: "Beauty / Product Film",
      video: "assets/videos/work-4.mp4",
      preview: "assets/videos/preview-4.mp4",
      poster: "assets/videos/poster-4.jpg",
      externalUrl: "",
      externalLabel: "외부 링크로 보기"
    },
    {
      id: "work-5",
      code: "W-05",
      title: "스킨케어 브랜드 필름",
      description: "스킨케어의 텍스처와 루틴을 차분한 내러티브로 연결해 브랜드 무드를 쌓아 가는 필름입니다.",
      duration: "0:33",
      type: "Beauty / Narrative",
      video: "assets/videos/work-5.mp4",
      preview: "assets/videos/preview-5.mp4",
      poster: "assets/videos/poster-5.jpg",
      externalUrl: "",
      externalLabel: "외부 링크로 보기"
    },
    {
      id: "work-6",
      code: "W-06",
      title: "카페 무드 스토리 필름",
      description: "카페의 빛, 소리, 머무는 시간을 따라가며 브랜드 스토리를 길게 풀어낸 라이프스타일 필름입니다.",
      duration: "0:53",
      type: "Lifestyle / Brand Story",
      video: "assets/videos/work-6.mp4",
      preview: "assets/videos/preview-6.mp4",
      poster: "assets/videos/poster-6.jpg",
      externalUrl: "",
      externalLabel: "외부 링크로 보기"
    }
  ];

  // 두배기 AI 캐릭터 숏폼 3편. 카드 마크업은 index.html 에 있고, 모달 재생 정보는 여기서 관리합니다.
  const SHORTS = [
    {
      id: "short-1",
      code: "S-01",
      title: "면접 N번째 보고 내가 이룬 것들",
      description: "면접을 수없이 보고 지친 취준생 공감을 담은 두배기 숏폼입니다.",
      duration: "0:05",
      type: "AI 캐릭터 · 숏폼",
      format: "short",
      video: "assets/shortform/char_01.mp4",
      poster: "assets/shortform/char_01.jpg",
      externalUrl: "https://youtube.com/shorts/SGHlD9wuYqE",
      externalLabel: "YouTube Shorts"
    },
    {
      id: "short-2",
      code: "S-02",
      title: "나는 돈이 필요 하G",
      description: "입사지원서가 잘 써져서 신난 두배기의 모습입니다.",
      duration: "0:09",
      type: "AI 캐릭터 · 숏폼",
      format: "short",
      video: "assets/shortform/char_02.mp4",
      poster: "assets/shortform/char_02.jpg",
      externalUrl: "https://youtube.com/shorts/ndxk6nOlZVw",
      externalLabel: "YouTube Shorts"
    },
    {
      id: "short-3",
      code: "S-03",
      title: "취준할 때 인별그램 하지말기",
      description: "침대에 누워 남들 스토리를 구경하다 시무룩해진 취준생 두배기입니다.",
      duration: "0:07",
      type: "AI 캐릭터 · 숏폼",
      format: "short",
      video: "assets/shortform/char_03.mp4",
      poster: "assets/shortform/char_03.jpg",
      externalUrl: "https://youtube.com/shorts/8FiWNUOnh74",
      externalLabel: "YouTube Shorts"
    }
  ];

  const HERO_WORK_ID = "work-4";

  const body = document.body;
  const header = document.querySelector(".site-header");
  const menuBtn = document.getElementById("menuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const floatNav = document.getElementById("floatNav");
  const floatNavPill = floatNav ? floatNav.querySelector(".float-nav-pill") : null;
  const hero = document.getElementById("hero");
  const heroVideo = document.getElementById("heroVideo");
  const heroMedia = document.getElementById("heroMedia");
  const heroStage = document.querySelector(".hero-stage");
  const worksGrid = document.getElementById("worksGrid");
  const widescreenBlock = document.getElementById("widescreen-works");
  const shortformBlock = document.getElementById("shortform-works");
  const editingBlock = document.getElementById("editing-works");
  const gallery = document.getElementById("gallery");
  const galleryStage = document.getElementById("galleryStage");
  const galleryTrack = document.getElementById("galleryTrack");
  const galleryTabs = document.getElementById("galleryTabs");
  const galleryThumbs = document.getElementById("galleryThumbs");
  const galleryActiveTitle = document.getElementById("galleryActiveTitle");
  const galleryActiveIndex = document.getElementById("galleryActiveIndex");

  const modal = document.getElementById("projectModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalCode = document.getElementById("modalCode");
  const modalFormat = document.getElementById("modalFormat");
  const modalMediaWrap = document.getElementById("modalMediaWrap");
  const modalMediaBox = document.getElementById("modalMediaBox");
  const modalVideo = document.getElementById("modalVideo");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalType = document.getElementById("modalType");
  const modalDuration = document.getElementById("modalDuration");
  const modalTools = document.getElementById("modalTools");
  const modalNote = document.getElementById("modalNote");
  const modalExternalSlot = document.getElementById("modalExternalSlot");

  let lastFocusedEl = null;
  let previewObserver = null;
  let modalCloseTimer = 0;

  const findWork = (workId) => WORKS.find((item) => item.id === workId) || SHORTS.find((item) => item.id === workId);

  const renderWorks = () => {
    if (!worksGrid) return;

    worksGrid.innerHTML = WORKS.map((work) => `
      <article class="work-card is-wide" data-project-id="${work.id}" data-format="wide">
        <button type="button" class="work-card-btn" aria-label="${work.title} 영상 재생">
          <div class="media-slot ratio-16-9">
            <video
              class="preview-video"
              src="${work.preview}"
              poster="${work.poster}"
              autoplay
              muted
              loop
              playsinline
              preload="metadata"
            ></video>
            <div class="media-chips">
              <span>${work.code}</span>
              <span>16:9</span>
              <span>${work.duration}</span>
            </div>
            <span class="play-pill" aria-hidden="true"><span></span></span>
          </div>
          <div class="work-meta">
            <div class="chip-row">
              <span>${work.type}</span>
              <span>${work.duration}</span>
            </div>
            <h3>${work.title}</h3>
            <p>${work.description}</p>
          </div>
        </button>
      </article>
    `).join("");
  };

  const bindPreviewObserver = () => {
    const previews = Array.from(document.querySelectorAll(".preview-video"));
    if (!previews.length) return;

    if (reduceMotion) {
      previews.forEach((video) => {
        video.pause();
        video.removeAttribute("autoplay");
      });
      return;
    }

    if (!("IntersectionObserver" in window)) {
      previews.forEach((video) => {
        video.play().catch(() => {});
      });
      return;
    }

    if (previewObserver) previewObserver.disconnect();

    previewObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (!(video instanceof HTMLVideoElement)) return;
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.2, rootMargin: "80px 0px" }
    );

    previews.forEach((video) => previewObserver.observe(video));
  };

  const pausePreviewVideos = () => {
    document.querySelectorAll(".preview-video, .gallery-preview").forEach((video) => {
      video.pause();
    });
  };

  const resumeVisiblePreviews = () => {
    if (reduceMotion) return;
    document.querySelectorAll(".preview-video").forEach((video) => {
      const rect = video.getBoundingClientRect();
      const visible = rect.bottom > 0 && rect.top < window.innerHeight;
      if (visible) video.play().catch(() => {});
    });
    if (typeof resumeGalleryPreview === "function") resumeGalleryPreview();
  };

  const renderExternalSlot = (work) => {
    if (!modalExternalSlot) return;

    const url = (work.externalUrl || "").trim();
    const label = work.externalLabel || "외부 링크로 보기";

    if (url) {
      modalExternalSlot.hidden = false;
      modalExternalSlot.innerHTML = `
        <a
          class="external-link-btn is-ready"
          href="${url}"
          target="_blank"
          rel="noopener noreferrer"
        >${label} ↗</a>
      `;
      return;
    }

    modalExternalSlot.hidden = true;
    modalExternalSlot.innerHTML = "";
  };

  const stopModalVideo = () => {
    if (!modalVideo) return;
    modalVideo.pause();
    try {
      modalVideo.currentTime = 0;
    } catch (error) {
      // 메타데이터가 아직 없으면 currentTime 설정이 실패할 수 있습니다.
    }
    modalVideo.removeAttribute("src");
    modalVideo.removeAttribute("poster");
    modalVideo.load();
  };

  const openModal = (workId, triggerEl) => {
    const work = findWork(workId);
    if (!work || !modal || !modalVideo) return;

    const isShort = work.format === "short";

    window.clearTimeout(modalCloseTimer);
    lastFocusedEl = triggerEl || document.activeElement;
    modalCode.textContent = work.code;
    modalFormat.textContent = isShort ? "숏폼" : "와이드 16:9";
    modalTitle.textContent = work.title;
    modalDesc.textContent = work.description;
    modalType.textContent = work.type;
    modalDuration.textContent = isShort ? `숏폼 · ${work.duration}` : `16:9 · ${work.duration}`;
    modalTools.textContent = isShort
      ? "생성형 AI · 캐릭터 영상"
      : "Adobe Premiere Pro · After Effects · 생성형 AI";
    if (modalNote) {
      modalNote.textContent = work.description;
    }

    modalMediaBox.className = isShort
      ? "media-slot ratio-shortform modal-player-slot"
      : "media-slot ratio-16-9 modal-player-slot";
    modalMediaWrap.classList.toggle("is-shortform", isShort);

    modalVideo.poster = work.poster;
    modalVideo.src = work.video;
    modalVideo.setAttribute("controls", "");
    modalVideo.setAttribute("playsinline", "");
    modalVideo.autoplay = true;

    renderExternalSlot(work);
    pausePreviewVideos();
    if (heroVideo) heroVideo.pause();

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    body.style.overflow = "hidden";
    if (reduceMotion) {
      modal.classList.add("is-open");
    } else {
      window.requestAnimationFrame(() => modal.classList.add("is-open"));
    }
    modalCloseBtn.focus();

    const playPromise = modalVideo.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {});
    }
  };

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    stopModalVideo();
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    const finish = () => {
      modal.hidden = true;
      body.style.overflow = "";
      if (heroVideo) heroVideo.play().catch(() => {});
      resumeVisiblePreviews();
      if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        lastFocusedEl.focus();
      }
    };
    if (reduceMotion) finish();
    else modalCloseTimer = window.setTimeout(finish, 420);
  };

  const bindWorkCards = () => {
    document.querySelectorAll(".work-card[data-project-id]").forEach((card) => {
      const btn = card.querySelector(".work-card-btn");
      const workId = card.getAttribute("data-project-id");
      if (!btn || !workId) return;
      btn.addEventListener("click", () => openModal(workId, btn));
    });
  };

  const setMenuOpen = (isOpen) => {
    if (!menuBtn || !mobileDrawer) return;
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.setAttribute("aria-label", isOpen ? "모바일 메뉴 닫기" : "모바일 메뉴 열기");
    mobileDrawer.hidden = !isOpen;
  };

  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener("click", () => setMenuOpen(mobileDrawer.hidden));
    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });
  }

  const movePill = (pill, target, inset = 0) => {
    if (!pill || !target) return;
    const parent = pill.parentElement;
    if (!parent) return;
    const parentRect = parent.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    pill.style.width = `${Math.max(0, targetRect.width - inset * 2)}px`;
    pill.style.transform = `translate3d(${targetRect.left - parentRect.left + inset}px, 0, 0)`;
  };

  const syncFloatNavPill = () => {
    if (!floatNav || !floatNavPill) return;
    const active = floatNav.querySelector("a.is-active");
    if (!active || !floatNav.classList.contains("is-visible")) {
      floatNavPill.classList.remove("is-ready");
      return;
    }
    movePill(floatNavPill, active);
    floatNavPill.classList.add("is-ready");
  };

  const updateChrome = () => {
    const isDesignPage = body.classList.contains("design-page");
    const pastHero = isDesignPage || window.scrollY > (hero ? hero.offsetHeight * 0.72 : 480);
    if (header) header.classList.toggle("is-scrolled", pastHero);
    if (floatNav) {
      floatNav.hidden = false;
      floatNav.classList.toggle("is-visible", pastHero);
      body.classList.toggle("has-float-nav", pastHero);
    }
    if (window.innerWidth > 980) setMenuOpen(false);
    syncFloatNavPill();
  };

  let galleryIndex = 0;
  let galleryTabMode = "all";
  let galleryInView = false;
  let resumeGalleryPreview = () => {};

  const wrapIndex = (index) => (index + WORKS.length) % WORKS.length;

  const renderGallery = () => {
    if (!galleryTrack || !galleryThumbs) return;

    galleryTrack.innerHTML = WORKS.map((work, index) => `
      <article
        class="gallery-card"
        data-index="${index}"
        data-project-id="${work.id}"
        aria-label="${work.title} 영상 재생, ${work.duration}"
      >
        <img src="${work.poster}" alt="${work.title}" />
        <video
          class="gallery-preview"
          src="${work.preview}"
          poster="${work.poster}"
          muted
          loop
          playsinline
          preload="metadata"
        ></video>
        <div class="gallery-card-tint" aria-hidden="true"></div>
        <div class="gallery-card-pills">
          <span>${work.code}</span>
          <span>${work.title} · ${work.duration}</span>
        </div>
      </article>
    `).join("");

    galleryThumbs.innerHTML = WORKS.map((work, index) => `
      <button
        type="button"
        class="gallery-thumb"
        data-index="${index}"
        aria-label="${work.title} 보기"
      >
        <img src="${work.poster}" alt="" />
      </button>
    `).join("");
  };

  const setGalleryTab = (mode) => {
    galleryTabMode = mode;
    if (!galleryTabs) return;
    galleryTabs.querySelectorAll(".gallery-tab").forEach((tab) => {
      const active = tab.getAttribute("data-gallery-tab") === String(mode);
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
  };

  const pauseGalleryVideos = () => {
    document.querySelectorAll(".gallery-preview").forEach((video) => {
      video.pause();
      video.classList.remove("is-ready");
    });
  };

  const playCenterPreview = () => {
    pauseGalleryVideos();
    if (!galleryInView || (modal && !modal.hidden)) return;
    const card = galleryTrack ? galleryTrack.querySelector(`.gallery-card[data-index="${galleryIndex}"]`) : null;
    const video = card ? card.querySelector(".gallery-preview") : null;
    if (!video) return;
    const markReady = () => video.classList.add("is-ready");
    video.addEventListener("playing", markReady, { once: true });
    const playPromise = video.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise.then(markReady).catch(() => {});
    }
  };

  resumeGalleryPreview = () => {
    playCenterPreview();
  };

  const applyGalleryState = () => {
    if (!galleryTrack) return;
    const prev = wrapIndex(galleryIndex - 1);
    const next = wrapIndex(galleryIndex + 1);

    galleryTrack.querySelectorAll(".gallery-card").forEach((card) => {
      const index = Number(card.getAttribute("data-index"));
      card.classList.toggle("is-center", index === galleryIndex);
      card.classList.toggle("is-prev", index === prev);
      card.classList.toggle("is-next", index === next);
      card.setAttribute("aria-hidden", index === galleryIndex || index === prev || index === next ? "false" : "true");
    });

    if (galleryThumbs) {
      galleryThumbs.querySelectorAll(".gallery-thumb").forEach((thumb) => {
        thumb.classList.toggle("is-active", Number(thumb.getAttribute("data-index")) === galleryIndex);
      });
    }

    const work = WORKS[galleryIndex];
    if (galleryActiveTitle) galleryActiveTitle.textContent = work.title;
    if (galleryActiveIndex) {
      galleryActiveIndex.textContent = `${String(galleryIndex + 1).padStart(2, "0")} / ${String(WORKS.length).padStart(2, "0")}`;
    }

    playCenterPreview();
  };

  let galleryHoverTimer = 0;
  let galleryHoverCooldownUntil = 0;
  const GALLERY_HOVER_DELAY_MS = 180;
  const GALLERY_HOVER_COOLDOWN_MS = 650;

  const clearGalleryHoverSlide = () => {
    window.clearTimeout(galleryHoverTimer);
    galleryHoverTimer = 0;
  };

  const goToGallery = (index, tabMode) => {
    clearGalleryHoverSlide();
    galleryIndex = wrapIndex(index);
    galleryHoverCooldownUntil = performance.now() + GALLERY_HOVER_COOLDOWN_MS;
    if (tabMode !== undefined) setGalleryTab(tabMode);
    else setGalleryTab(String(galleryIndex));
    applyGalleryState();
  };

  const initGalleryCarousel = () => {
    if (!gallery || !galleryTrack) return;

    applyGalleryState();

    if (galleryTabs) {
      galleryTabs.querySelectorAll(".gallery-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
          const value = tab.getAttribute("data-gallery-tab");
          if (value === "all") {
            goToGallery(galleryIndex, "all");
            return;
          }
          goToGallery(Number(value), value);
        });
      });
    }

    if (galleryThumbs) {
      galleryThumbs.querySelectorAll(".gallery-thumb").forEach((thumb) => {
        thumb.addEventListener("click", () => goToGallery(Number(thumb.getAttribute("data-index"))));
      });
    }

    galleryTrack.querySelectorAll(".gallery-card").forEach((card) => {
      card.addEventListener("click", () => {
        if (suppressCardClick) {
          suppressCardClick = false;
          return;
        }
        const index = Number(card.getAttribute("data-index"));
        if (index === galleryIndex) {
          openModal(card.getAttribute("data-project-id"), card);
          return;
        }
        if (card.classList.contains("is-prev") || card.classList.contains("is-next")) {
          goToGallery(index);
        }
      });

      card.addEventListener("pointerenter", (event) => {
        if (event.pointerType !== "mouse") return;
        if (!card.classList.contains("is-prev") && !card.classList.contains("is-next")) return;
        clearGalleryHoverSlide();
        galleryHoverTimer = window.setTimeout(() => {
          galleryHoverTimer = 0;
          if (performance.now() < galleryHoverCooldownUntil) return;
          if (!card.classList.contains("is-prev") && !card.classList.contains("is-next")) return;
          goToGallery(Number(card.getAttribute("data-index")));
        }, GALLERY_HOVER_DELAY_MS);
      });

      card.addEventListener("pointerleave", () => {
        clearGalleryHoverSlide();
      });
    });

    gallery.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goToGallery(galleryIndex - 1);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goToGallery(galleryIndex + 1);
      }
    });

    const swipeTarget = galleryStage || gallery;
    let swipeX = 0;
    let swiping = false;
    let suppressCardClick = false;
    swipeTarget.addEventListener("pointerdown", (event) => {
      if (event.target.closest(".gallery-switcher, .gallery-tabs")) return;
      swiping = true;
      swipeX = event.clientX;
    });
    swipeTarget.addEventListener("pointerup", (event) => {
      if (!swiping) return;
      swiping = false;
      const delta = event.clientX - swipeX;
      if (Math.abs(delta) < 42) return;
      suppressCardClick = true;
      if (delta < 0) goToGallery(galleryIndex + 1);
      else goToGallery(galleryIndex - 1);
    });
    swipeTarget.addEventListener("pointercancel", () => {
      swiping = false;
    });

    if ("IntersectionObserver" in window) {
      const galleryObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            galleryInView = entry.isIntersecting;
            if (galleryInView) playCenterPreview();
            else pauseGalleryVideos();
          });
        },
        { threshold: 0.28 }
      );
      galleryObserver.observe(gallery);
    } else {
      galleryInView = true;
      playCenterPreview();
    }
  };

  renderWorks();
  bindWorkCards();
  bindPreviewObserver();
  renderGallery();
  initGalleryCarousel();

  const openHeroShowreel = (event) => {
    if (event) event.preventDefault();
    openModal(HERO_WORK_ID, heroVideo);
  };

  if (heroMedia) {
    heroMedia.addEventListener("click", openHeroShowreel);
  }

  if (heroVideo) {
    const playHero = () => {
      heroVideo.play().catch(() => {});
    };
    playHero();
    heroVideo.addEventListener("loadeddata", playHero);
  }

  updateChrome();
  window.addEventListener("scroll", updateChrome, { passive: true });
  window.addEventListener("resize", updateChrome, { passive: true });

  const unlockHeroMotion = () => {
    body.classList.add("hero-entered");
  };
  if (reduceMotion) {
    unlockHeroMotion();
  } else {
    window.setTimeout(unlockHeroMotion, 1200);
  }

  if (!reduceMotion && hero && finePointer && heroStage) {
    let pointerX = 0;
    let pointerY = 0;
    let rafId = 0;

    const renderHeroMotion = (time) => {
      const t = time / 1000;
      const floatStage = Math.sin(t * 0.42) * 3.4;
      heroStage.style.setProperty("--stage-x", `${pointerX * 8}px`);
      heroStage.style.setProperty("--stage-y", `${pointerY * 6 + floatStage}px`);
      rafId = window.requestAnimationFrame(renderHeroMotion);
    };

    hero.addEventListener("pointermove", (event) => {
      const rect = hero.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    }, { passive: true });

    hero.addEventListener("pointerleave", () => {
      pointerX = 0;
      pointerY = 0;
    });

    rafId = window.requestAnimationFrame(renderHeroMotion);
    window.addEventListener("pagehide", () => window.cancelAnimationFrame(rafId), { once: true });
  }

  const revealSelector = [
    ".split-head",
    ".center-head",
    ".stat-card",
    ".work-card",
    ".edit-card",
    ".design-card",
    ".soft-card",
    ".about-visual",
    ".about-copy",
    ".origin-list li"
  ].join(",");

  const revealItems = Array.from(document.querySelectorAll(revealSelector));
  revealItems.forEach((el, index) => {
    el.setAttribute("data-reveal", "");
    const group = el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : index;
    el.style.setProperty("--reveal-delay", `${Math.min(group, 5) * 0.07}s`);
  });

  const revealElement = (el) => {
    el.classList.add("is-revealed");
  };

  const revealVisibleNow = () => {
    const limit = window.innerHeight * 0.94;
    revealItems.forEach((el) => {
      if (el.classList.contains("is-revealed")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < limit && rect.bottom > 0) revealElement(el);
    });
  };

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(revealElement);
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          revealElement(entry.target);
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
    revealVisibleNow();
    window.addEventListener("scroll", revealVisibleNow, { passive: true });
    window.addEventListener("resize", revealVisibleNow, { passive: true });
    window.setTimeout(() => {
      revealItems.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.15) revealElement(el);
      });
    }, 900);
    window.setTimeout(() => {
      revealItems.forEach(revealElement);
    }, 1800);
  }

  const statNums = Array.from(document.querySelectorAll(".stat-num"));
  const setStatFinal = () => {
    statNums.forEach((el) => {
      el.textContent = el.getAttribute("data-count") || el.textContent;
    });
  };

  const animateCount = (el) => {
    const target = Number(el.getAttribute("data-count"));
    if (!Number.isFinite(target) || reduceMotion) {
      el.textContent = String(target || el.textContent);
      return;
    }
    const duration = 880;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) window.requestAnimationFrame(tick);
    };
    window.requestAnimationFrame(tick);
  };

  if (statNums.length) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      setStatFinal();
    } else {
      statNums.forEach((el) => {
        el.textContent = "0";
      });
      const statsObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            statNums.forEach(animateCount);
            statsObserver.disconnect();
          });
        },
        { threshold: 0.4 }
      );
      const overview = document.getElementById("overview");
      if (overview) statsObserver.observe(overview);
      else setStatFinal();
      window.setTimeout(() => {
        if (statNums.some((el) => el.textContent === "0")) {
          statNums.forEach(animateCount);
        }
      }, 2400);
    }
  }

  const worksFilter = document.getElementById("worksFilter");
  const filterPill = worksFilter ? worksFilter.querySelector(".filter-pill") : null;
  const filterTabs = Array.from(document.querySelectorAll(".works .pill-tab"));

  const syncFilterPill = () => {
    const active = worksFilter ? worksFilter.querySelector(".pill-tab.is-active") : null;
    movePill(filterPill, active);
  };

  const applyFilter = (filter) => {
    const showWide = filter === "all" || filter === "wide";
    const showShort = filter === "all" || filter === "short";
    const showEdit = filter === "all" || filter === "edit";

    if (widescreenBlock) widescreenBlock.hidden = !showWide;
    if (shortformBlock) shortformBlock.hidden = !showShort;
    if (editingBlock) editingBlock.hidden = !showEdit;

    document.querySelectorAll(".work-card").forEach((card) => {
      const format = card.getAttribute("data-format");
      const show = filter === "all" || format === filter;
      window.clearTimeout(card._filterTimer);

      if (show) {
        card.classList.remove("is-hidden");
        card.removeAttribute("aria-hidden");
        if (reduceMotion) {
          card.classList.remove("is-filtered-out");
        } else {
          card.classList.add("is-filtered-out");
          window.requestAnimationFrame(() => {
            window.requestAnimationFrame(() => card.classList.remove("is-filtered-out"));
          });
        }
      } else if (reduceMotion) {
        card.classList.add("is-filtered-out", "is-hidden");
        card.setAttribute("aria-hidden", "true");
      } else {
        card.classList.add("is-filtered-out");
        card.setAttribute("aria-hidden", "true");
        card._filterTimer = window.setTimeout(() => {
          if (card.classList.contains("is-filtered-out")) card.classList.add("is-hidden");
        }, 420);
      }
    });

    pausePreviewVideos();
    if (showWide || showShort) resumeVisiblePreviews();
    window.requestAnimationFrame(syncFilterPill);
    window.requestAnimationFrame(revealVisibleNow);
  };

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.getAttribute("data-filter");
      filterTabs.forEach((item) => {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
      });
      syncFilterPill();
      applyFilter(filter);
    });
  });

  syncFilterPill();
  window.addEventListener("resize", syncFilterPill, { passive: true });

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modal) {
    modal.setAttribute("aria-hidden", "true");
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });
  }

  const lightbox = document.getElementById("designLightbox");
  const lightboxBody = document.getElementById("lightboxBody");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxSubtitle = document.getElementById("lightboxSubtitle");
  const lightboxPages = document.getElementById("lightboxPages");
  const lightboxClose = document.getElementById("lightboxClose");
  let lastLightboxTrigger = null;

  const closeLightbox = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    body.style.overflow = "";
    if (lightboxBody) lightboxBody.innerHTML = "";
    if (lastLightboxTrigger && typeof lastLightboxTrigger.focus === "function") {
      lastLightboxTrigger.focus();
    }
  };

  const openLightbox = (card) => {
    if (!lightbox || !lightboxBody || !card) return;
    const title = card.getAttribute("data-design-title") || "디자인 작업";
    const subtitle = card.getAttribute("data-design-subtitle") || "";
    const slug = card.getAttribute("data-design-slug") || "";
    const pages = Number(card.getAttribute("data-design-pages") || "0");
    lastLightboxTrigger = card;
    if (lightboxTitle) lightboxTitle.textContent = title;
    if (lightboxSubtitle) lightboxSubtitle.textContent = subtitle;
    if (lightboxPages) lightboxPages.textContent = `${pages}P`;
    lightboxBody.innerHTML = Array.from({ length: pages }, (_, index) => {
      const page = String(index + 1).padStart(2, "0");
      const loading = index >= 2 ? ' loading="lazy"' : "";
      return `<img src="assets/design/proj/${slug}/${page}.jpg" alt="${title} ${page}페이지"${loading} />`;
    }).join("");
    lightbox.hidden = false;
    body.style.overflow = "hidden";
    lightboxBody.scrollTop = 0;
    if (lightboxClose) lightboxClose.focus();
  };

  document.querySelectorAll(".design-card").forEach((card) => {
    card.addEventListener("click", () => openLightbox(card));
  });

  const designFilter = document.getElementById("designFilter");
  if (designFilter) {
    const designFilterTabs = Array.from(designFilter.querySelectorAll("[data-design-filter]"));
    const archiveCards = Array.from(document.querySelectorAll(".archive-card"));

    const applyDesignFilter = (filter) => {
      archiveCards.forEach((card) => {
        const category = card.getAttribute("data-design-category");
        const show = filter === "all" || category === filter;
        card.classList.toggle("is-hidden", !show);
        card.toggleAttribute("hidden", !show);
        if (show) card.removeAttribute("aria-hidden");
        else card.setAttribute("aria-hidden", "true");
      });

      designFilterTabs.forEach((tab) => {
        const active = tab.getAttribute("data-design-filter") === filter;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
      });
    };

    designFilterTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        applyDesignFilter(tab.getAttribute("data-design-filter") || "all");
      });
    });
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeLightbox();
      closeModal();
      setMenuOpen(false);
    }
  });

  const navLinks = Array.from(document.querySelectorAll(".site-nav a, .float-nav a"));
  const sections = ["gallery", "works", "shortform-works", "design", "about", "expertise"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const setActiveSection = (id) => {
    const targetId = `#${id}`;
    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      const isShortAlias = id === "shortform-works" && href === "#works" && link.closest(".site-nav");
      link.classList.toggle("is-active", href === targetId || isShortAlias);
    });
    syncFloatNavPill();
  };

  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
  }

  window.addEventListener("resize", syncFloatNavPill, { passive: true });
})();
