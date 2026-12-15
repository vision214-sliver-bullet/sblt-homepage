# SBLT 홈페이지

이 저장소는 [sblt.ai](https://sblt.ai/)에 제공할 정적 HTML과 배포 자산을 담습니다. 메뉴와 본문은 JavaScript 없이도 사용할 수 있습니다.

## 주요 페이지

- [회사소개](about.html) · [서비스 8개 분야](services.html) · [수행 방법](process.html)
- [수행 경험](experience.html) · [기술 역량](technology.html) · [문의](contact.html)
- 기존 기술 해설: [성능·부하테스트](performance-test/index.html), [장애 원인 분석](troubleshooting/index.html), [WhaTap APM](whatap-apm/index.html)

## 로컬 확인

저장소 루트에서 `python -m http.server 8080 --bind 127.0.0.1`을 실행하고 브라우저에서 `http://127.0.0.1:8080/`을 엽니다. 내부 링크, 화면 너비별 표시, 404 문서와 정적 자산 경로를 확인합니다.

## 배포와 측정

GitHub Pages의 루트에서 정적 파일을 제공합니다. 사용자 도메인을 관리하는 `CNAME`과 `.nojekyll`은 유지합니다. 현재 홈페이지는 이전 Next.js 빌드 파일에 의존하지 않습니다.

- 페이지를 추가하거나 URL을 변경할 때는 제목, 설명, 대표 URL, JSON-LD, 내부 링크, `sitemap.xml`과 `llms.txt`를 함께 갱신합니다. `robots.txt`는 검색봇의 접근 범위와 사이트맵 위치를 지정합니다.
- `assets/analytics.js`는 HTTPS 운영 도메인에서만 GA4를 불러옵니다. 실제 페이지 조회, 메뉴 이동(`section_navigation`), 이메일·전화 클릭(`contact_click`)을 기록합니다. 배포 후 GA4 실시간 보고서에서 수신을 확인합니다.
