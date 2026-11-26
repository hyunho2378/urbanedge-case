// 어반엣지 케이스 스터디 토큰. 색은 노랑, 파랑, 빨강 세 계열과 무채색만 쓴다.
export const color = {
  ink: '#1A1915',
  night: '#0A0A0A',
  yellow: '#F5C518',
  red: '#E74135',
  paper: '#F5F5F2',
  white: '#FFFFFF',
  grey: '#5F6168',
};
export const shadow = {
  0: 'none',
  1: '0 1px 2px rgba(17,17,17,0.06), 0 6px 20px rgba(17,17,17,0.07)',
  2: '0 2px 4px rgba(17,17,17,0.08), 0 16px 40px rgba(17,17,17,0.14)',
  3: '0 4px 8px rgba(17,17,17,0.10), 0 28px 64px rgba(17,17,17,0.18)',
};
export const ease = {
  power1inOut: 'cubic-bezier(0.45, 0, 0.55, 1)',
  expoout: 'cubic-bezier(0.19, 1, 0.22, 1)',
};
export const radius = { r1: '8px', r2: '16px' };

export function applyTokens(root = document.documentElement) {
  Object.entries(shadow).forEach(([k, v]) => root.style.setProperty(`--sh-${k}`, v));
  Object.entries(ease).forEach(([k, v]) => root.style.setProperty(`--${k}`, v));
}
