import { useEffect } from 'react';

/* 스크롤 등장. [data-rv]와 .stagger 요소가 화면에 들어오면 .in을 붙인다.
   미리 INTERACTION 2장: 한 번만 재생하고 관찰을 푼다. 움직임 줄이기면 CSS에서 바로 보인다. */
export function useReveal(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const els = root.querySelectorAll('[data-rv], .stagger');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [rootRef]);
}
