# 이주원 포트폴리오

Figma ‘프로필’ 페이지의 두 프레임을 HTML, CSS, jQuery 3.7.1, GSAP 3.14.2와 ScrollTrigger로 구현했습니다.

## 실행

`index.html`을 브라우저로 열면 됩니다. 이미지는 `이미지주소.md`의 CDN 주소를 사용하므로 인터넷 연결이 필요합니다. 서체와 라이브러리는 로컬에 포함되어 있습니다.

로컬 서버로 확인하려면 프로젝트 폴더에서 `python -m http.server 8000`을 실행하고 http://localhost:8000 에 접속하세요.

## 구성

- `index.html`: 표지와 프로필 문구
- `css/style.css`: 원본 레이아웃과 태블릿·모바일 반응형 스타일
- `js/main.js`: 접속 시 페이드 업, 스크롤 시 사진은 왼쪽·정보는 오른쪽에서 진입
- `이미지주소.md`: 표지 이미지와 프로필 사진의 CDN 주소
- `assets/fonts/`: Inter, Noto Sans KR
- `assets/vendor/`: jQuery, GSAP, ScrollTrigger (배포 파일의 라이선스 고지 유지)

모션 줄이기 설정에서는 애니메이션을 생략합니다. 학력과 연락처는 Figma의 임시 문구를 그대로 유지했습니다.

애니메이션 속도·이동 거리는 `js/main.js`의 `duration`, `distance`, `start`에서 변경할 수 있습니다.

참고: [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/), [jQuery](https://jquery.com/download/).
