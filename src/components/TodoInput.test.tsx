import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { TodoInput } from './TodoInput';

/**
 * TodoInput 컴포넌트 테스트
 *
 * Testing Library의 철학:
 * - "테스트는 사용자가 사용하는 방식과 유사해야 한다"
 * - DOM 구조가 아닌 사용자 행동을 테스트
 * - data-testid보다 role, label, text를 우선 사용
 *
 * userEvent vs fireEvent:
 * - userEvent: 실제 사용자 동작을 시뮬레이션 (권장)
 * - fireEvent: 저수준 이벤트 발생 (레거시)
 */
describe('TodoInput', () => {
  it('입력 필드와 추가 버튼이 렌더링되어야 한다', () => {
    render(<TodoInput onAdd={vi.fn()} />);

    // 접근성 label로 요소 찾기 (가장 권장되는 방법)
    const input = screen.getByLabelText(/new todo input/i);
    const button = screen.getByRole('button', { name: /add todo/i });

    expect(input).toBeInTheDocument();
    expect(button).toBeInTheDocument();
  });

  it('사용자가 텍스트를 입력할 수 있어야 한다', async () => {
    // userEvent.setup()은 실제 사용자 동작을 더 정확히 시뮬레이션
    const user = userEvent.setup();
    render(<TodoInput onAdd={vi.fn()} />);

    const input = screen.getByTestId('todo-input') as HTMLInputElement;

    await user.type(input, 'New todo item');

    expect(input.value).toBe('New todo item');
  });

  it('폼 제출 시 onAdd가 호출되어야 한다', async () => {
    const user = userEvent.setup();
    const mockOnAdd = vi.fn();
    render(<TodoInput onAdd={mockOnAdd} />);

    const input = screen.getByTestId('todo-input');
    const button = screen.getByTestId('add-todo-button');

    await user.type(input, 'Test todo');
    await user.click(button);

    expect(mockOnAdd).toHaveBeenCalledWith('Test todo');
    expect(mockOnAdd).toHaveBeenCalledTimes(1);
  });

  it('빈 문자열은 제출되지 않아야 한다', async () => {
    const user = userEvent.setup();
    const mockOnAdd = vi.fn();
    render(<TodoInput onAdd={mockOnAdd} />);

    const button = screen.getByTestId('add-todo-button');

    await user.click(button);

    expect(mockOnAdd).not.toHaveBeenCalled();
  });

  it('공백만 있는 문자열은 제출되지 않아야 한다', async () => {
    const user = userEvent.setup();
    const mockOnAdd = vi.fn();
    render(<TodoInput onAdd={mockOnAdd} />);

    const input = screen.getByTestId('todo-input');
    const button = screen.getByTestId('add-todo-button');

    await user.type(input, '   ');
    await user.click(button);

    expect(mockOnAdd).not.toHaveBeenCalled();
  });

  it('제출 후 입력 필드가 초기화되어야 한다', async () => {
    const user = userEvent.setup();
    render(<TodoInput onAdd={vi.fn()} />);

    const input = screen.getByTestId('todo-input') as HTMLInputElement;
    const button = screen.getByTestId('add-todo-button');

    await user.type(input, 'Test todo');
    await user.click(button);

    expect(input.value).toBe('');
  });

  it('Enter 키로도 제출할 수 있어야 한다', async () => {
    const user = userEvent.setup();
    const mockOnAdd = vi.fn();
    render(<TodoInput onAdd={mockOnAdd} />);

    const input = screen.getByTestId('todo-input');

    await user.type(input, 'Test todo{Enter}');

    expect(mockOnAdd).toHaveBeenCalledWith('Test todo');
  });

  it('앞뒤 공백을 제거하고 제출해야 한다', async () => {
    const user = userEvent.setup();
    const mockOnAdd = vi.fn();
    render(<TodoInput onAdd={mockOnAdd} />);

    const input = screen.getByTestId('todo-input');
    const button = screen.getByTestId('add-todo-button');

    await user.type(input, '  Test todo  ');
    await user.click(button);

    expect(mockOnAdd).toHaveBeenCalledWith('Test todo');
  });
});
