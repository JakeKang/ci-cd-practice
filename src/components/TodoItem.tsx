import type { Todo } from '@/types/todo.types';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

/**
 * TodoItem 컴포넌트
 *
 * Props 타입을 명시적으로 정의하여 타입 안정성 확보
 * 각 함수는 id만 받아서 호출 - 컴포넌트는 비즈니스 로직을 모름
 *
 * 접근성(a11y) 고려사항:
 * - aria-label: 스크린 리더 사용자를 위한 명확한 설명
 * - role="checkbox": 체크박스의 의미적 역할 명시
 * - aria-checked: 현재 체크 상태 전달
 */
export const TodoItem = ({ todo, onToggle, onDelete }: TodoItemProps) => {
  return (
    <li className="todo-item" data-testid={`todo-item-${todo.id}`}>
      <div className="todo-content">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="todo-checkbox"
          data-testid={`todo-checkbox-${todo.id}`}
          aria-label={`Mark "${todo.text}" as ${todo.completed ? 'incomplete' : 'complete'}`}
        />
        <span
          className={`todo-text ${todo.completed ? 'completed' : ''}`}
          data-testid={`todo-text-${todo.id}`}
        >
          {todo.text}
        </span>
      </div>
      <button
        onClick={() => onDelete(todo.id)}
        className="delete-button"
        data-testid={`delete-button-${todo.id}`}
        aria-label={`Delete "${todo.text}"`}
      >
        ✕
      </button>
    </li>
  );
};
