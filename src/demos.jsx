import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const IMG = (n) => `${import.meta.env.BASE_URL}img/${n}.jpg`;

/* 실제 서비스 화면을 코드로 다시 그린 재현 화면.
   글, 색, 배치, 숫자는 실제 화면 그대로 쓴다.
   화면에 들어오면 GSAP 타임라인이 저절로 돌고 나가면 멈춘다.
   prefers-reduced-motion이면 마지막 상태로 고정한다. */

const reduce = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* 설계 크기를 칸 폭에 맞춰 줄인다 */
function Stage({ w, h, label, children, stageRef }) {
  const box = useRef(null);
  const inner = useRef(null);
  useEffect(() => {
    const el = box.current;
    const ro = new ResizeObserver(([e]) => {
      const k = e.contentRect.width / w;
      inner.current.style.transform = `scale(${k})`;
      el.style.height = `${h * k}px`;
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [w, h]);
  return (
    <div className="stage" ref={box} role="img" aria-label={label}>
      <div className="stage-inner" ref={inner} style={{ width: w, height: h }}>
        <div ref={stageRef} style={{ width: w, height: h, position: 'relative' }}>{children}</div>
      </div>
    </div>
  );
}

/* 타임라인을 화면 안에서만 돌린다 */
function useAutoPlay(scopeRef, build) {
  useEffect(() => {
    const el = scopeRef.current;
    if (!el) return undefined;
    const ctx = gsap.context(() => {
      const tl = build();
      if (!tl) return;
      if (reduce()) { tl.progress(1).pause(); return; }
      tl.pause();
      const io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) tl.play(); else tl.pause();
      }, { threshold: 0.25 });
      io.observe(el);
      el._io = io;
    }, el);
    return () => { if (el._io) el._io.disconnect(); ctx.revert(); };
  }, [scopeRef, build]);
}

