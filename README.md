# FRAME ARCHIVE

개인 AI 영상·비주얼 포트폴리오 정적 사이트입니다. 빌드 도구 없이 `index.html`을 열거나 정적 호스팅에 올리면 됩니다.

## 파일

- `index.html` — 영상 포트폴리오 페이지 구조와 한국어 카피
- `design.html` — 사이트 안의 디자인 포트폴리오 아카이브
- `styles.css` — 레이아웃과 시각 스타일
- `script.js` — 필터, 모달, 커브드 갤러리 캐러셀, 메뉴, 스크롤 리빌과 마이크로 인터랙션

## 실제 영상·이미지 넣는 방법

1. 와이드 작업 파일은 `assets/videos/`에 있습니다. (`hero-loop.mp4`, `preview-N.mp4`, `work-N.mp4`, `poster-N.jpg`)
2. 히어로 쇼릴은 Video #4 루프(`assets/videos/hero-loop.mp4`)를 재생하고, 클릭하면 `work-4.mp4`를 모달에서 소리와 함께 엽니다.
3. 와이드 작업 제목·설명·파일 경로·외부 링크는 `script.js`의 `WORKS` 배열에서 수정합니다.
4. YouTube 또는 Google Drive 백업 링크는 각 항목의 `externalUrl`에 붙여 넣습니다. 비어 있으면 모달의 외부 링크 영역은 숨겨집니다.
5. 숏폼 카드 3편은 `assets/shortform/`의 두배기 AI 캐릭터 영상을 재생합니다. 제목·설명·YouTube Shorts 링크는 `index.html` 카드와 `script.js`의 `SHORTS` 배열에서 수정합니다.
6. 편집·애니메이션 카드 8편은 `assets/video-archive/` 썸네일을 쓰며, 카드를 누르면 YouTube로 이동합니다.
7. 메인 디자인 아카이브 5편은 `assets/design/` 커버를 쓰며, 카드를 누르면 `assets/design/proj/<slug>/`의 상세 페이지를 모달에서 세로로 이어서 봅니다. `디자인 포트폴리오 전체 보기`는 같은 사이트의 `design.html`로 이동하고, 그 페이지에서 9개 프로젝트를 카테고리별로 볼 수 있습니다.
8. 소개 카드는 프로필 사진 없이 `FRAME ARCHIVE`와 `Visual Storyteller` 헤더, 그리고 정보 행으로 구성합니다.
9. Selected Reels 캐러셀은 `WORKS`의 포스터·프리뷰·제목·러닝타임을 사용하며, 가운데 카드를 누르면 해당 작업 모달이 열립니다.

## 프로젝트 기획서 연결

영상 상세창에서 기획서 카드 → 전체 화면 문서 뷰어를 열 수 있습니다. 문서가 아직 없는 작업은 기존 공개 프로젝트 설명과 대표 영상 이미지만 표시하며, 상세 기획서가 추후 연결됨을 명시합니다.

공개해도 되는 기획서를 `assets/plans/<프로젝트 ID>/`에 넣고 `script.js`의 `PROJECT_PLANS`에 프로젝트별로 등록합니다. ID는 `work-1`~`work-6`, `short-1`~`short-3`입니다.

예시 (실제 파일을 추가한 후에만 등록):

```js
const PROJECT_PLANS = {
  "work-1": {
    cover: "assets/plans/work-1/01.jpg",
    pages: [
      "assets/plans/work-1/01.jpg",
      "assets/plans/work-1/02.jpg"
    ],
    pdf: "assets/plans/work-1/plan.pdf",
    summary: "기획 의도 및 핵심 메시지"
  }
};
```

이미지 페이지는 순서대로 세로 스크롤됩니다. PDF만 등록하면 PDF 뷰어와 새 창 열기 링크가 제공됩니다. 두 가지를 모두 등록하면 이미지 뷰어와 PDF 링크가 제공됩니다. 모바일과 긴 문서의 가독성을 위해 페이지별 JPG/WebP 방식을 권장합니다. 기획서를 닫으면 기존 영상 상세창으로 돌아가며 영상은 일시정지한 위치에서 사용자가 이어서 재생할 수 있습니다.
