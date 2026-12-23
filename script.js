/* ==========================================================================
   FRAME ARCHIVE — 와이어프레임 인터랙션 스크립트
   - 가이드라인 오버레이 토글
   - 모바일 메뉴 열기/닫기
   - 프로젝트 상세 와이어프레임 모달 (와이드 3개 + 숏폼 2개)
   - 실시간 뷰포트 모드 표시 및 스크롤 섹션 활성화
   ========================================================================== */

(() => {
  "use strict";

  // 임시 프로젝트 데이터 (향후 실제 영상·카피 확정 시 교체)
  const PROJECTS = {
    "w-01": {
      code: "W-01",
      format: "와이드 16:9",
      ratioClass: "ratio-16-9",
      ratioLabel: "16:9",
      isShortform: false,
      type: "와이드스크린 대표 영상 (브랜드·제품 필름 임시)",
      duration: "16:9 · 00:00 (임시)",
      title: "[임시] 와이드스크린 프로젝트 01 제목 자리",
      desc: "제품의 핵심 특징과 브랜드 무드를 정돈된 구도·조명·질감으로 담아낸 대표 가로형 AI 영상 프로젝트입니다. 실제 결과물 확정 후 제목, 설명, 스틸컷이 교체됩니다.",
      tools: "Adobe Premiere Pro · After Effects · 생성형 AI (예시)"
    },
    "w-02": {
      code: "W-02",
      format: "와이드 16:9",
      ratioClass: "ratio-16-9",
      ratioLabel: "16:9",
      isShortform: false,
      type: "와이드스크린 영상 (제품 콘셉트 영상 임시)",
      duration: "16:9 · 00:00 (임시)",
      title: "[임시] 와이드스크린 프로젝트 02 제목 자리",
      desc: "제품의 장점과 사용 맥락을 직관적으로 보여주는 두 번째 개인 가로형 영상 프로젝트입니다.",
      tools: "Adobe Photoshop · Premiere Pro · 생성형 AI (예시)"
    },
    "w-03": {
      code: "W-03",
      format: "와이드 16:9",
      ratioClass: "ratio-16-9",
      ratioLabel: "16:9",
      isShortform: false,
      type: "와이드스크린 영상 (브랜드 필름 임시)",
      duration: "16:9 · 00:00 (임시)",
      title: "[임시] 와이드스크린 프로젝트 03 제목 자리",
      desc: "색감, 미장센, 사운드 리듬을 중심으로 브랜드 세계관을 표현하는 세 번째 개인 가로형 영상 프로젝트입니다.",
      tools: "Adobe Illustrator · After Effects · 생성형 AI (예시)"
    },
    "s-01": {
      code: "S-01",
      format: "숏폼 9:16",
      ratioClass: "ratio-9-16",
      ratioLabel: "9:16",
      isShortform: true,
      type: "숏폼 프로젝트 (세로형 광고 콘텐츠 임시)",
      duration: "9:16 · 00:15 (임시)",
      title: "[임시] 숏폼 프로젝트 01 제목",
      desc: "짧은 호흡 안에서 제품의 첫인상과 핵심 포인트를 전달하는 세로형(9:16) 영상 프로젝트입니다.",
      tools: "Adobe Premiere Pro · 생성형 AI (예시)"
    },
    "s-02": {
      code: "S-02",
      format: "숏폼 9:16",
      ratioClass: "ratio-9-16",
      ratioLabel: "9:16",
      isShortform: true,
      type: "숏폼 프로젝트 (AI 캐릭터·제품 숏폼 임시)",
      duration: "9:16 · 00:30 (임시)",
      title: "[임시] 숏폼 프로젝트 02 제목",
      desc: "흥미와 메시지를 균형 있게 연결하여 기억에 남도록 연출한 두 번째 세로형(9:16) 영상 프로젝트입니다.",
      tools: "Adobe Photoshop · After Effects · 생성형 AI (예시)"
    }
  };

  // DOM 요소
  const body = document.body;
  const toggleGuidesBtn = document.getElementById("toggleGuidesBtn");
  const menuBtn = document.getElementById("menuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const viewportModeEl = document.getElementById("viewportMode");
  const viewportSizeEl = document.getElementById("viewportSize");

  // 모달 요소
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

  let lastFocusedEl = null;

  // 1. 와이어프레임 가이드 토글
  if (toggleGuidesBtn) {
    toggleGuidesBtn.addEventListener("click", () => {
      const enabled = body.classList.toggle("show-guides");
      toggleGuidesBtn.setAttribute("aria-pressed", String(enabled));
      const labelSpan = toggleGuidesBtn.querySelector("span:last-child");
      if (labelSpan) {
        labelSpan.textContent = enabled ? "가이드 켜짐" : "가이드 꺼짐";
      }
    });
  }

  // 2. 모바일 메뉴 토글
  const setMenuOpen = (isOpen) => {
    if (!menuBtn || !mobileDrawer) return;
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.setAttribute("aria-label", isOpen ? "모바일 메뉴 닫기" : "모바일 메뉴 열기");
    mobileDrawer.hidden = !isOpen;
  };

  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener("click", () => {
      const nextState = mobileDrawer.hidden;
      setMenuOpen(nextState);
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });
  }

  // 3. 프로젝트 상세 와이어프레임 모달 열기/닫기
  const openModal = (projectId, triggerEl) => {
    const data = PROJECTS[projectId];
    if (!data || !modal) return;

    lastFocusedEl = triggerEl || document.activeElement;

    modalCode.textContent = data.code;
    modalFormat.textContent = data.format;
    modalRatioLabel.textContent = data.ratioLabel;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modalType.textContent = data.type;
    modalDuration.textContent = data.duration;
    modalTools.textContent = data.tools;

    modalMediaBox.className = `wf-media ${data.ratioClass}`;
    modalMediaWrap.classList.toggle("is-shortform", data.isShortform);

    modal.hidden = false;
    body.style.overflow = "hidden";
    modalCloseBtn.focus();
  };

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  };

  document.querySelectorAll(".project-card").forEach((card) => {
    const projectId = card.getAttribute("data-project-id");
    const btn = card.querySelector(".project-card-btn");
    if (!btn || !projectId) return;

    btn.addEventListener("click", () => openModal(projectId, btn));
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeModal);
  }

  if (modal) {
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

  // 4. 실시간 뷰포트 모드/크기 표시 (반응형 검증용)
  const updateViewportIndicator = () => {
    if (!viewportModeEl || !viewportSizeEl) return;
    const width = window.innerWidth;
    const height = window.innerHeight;

    let mode = "모바일";
    if (width >= 1440) {
      mode = "와이드스크린";
    } else if (width >= 1181) {
      mode = "데스크톱";
    } else if (width >= 681) {
      mode = "태블릿";
    }

    viewportModeEl.textContent = mode;
    viewportSizeEl.textContent = `${width} × ${height}`;

    // 데스크톱으로 넓어지면 모바일 드로어 자동 닫기
    if (width > 900) {
      setMenuOpen(false);
    }
  };

  updateViewportIndicator();
  window.addEventListener("resize", updateViewportIndicator, { passive: true });

  // 5. 스크롤 위치 기반 상단 내비게이션 활성 상태
  const navLinks = Array.from(document.querySelectorAll(".site-nav a"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const targetId = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === targetId);
          });
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0
      }
    );

    sections.forEach((section) => observer.observe(section));
  }
})();
