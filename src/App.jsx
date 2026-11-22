import React, { useRef } from 'react';
import { useReveal } from './motion.js';
import { SearchDemo, WebDemo, KioskDemo, OpsDemo } from './demos.jsx';

const IMG = (n) => `${import.meta.env.BASE_URL}img/${n}.jpg`;
const LIVE = {
  web: 'https://urbanedge-web.vercel.app',
  kiosk: 'https://urbanedge-kiosk.vercel.app/screen?embed=1',
  ops: 'https://urbanedge-kiosk.vercel.app/?units=3',
  dashboard: 'https://urbanedge-kiosk.vercel.app/dashboard',
};

function Img({ name, alt, className = '', ratio }) {
  return (
    <div className={`img ${className}`} style={ratio ? { aspectRatio: ratio } : undefined}>
      <img src={IMG(name)} alt={alt} decoding="async" />
    </div>
  );
}

const QUOTES = [
  ['알아보고 간 것은 아니고, 길 가다 눈에 띄어서.', '프랑스인 5명'],
  ['밥 먹고 지나가다 특색 있어 보여서 들어옴.', '한국인 여성 3명'],
  ['굳이 가야 할 이유를 모르겠음.', '외국인 2명'],
];

const STOPS = [
  ['ig-asis', '인스타그램', '이름과 소개가 한국어입니다.', '3 / 5', '인스타그램 프로필 화면'],
  ['entrance', '입구', '사진관 안내가 없습니다.', '4 / 5', '셔터 입구와 체커보드 바닥'],
  ['waiting', '대합실', '시작 순서가 없습니다.', '4 / 3', '지하철 대합실처럼 꾸민 매장 안'],
  ['room-kiosk', '방 앞 키오스크', '가격이 안 보입니다.', '16 / 9', '노래방 간판 옆 방 앞 키오스크'],
];

const ROOMS = [
  ['room-subway', '1번 승강장', '2026 지하철', '손잡이 봉과 스테인리스 문이 있는 지하철 방'],
  ['room-karaoke', '2번 승강장', '2008 노래방', '갈색 타일과 장식 커튼이 있는 노래방'],
  ['room-retro', '3번 승강장', '1968 레트로', '갈색 커튼과 나무 의자가 있는 레트로 방'],
];

