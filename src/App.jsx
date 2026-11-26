import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useReveal } from './motion.js';
import Wordmark from './Wordmark.jsx';
import {
  LIVE, ASIS, OWNER_BLOCK, OWNER_OPEN, INSIGHTS, PLATFORMS, ISO_NOTES, COMPARE, EMO_ASIS, EMO_TOBE,
  N_WEB, N_IG, N_SIGN, N_KIOSK, N_POSTER_K, N_POSTER_R, N_FRAMES, N_SAVE, N_DASH, N_DASH2, N_PRICE, N_FRAMEADD,
  TOBE, BP_STEPS, BP_ROWS, TEST_CRIT, OVERVIEW_FACTS, FINDINGS, STEPS_FIND, STEPS_ORDER, BANDS, VISUAL,
} from './data.js';

const IMG = (n) => `${import.meta.env.BASE_URL}img/${n}.jpg`;

/* ===== 화면 폭 판별 ===== */
function useMedia(q) {
  const [m, setM] = useState(() => (typeof window !== 'undefined' ? window.matchMedia(q).matches : false));
  useEffect(() => {
    const mq = window.matchMedia(q);
    const on = () => setM(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [q]);
  return m;
}

/* ===== 화면 주석: 화면 요소에서 곧게 뻗은 선과 짧은 설명 =====
   넓은 화면에서는 화면 양옆으로 꺾임이 적은 직각 선을 긋고, 좁은 화면에서는 번호 목록으로 바꾼다. */
function Annotated({ src, alt, notes, w = 760, mode = 'side', ratio, eager }) {
  const wide = useMedia('(min-width: 1100px)');
  const side = wide && mode === 'side';
  const wrap = useRef(null);
  const img = useRef(null);
  const [lay, setLay] = useState(null);
  const items = notes.map((n, i) => ({ ...n, side: n.side || (n.x < 50 ? 'l' : 'r'), i }));

  useLayoutEffect(() => {
    if (!side) { setLay(null); return undefined; }
    const calc = () => {
      const wr = wrap.current.getBoundingClientRect();
      const ir = img.current.getBoundingClientRect();
      const cards = [...wrap.current.querySelectorAll('[data-card]')];
      if (!cards.length || !ir.height) return;
      const res = items.map((n, k) => ({
        i: k, side: n.side,
        px: ir.left - wr.left + (n.x / 100) * ir.width,
        py: ir.top - wr.top + (n.y / 100) * ir.height,
        h: cards[k].offsetHeight,
      }));
      let maxB = ir.bottom - wr.top;
      ['l', 'r'].forEach((s) => {
        let prev = -Infinity;
        res.filter((r) => r.side === s).sort((a, b) => a.py - b.py).forEach((r, rank) => {
          r.top = Math.max(r.py - r.h / 2, prev + 14, 0);
          r.rank = rank;
          prev = r.top + r.h;
          maxB = Math.max(maxB, prev);
        });
      });
      setLay({ res, W: wr.width, extra: Math.max(0, maxB - (ir.bottom - wr.top)), cardW: cards[0].offsetWidth, imgL: ir.left - wr.left, imgR: ir.right - wr.left });
    };
    calc();
    const ro = new ResizeObserver(calc);
    ro.observe(wrap.current);
    const el = img.current;
    el.addEventListener('load', calc);
    return () => { ro.disconnect(); el.removeEventListener('load', calc); };
  }, [side, src, notes]);

  return (
    <div className={`an ${side ? 'is-side' : 'is-list'} ${!side && w <= 420 ? 'beside' : ''}`} ref={wrap} style={side && lay ? { paddingBottom: lay.extra } : undefined}>
      <div className="an-img" style={{ '--w': `${w}px` }}>
        <img ref={img} src={IMG(src)} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async"
          style={ratio ? { aspectRatio: ratio, objectFit: 'cover', objectPosition: 'top' } : undefined} />
        {items.map((n) => (<span key={n.i} className="pin" style={{ left: `${n.x}%`, top: `${n.y}%` }} aria-hidden="true">{n.i + 1}</span>))}
      </div>

      {side && items.map((n, k) => {
        const r = lay && lay.res[k];
        return (
          <div key={k} data-card className={`an-card ${n.side}`} style={r ? { top: r.top, opacity: 1 } : { top: 0, opacity: 0 }}>
            <p className="an-t"><span>{k + 1}</span>{n.t}</p>
            <p className="an-b">{n.b}</p>
          </div>
        );
      })}
      {side && lay && (
        <svg className="an-lines" width={lay.W} height="100%" aria-hidden="true">
          {lay.res.map((r) => {
            const left = r.side === 'l';
            const ex = left ? lay.cardW + 10 : lay.W - lay.cardW - 10;
            const gut = left ? lay.imgL - ex : ex - lay.imgR;
            const xm = left ? ex + gut * 0.5 + (r.rank - 1) * 6 : ex - gut * 0.5 - (r.rank - 1) * 6;
            const cy = r.top + 14;
            return (
              <g key={r.i}>
                <path d={`M ${r.px} ${r.py} H ${xm} V ${cy} H ${ex}`} />
                <circle cx={ex} cy={cy} r="4" />
              </g>
            );
          })}
        </svg>
      )}

      {!side && (
        <ol className="an-list">
          {items.map((n) => (
            <li key={n.i}><span className="n">{n.i + 1}</span><div><p className="an-t">{n.t}</p><p className="an-b">{n.b}</p></div></li>
          ))}
        </ol>
      )}
    </div>
  );
}

/* 주석 화면과 실제 서비스를 바꿔 보는 칸 */
function Screen({ children, url, title, hint, label, ar = '16 / 10' }) {
  const [live, setLive] = useState(false);
  return (
    <div className="screen">
      <div className="seg" role="group" aria-label={`${title} 보기 방식`}>
        <button type="button" aria-pressed={!live} onClick={() => setLive(false)}>주석</button>
        <button type="button" aria-pressed={live} onClick={() => setLive(true)}>체험</button>
        <a href={url} target="_blank" rel="noreferrer">{label}</a>
      </div>
      {live ? (
        <div className="live" style={{ '--ar': ar }}>
          <iframe src={url} title={title} loading="lazy" allow="fullscreen" />
          {hint && <p className="live-hint">{hint}</p>}
        </div>
      ) : children}
    </div>
  );
}

/* 구간 머리: 영문 라벨 → 두 줄 헤드라인(둘째 줄 강조) → 짧은 설명 */
function Head({ label, l1, l2, desc, center }) {
  return (
    <div className={`head ${center ? 'center' : ''}`} data-rv>
      <p className="eb">{label}</p>
      <h2><span>{l1}</span> <span className="hl">{l2}</span></h2>
      {desc && <p className="lead">{desc}</p>}
    </div>
  );
}

/* 장 전환 띠: 전폭 한 문장 */
function Band({ tone, k }) {
  const [label, text] = BANDS[k];
  return (
    <section className={`band ${tone}`}>
      <div className="wrap" data-rv>
        <p className="band-l">{label}</p>
        <p className="band-t">{text}</p>
      </div>
    </section>
  );
}

function Src({ children }) { return <p className="srcline">{children}</p>; }

/* STEP 화면 가로 나열 */
function Steps({ items, cols }) {
  return (
    <ol className="steps" style={{ '--cols': cols || items.length }} data-rv>
      {items.map(([img, t, d], i) => (
        <li key={img}>
          <img src={IMG(img)} alt={`STEP ${i + 1} ${t}`} loading="lazy" decoding="async" />
          <p className="st-k">STEP {i + 1}</p>
          <p className="st-t">{t}</p>
          <p className="st-d">{d}</p>
        </li>
      ))}
    </ol>
  );
}

/* 감정선: 위쪽이 좋은 경험 */
function Emo({ values, tone, label }) {
  const pts = values.map((v, i) => `${i + 0.5},${100 - v}`).join(' ');
  return (
    <div className={`emo ${tone}`} aria-hidden="true">
      <svg viewBox="0 0 5 100" preserveAspectRatio="none"><polyline points={pts} vectorEffect="non-scaling-stroke" /></svg>
      {values.map((v, i) => (<span key={i} className="emo-dot" style={{ left: `${(i + 0.5) * 20}%`, top: `${100 - v}%` }} />))}
      {label && <span className="emo-lab">{label}</span>}
    </div>
  );
}

/* ===== 헤더: 로고와 단추 둘 ===== */
function Nav() {
  return (
    <header className="nav">
      <div className="nav-top wrap">
        <a className="brand" href="#intro" aria-label="UrbanEdge 케이스 스터디 처음으로"><Wordmark /></a>
        <div className="nav-cta">
          <a className="btn solid sm" href={LIVE.web} target="_blank" rel="noreferrer">웹 서비스</a>
          <a className="btn line sm" href={LIVE.kiosk} target="_blank" rel="noreferrer">키오스크</a>
        </div>
      </div>
    </header>
  );
}

export default function App() {
  const root = useRef(null);
  useReveal(root);

  return (
    <>
      <Nav />
      <main ref={root}>

        {/* ===== 표지: 브랜드 노랑 전면 ===== */}
        <section id="intro" className="cover">
          <div className="wrap cover-grid">
            <div className="cover-text">
              <h1 data-rv><Wordmark className="cover-mark" label="UrbanEdge" /></h1>
              <p className="cover-t" data-rv>외국인 여행자 고객 경험 재설계</p>
              <p className="cover-s" data-rv>경주 황리단길 무인 셀프 사진관</p>
              <div className="cover-btns" data-rv>
                <a className="btn line" href={LIVE.web} target="_blank" rel="noreferrer">웹 서비스</a>
                <a className="btn white" href={LIVE.kiosk} target="_blank" rel="noreferrer">키오스크</a>
              </div>
            </div>
            <div className="cover-art" data-rv>
              <img className="cover-photo" src={IMG('store-tall')} alt="황리단길 골목 모퉁이에 선 UrbanEdge 매장 외관" />
              <img className="cover-web" src={IMG('n-web-hero')} alt="UrbanEdge 영문 웹 첫 화면" />
            </div>
          </div>
          <dl className="wrap cover-meta">
            <div><dt>Period</dt><dd>2026. 10. 8. ~ 10. 9.</dd></div>
            <div><dt>Program</dt><dd>2026 월드경주포럼 임팩트 캠퍼스 글로컬 프로그램</dd></div>
            <div><dt>Place</dt><dd>경북 경주시 황리단길</dd></div>
          </dl>
        </section>

        {/* ===== Overview: 왼쪽 사진 오른쪽 두 줄 헤드라인 ===== */}
        <section className="sec white overview">
          <div className="wrap ov-grid">
            <img className="ov-img" src={IMG('entrance')} alt="셔터와 노란 경고 테이프가 있는 매장 입구" loading="lazy" data-rv />
            <div className="ov-text">
              <Head label="Overview" l1="경주 황리단길 골목 안의" l2="시대가 다른 방 세 개" desc="지하철 방과 노래방 방 그리고 레트로 방이 있는 무인 셀프 사진관" />
              <dl className="facts" data-rv>
                {OVERVIEW_FACTS.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
              </dl>
            </div>
          </div>
          <div className="wrap">
            <dl className="finds" data-rv>
              {FINDINGS.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
            </dl>
            <Src>{'출처: 네이버 플레이스와 현장 조사 자료\n데스크 리서치 화면 캡처(2026. 10. 4.~6.)\n현장 길거리 인터뷰와 운영사 인터뷰(2026. 10. 9.)'}</Src>
          </div>
        </section>

        <Band tone="yellow" k="but" />

        {/* ===== As-Is ===== */}
        <section id="asis" className="sec dark asis">
          <div className="wrap">
            <Head label="As-Is Journey" l1="외국인 여행자 마리가" l2="다섯 접점에서 막힌 여정" desc="26세 프랑스 여행자가 한국인 친구와 동행해 사전 검색 없이 황리단길에 도착" />
            <div className="aj" data-rv>
              <div className="aj-emo"><Emo values={EMO_ASIS} tone="asis" label="고객 감정선" /></div>
              <div className="aj-grid">
                {ASIS.map((d) => (
                  <article className="aj-col" key={d.no}>
                    <div className={`aj-media ${d.fit ? 'fit' : ''}`}>
                      <img src={IMG(d.img)} alt={d.alt} loading="lazy" decoding="async" style={d.pos ? { objectPosition: d.pos } : undefined} />
                    </div>
                    <p className="aj-no"><span>{d.no}</span>{d.stage}</p>
                    <p className="aj-block">{d.block}</p>
                    <p className="aj-quote">“{d.quote}”</p>
                  </article>
                ))}
              </div>
            </div>
            <Src>{'출처: 데스크 리서치 구글맵 캡처(2026. 10. 4.~6.)\n서비스 사파리와 현장 관찰(2026. 10. 8.~9.)\n현장 길거리 인터뷰(2026. 10. 9.) 인용문은 인터뷰 원문\n구글맵 화면은 2026. 11. 26. 다시 확인한 검색 결과'}</Src>
          </div>
        </section>

        {/* ===== Operator ===== */}
        <section className="sec white owner">
          <div className="wrap">
            <Head label="Operator" l1="프레임 한 장에도" l2="외주를 거치는 운영" desc="운영사 인터뷰에서 확인한 막힌 지점과 열린 지점" />
            <div className="owner-two" data-rv>
              <div>
                <p className="ot-k">막힌 지점</p>
                <ul>{OWNER_BLOCK.map((t) => (<li key={t}>{t}</li>))}</ul>
              </div>
              <div>
                <p className="ot-k y">열린 지점</p>
                <ul>{OWNER_OPEN.map((t) => (<li key={t}>{t}</li>))}</ul>
              </div>
            </div>
            <Src>출처: 운영사 인터뷰(2026. 10. 9. 녹취 35분)</Src>
          </div>
        </section>

        {/* ===== Define ===== */}
        <section id="define" className="sec dark">
          <div className="wrap">
            <Head label="Define" l1="여행자에게 보이지 않고" l2="사장님 손으로 바꿀 수 없는 사진관" desc="조사에서 모은 인사이트 네 줄" />
            <ol className="ins" data-rv>
              {INSIGHTS.map((t, i) => (<li key={t}><span>{String(i + 1).padStart(2, '0')}</span><b>{t}</b></li>))}
            </ol>
            <Src>출처: 인사이트와 문제 정의 정리(2026. 10.)</Src>
          </div>
        </section>
        <Band tone="yellow" k="goal" />

        {/* ===== Concept ===== */}
        <section id="concept" className="sec white concept">
          <div className="wrap">
            <Head label="Concept" l1="방 세 개를 시대가 다른" l2="세 승강장으로 이은 Time Platform" desc="현재에서 1968년으로 거슬러 내려가는 승강장 세 개" />
            <div className="plats">
              {PLATFORMS.map(([img, no, name, desc]) => (
                <figure key={img} data-rv>
                  <img src={IMG(img)} alt={`${no} ${name}`} loading="lazy" decoding="async" />
                  <figcaption><b>{no}</b><span>{name}</span><em>{desc}</em></figcaption>
                </figure>
              ))}
            </div>
            <div className="iso-box" data-rv>
              <p className="iso-h">대합실에서 세 방으로 이어지는 동선</p>
              <Annotated src="iso3d" alt="대합실과 지하철, 노래방, 레트로 방을 담은 어반엣지 매장의 아이소메트릭 3D 배치도" notes={ISO_NOTES} w={640} />
            </div>
            <Src>출처: 3D 배치도와 피그마 콘셉트(2026. 10.). 방 사진은 매장 현장 사진</Src>
          </div>
        </section>

        {/* ===== Visual System ===== */}
        <section id="visual" className="sec dark visual">
          <div className="wrap">
            <Head label="Visual System" l1="노랑과 검정 두 색" l2="워드마크 하나와 서체 둘" desc="영문 웹과 키오스크가 같은 노랑과 검정을 사용" />
            <div className="vs" data-rv>
              <div className="vs-logo">
                <div className="vs-y"><Wordmark label="UrbanEdge 검정 워드마크" /></div>
                <div className="vs-b"><Wordmark label="UrbanEdge 흰색 워드마크" /></div>
                <p className="vs-cap">Logo</p>
              </div>
              <div className="vs-color">
                {VISUAL.colors.map(([n, hex, cls]) => (
                  <div key={n} className={`sw ${cls}`}><b>{n}</b><span>{hex}</span></div>
                ))}
                <p className="vs-cap">Color</p>
              </div>
              <div className="vs-type">
                <div className="ty-a"><p className="ty-n">Wanted Sans Variable</p><p className="ty-s">외국인 고객 경험 Aa 123</p></div>
                <div className="ty-b"><p className="ty-n">Barlow Condensed</p><p className="ty-s">URBANEDGE METROGRAPHY</p></div>
                <p className="vs-cap">Typography</p>
              </div>
            </div>
          </div>
        </section>
        <Band tone="yellow" k="tobe" />

        {/* ===== To-Be ===== */}
        <section id="tobe" className="sec white tobe">
          <div className="wrap">
            <Head label="To-Be Journey" l1="같은 다섯 접점에" l2="새로 놓은 접점" desc="찾기에서 저장까지 외국인이 혼자 끝까지 가도록 접점마다 새 화면과 사물을 배치" />
            <div className="cmp" data-rv>
              <div className="cmp-emo">
                <Emo values={EMO_TOBE} tone="tobe" />
                <Emo values={EMO_ASIS} tone="asis" label="가는 선 As-Is와 굵은 노란 선 To-Be" />
              </div>
              <div className="cmp-grid">
                {COMPARE.map((c, i) => (
                  <div key={c.stage} className="cmp-col">
                    <p className="cmp-s"><span>{String(i + 1).padStart(2, '0')}</span>{c.stage}</p>
                    <p className="cmp-a"><i>As-Is</i>{c.asis}</p>
                    <p className="cmp-b"><i>To-Be</i>{c.tobe}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {TOBE.map((s) => (
            <div className={`tb ${s.key === 'enter' || s.key === 'shoot' ? 'dark' : ''}`} key={s.key} id={`tb-${s.key}`}>
              <div className="wrap">
                <div className="tb-head" data-rv>
                  <p className="eb">{s.no} {s.en}</p>
                  <h3><span>{s.l1}</span> <span className="hl">{s.l2}</span></h3>
                  <div className="tb-as">
                    <p><i>As-Is</i>{s.asis}</p>
                    <p><i>To-Be</i>{s.tobe}</p>
                  </div>
                </div>

                {s.key === 'find' && (
                  <>
                    <div className="tb-fig" data-rv>
                      <Screen url={LIVE.web} title="UrbanEdge 영문 웹" label="웹 서비스" ar="16 / 10" hint="영문 웹 직접 조작 화면">
                        <Annotated src="n-web-hero" alt="UrbanEdge 영문 웹 첫 화면, 방 이름과 시대, Directions 버튼, Time Platform 구역" notes={N_WEB} />
                      </Screen>
                    </div>
                    <div className="tb-fig" data-rv>
                      <p className="cap">인스타그램 프로필 To-Be</p>
                      <Annotated src="ig-tobe" alt="영문 이름과 소개, 길찾기 버튼, 하이라이트 5종을 더한 인스타그램 프로필" notes={N_IG} w={300} />
                    </div>
                    <Steps items={STEPS_FIND} />
                  </>
                )}

                {s.key === 'enter' && (
                  <div className="tb-fig" data-rv>
                    <div className="asis-mini">
                      <img src={IMG('entrance')} alt="셔터와 노란 경고 테이프가 있는 매장 입구, As-Is" loading="lazy" />
                      <p className="cap">As-Is 입구</p>
                    </div>
                    <Annotated src="sign-tobe" alt="어반엣지 테이프와 포스터 장면을 담은 입구 입간판 시안, 얼굴은 흐림 처리" notes={N_SIGN} w={340} />
                  </div>
                )}

                {s.key === 'order' && (
                  <>
                    <div className="tb-fig" data-rv>
                      <Screen url={LIVE.kiosk} title="UrbanEdge 키오스크" label="키오스크" ar="16 / 10" hint="키오스크 3대 운영 화면 자동 운영 단추로 결제 시연">
                        <Annotated src="n-kiosk-product" alt="UrbanEdge 키오스크 구성 선택 화면, 상품 4종과 가격" notes={N_KIOSK} />
                      </Screen>
                    </div>
                    <Steps items={STEPS_ORDER} />
                  </>
                )}

                {s.key === 'shoot' && (
                  <>
                    <div className="pair" data-rv>
                      <div>
                        <p className="cap">노래방 방 포스터</p>
                        <Annotated mode="list" src="poster-karaoke" alt="붉은 객실 내장과 노래방 광고 포스터가 있는 2008 노래방 방 장면 포스터" notes={N_POSTER_K} w={290} />
                      </div>
                      <div>
                        <p className="cap">레트로 방 포스터</p>
                        <Annotated mode="list" src="poster-retro" alt="1968 표기가 보이는 옛 열차 객실 레트로 방 장면 포스터" notes={N_POSTER_R} w={290} />
                      </div>
                    </div>
                    <div className="tb-fig" data-rv>
                      <p className="cap">특색 프레임 4종</p>
                      <Annotated mode="list" src="frames" alt="경주역 노선, 1968 새마을호, 기차 노래방, 어반엣지 테이프 프레임 4종" notes={N_FRAMES} w={820} />
                    </div>
                  </>
                )}

                {s.key === 'save' && (
                  <div className="tb-fig" data-rv>
                    <div className="asis-mini">
                      <img src={IMG('print-asis')} alt="인화 4컷 틀과 하단 QR이 보이는 As-Is 키오스크 선택 화면" loading="lazy" />
                      <p className="cap">As-Is 인화 안내</p>
                    </div>
                    <Annotated src="n-kiosk-save" alt="UrbanEdge 키오스크 인화 완료 화면, 인화물 수령 안내와 QR 코드, 사진은 흐림 처리" notes={N_SAVE} />
                  </div>
                )}
              </div>
            </div>
          ))}
          <div className="wrap"><Src>{'출처: 어반엣지 영문 웹과 키오스크 배포본(2026. 11. 26. 화면)\n피그마 프로토타입과 시안(2026. 10.)\n키오스크 인화 사진과 입간판 인물은 흐림 처리'}</Src></div>
        </section>

        <Band tone="black" k="ops" />

        {/* ===== Operations ===== */}
        <section id="ops" className="sec white ops">
          <div className="wrap">
            <Head label="Operations" l1="사장님이 숫자로 읽고" l2="직접 고치는 운영 화면" desc="부스 현황과 시간대 매출과 프레임별 판매 확인 그리고 가격과 프레임 직접 변경" />
            <div className="tb-fig" data-rv>
              <Screen url={LIVE.kiosk} title="UrbanEdge 운영 대시보드" label="대시보드" ar="16 / 10" hint="자동 운영 단추를 누르면 부스 세 대가 결제하며 매출이 쌓임">
                <Annotated src="n-dash-top" alt="부스별 현황, 시간대별 매출, 실시간 결제를 보여 주는 운영 대시보드 화면" notes={N_DASH} w={760} />
              </Screen>
            </div>
            <div className="pair ops-pair" data-rv>
              <div>
                <p className="cap">프레임별 상품별 결제수단별 판매</p>
                <Annotated mode="list" src="n-dash-frames" alt="프레임 16종 판매 순위와 상품별 판매, 결제수단 표" notes={N_DASH2} w={900} />
              </div>
            </div>
            <div className="ops-edit-head" data-rv>
              <h3>개발자 없이 바꾸는 가격과 프레임</h3>
              <p>가격과 프레임을 운영 화면에서 수정하면 즉시 키오스크에 반영</p>
            </div>
            <div className="pair" data-rv>
              <div>
                <p className="cap">상품과 가격표</p>
                <Annotated mode="list" src="n-ops-price" alt="상품 4종의 한글 이름과 영문 이름과 컷 수와 인화 장수와 가격과 판매 스위치를 고치는 화면" notes={N_PRICE} />
              </div>
              <div>
                <p className="cap">프레임 추가</p>
                <Annotated mode="list" src="n-ops-frame" alt="이름과 배경색과 글자색과 컷 수를 골라 프레임을 추가하는 화면" notes={N_FRAMEADD} />
              </div>
            </div>
            <Src>{'출처: 어반엣지 키오스크 운영 화면 배포본(2026. 11. 26. 자동 운영 화면)\n키오스크 관리 프로그램 개발보고서(2026. 10. 9.)\n화면의 매출 숫자는 자동 운영 시연 값'}</Src>
          </div>
        </section>

        {/* ===== Blueprint ===== */}
        <section id="blueprint" className="sec dark bp">
          <div className="wrap">
            <Head label="Service Blueprint" l1="발견부터 저장까지" l2="현장과 후방을 잇는 청사진" desc="직원 부재 매장에서 첫 방문 외국인 일행의 지도 검색부터 사진 저장까지" />
            <div className="bp-scroll" data-rv tabIndex={0} role="region" aria-label="서비스 청사진 표 가로로 이동">
              <table className="bp-table">
                <thead>
                  <tr><th scope="col"><span className="sr">구분</span></th>{BP_STEPS.map((s, i) => (<th scope="col" key={s}><span>{String(i + 1).padStart(2, '0')}</span>{s}</th>))}</tr>
                </thead>
                <tbody>
                  {BP_ROWS.map(([label, cells], r) => (
                    <tr key={label} className={r === 3 ? 'back' : ''}><th scope="row">{label}</th>{cells.map((c, j) => (<td key={j}>{c}</td>))}</tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Src>출처: 피그마 To-Be Service Blueprint(2026. 10.)</Src>
          </div>
        </section>

        {/* ===== Test ===== */}
        <section id="test" className="sec white test">
          <div className="wrap">
            <Head label="Test" l1="레고 모형 위에서" l2="동선을 네 기준으로 확인" desc="종이와 레고로 만든 매장 모형에 방문객 피규어를 올려 입구에서 저장까지 걷기" />
            <div className="test-grid">
              <figure data-rv>
                <img src={IMG('lego')} alt="바닥 시간 축과 입구 사인을 올린 종이와 레고 매장 모형, 상단 인물은 흐림 처리" loading="lazy" />
                <figcaption>종이와 레고로 만든 매장 모형과 방문객 피규어와 바닥 시간 축</figcaption>
              </figure>
              <div className="test-text" data-rv>
                <ol>{TEST_CRIT.map(([k, d], i) => (<li key={k}><span>{String(i + 1).padStart(2, '0')}</span><div><b>{k}</b><p>{d}</p></div></li>))}</ol>
                <p className="test-way"><b>검증 방법</b>{'Physical Model Walkthrough\nFigurine Roleplay\nThink Aloud\nOwner Review'}</p>
              </div>
            </div>
            <Src>출처: 레고 모형 워크스루(2026. 10. 9.)</Src>
          </div>
        </section>

        {/* ===== 마무리: 노랑 전면 ===== */}
        <section className="closing">
          <div className="wrap" data-rv>
            <p className="eb">Thank you</p>
            <Wordmark className="closing-mark" label="UrbanEdge" />
            <div className="closing-btns">
              <a className="btn line" href={LIVE.web} target="_blank" rel="noreferrer">웹 서비스</a>
              <a className="btn line" href={LIVE.kiosk} target="_blank" rel="noreferrer">키오스크</a>
              <a className="btn line" href={LIVE.dashboard} target="_blank" rel="noreferrer">대시보드</a>
            </div>
            <p className="closing-meta">{'경주 황리단길 무인 셀프 사진관 UrbanEdge 외국인 고객 경험 재설계\n2026 월드경주포럼 임팩트 캠퍼스 글로컬 프로그램\n2026. 10. 8.~10. 9. 1박 2일 워크숍'}</p>
          </div>
        </section>
      </main>
    </>
  );
}
