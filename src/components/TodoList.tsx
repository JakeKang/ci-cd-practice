import type { Todo } from '@/types/todo.types';
import { TodoItem } from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

/**
 * TodoList 컴포넌트
 *
 * 리스트 렌더링 시 주의사항:
 * 1. key prop 필수: React가 효율적으로 업데이트하기 위해 필요
 * 2. index를 key로 사용하지 않기: 순서가 바뀌면 버그 발생
 * 3. 빈 상태 처리: 사용자 경험 개선
 */
export const TodoList = ({ todos, onToggle, onDelete }: TodoListProps) => {
  if (todos.length === 0) {
    return (
      <div className="empty-state" data-testid="empty-state">
        <p>No todos yet. Add one above! 🎯</p>
      </div>
    );
  }

  return (
    <ul className="todo-list" data-testid="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id} // ⚠️ CRITICAL: 고유한 key 사용
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
};
