# UrbanEdge 케이스 스터디

## 재제작3 (2026. 11. 26.) 강릉페이형 문서 사이트
강릉페이 UX 개선 프로젝트 사이트의 상단 목차, 긴 스크롤 문서형, 영문 소제목과 명사형 제목 구조를 옮기고, 실제 화면 위 주석(점과 실선 카드)과 직접 눌러 보기를 더했다. 소스는 `src/App.jsx`(화면), `src/data.js`(문구와 주석 좌표), `src/index.css`.

- 실행: `npm run dev` 후 http://127.0.0.1:5194/urbanedge-case/
- 빌드: `npm run build`
- 배포와 푸시는 하지 않음

---

경주 황리단길 무인 셀프 사진관 어반엣지 CX 디자인을 전시 QR용 한 페이지로 보여 주는 사이트다.

- 실행: `npm run dev` 후 http://localhost:5194
- 빌드: `npm run build` (이 환경은 rolldown 네이티브 바인딩이 없어 `vite build --minify false`로 적어 둠)
- 배포와 깃허브 푸시는 하지 않음. git은 로컬 커밋만

## 배정 사례

- 플러스엑스 LAZYNIGHT UXUI Renewal, id `lazynight`
- 원본: https://www.plus-ex.com/source/iframe/portfolio/lazynight.html (정적 HTML, jQuery 1.11.1, GSAP 3.11.1, ScrollTrigger)
- 측정일 2026. 11. 22., Aside 브라우저 창 1440x900, dpr 2. 원본 HTML은 세션 임시 폴더에 받아 CSS와 스크립트를 읽음

### 원본 측정값

- 문서 높이 40,916px(화면 900 기준 45배), 섹션 37개(con1에서 con37)
- 전체 틀: `.lazynight` 바탕 #CEC8BE, 안쪽 여백 2.4rem, 판 사이 2.4rem, 판마다 `border-radius: 1.8rem`
- html 글자 크기 `max(6.7px, 0.52vw)`(1440에서 7.488px), 미디어 쿼리 없음
- 글자: txt-200(20rem, 행간 18rem, 자간 -0.4rem, 400), txt-96(9.6rem, 500), txt-60(6rem, 500), txt-40(4rem, 행간 4.8rem, 400), txt-32(3.2rem, 500), txt-24(2.4rem, 행간 3.6rem, 500)
- 이징 변수: power1inOut (0.45,0,0.55,1), power2out (0.33,1,0.68,1), power3out (0.25,1,0.5,1), power4out (0.22,1,0.36,1), expoinOut (0.85,0,0.15,1), expoout (0.19,1,0.22,1), power2inOut (0.65,0,0.35,1)
- 연출 방식: 스크롤은 브라우저 기본. pin 없음. 대부분 IntersectionObserver가 `enter` 클래스를 붙이고 CSS transition으로 재생
  - 주 관찰자 threshold 0.15(한 번 재생 후 관찰 해제), 페이드 관찰자 threshold 0.01, 그라데이션 0.5, 클릭 연출 0.6
  - `.op` opacity 0.75s power1inOut
  - `.fadein` translateY 15%, opacity 0.45s power1inOut와 transform 0.6s power2out
  - `.fadein-container .up` translateY 35%, opacity 0.75s expoinOut와 transform 0.9s expoout, 자식마다 0.1s 지연
  - `.fadein-2 .fade` translateY 35%, opacity 0.65s expoinOut와 transform 0.9s expoout
  - con1 로고 translateY 130%에서 0, 0.55s power2out
  - con4 사진 교체 1000ms 간격(setInterval)
  - con6 배지 두 줄 가로 이동: 첫 줄 -18%에서 10%, 둘째 줄 8%에서 -18%, power1.inOut, trigger `top 95%`에서 `bottom+=200% bottom`. CSS 초기값 -13%, 4%
  - con11 translateY 15% scale 0.6에서 1, 1s power2out
  - con12, 19, 27, 32 `.scale-scrub.xs` scale 1.4에서 1, scrub 0.8, `top 95%`에서 `bottom+=20% bottom`
  - con15 `.y-con .up` translateY 100%에서 0, 0.5s power2out, 둘째 줄 0.2s, 셋째 줄 0.4s 지연
  - con23 선택 칸 강조 0.6s power1inOut, 글자 translateX -1rem 0.4s power2out, 아이콘 opacity 0.5s 0.05s 지연, 두 번째 묶음 0.4s 지연
  - 영상은 `top 95%`에서 `bottom 5%` 구간에서만 재생


