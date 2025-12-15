import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import App from '@/App';

/**
 * App 통합 테스트
 *
 * 통합 테스트 vs 단위 테스트:
 * - 단위: 각 함수/컴포넌트가 독립적으로 동작하는지 검증
 * - 통합: 여러 컴포넌트가 함께 동작하는지 검증
 *
 * 이 테스트는 실제 사용자 시나리오를 검증:
 * 1. Todo 추가
 * 2. 완료 상태 변경
 * 3. 필터링
 * 4. 삭제
 */
describe('App 통합 테스트', () => {
  it('Todo 추가 흐름이 정상 동작해야 한다', async () => {
    const user = userEvent.setup();
    render(<App />);

    // 초기 상태: 빈 목록
    expect(screen.getByTestId('empty-state')).toBeInTheDocument();

    // Todo 추가
    const input = screen.getByTestId('todo-input');
    const addButton = screen.getByTestId('add-todo-button');

    await user.type(input, 'Buy groceries');
    await user.click(addButton);

    // 목록에 추가되었는지 확인
    expect(screen.queryByTestId('empty-state')).not.toBeInTheDocument();
    expect(screen.getByText('Buy groceries')).toBeInTheDocument();
    expect(screen.getByText('1 item left')).toBeInTheDocument();
  });

  it('Todo 완료 상태를 변경할 수 있어야 한다', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Todo 추가
    const input = screen.getByTestId('todo-input');
    await user.type(input, 'Test todo{Enter}');

    // 체크박스 찾기 (정확한 ID를 모르므로 역동적으로 찾기)
    const checkbox = screen.getByRole('checkbox', {
      name: /mark "test todo" as/i,
    });

    // 완료 처리
    await user.click(checkbox);

    // 통계 업데이트 확인
    expect(screen.getByText('0 items left')).toBeInTheDocument();

    // 완료 취소
    await user.click(checkbox);
    expect(screen.getByText('1 item left')).toBeInTheDocument();
  });

  it('필터링이 정상 동작해야 한다', async () => {
    const user = userEvent.setup();
    render(<App />);

    // 여러 Todo 추가
    const input = screen.getByTestId('todo-input');
    await user.type(input, 'Active todo{Enter}');
    await user.type(input, 'Completed todo{Enter}');

    // 두 번째 Todo 완료 처리
    const checkboxes = screen.getAllByRole('checkbox');
    await user.click(checkboxes[1]!);

    // Active 필터 적용
    const activeFilter = screen.getByTestId('filter-active');
    await user.click(activeFilter);

    expect(screen.getByText('Active todo')).toBeInTheDocument();
    expect(screen.queryByText('Completed todo')).not.toBeInTheDocument();

    // Completed 필터 적용
    const completedFilter = screen.getByTestId('filter-completed');
    await user.click(completedFilter);

    expect(screen.queryByText('Active todo')).not.toBeInTheDocument();
    expect(screen.getByText('Completed todo')).toBeInTheDocument();

    // All 필터 적용
    const allFilter = screen.getByTestId('filter-all');
    await user.click(allFilter);

    expect(screen.getByText('Active todo')).toBeInTheDocument();
    expect(screen.getByText('Completed todo')).toBeInTheDocument();
  });

  it('Todo를 삭제할 수 있어야 한다', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Todo 추가
    const input = screen.getByTestId('todo-input');
    await user.type(input, 'To be deleted{Enter}');

    // 삭제 버튼 찾기
    const deleteButton = screen.getByRole('button', {
      name: /delete "to be deleted"/i,
    });

    await user.click(deleteButton);

    // 삭제되었는지 확인
    expect(screen.queryByText('To be deleted')).not.toBeInTheDocument();
    expect(screen.getByTestId('empty-state')).toBeInTheDocument();
  });

  it('완료된 Todo를 일괄 삭제할 수 있어야 한다', async () => {
    const user = userEvent.setup();
    render(<App />);

    // 여러 Todo 추가
    const input = screen.getByTestId('todo-input');
    await user.type(input, 'Keep this{Enter}');
    await user.type(input, 'Delete this 1{Enter}');
    await user.type(input, 'Delete this 2{Enter}');

    // 2, 3번째 Todo 완료 처리
    const checkboxes = screen.getAllByRole('checkbox');
    await user.click(checkboxes[1]!);
    await user.click(checkboxes[2]!);

    // Clear completed 버튼 클릭
    const clearButton = screen.getByTestId('clear-completed-button');
    await user.click(clearButton);

    // 활성 Todo만 남아있는지 확인
    expect(screen.getByText('Keep this')).toBeInTheDocument();
    expect(screen.queryByText('Delete this 1')).not.toBeInTheDocument();
    expect(screen.queryByText('Delete this 2')).not.toBeInTheDocument();
    expect(screen.getByText('1 item left')).toBeInTheDocument();
  });

  it('통계가 정확하게 표시되어야 한다', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Todo 추가
    const input = screen.getByTestId('todo-input');
    await user.type(input, 'Todo 1{Enter}');
    await user.type(input, 'Todo 2{Enter}');
    await user.type(input, 'Todo 3{Enter}');

    // 하나 완료
    const checkboxes = screen.getAllByRole('checkbox');
    await user.click(checkboxes[0]!);

    const stats = screen.getByTestId('todo-stats');
    expect(stats).toHaveTextContent('2 items left');
    expect(stats).toHaveTextContent('Clear completed (1)');
  });
});
