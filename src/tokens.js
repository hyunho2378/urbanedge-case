// 어반엣지 케이스 스터디 토큰. 색은 매장 공식 이미지에서 잰 브랜드 값만 쓴다.
export const color = {
  ink: '#1A1915',
  yellow: '#FFD821',
  red: '#E74135',
  paper: '#FFFFFF',
  page: '#EDEDEB',
  inkSoft: 'rgba(255,255,255,0.72)',
  inkText: 'rgba(26,25,21,0.72)',
};
export const shadow = {
  0: 'none',
  1: '0 1px 2px rgba(26,25,21,0.06), 0 6px 20px rgba(26,25,21,0.07)',
  2: '0 2px 4px rgba(26,25,21,0.08), 0 16px 40px rgba(26,25,21,0.12)',
  3: '0 4px 8px rgba(26,25,21,0.10), 0 28px 64px rgba(26,25,21,0.18)',
};
// 플러스엑스 원본 이징 값(측정)을 그대로 옮김
export const ease = {
  power1inOut: 'cubic-bezier(0.45, 0, 0.55, 1)',
  power1out: 'cubic-bezier(0.5, 1, 0.89, 1)',
  power2out: 'cubic-bezier(0.33, 1, 0.68, 1)',
  power2inOut: 'cubic-bezier(0.65, 0, 0.35, 1)',
  power3out: 'cubic-bezier(0.25, 1, 0.5, 1)',
  power4out: 'cubic-bezier(0.22, 1, 0.36, 1)',
  expoinOut: 'cubic-bezier(0.85, 0, 0.15, 1)',
  expoout: 'cubic-bezier(0.19, 1, 0.22, 1)',
};
export const radius = '1.8rem';

export function applyTokens(root = document.documentElement) {
  Object.entries(color).forEach(([k, v]) => root.style.setProperty(`--c-${k}`, v));
  Object.entries(shadow).forEach(([k, v]) => root.style.setProperty(`--sh-${k}`, v));
  Object.entries(ease).forEach(([k, v]) => root.style.setProperty(`--${k}`, v));
  root.style.setProperty('--radius', radius);
}
