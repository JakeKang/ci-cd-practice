import { useState, useCallback, useMemo } from 'react';
import type { Todo, CreateTodoInput, TodoFilter } from '@/types/todo.types';

/**
 * useTodos 커스텀 훅
 *
 * 왜 커스텀 훅으로 분리했는가?
 * 1. 테스트 용이성: UI와 로직이 분리되어 독립적으로 테스트 가능
 * 2. 재사용성: 다른 컴포넌트에서도 동일한 로직 사용 가능
 * 3. 관심사 분리: 컴포넌트는 렌더링에만 집중
 * 4. 타입 안정성: 반환값의 타입이 명확하게 정의됨
 */
export const useTodos = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<TodoFilter>('all');

  /**
   * Todo 추가
   * useCallback: 함수 참조를 메모이제이션하여 불필요한 리렌더링 방지
   */
  const addTodo = useCallback((input: CreateTodoInput) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(), // 고유 ID 생성 (브라우저/Node 18+ 지원)
      text: input.text,
      completed: false,
      createdAt: new Date(),
    };

    setTodos((prev) => [...prev, newTodo]);
  }, []);

  /**
   * Todo 완료 상태 토글
   */
  const toggleTodo = useCallback((id: string) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo))
    );
  }, []);

  /**
   * Todo 삭제
   */
  const deleteTodo = useCallback((id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }, []);

  /**
   * 완료된 Todo 일괄 삭제
   */
  const clearCompleted = useCallback(() => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  }, []);

  /**
   * 필터링된 Todo 목록
   * useMemo: 필터나 todos가 변경될 때만 재계산
   *
   * 성능 최적화 포인트:
   * - todos가 1000개여도 filter가 변경되지 않으면 재계산 안 함
   * - 불필요한 배열 연산 방지
   */
  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter((todo) => !todo.completed);
      case 'completed':
        return todos.filter((todo) => todo.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  /**
   * 통계 계산
   */
  const stats = useMemo(
    () => ({
      total: todos.length,
      active: todos.filter((todo) => !todo.completed).length,
      completed: todos.filter((todo) => todo.completed).length,
    }),
    [todos]
  );

  return {
    todos: filteredTodos,
    filter,
    stats,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
    setFilter,
  };
};

/**
 * 반환 타입을 명시적으로 export
 * 테스트에서 타입을 재사용할 때 유용
 */
export type UseTodosReturn = ReturnType<typeof useTodos>;
