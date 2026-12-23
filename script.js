/* ==========================================================================
   FRAME ARCHIVE — 포트폴리오 인터랙션
   - 헤더 스크롤 상태 / 모바일 메뉴
   - 작업 필터, 길게 눌러 콘셉트 보기, 상세 모달
   - 비포·애프터 드래그 슬라이더 (마우스 + 터치)
   - FAQ 아코디언, 하단 플로팅 내비
   - 히어로 등장, 스크롤 리빌, 마이크로 인터랙션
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

  // 프로젝트 상세 데이터. 실제 제목·영상 경로가 정해지면 여기와 index.html 카드를 함께 교체하세요.
  const PROJECTS = {
    "w-01": {
      code: "W-01",
      format: "와이드 16:9",
      ratioClass: "ratio-16-9",
      ratioLabel: "16:9",
      isShortform: false,
      scene: "scene-w01",
      type: "브랜드·제품 필름",
      duration: "16:9 · 러닝타임 추후 기입",
      title: "브랜드·제품 필름",
      desc: "제품의 핵심 특징과 브랜드 무드를 정돈된 구도·조명·질감으로 담아낸 대표 가로형 AI 영상 프로젝트입니다.",
      tools: "Adobe Premiere Pro · After Effects · 생성형 AI",
      note: "브랜드 콘셉트, 핵심 전달 메시지, 색감·조명·구도 의도를 실제 결과물에 맞춰 정리합니다."
    },
    "w-02": {
      code: "W-02",
      format: "와이드 16:9",
      ratioClass: "ratio-16-9",
      ratioLabel: "16:9",
      isShortform: false,
      scene: "scene-w02",
      type: "제품 콘셉트 영상",
      duration: "16:9 · 러닝타임 추후 기입",
      title: "제품 콘셉트 영상",
      desc: "제품의 장점과 사용 맥락을 직관적으로 보여주는 두 번째 개인 가로형 영상 프로젝트입니다.",
      tools: "Adobe Photoshop · Premiere Pro · 생성형 AI",
      note: "제품 장점과 사용 맥락이 한눈에 읽히도록 컷 구성과 메시지를 정리합니다."
    },
    "w-03": {
      code: "W-03",
      format: "와이드 16:9",
      ratioClass: "ratio-16-9",
      ratioLabel: "16:9",
      isShortform: false,
      scene: "scene-w03",
      type: "브랜드 필름",
      duration: "16:9 · 러닝타임 추후 기입",
      title: "브랜드 필름",
      desc: "색감, 미장센, 사운드 리듬을 중심으로 브랜드 세계관을 표현하는 세 번째 개인 가로형 영상 프로젝트입니다.",
      tools: "Adobe Illustrator · After Effects · 생성형 AI",
      note: "색감, 미장센, 사운드 리듬을 중심으로 브랜드 세계관을 기록합니다."
    },
    "s-01": {
      code: "S-01",
      format: "숏폼 9:16",
      ratioClass: "ratio-9-16",
      ratioLabel: "9:16",
      isShortform: true,
      scene: "scene-s01",
      type: "숏폼 콘텐츠",
      duration: "9:16 · 00:15",
      title: "숏폼 프로젝트 01",
      desc: "짧은 호흡 안에서 제품의 첫인상과 핵심 포인트를 전달하는 세로형(9:16) 영상 프로젝트입니다.",
      tools: "Adobe Premiere Pro · 생성형 AI",
      note: "초반 훅, 핵심 제품 장점, 엔딩 메시지 순으로 세로형 흐름을 정리합니다."
    },
    "s-02": {
      code: "S-02",
      format: "숏폼 9:16",
      ratioClass: "ratio-9-16",
      ratioLabel: "9:16",
      isShortform: true,
      scene: "scene-s02",
      type: "AI 캐릭터·제품 숏폼",
      duration: "9:16 · 00:30",
      title: "숏폼 프로젝트 02",
      desc: "흥미와 메시지를 균형 있게 연결하여 기억에 남도록 연출한 두 번째 세로형(9:16) 영상 프로젝트입니다.",
      tools: "Adobe Photoshop · After Effects · 생성형 AI",
      note: "캐릭터와 제품 메시지가 함께 기억되도록 리듬과 엔딩을 정리합니다."
    }
  };

  const PRESETS = {
    concept: {
      beforeClass: "scene-before-concept",
      afterClass: "scene-after-concept",
      caption: "콘셉트 스케치를 시네마틱 브랜드 프레임으로 확장합니다. 핸들을 드래그해 전후를 비교해 보세요."
    },
    still: {
      beforeClass: "scene-before-still",
      afterClass: "scene-after-still",
      caption: "정지 스틸을 움직임이 느껴지는 모션 프레임으로 확장합니다. 핸들을 드래그해 전후를 비교해 보세요."
    },
    prompt: {
      beforeClass: "scene-before-prompt",
      afterClass: "scene-after-prompt",
      caption: "프롬프트 문장을 룩북 톤의 완성 화면으로 옮깁니다. 핸들을 드래그해 전후를 비교해 보세요."
    }
  };

  const body = document.body;
  const header = document.querySelector(".site-header");
  const menuBtn = document.getElementById("menuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const floatNav = document.getElementById("floatNav");
  const floatNavPill = floatNav ? floatNav.querySelector(".float-nav-pill") : null;
  const hero = document.getElementById("hero");
  const heroVideo = document.getElementById("heroVideo");
  const heroStage = document.querySelector(".hero-stage");
  const promptChip = document.querySelector(".prompt-chip");
  const selectFrame = document.querySelector(".select-frame");

  // 쇼릴 source가 없으면 빈 video의 검은 화면을 숨기고 밝은 플레이스홀더를 보여 줍니다.
  if (heroVideo && !heroVideo.getAttribute("src") && !heroVideo.querySelector("source")) {
    heroVideo.hidden = true;
  }

  const modal = document.getElementById("projectModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalCode = document.getElementById("modalCode");
  const modalFormat = document.getElementById("modalFormat");
  const modalMediaWrap = document.getElementById("modalMediaWrap");
  const modalMediaBox = document.getElementById("modalMediaBox");
  const modalRatioLabel = document.getElementById("modalRatioLabel");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalType = document.getElementById("modalType");
  const modalDuration = document.getElementById("modalDuration");
  const modalTools = document.getElementById("modalTools");
  const modalNote = document.getElementById("modalNote");

  let lastFocusedEl = null;
  let modalCloseTimer = 0;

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
    const active = floatNav.querySelector("a.is-active:not(.float-cta)");
    if (!active || !floatNav.classList.contains("is-visible")) {
      floatNavPill.classList.remove("is-ready");
      return;
    }
    movePill(floatNavPill, active);
    floatNavPill.classList.add("is-ready");
  };

  // 히어로를 지나면 헤더를 밝은 바로, 하단 내비를 표시
  const updateChrome = () => {
    const pastHero = window.scrollY > (hero ? hero.offsetHeight * 0.72 : 480);
    if (header) header.classList.toggle("is-scrolled", pastHero);
    if (floatNav) {
      floatNav.hidden = false;
      floatNav.classList.toggle("is-visible", pastHero);
      body.classList.toggle("has-float-nav", pastHero);
    }
    if (window.innerWidth > 980) setMenuOpen(false);
    syncFloatNavPill();
  };

  updateChrome();
  window.addEventListener("scroll", updateChrome, { passive: true });
  window.addEventListener("resize", updateChrome, { passive: true });

  // 히어로 등장 이후 패럴랙스/플로팅이 transform을 이어받도록 애니메이션을 해제합니다.
  const unlockHeroMotion = () => {
    body.classList.add("hero-entered");
  };
  if (reduceMotion) {
    unlockHeroMotion();
  } else {
    window.setTimeout(unlockHeroMotion, 1200);
  }

  if (!reduceMotion && hero && finePointer) {
    let pointerX = 0;
    let pointerY = 0;
    let rafId = 0;

    const renderHeroMotion = (time) => {
      const t = time / 1000;
      const floatChip = Math.sin(t * 0.7) * 3.2;
      const floatFrame = Math.cos(t * 0.55) * 4.1;
      const floatStage = Math.sin(t * 0.42) * 3.4;

      if (promptChip) {
        promptChip.style.setProperty("--chip-x", `${pointerX * 10}px`);
        promptChip.style.setProperty("--chip-y", `${pointerY * 8 + floatChip}px`);
      }
      if (selectFrame) {
        selectFrame.style.setProperty("--frame-x", `${pointerX * 16}px`);
        selectFrame.style.setProperty("--frame-y", `${pointerY * 12 + floatFrame}px`);
      }
      if (heroStage) {
        heroStage.style.setProperty("--stage-x", `${pointerX * 8}px`);
        heroStage.style.setProperty("--stage-y", `${pointerY * 6 + floatStage}px`);
      }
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

  // 스크롤 리빌: JS 실패 시에도 콘텐츠가 숨겨지지 않도록 기본은 보이고, motion-ready에서만 숨깁니다.
  const revealSelector = [
    ".split-head",
    ".center-head",
    ".stat-card",
    ".work-card",
    ".compare-stage-wrap",
    ".soft-card",
    ".about-visual",
    ".about-copy",
    ".contact-panel",
    ".faq-block",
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
  }

  // 오버뷰 숫자 카운트업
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

  // 작업 필터 + 슬라이딩 필 인디케이터
  const worksFilter = document.getElementById("worksFilter");
  const filterPill = worksFilter ? worksFilter.querySelector(".filter-pill") : null;
  const filterTabs = Array.from(document.querySelectorAll(".works .pill-tab"));
  const workCards = Array.from(document.querySelectorAll(".work-card"));
  const worksRail = document.getElementById("worksRail");

  const syncFilterPill = () => {
    const active = worksFilter ? worksFilter.querySelector(".pill-tab.is-active") : null;
    movePill(filterPill, active);
  };

  const applyFilter = (filter) => {
    workCards.forEach((card) => {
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
      if (worksRail) worksRail.scrollTo({ left: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  });

  syncFilterPill();
  window.addEventListener("resize", syncFilterPill, { passive: true });

  const openModal = (projectId, triggerEl) => {
    const data = PROJECTS[projectId];
    if (!data || !modal) return;

    window.clearTimeout(modalCloseTimer);
    lastFocusedEl = triggerEl || document.activeElement;
    modalCode.textContent = data.code;
    modalFormat.textContent = data.format;
    modalRatioLabel.textContent = data.ratioLabel;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modalType.textContent = data.type;
    modalDuration.textContent = data.duration;
    modalTools.textContent = data.tools;
    if (modalNote) modalNote.textContent = data.note;

    modalMediaBox.className = `media-slot ${data.ratioClass} ${data.scene}`;
    modalMediaWrap.classList.toggle("is-shortform", data.isShortform);

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    body.style.overflow = "hidden";
    if (reduceMotion) {
      modal.classList.add("is-open");
    } else {
      window.requestAnimationFrame(() => modal.classList.add("is-open"));
    }
    modalCloseBtn.focus();
  };

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    const finish = () => {
      modal.hidden = true;
      body.style.overflow = "";
      if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        lastFocusedEl.focus();
      }
    };
    if (reduceMotion) finish();
    else modalCloseTimer = window.setTimeout(finish, 420);
  };

  // 길게 누르면 콘셉트 프레임, 짧게 누르면 상세 모달
  const HOLD_MS = 220;

  workCards.forEach((card) => {
    const btn = card.querySelector(".work-card-btn");
    const projectId = card.getAttribute("data-project-id");
    if (!btn || !projectId) return;

    let holdTimer = null;
    let held = false;

    const startHold = () => {
      held = false;
      holdTimer = window.setTimeout(() => {
        held = true;
        card.classList.add("is-holding");
      }, HOLD_MS);
    };

    const endHold = (openIfClick) => {
      window.clearTimeout(holdTimer);
      card.classList.remove("is-holding");
      if (openIfClick && !held) openModal(projectId, btn);
      held = false;
    };

    btn.addEventListener("pointerdown", startHold);
    btn.addEventListener("pointerup", () => endHold(true));
    btn.addEventListener("pointerleave", () => endHold(false));
    btn.addEventListener("pointercancel", () => endHold(false));
    btn.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openModal(projectId, btn);
      }
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modal) {
    modal.setAttribute("aria-hidden", "true");
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
      setMenuOpen(false);
    }
  });

  // 비교 슬라이더
  const stage = document.getElementById("compareStage");
  const beforeLayer = document.getElementById("compareBefore");
  const afterLayer = document.getElementById("compareAfter");
  const handle = document.getElementById("compareHandle");
  const caption = document.getElementById("compareCaption");
  const presetTabs = Array.from(document.querySelectorAll(".compare .pill-tab"));

  let sliderValue = 50;
  let dragging = false;
  let nudgeRaf = 0;
  let nudgePlayed = false;
  let nudgeCancelled = false;

  const setSlider = (value) => {
    sliderValue = Math.min(100, Math.max(0, value));
    if (beforeLayer) beforeLayer.style.width = `${sliderValue}%`;
    if (handle) {
      handle.style.left = `${sliderValue}%`;
      handle.setAttribute("aria-valuenow", String(Math.round(sliderValue)));
    }
  };

  const valueFromPointer = (clientX) => {
    if (!stage) return sliderValue;
    const rect = stage.getBoundingClientRect();
    return ((clientX - rect.left) / rect.width) * 100;
  };

  const cancelNudge = () => {
    nudgeCancelled = true;
    if (nudgeRaf) window.cancelAnimationFrame(nudgeRaf);
    nudgeRaf = 0;
    if (stage) stage.classList.remove("is-nudging");
  };

  const playNudge = () => {
    if (!stage || nudgePlayed || nudgeCancelled || reduceMotion) return;
    nudgePlayed = true;
    stage.classList.add("is-nudging");
    const start = performance.now();
    const duration = 1700;

    const tick = (now) => {
      if (nudgeCancelled) return;
      const t = Math.min(1, (now - start) / duration);
      const wave = Math.sin(t * Math.PI * 2) * (1 - t) * 12;
      setSlider(50 + wave);
      if (t < 1) {
        nudgeRaf = window.requestAnimationFrame(tick);
      } else {
        setSlider(50);
        stage.classList.remove("is-nudging");
      }
    };

    nudgeRaf = window.requestAnimationFrame(tick);
  };

  if (stage && handle) {
    const onPointerMove = (event) => {
      if (!dragging) return;
      setSlider(valueFromPointer(event.clientX));
    };

    const stopDrag = () => {
      dragging = false;
    };

    stage.addEventListener("pointerdown", (event) => {
      cancelNudge();
      dragging = true;
      stage.setPointerCapture(event.pointerId);
      setSlider(valueFromPointer(event.clientX));
    });
    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerup", stopDrag);
    stage.addEventListener("pointercancel", stopDrag);

    handle.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") cancelNudge();
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setSlider(sliderValue - 4);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setSlider(sliderValue + 4);
      }
    });

    if (!reduceMotion && "IntersectionObserver" in window) {
      const compareObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            playNudge();
            compareObserver.disconnect();
          });
        },
        { threshold: 0.45 }
      );
      compareObserver.observe(stage);
    }
  }

  presetTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const preset = tab.getAttribute("data-preset");
      const data = PRESETS[preset];
      if (!data || !stage) return;

      presetTabs.forEach((item) => {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
      });

      stage.setAttribute("data-preset", preset);
      if (beforeLayer) beforeLayer.className = `compare-layer compare-before ${data.beforeClass}`;
      if (afterLayer) afterLayer.className = `compare-layer compare-after ${data.afterClass}`;
      if (caption) caption.textContent = data.caption;
      cancelNudge();
      setSlider(50);
    });
  });

  setSlider(50);

  // FAQ 아코디언
  document.querySelectorAll(".accordion-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const expanded = trigger.getAttribute("aria-expanded") === "true";
      document.querySelectorAll(".accordion-item").forEach((item) => {
        const itemTrigger = item.querySelector(".accordion-trigger");
        item.classList.remove("is-open");
        if (itemTrigger) itemTrigger.setAttribute("aria-expanded", "false");
      });
      if (!expanded) {
        trigger.setAttribute("aria-expanded", "true");
        const item = trigger.closest(".accordion-item");
        if (item) item.classList.add("is-open");
      }
    });
  });

  // 섹션 활성 표시
  const navLinks = Array.from(document.querySelectorAll(".site-nav a, .float-nav a"));
  const sections = ["works", "shortform-works", "compare", "about", "contact"]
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

  // 문의 폼: 메일 클라이언트로 연결
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(contactForm);
      const subject = encodeURIComponent(`[FRAME ARCHIVE] ${data.get("type") || "협업 문의"}`);
      const bodyText = encodeURIComponent(
        `이름: ${data.get("name")}\n이메일: ${data.get("email")}\n유형: ${data.get("type")}\n\n${data.get("body")}`
      );
      window.location.href = `mailto:email@example.com?subject=${subject}&body=${bodyText}`;
    });
  }
})();
