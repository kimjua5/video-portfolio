# FRAME ARCHIVE

개인 AI 영상·비주얼 포트폴리오 정적 사이트입니다. 빌드 도구 없이 `index.html`을 열거나 정적 호스팅에 올리면 됩니다.

## 파일

- `index.html` — 페이지 구조와 한국어 카피
- `styles.css` — 레이아웃과 시각 스타일
- `script.js` — 필터, 모달, 비교 슬라이더, 메뉴, 스크롤 리빌과 마이크로 인터랙션

## 실제 영상·이미지 넣는 방법

1. `assets/` 폴더를 만들고 쇼릴·썸네일·스틸을 넣습니다.
2. 히어로 쇼릴: `index.html`의 `#heroVideo` 안 `source` 주석을 해제하고 `./assets/showreel.mp4`를 연결합니다.
3. 작업 썸네일: 각 `.media-slot` 안에 `<img src="./assets/w-01.jpg" alt="..." />` 또는 `<video>`를 넣습니다.
4. 소개 이미지: `.about-photo` 안에 프로필 또는 무드보드 이미지를 넣습니다.
5. 비교 섹션: `.compare-before` / `.compare-after` 배경을 실제 스틸로 바꿉니다.
6. 문의 이메일·인스타그램·채널 링크를 실제 주소로 교체합니다.

연락 수단은 이메일과 인스타그램만 사용합니다.