## 검수 3차 반영 (2026. 11. 23.)

정지 캡처 자리를 스스로 도는 재현 화면으로 바꿨다. 데모는 `src/demos.jsx`에 있고 화면에 25% 들어오면 GSAP 타임라인이 재생된다.

| 데모 | 재생 내용 |
|---|---|
| 구글맵 검색 | 검색어 두 개를 차례로 입력하고 인근 사진관 세 곳만 뜬 뒤 어반엣지 결과 없음이 붙는다 |
| 영문 웹 | 첫 화면에서 Rooms와 Location까지 내려가고 EN에서 KR로 바뀐다 |
| 키오스크 | 시작 화면부터 언어와 상품 선택, 결제, 인화 2장과 QR까지 한 바퀴 돈다 |
| 운영 대시보드 | 자동 운영을 켜면 부스 세 대가 차례로 결제되고 오늘 매출과 결제 목록이 쌓인다 |

처리 기록은 `docs/검수3차_처리.md`, 원본 대조는 `docs/검수3차/대조.md`, 캡처는 `docs/검수3차/`에 있다.

## 검수 1차 반영 (2026. 11. 23.)

`검수_1차_20261120.md` 8개 항목을 반영해 섹션을 20개에서 15개로 줄였다. 처리 기록과 측정값은 `docs/검수1차_처리.md`, 수정 후 캡처는 `docs/검수1차_후/`에 있다. 아래 섹션 표는 반영 전 20개 구성이다.

## 섹션 표(반영 전)

우리 화면 높이: 1440x900에서 문서 높이 약 21.5배(측정 19,350px 안팎), 섹션 20개.

