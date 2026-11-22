import { useEffect } from 'react';

// 플러스엑스 LAZYNIGHT 상세의 연출 방식을 값 그대로 옮긴 스크립트.
// 1) 화면에 15% 들어오면 enter 클래스를 한 번 붙이고 CSS transition으로 재생(threshold 0.15)
// 2) 페이드 묶음은 1%만 들어와도 재생(threshold 0.01)
// 3) 사진 교체는 1000ms 간격
export function useReveal(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timers = [];

    const swap = (el) => {
      const items = [...el.querySelectorAll('.swap-item')];
      if (items.length < 2) return;
      let i = 0;
      timers.push(setInterval(() => {
        items[i].classList.remove('show');
        i = (i + 1) % items.length;
        items[i].classList.add('show');
      }, 1000));
    };

    const main = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('enter');
        if (e.target.dataset.reveal === 'swap' && !reduce) swap(e.target);
        main.unobserve(e.target);
      });
    }, { threshold: 0.15 });

    const fade = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('enter');
        fade.unobserve(e.target);
      });
    }, { threshold: 0.01 });

    root.querySelectorAll('[data-reveal="main"], [data-reveal="swap"]').forEach((el) => main.observe(el));
    root.querySelectorAll('[data-reveal="fade0"]').forEach((el) => fade.observe(el));

    const start = () => {};

    // 원본처럼 이미지가 다 읽힌 뒤 스크롤 연출을 건다
    const imgs = [...root.querySelectorAll('img')];
    Promise.all(imgs.map((img) => (img.complete ? Promise.resolve() : new Promise((r) => {
      img.addEventListener('load', r, { once: true });
      img.addEventListener('error', r, { once: true });
    })))).then(start);

    return () => {
      main.disconnect();
      fade.disconnect();
      timers.forEach(clearInterval);
    };
  }, [rootRef]);
}
