import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

// Vitest 설정
// - jsdom: 브라우저 환경을 Node.js에서 시뮬레이션 (DOM API 사용 가능)
// - globals: describe, it, expect 등을 import 없이 사용 가능
// - setupFiles: 각 테스트 파일 실행 전 공통 설정 로드
export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    exclude: ['node_modules', 'e2e/**'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: ['node_modules/', 'src/test/', '**/*.config.{js,ts}', '**/dist/**', 'e2e/**'],
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
