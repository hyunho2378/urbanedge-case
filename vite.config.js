import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { copyFileSync } from 'node:fs';
import { resolve } from 'node:path';

// 어반엣지 케이스 스터디. 깃허브 페이지 주소 /urbanedge-case/ 아래에서 연다. 포트 5194.
const copy404 = () => ({
  name: 'copy-404',
  closeBundle() {
    const out = resolve(process.cwd(), 'dist');
    copyFileSync(resolve(out, 'index.html'), resolve(out, '404.html'));
  },
});

export default defineConfig({
  base: '/urbanedge-case/',
  plugins: [react(), copy404()],
  server: { port: 5194, strictPort: true },
  preview: { port: 5194, strictPort: true },
});