| 번호 | 우리 섹션 | 원본 대응 | 옮긴 연출 값 | 주인공 자료 |
|---|---|---|---|---|
| 1 | 표지 | con1 | 높이 234.5rem, 위 3단 정보(8rem 6rem), 로고 translateY 130%에서 0 0.55s power2out, 화면 사진 op 0.75s | 영문 웹 Rooms 화면 |
| 2 | 매장 소개 | con2 | 전체 판 사진 위 txt-40 흰 글 | 매장 외관 사진 |
| 3 | 구글맵 검색 | con3 배치, con23 선택 강조 | 두 줄 결과 칸 색 전환 0.6s power1inOut, 글자 1rem 이동 0.4s power2out, 둘째 줄 0.4s 지연 | 검색 두 개를 다시 그린 도식 |
| 4 | 길 위의 만남 | con4 | txt-200 큰 제목, 사진 1000ms 간격 교체 | 골목 사진, 외관, 입구 |
| 5 | 인터뷰 발화 | con6 | 두 줄 가로 이동 -18%에서 10%, 8%에서 -18%, power1.inOut, top 95%에서 bottom+=200% bottom | 현장 인터뷰 원문 |
| 6 | 운영사 인터뷰 | con5 | 두 칸 판, 8rem 6rem 여백 | 운영사 인터뷰 요약 |
| 7 | 멈춘 네 곳 | con8 | fadein-container translateY 35%, expo 곡선, 0.1s 간격(원본 3장에서 4장으로) | 인스타그램 As-Is, 입구, 대합실, 키오스크 사진 |
| 8 | 문제 정의 | con10 | 위 가운데 제목, 오른쪽 아래 글(사진 대신 빨강 판) | 문제 정의 문장 |
| 9 | 컨셉 | con13 | txt-200 글 단락, 위 여백 20rem | Time Platform |
| 10 | 세 승강장 | con15 | 위 줄 글자 굴림 0.5s power2out, 연도와 방 이름 translateY 100%에서 0, 0.2s 지연, 판마다 0.1s | 1번 2026 지하철, 2번 2008 노래방, 3번 1968 레트로 |
| 11 | 영문 웹 | con21 | 글 묶음 아래 큰 화면 판 | 실제 사이트 iframe(직접 클릭) |
| 12 | 지도 화면 | con11 | translateY 15% scale 0.6에서 1, 1s power2out | 웹 지도 화면 |
| 13 | 인스타그램과 입구 | con14 | 두 칸, fadein 0.45s/0.6s | 인스타그램 To-Be, 입간판 시안 |
| 14 | 키오스크 흐름 | con30 | 엇갈린 높이 35.6rem, fadein-2 expo 곡선(원본 3열에서 2열 4장으로) | 키오스크 화면 4장 |
| 15 | 직접 눌러 보는 키오스크 | con16 | 가운데 기기 화면 | 실제 키오스크 iframe |
| 16 | 운영 대시보드 | con27 | 큰 판 아래 왼쪽 글(bottom 10.4rem) | 실제 키오스크 3대와 대시보드 iframe |
| 17 | 세 대 동시 운영 | con12 | scale 1.4에서 1, scrub 0.8, top 95%에서 bottom+=20% bottom | 운영 화면 캡처 |
| 18 | 레고 모형 검증 | con34 | 밝은 판 16rem 위아래 여백, op 0.75s | 레고 모형 사진 |
| 19 | 색 | con35 | 2칸과 3칸 두 줄, 6rem 여백 | 브랜드 색 값 |
| 20 | 마무리 | con37 | 큰 워드마크와 크레딧 | 크레딧 문구 |

원본과 다르게 바꾼 점
- 판 순서와 칸 수를 작품 이야기에 맞춰 바꿈(사진 3장 묶음을 4장으로, 3열 목업을 2열 4장으로, 배지 원형 썸네일 대신 발화자 그룹 글)
- 플러스엑스의 그림, 영상, 로고, 문구는 하나도 쓰지 않음. 코드는 새로 씀
- 원본은 1280px 최소 폭이지만 이 사이트는 320px부터 맞춤(767px 이하 1열, 1023px 이하 일부 1열)
- 화면 규칙에 따라 판에 높이 그림자를 더하고 알약 모양 배지를 1.8rem 모서리 판으로 바꿈

## 사용한 자료와 출처

- 원고 기준: `sessions/2026-11-20_7mxPHUJ3GBaAMvTk/tmp/원고/08_UrbanEdge.md`(피그마 Portfolio 섹션 1127:104841 기준 정리본)
- 인터뷰 원문: `04.UIA/경주 포럼/산출물/자료/현장인터뷰_2026-10-09.md`
- 이미지(`public/img/`)
  - web-rooms, web-map: 피그마 1176:268416, 1176:268422 라벨 없는 원본
  - kiosk-1에서 kiosk-4: 피그마 1176:268452, 268455, 268458, 268461 라벨 없는 원본
  - ops-demo: 피그마 1176:268494 라벨 없는 원본(키오스크 3대와 운영 대시보드)
  - store-wide, store-tall, entrance, waiting, kiosk-photo: 피그마 1176:267307, 267310, 267313, 267350, 267418(공간 조사 프레임, 원고 표기 출처 네이버 플레이스 사진과 (주)넥스온 포트폴리오)
  - street: 피그마 1176:268578
  - sign-tobe: 피그마 1176:268580(입간판 To-Be 시안)
  - lego: 피그마 1176:268600 라벨 없는 원본
  - ig-asis, ig-tobe: `산출물/자료/팀이미지/05_인스타그램_AsIs.png`, `06_인스타그램_ToBe.png`