export default function App() {
  const root = useRef(null);
  useReveal(root);

  return (
    <main className="ue" ref={root}>
      {/* 1 표지: 원본 con1, 매장 외관 사진 전체 폭 */}
      <section className="tile s-hero" aria-label="표지">
        <img className="hero-bg" src={IMG('store-wide')} alt="노선 리본과 체커보드 바닥이 보이는 어반엣지 외관" />
        <div className="hero-body">
          <div className="hero-meta">
            <p className="t-sub">경주 황리단길</p>
            <p className="t-sub center">2026. 10. 8.~10. 9.</p>
            <p className="t-sub right">월드경주포럼 임팩트 캠퍼스</p>
          </div>
          <div className="hero-bottom">
            <h1 className="logo-mask" data-reveal="main"><span className="logo-word">UrbanEdge</span></h1>
            <p className="t-32 hero-line">무인 셀프 사진관 CX 디자인</p>
          </div>
        </div>
      </section>

      {/* 2 매장: 원본 con2, 큰 사진에 작은 사진 겹침 */}
      <section className="tile white s-store">
        <div className="store-stack">
          <div className="store-main op" data-reveal="main">
            <Img name="store-tall" alt="골목 모퉁이의 어반엣지 외관" ratio="3 / 4" />
          </div>
          <div className="store-sub fadein" data-reveal="fade0">
            <Img name="entrance" alt="셔터와 경고 테이프가 보이는 입구" ratio="3 / 4" />
          </div>
        </div>
        <div className="store-text">
          <h2 className="t-40">지하철 승강장 모양 사진관입니다.</h2>
          <p className="t-24 ink-soft">경북 경주시 포석로1079번길 6</p>
          <p className="t-24 ink-soft">매일 10:00부터 자정까지</p>
          <p className="t-24 ink-soft">기본 7,000원에 인화 2장</p>
          <p className="t-small ink-soft">사진: 네이버 플레이스</p>
        </div>
      </section>

      {/* 3 검색: 원본 con3 배치, 구글맵 검색을 다시 그려 자동 재생 */}
      <section className="tile white pad s-search">
        <div className="search-text">
          <h2 className="t-40">구글맵 검색 결과에 없습니다.</h2>
          <p className="t-24 ink-soft">검색어 9개를 넣었습니다. 인근 사진관만 나왔습니다. 영문 소개도 없었습니다.</p>
          <p className="t-small ink-soft">출처: 데스크 리서치, 구글맵 화면 캡처(2026. 10. 4.~6.)</p>
        </div>
        <div className="search-demo">
          <SearchDemo />
          <p className="t-small ink-soft demo-note">검색어 9개 가운데 두 개를 다시 그렸습니다.</p>
        </div>
      </section>

      {/* 4 길 위: 원본 con4, 전체 폭 사진 위 인용 */}
      <section className="tile s-street">
        <div className="swap" data-reveal="swap">
          <div className="swap-item show"><img src={IMG('street')} alt="어반엣지 앞 골목에서 만난 방문객" /></div>
          <div className="swap-item"><img src={IMG('store-tall')} alt="골목 모퉁이의 어반엣지 외관" /></div>
        </div>
        <div className="street-text">
          <h2 className="t-40">검색하고 온 사람은 없었습니다.</h2>
          <p className="t-24">황리단길에서 12명에게 물었습니다. 들어온 사람은 길에서 보고 들어왔습니다. 지나친 사람은 이유를 몰랐습니다.</p>
          <div className="quotes fadein-container" data-reveal="fade0">
            {QUOTES.map(([q, who]) => (
              <blockquote className="quote up" key={q}>
                <p className="t-32">“{q}”</p>
                <cite className="t-small">{who}</cite>
              </blockquote>
            ))}
          </div>
          <p className="t-small">출처: 현장 길거리 인터뷰(2026. 10. 9.). 인용문은 원문입니다.</p>
        </div>
      </section>

      {/* 5 운영사: 원본 con5 자리 */}
      <section className="tile white pad s-owner">
        <div className="owner-photo op" data-reveal="main">
          <Img name="kiosk-photo" alt="방 앞 키오스크의 한국어 사진 선택 화면" ratio="4 / 3" />
          <p className="t-small ink-soft">외주 프로그램으로 돌아가는 방 앞 키오스크 화면</p>
        </div>
        <div className="owner-text">
          <h2 className="t-40">프레임 수정은 외주사 몫입니다.</h2>
          <p className="t-24 ink-soft">매장 12곳 운영 법인과 35분 이야기했습니다.</p>
          <div className="owner-cols">
            <div>
              <h3 className="t-32 strong">외주 의존</h3>
              <p className="t-24 ink-soft">프레임 하나만 더해도 외주사가 프로그램 전체를 다시 짭니다. 구글맵 등록은 일손이 모자라 멈췄습니다.</p>
            </div>
            <div>
              <h3 className="t-32 strong">예산 있음</h3>
              <p className="t-24 ink-soft">포스터와 조명은 바꿀 수 있습니다. 프레임 수정 예산이 있습니다. 영어 버전이 필요하다고 답했습니다.</p>
            </div>
          </div>
          <p className="t-small ink-soft">출처: 운영사 인터뷰(2026. 10. 9.)</p>
        </div>
      </section>

      {/* 6 멈춘 네 곳: 원본 con8, 크기와 높이가 서로 다른 묶음 */}
      <section className="tile white s-stops">
        <h2 className="t-40">여행자는 네 곳에서 멈췄습니다.</h2>
        <div className="stops fadein-container" data-reveal="fade0">
          {STOPS.map(([img, name, line, ratio, alt], i) => (
            <figure className={`stop up stop-${i + 1}`} key={img}>
              <Img name={img} alt={alt} ratio={ratio} />
              <figcaption>
                <p className="t-32 strong"><span className="num">{i + 1}</span>{name}</p>
                <p className="t-24 ink-soft">{line}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="t-small ink-soft">출처: 서비스 사파리와 현장 관찰(2026. 10. 8.~9.)</p>
      </section>

      {/* 7 문제 정의: 원본 con10, 전체 폭 사진 위 제목 */}
      <section className="tile s-problem">
        <img className="problem-bg" src={IMG('waiting')} alt="안내가 없는 매장 대합실" />
        <div className="problem-body">
          <h2 className="t-60">검색에 없고 수정도 막혔습니다.</h2>
          <p className="t-32">처음 온 외국인이 시작 순서를 압니다. 사장님이 직접 가격을 고칩니다. 이 두 가지로 다시 설계했습니다.</p>
        </div>
      </section>

      {/* 8 세 승강장: 원본 con15, 큰 한 장과 작은 두 장 */}
      <section className="tile white s-platforms">
        <div className="platform-text">
          <h2 className="t-40">방 세 개는 승강장입니다.</h2>
          <p className="t-24 ink-soft">이름은 Time Platform입니다. 매장 안에서 시대가 거꾸로 갑니다.</p>
        </div>
        <div className="rooms fadein-container" data-reveal="fade0">
          {ROOMS.map(([img, no, name, alt], i) => (
            <figure className={`room up room-${i + 1}`} key={img}>
              <Img name={img} alt={alt} ratio={i === 0 ? '4 / 3' : '3 / 4'} />
              <figcaption className="t-24"><strong>{no}</strong> {name}</figcaption>
            </figure>
          ))}
        </div>
        <p className="t-small ink-soft">사진: 네이버 플레이스</p>
      </section>

      {/* 9 영문 웹: 원본 con21, 재현 화면이 스스로 내려감 */}
      <section className="s-big">
        <div className="text-block">
          <h2 className="t-40">영문 웹사이트를 만들었습니다.</h2>
          <p className="t-24 ink-soft">기본은 영어입니다. 단추 하나로 한국어로 바뀝니다. 아래 화면은 첫 화면에서 승강장 소개와 지도까지 저절로 내려갑니다.</p>
          <a className="link" href={LIVE.web} target="_blank" rel="noreferrer">직접 써 보기</a>
        </div>
        <WebDemo />
      </section>

      {/* 10 지도: 원본 con11 */}
      <section className="tile white s-webshots">
        <div className="fadein-scale" data-reveal="fade0"><Img name="web-map" alt="큰길에서 골목 안 입구까지 안내하는 지도 웹 화면" ratio="16 / 10" /></div>
        <p className="t-24 ink-soft">지도는 골목 입구까지 안내합니다.</p>
      </section>

      {/* 11 프로필과 입간판: 원본 con14 */}
      <section className="tile white s-signs">
        <div className="signs-text">
          <h2 className="t-40">프로필과 입간판을 새로 만들었습니다.</h2>
          <p className="t-24 ink-soft">프로필에 영문 소개를 넣었습니다. 입간판은 골목에서 매장을 알립니다.</p>
        </div>
        <div className="signs-grid">
          <figure className="phone-fig">
            <div className="phone fadein" data-reveal="fade0"><img src={IMG('ig-tobe')} alt="영문 소개와 하이라이트를 더한 인스타그램 프로필" /></div>
            <figcaption className="t-small ink-soft">How to와 Rooms, Price 하이라이트</figcaption>
          </figure>
          <figure className="sign-fig">
            <div className="sign fadein" data-reveal="fade0"><img src={IMG('sign-tobe')} alt="어반엣지 테이프와 포스터 장면을 담은 입구 입간판 시안" /></div>
            <figcaption className="t-small ink-soft">길가에 세운 입간판</figcaption>
          </figure>
        </div>
      </section>

      {/* 12 키오스크: 원본 con16, 시작부터 인화까지 자동 재생 */}
      <section className="s-big">
        <div className="text-block">
          <h2 className="t-40">키오스크에서 상품을 고릅니다.</h2>
          <p className="t-24 ink-soft">화면을 누르면 언어를 고르고 상품을 고릅니다. 결제가 끝나면 인화 2장이 나오고 사진 파일은 QR로 받습니다.</p>
          <a className="link" href={LIVE.kiosk} target="_blank" rel="noreferrer">직접 써 보기</a>
        </div>
        <KioskDemo />
      </section>

      {/* 13 대시보드: 원본 con27, 매출이 올라가는 모습 자동 재생 */}
      <section className="s-big">
        <div className="text-block">
          <h2 className="t-40">대시보드에서 하루 매출을 봅니다.</h2>
          <p className="t-24 ink-soft">자동 운영을 켜면 부스 상태가 대기에서 촬영 중으로 바뀝니다. 결제가 끝나면 오늘 매출이 그 자리에서 올라갑니다.</p>
          <a className="link" href={LIVE.ops} target="_blank" rel="noreferrer">직접 써 보기</a>
        </div>
        <OpsDemo />
      </section>

      {/* 14 모형 검증: 원본 con34 */}
      <section className="tile white s-lego">
        <div className="lego-img op" data-reveal="main"><Img name="lego" alt="종이와 레고로 만든 매장 모형" ratio="4 / 5" /></div>
        <div className="lego-text">
          <h2 className="t-40">모형으로 동선을 확인했습니다.</h2>
          <p className="t-24 ink-soft">피규어를 옮기며 입구 도착부터 저장까지 봤습니다. 직원 없이 이어지는지 살폈습니다.</p>
        </div>
      </section>

      {/* 15 마무리: 원본 con37 */}
      <section className="tile dark s-end">
        <div className="end-img op" data-reveal="main">
          <img src={IMG('web-rooms')} alt="세 승강장을 소개하는 어반엣지 영문 웹사이트 화면" />
        </div>
        <div className="end-text">
          <p className="t-32">UrbanEdge Metrography</p>
          <p className="t-small soft">2026 월드경주포럼 임팩트 캠퍼스 글로컬 프로그램</p>
          <div className="end-links">
            <a className="link light" href={LIVE.web} target="_blank" rel="noreferrer">웹사이트</a>
            <a className="link light" href={LIVE.kiosk} target="_blank" rel="noreferrer">키오스크</a>
            <a className="link light" href={LIVE.ops} target="_blank" rel="noreferrer">키오스크 3대 운영 화면</a>
            <a className="link light" href={LIVE.dashboard} target="_blank" rel="noreferrer">운영 대시보드</a>
          </div>
        </div>
      </section>
    </main>
  );
}
