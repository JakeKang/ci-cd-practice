import { test, expect } from '@playwright/test';

/**
 * E2E (End-to-End) 테스트
 *
 * Unit/Integration 테스트와의 차이점:
 * - Unit: 개별 함수/컴포넌트 검증 (jsdom에서 실행)
 * - E2E: 실제 브라우저에서 전체 앱 검증 (Chromium/Firefox/WebKit)
 *
 * E2E 테스트가 중요한 이유:
 * 1. 실제 브라우저 환경에서 동작 검증
 * 2. 네트워크, 라우팅, CSS 등 모든 것이 실제로 동작
 * 3. 사용자가 겪을 수 있는 문제를 미리 발견
 *
 * Trade-off:
 * - 장점: 가장 현실적인 테스트
 * - 단점: 느림, 불안정할 수 있음 (CI에서 시간 소요)
 */

test.describe('Todo App E2E', () => {
  test.beforeEach(async ({ page }) => {
    // 각 테스트 전에 앱 로드
    await page.goto('/');
  });

  test('페이지가 정상적으로 로드되어야 한다', async ({ page }) => {
    // 제목 확인
    await expect(page.locator('h1')).toHaveText('Todo App');

    // 입력 필드와 버튼 확인
    await expect(page.getByTestId('todo-input')).toBeVisible();
    await expect(page.getByTestId('add-todo-button')).toBeVisible();

    // 빈 상태 메시지 확인
    await expect(page.getByTestId('empty-state')).toBeVisible();
  });

  test('Todo를 추가할 수 있어야 한다', async ({ page }) => {
    const input = page.getByTestId('todo-input');
    const addButton = page.getByTestId('add-todo-button');

    // Todo 추가
    await input.fill('Buy groceries');
    await addButton.click();

    // 추가된 Todo 확인
    await expect(page.getByText('Buy groceries')).toBeVisible();
    await expect(page.getByTestId('empty-state')).not.toBeVisible();

    // 통계 확인
    await expect(page.getByText('1 item left')).toBeVisible();
  });

  test('여러 Todo를 추가할 수 있어야 한다', async ({ page }) => {
    const input = page.getByTestId('todo-input');

    // 여러 Todo 추가 (Enter 키 사용)
    await input.fill('First todo');
    await input.press('Enter');

    await input.fill('Second todo');
    await input.press('Enter');

    await input.fill('Third todo');
    await input.press('Enter');

    // 모든 Todo가 표시되는지 확인
    await expect(page.getByText('First todo')).toBeVisible();
    await expect(page.getByText('Second todo')).toBeVisible();
    await expect(page.getByText('Third todo')).toBeVisible();

    // 통계 확인
    await expect(page.getByText('3 items left')).toBeVisible();
  });

  test('Todo의 완료 상태를 변경할 수 있어야 한다', async ({ page }) => {
    const input = page.getByTestId('todo-input');

    // Todo 추가
    await input.fill('Complete me');
    await input.press('Enter');

    // 체크박스 클릭
    const checkbox = page.locator('input[type="checkbox"]').first();
    await checkbox.check();

    // 완료된 스타일 확인 (line-through 클래스)
    const todoText = page.locator('.todo-text.completed').first();
    await expect(todoText).toBeVisible();

    // 통계 확인
    await expect(page.getByText('0 items left')).toBeVisible();

    // 완료 취소
    await checkbox.uncheck();
    await expect(page.getByText('1 item left')).toBeVisible();
  });

  test('Todo를 삭제할 수 있어야 한다', async ({ page }) => {
    const input = page.getByTestId('todo-input');

    // Todo 추가
    await input.fill('Delete me');
    await input.press('Enter');

    // Todo가 표시되는지 확인
    await expect(page.getByText('Delete me')).toBeVisible();

    // Todo 항목에 hover (삭제 버튼이 나타남)
    const todoItem = page.locator('.todo-item').first();
    await todoItem.hover();

    // 삭제 버튼 클릭
    const deleteButton = page.locator('.delete-button').first();
    await deleteButton.click();

    // Todo가 삭제되었는지 확인
    await expect(page.getByText('Delete me')).not.toBeVisible();
    await expect(page.getByTestId('empty-state')).toBeVisible();
  });

  test('필터가 정상 동작해야 한다', async ({ page }) => {
    const input = page.getByTestId('todo-input');

    // 여러 Todo 추가
    await input.fill('Active todo 1');
    await input.press('Enter');
    await input.fill('Active todo 2');
    await input.press('Enter');
    await input.fill('Completed todo');
    await input.press('Enter');

    // 마지막 Todo 완료 처리
    const checkboxes = page.locator('input[type="checkbox"]');
    await checkboxes.nth(2).check();

    // Active 필터 클릭
    await page.getByTestId('filter-active').click();

    // Active todo만 표시되는지 확인
    await expect(page.getByText('Active todo 1')).toBeVisible();
    await expect(page.getByText('Active todo 2')).toBeVisible();
    await expect(page.getByText('Completed todo')).not.toBeVisible();

    // Completed 필터 클릭
    await page.getByTestId('filter-completed').click();

    // Completed todo만 표시되는지 확인
    await expect(page.getByText('Active todo 1')).not.toBeVisible();
    await expect(page.getByText('Active todo 2')).not.toBeVisible();
    await expect(page.getByText('Completed todo')).toBeVisible();

    // All 필터 클릭
    await page.getByTestId('filter-all').click();

    // 모든 todo가 표시되는지 확인
    await expect(page.getByText('Active todo 1')).toBeVisible();
    await expect(page.getByText('Active todo 2')).toBeVisible();
    await expect(page.getByText('Completed todo')).toBeVisible();
  });

  test('완료된 Todo를 일괄 삭제할 수 있어야 한다', async ({ page }) => {
    const input = page.getByTestId('todo-input');

    // 여러 Todo 추가
    await input.fill('Keep this');
    await input.press('Enter');
    await input.fill('Delete this 1');
    await input.press('Enter');
    await input.fill('Delete this 2');
    await input.press('Enter');

    // 2, 3번째 Todo 완료 처리
    const checkboxes = page.locator('input[type="checkbox"]');
    await checkboxes.nth(1).check();
    await checkboxes.nth(2).check();

    // Clear completed 버튼 클릭
    await page.getByTestId('clear-completed-button').click();

    // Active todo만 남아있는지 확인
    await expect(page.getByText('Keep this')).toBeVisible();
    await expect(page.getByText('Delete this 1')).not.toBeVisible();
    await expect(page.getByText('Delete this 2')).not.toBeVisible();

    // 통계 확인
    await expect(page.getByText('1 item left')).toBeVisible();
  });

  test('빈 Todo는 추가되지 않아야 한다', async ({ page }) => {
    const input = page.getByTestId('todo-input');
    const addButton = page.getByTestId('add-todo-button');

    // 빈 문자열로 시도
    await addButton.click();
    await expect(page.getByTestId('empty-state')).toBeVisible();

    // 공백만 입력하고 시도
    await input.fill('   ');
    await addButton.click();
    await expect(page.getByTestId('empty-state')).toBeVisible();
  });

  test('통계가 정확하게 업데이트되어야 한다', async ({ page }) => {
    const input = page.getByTestId('todo-input');

    // 3개 Todo 추가
    await input.fill('Todo 1');
    await input.press('Enter');
    await input.fill('Todo 2');
    await input.press('Enter');
    await input.fill('Todo 3');
    await input.press('Enter');

    // 초기 통계
    await expect(page.getByText('3 items left')).toBeVisible();

    // 하나 완료
    await page.locator('input[type="checkbox"]').first().check();
    await expect(page.getByText('2 items left')).toBeVisible();
    await expect(page.getByText('Clear completed (1)')).toBeVisible();

    // 또 하나 완료
    await page.locator('input[type="checkbox"]').nth(1).check();
    await expect(page.getByText('1 item left')).toBeVisible();
    await expect(page.getByText('Clear completed (2)')).toBeVisible();
  });
});

/**
 * 접근성 테스트
 *
 * 실제 프로덕션에서는 더 많은 접근성 테스트가 필요:
 * - 키보드 네비게이션
 * - 스크린 리더 호환성
 * - 색상 대비
 * - ARIA 속성
 */
test.describe('접근성 테스트', () => {
  test('키보드로 Todo를 추가할 수 있어야 한다', async ({ page }) => {
    await page.goto('/');

    // Tab으로 입력 필드로 이동
    await page.keyboard.press('Tab');

    // 텍스트 입력
    await page.keyboard.type('Keyboard todo');

    // Enter로 제출
    await page.keyboard.press('Enter');

    // 추가되었는지 확인
    await expect(page.getByText('Keyboard todo')).toBeVisible();
  });
});