- 쓰지 않은 자료(사용자 지시): AI로 만든 퍼소나 사진(267928, 268004), 방 포스터(268396, 268397, 268695, 268697), 레트로 배경(268398), 프레임 그림(268399), 3D 배치도(268628), 횡단보도 표지(267179)와 횡단보도가 배경인 웹 첫 화면 캡처
- 실제 서비스 iframe
  - 웹: https://urbanedge-web.vercel.app
  - 키오스크 한 대: https://urbanedge-kiosk.vercel.app/screen?embed=1
  - 키오스크 3대와 운영 대시보드: https://urbanedge-kiosk.vercel.app/?units=3
  - 대시보드 단독(마무리 링크): https://urbanedge-kiosk.vercel.app/dashboard

## 확인한 것

- `npm run build` 통과(2026. 11. 22.)
- 폭별 측정(같은 출처 iframe에 폭을 고정해 문서를 띄우고 잼): 320, 390, 768, 1024, 1440, 1920, 2560에서 가로 넘침 0건(scrollWidth = clientWidth), 판 밖으로 나간 요소 0건, 글 잘림 0건, 모든 섹션 왼쪽 끝 같은 x(320과 390은 11px, 768과 1024는 16px, 1440은 18px, 1920은 24px, 2560은 32px)
- 문서 높이 대 화면 높이 900: 1440 21.5배, 1920 28.7배, 390 15.2배
- 1440x900과 390x844에서 처음부터 끝까지 섹션 20개 캡처: `captures/1440/01.jpg`에서 `20.jpg`, `captures/390/01.jpg`에서 `20.jpg`, 한 장 모음 `captures/1440_전체.jpg`
- 실제 클릭(마우스 좌표 클릭) 확인
  - 웹 iframe의 KR 단추를 눌러 한국어 화면으로 바뀜(aria-pressed true, "시간의 승강장" 표시), EN으로 되돌림: `captures/interaction/web_KR전환.jpg`
  - 키오스크 iframe에서 Touch to start, English를 눌러 상품 4종 화면(5,000에서 10,000 KRW)까지 진행: `captures/interaction/kiosk_상품선택화면.jpg`
  - 운영 화면 iframe에서 자동 운영을 눌러 대시보드 오늘 매출이 0원에서 5,000원으로 바뀜: `captures/interaction/ops_자동운영_결제반영.jpg`
- 새로고침 시 맨 위에서 시작(8000px 위치에서 새로고침 후 scrollY 0)
- 금지 표기 검사: 이모지, 줄표, 가운뎃점, 글머리 기호, 화살표 0건. "것"은 인터뷰 원문 인용 두 줄에만 있음

## 확인 못 한 것

- 실제 휴대폰 기기와 모바일 인앱 브라우저(카카오톡, 인스타그램)에서는 열어 보지 않음. 390 폭은 데스크톱 브라우저 안 고정 폭 iframe으로만 봄
- 3840 폭은 측정하지 않음(2560까지)
- iframe 안 실제 서비스의 반응형과 접근성은 이 사이트 범위 밖이라 따로 점검하지 않음. 휴대폰 폭에서 키오스크와 운영 화면은 1280, 1440 폭 화면을 줄여 보여 주므로 글자가 작음(새 창 링크 제공)
- 웹 iframe 첫 화면은 실제 사이트라 횡단보도 배경 사진이 그대로 보임
- 매장 사진 5장의 촬영자는 원고에 "네이버 플레이스 사진, (주)넥스온 포트폴리오"로만 적혀 있어 사진별 출처를 하나씩 확인하지 않음. 화면에는 "사진: 네이버 플레이스"로 적음
- 인스타그램 As-Is 화면의 팔로워 수(1,019)는 원고 데스크 리서치 값(1,184)과 촬영 시점이 다름. 화면에 숫자를 따로 적지 않음
- prefers-reduced-motion은 CSS와 스크립트에 넣었지만 운영체제 설정을 바꿔 실제로 보지는 않음