/* 1. 구글맵 검색: 검색어를 치면 인근 사진관만 나오고 어반엣지는 없다 */
export function SearchDemo() {
  const scope = useRef(null);
  useAutoPlay(scope, () => {
    const tl = gsap.timeline({ repeat: -1, defaults: { ease: 'power2.out' } });
    const type = (sel, text, dur) => {
      const o = { i: 0 };
      tl.to(o, {
        i: text.length, duration: dur, ease: 'none',
        onUpdate() { const el = scope.current.querySelector(sel); if (el) el.textContent = text.slice(0, Math.round(o.i)); },
      });
    };
    tl.set('.gm-q1', { textContent: '' }).set('.gm-q2', { textContent: '' })
      .set('.gm-res1 .gm-row', { opacity: 0, y: 8 }).set('.gm-res2 .gm-row', { opacity: 0, y: 8 })
      .set('.gm-none1, .gm-none2', { opacity: 0 });
    type('.gm-q1', '어반엣지 경주', 1.1);
    tl.to('.gm-res1 .gm-row', { opacity: 1, y: 0, duration: 0.4, stagger: 0.12 }, '+=0.2')
      .to('.gm-none1', { opacity: 1, duration: 0.4 }, '-=0.1')
      .to({}, { duration: 1.4 });
    type('.gm-q2', 'UrbanEdge Gyeongju', 1.2);
    tl.to('.gm-res2 .gm-row', { opacity: 1, y: 0, duration: 0.4, stagger: 0.12 }, '+=0.2')
      .to('.gm-none2', { opacity: 1, duration: 0.4 }, '-=0.1')
      .to({}, { duration: 2 })
      .to('.gm-pane', { opacity: 0, duration: 0.4 })
      .set('.gm-q1, .gm-q2', { textContent: '' })
      .set('.gm-res1 .gm-row, .gm-res2 .gm-row', { opacity: 0, y: 8 })
      .set('.gm-none1, .gm-none2', { opacity: 0 })
      .to('.gm-pane', { opacity: 1, duration: 0.3 });
    return tl;
  });
  const near = ['포토이즘 박스 황리단길점', '인생네컷 경주황리단길점', '하루필름 경주황리단길점'];
  return (
    <Stage w={980} h={560} stageRef={scope} label="구글맵에서 어반엣지를 검색해도 인근 사진관만 나오는 재현 화면">
      <div className="gm">
        <div className="gm-pane">
          {[1, 2].map((n) => (
            <div className="gm-col" key={n}>
              <div className="gm-bar"><span className="gm-ic" aria-hidden="true" /><span className={`gm-q gm-q${n}`} /><span className="gm-caret" /></div>
              <div className={`gm-res gm-res${n}`}>
                {near.map((t) => (
                  <div className="gm-row" key={t}>
                    <span className="gm-dot" aria-hidden="true" />
                    <span className="gm-name">{t}</span>
                    <span className="gm-kind">셀프 사진관</span>
                  </div>
                ))}
              </div>
              <p className={`gm-none gm-none${n}`}>어반엣지 결과 없음</p>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 2. 영문 웹: 첫 화면에서 승강장 세 개를 지나 지도까지 스스로 내려간다 */
export function WebDemo() {
  const scope = useRef(null);
  useAutoPlay(scope, () => {
    const tl = gsap.timeline({ repeat: -1, defaults: { ease: 'power2.inOut' } });
    tl.set('.wd-track', { y: 0 })
      .set('.wd-lab-en', { color: '#1A1915' })
      .set('.wd-lab-kr', { color: 'rgba(255,255,255,0.6)' })
      .set('.wd-room', { opacity: 0.25 })
      .set('.wd-kr', { opacity: 0 })
      .set('.wd-map-img img', { scale: 1.06, transformOrigin: '50% 40%' })
      .to({}, { duration: 1.2 })
      .to('.wd-track', { y: -620, duration: 1.1 })
      .to('.wd-room', { opacity: 1, duration: 0.5, stagger: 0.25 })
      .to({}, { duration: 0.9 })
      .to('.wd-toggle-knob', { x: 52, duration: 0.4, ease: 'power2.out' })
      .to('.wd-lab-en', { color: 'rgba(255,255,255,0.6)', duration: 0.3 }, '<')
      .to('.wd-lab-kr', { color: '#1A1915', duration: 0.3 }, '<')
      .to('.wd-en', { opacity: 0, duration: 0.3 }, '<')
      .to('.wd-kr', { opacity: 1, duration: 0.3 }, '<0.1')
      .to({}, { duration: 1.2 })
      .to('.wd-track', { y: -1240, duration: 1.1 })
      .to('.wd-map-img img', { scale: 1, duration: 2.2, ease: 'power2.out' })
      .to({}, { duration: 1.6 })
      .to('.wd-toggle-knob', { x: 0, duration: 0.35 })
      .to('.wd-lab-en', { color: '#1A1915', duration: 0.3 }, '<')
      .to('.wd-lab-kr', { color: 'rgba(255,255,255,0.6)', duration: 0.3 }, '<')
      .to('.wd-kr', { opacity: 0, duration: 0.25 }, '<')
      .to('.wd-en', { opacity: 1, duration: 0.25 }, '<')
      .to('.wd-track', { y: 0, duration: 1 })
      .to('.wd-room', { opacity: 0.25, duration: 0.4 }, '<');
    return tl;
  });
  const rooms = [
    ['room-subway', 'PLATFORM 1', 'Subway Shot', '2026', 'Steel train doors, grab rails and an overhead strap'],
    ['room-karaoke', 'PLATFORM 2', 'Karaoke Shot', '2008', 'Brown tile, glitter wall and a pegboard of props'],
    ['room-retro', 'PLATFORM 3', 'Retro Shot', '1968', 'A brown curtain and two wooden stools'],
  ];
  return (
    <Stage w={1200} h={740} stageRef={scope} label="영문 웹사이트가 첫 화면에서 승강장 소개와 지도까지 스스로 내려가는 재현 화면">
      <div className="wd">
        <header className="wd-nav">
          <span className="wd-logo">UrbanEdge</span>
          <nav className="wd-menu"><span>UrbanEdge</span><span>Rooms</span><span>How to</span><span>Visit</span></nav>
          <span className="wd-toggle"><span className="wd-toggle-knob" /><span className="wd-lab wd-lab-en">EN</span><span className="wd-lab wd-lab-kr">KR</span></span>
        </header>
        <div className="wd-view">
          <div className="wd-track">
            <section className="wd-hero">
              <img src={IMG('street')} alt="" />
              <div className="wd-hero-txt">
                <p className="wd-tag">1 Subway Shot<span>2026</span></p>
                <h3>UrbanEdge</h3>
                <p className="wd-en">A Time-Traveling Train Ride Through Our Memories</p>
                <p className="wd-kr">시간여행 열차를 타고 떠나는 기억 속으로</p>
                <p className="wd-sub">Self photo studio, Hwangridan-gil</p>
                <p className="wd-sub">Open 10:00 to 24:00</p>
                <span className="wd-cta">Directions</span>
              </div>
            </section>
            <section className="wd-rooms">
              <h4>Rooms</h4>
              <div className="wd-room-row">
                {rooms.map(([img, p, name, year, desc]) => (
                  <figure className="wd-room" key={img}>
                    <img src={IMG(img)} alt="" />
                    <figcaption>
                      <span className="wd-plat">{p}</span>
                      <strong>{name}</strong>
                      <span className="wd-year">{year}</span>
                      <span className="wd-desc">{desc}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
            <section className="wd-map">
              <div className="wd-map-img">
                <img src={IMG('web-map')} alt="" />
              </div>
            </section>
          </div>
        </div>
      </div>
    </Stage>
  );
}

/* 3. 키오스크: 시작부터 상품 선택과 결제, 인화까지 한 바퀴 돈다 */
export function KioskDemo() {
  const scope = useRef(null);
  useAutoPlay(scope, () => {
    const tl = gsap.timeline({ repeat: -1, defaults: { ease: 'power2.out' } });
    const swap = (from, to) => {
      tl.to({}, { duration: 0.25 })
        .set(from, { autoAlpha: 0 })
        .set(to, { autoAlpha: 1 });
    };
    const tap = (x, y) => {
      tl.to('.kd-cursor', { x, y, duration: 0.6, ease: 'power2.inOut' })
        .to('.kd-cursor', { scale: 0.8, duration: 0.12, yoyo: true, repeat: 1 });
    };
    tl.set('.kd-s2, .kd-s3, .kd-s4, .kd-s5', { autoAlpha: 0 })
      .set('.kd-s1', { autoAlpha: 1 })
      .set('.kd-pick', { backgroundColor: 'rgba(255,255,255,0.06)', color: '#fff' })
      .set('.kd-card', { x: -120, autoAlpha: 0 })
      .set('.kd-pay-txt', { textContent: '카드를 읽는 중' })
      .set('.kd-cursor', { x: 520, y: 500, scale: 1, autoAlpha: 1 })
      .to({}, { duration: 0.8 });
    tap(300, 470); // Touch to start
    swap('.kd-s1', '.kd-s2');
    tap(620, 300); // English
    swap('.kd-s2', '.kd-s3');
    tl.to({}, { duration: 0.5 });
    tap(330, 330); // 상품 선택
    tl.to('.kd-pick-2', { backgroundColor: '#FFD821', color: '#1A1915', duration: 0.3 })
      .to({}, { duration: 0.6 });
    tap(860, 540); // 결제로
    swap('.kd-s3', '.kd-s4');
    tl.fromTo('.kd-card', { x: -120, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.6, ease: 'power2.out' })
      .to('.kd-pay-fill', { width: '100%', duration: 1.5, ease: 'none' })
      .to('.kd-pay-txt', { textContent: '결제 완료', duration: 0 });
    swap('.kd-s4', '.kd-s5');
    tl.fromTo('.kd-print', { y: -40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.2, ease: 'power3.out' })
      .fromTo('.kd-qr', { autoAlpha: 0, scale: 0.85 }, { autoAlpha: 1, scale: 1, duration: 0.5 }, '-=0.3')
      .to({}, { duration: 2 });
    tl.to({}, { duration: 0.3 })
      .set('.kd-pay-fill', { width: '0%' }).set('.kd-pay-txt', { textContent: '카드를 읽는 중' })
      .set('.kd-card', { x: -120, autoAlpha: 0 })
      .set('.kd-pick-2', { backgroundColor: 'rgba(255,255,255,0.06)', color: '#fff' })
      .set('.kd-s5', { autoAlpha: 0 })
      .set('.kd-s1', { autoAlpha: 1 });
    return tl;
  });
  const goods = [
    ['지하철 샷 4컷', '5,000 KRW'],
    ['노래방 샷 4컷', '7,000 KRW'],
    ['레트로 샷 4컷', '8,000 KRW'],
    ['세 승강장 전부', '10,000 KRW'],
  ];
  return (
    <Stage w={1100} h={640} stageRef={scope} label="키오스크에서 상품을 고르고 결제한 뒤 인화가 나오는 재현 화면">
      <div className="kd">
        <div className="kd-screen">
          <div className="kd-s kd-s1">
            <p className="kd-plat"><span>1</span>Platform 1  Subway Shot</p>
            <h3>UrbanEdge</h3>
            <p className="kd-sub">Self photo studio</p>
            <span className="kd-start">Touch to start</span>
            <img className="kd-strip" src={IMG('kiosk-photo')} alt="" />
          </div>
          <div className="kd-s kd-s2">
            <p className="kd-head">언어를 선택해 주세요</p>
            <div className="kd-langs"><span>한국어</span><span className="kd-lang-en">English</span><span>日本語</span></div>
          </div>
          <div className="kd-s kd-s3">
            <p className="kd-head">상품을 선택해 주세요</p>
            <div className="kd-goods">
              {goods.map(([n, p], i) => (
                <div className={`kd-pick kd-pick-${i + 1}`} key={n}><span>{n}</span><b>{p}</b></div>
              ))}
            </div>
            <span className="kd-next">결제로</span>
          </div>
          <div className="kd-s kd-s4">
            <p className="kd-head">카드를 넣어 주세요</p>
            <div className="kd-pay-body">
              <div className="kd-order">
                <p className="kd-order-row"><span>상품</span>노래방 샷 4컷</p>
                <p className="kd-order-row"><span>인화</span>2장</p>
                <p className="kd-order-row"><span>사진 파일</span>QR로 받기</p>
                <p className="kd-order-row total"><span>결제 금액</span>7,000 KRW</p>
              </div>
              <div className="kd-slot">
                <span className="kd-card" />
                <span className="kd-slot-line" />
                <p className="kd-slot-txt">카드 투입구</p>
              </div>
            </div>
            <div className="kd-pay"><span className="kd-pay-fill" /></div>
            <p className="kd-pay-txt">카드를 읽는 중</p>
            <p className="kd-ways">카드  삼성페이  현금  쿠폰</p>
          </div>
          <div className="kd-s kd-s5">
            <p className="kd-head">인화 2장을 가져가세요</p>
            <div className="kd-prints">
              <img className="kd-print" src={IMG('kiosk-photo')} alt="" />
              <img className="kd-print" src={IMG('kiosk-photo')} alt="" />
            </div>
            <div className="kd-qr"><span className="kd-qr-box" aria-hidden="true" />QR로 사진 파일 받기</div>
          </div>
          <span className="kd-cursor" aria-hidden="true" />
        </div>
      </div>
    </Stage>
  );
}

/* 4. 운영 대시보드: 결제가 들어오면 오늘 매출과 부스 상태가 바뀐다 */
export function OpsDemo() {
  const scope = useRef(null);
  useAutoPlay(scope, () => {
    const tl = gsap.timeline({ repeat: -1, defaults: { ease: 'power2.out' } });
    const money = { v: 0 }, cnt = { v: 0 };
    const setM = () => {
      const el = scope.current.querySelector('.od-sales');
      if (el) el.textContent = `${Math.round(money.v).toLocaleString()}원`;
    };
    const setC = () => {
      const el = scope.current.querySelector('.od-count');
      if (el) el.textContent = `${Math.round(cnt.v)}건`;
    };
    tl.set('.od-auto', { backgroundColor: 'rgba(255,255,255,0.08)', color: '#fff' })
      .set('.od-state-1, .od-state-2, .od-state-3', { textContent: '대기' })
      .set('.od-log-row', { autoAlpha: 0, y: 10 })
      .call(() => { money.v = 0; cnt.v = 0; setM(); setC(); })
      .to({}, { duration: 0.9 })
      .to('.od-auto', { backgroundColor: '#FFD821', color: '#1A1915', duration: 0.3 })
      .to('.od-state-1', { textContent: '촬영 중', duration: 0 }, '+=0.4')
      .to(money, { v: 5000, duration: 0.9, onUpdate: setM }, '+=0.5')
      .to(cnt, { v: 1, duration: 0.9, onUpdate: setC }, '<')
      .to('.od-state-1', { textContent: '결제 완료', duration: 0 }, '<')
      .to('.od-row-1', { backgroundColor: 'rgba(255,216,33,0.14)', duration: 0.3 }, '<')
      .to('.od-log-1', { autoAlpha: 1, y: 0, duration: 0.4 }, '<')
      .to('.od-state-2', { textContent: '촬영 중', duration: 0 }, '+=0.7')
      .to(money, { v: 12000, duration: 0.9, onUpdate: setM }, '+=0.4')
      .to(cnt, { v: 2, duration: 0.9, onUpdate: setC }, '<')
      .to('.od-state-2', { textContent: '결제 완료', duration: 0 }, '<')
      .to('.od-row-2', { backgroundColor: 'rgba(255,216,33,0.14)', duration: 0.3 }, '<')
      .to('.od-log-2', { autoAlpha: 1, y: 0, duration: 0.4 }, '<')
      .to('.od-state-3', { textContent: '촬영 중', duration: 0 }, '+=0.7')
      .to(money, { v: 20000, duration: 0.9, onUpdate: setM }, '+=0.4')
      .to(cnt, { v: 3, duration: 0.9, onUpdate: setC }, '<')
      .to('.od-state-3', { textContent: '결제 완료', duration: 0 }, '<')
      .to('.od-row-3', { backgroundColor: 'rgba(255,216,33,0.14)', duration: 0.3 }, '<')
      .to('.od-log-3', { autoAlpha: 1, y: 0, duration: 0.4 }, '<')
      .to({}, { duration: 2.2 })
      .to('.od-row-1, .od-row-2, .od-row-3', { backgroundColor: 'rgba(255,255,255,0.02)', duration: 0.4 })
      .to('.od-auto', { backgroundColor: 'rgba(255,255,255,0.08)', color: '#fff', duration: 0.3 }, '<');
    return tl;
  });
  const booths = [['1', '지하철 샷'], ['2', '노래방 샷'], ['3', '레트로 샷']];
  return (
    <Stage w={1200} h={580} stageRef={scope} label="자동 운영을 켜면 부스 상태와 오늘 매출이 바뀌는 운영 대시보드 재현 화면">
      <div className="od">
        <div className="od-top">
          <span className="od-title">UrbanEdge 운영</span>
          <span className="od-auto">자동 운영</span>
          <span className="od-date">2026년 11월 23일 월요일</span>
        </div>
        <div className="od-body">
          <div className="od-booths">
            {booths.map(([n, name], i) => (
              <div className={`od-row od-row-${i + 1}`} key={n}>
                <span className="od-no">{n}</span>
                <span className="od-name">{name}</span>
                <span className={`od-state od-state-${i + 1}`}>대기</span>
              </div>
            ))}
          </div>
          <div className="od-sum">
            <p className="od-label">오늘의 현황<span className="od-live">실시간</span></p>
            <p className="od-line">오늘 매출 <span className="od-sales">0원</span></p>
            <p className="od-line">결제 건수 <span className="od-count">0건</span></p>
            <div className="od-log">
              <p className="od-log-head">최근 결제</p>
              <p className="od-log-row od-log-1"><span>11:24</span>지하철 샷 4컷<b>5,000원</b></p>
              <p className="od-log-row od-log-2"><span>11:31</span>노래방 샷 4컷<b>7,000원</b></p>
              <p className="od-log-row od-log-3"><span>11:38</span>레트로 샷 4컷<b>8,000원</b></p>
            </div>
            <p className="od-line sub">상품 가격과 프레임은 사장님이 직접 고칩니다.</p>
            <p className="od-tabs">대시보드  상품과 가격  프레임  쿠폰  거래와 환불  설정</p>
          </div>
        </div>
      </div>
    </Stage>
  );
}
