import '@testing-library/jest-dom';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

/**
 * 각 테스트 후 자동 cleanup
 * React Testing Library가 생성한 DOM을 정리하여 테스트 간 격리 보장
 */
afterEach(() => {
  cleanup();
});
