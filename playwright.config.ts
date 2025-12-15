import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright E2E 테스트 설정
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  // 테스트 파일 위치
  testDir: './e2e',

  // 각 테스트 타임아웃 (30초)
  timeout: 30 * 1000,

  // 병렬 실행 여부
  fullyParallel: true,

  // CI 환경에서만 실패 시 재시도
  retries: process.env.CI ? 2 : 0,

  // CI 환경에서는 워커 1개, 로컬에서는 CPU 코어 수만큼
  workers: process.env.CI ? 1 : undefined,

  // 리포터 설정 - CI에서는 간결한 출력, 로컬에서는 상세 출력
  reporter: process.env.CI ? 'dot' : 'html',

  use: {
    // 베이스 URL - 테스트 시작 전 개발 서버가 실행되어야 함
    baseURL: 'http://localhost:5173',

    // 실패 시 트레이스 수집
    trace: 'on-first-retry',

    // 스크린샷 설정
    screenshot: 'only-on-failure',

    // 비디오 녹화
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // CI에서는 Chromium만 사용, 로컬에서 필요 시 주석 해제
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
  ],

  // 개발 서버 자동 시작 설정
  webServer: {
    command: 'pnpm dev',
    url: 'http://localhost:5173',
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  },
});
