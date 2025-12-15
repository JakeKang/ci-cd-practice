import { renderHook, act } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { useTodos } from '@/hooks/useTodos';

/**
 * useTodos 훅 테스트
 *
 * renderHook을 사용하는 이유:
 * - 훅은 컴포넌트 외부에서 직접 호출할 수 없음
 * - renderHook이 임시 컴포넌트를 만들어서 훅을 실행
 * - 순수한 로직만 테스트할 수 있어 빠르고 안정적
 *
 * act를 사용하는 이유:
 * - 상태 업데이트를 동기적으로 처리
 * - React의 렌더링 사이클과 동기화
 * - 테스트의 일관성 보장
 */
describe('useTodos', () => {
  describe('초기 상태', () => {
    it('빈 todo 목록으로 시작해야 한다', () => {
      const { result } = renderHook(() => useTodos());

      expect(result.current.todos).toEqual([]);
      expect(result.current.filter).toBe('all');
      expect(result.current.stats.total).toBe(0);
    });
  });

  describe('addTodo', () => {
    it('새로운 todo를 추가할 수 있어야 한다', () => {
      const { result } = renderHook(() => useTodos());

      act(() => {
        result.current.addTodo({ text: 'Test todo' });
      });

      expect(result.current.todos).toHaveLength(1);
      expect(result.current.todos[0]?.text).toBe('Test todo');
      expect(result.current.todos[0]?.completed).toBe(false);
    });

    it('여러 todo를 추가할 수 있어야 한다', () => {
      const { result } = renderHook(() => useTodos());

      act(() => {
        result.current.addTodo({ text: 'First todo' });
        result.current.addTodo({ text: 'Second todo' });
      });

      expect(result.current.todos).toHaveLength(2);
      expect(result.current.stats.total).toBe(2);
    });
  });

  describe('toggleTodo', () => {
    it('todo의 완료 상태를 토글할 수 있어야 한다', () => {
      const { result } = renderHook(() => useTodos());

      act(() => {
        result.current.addTodo({ text: 'Test todo' });
      });

      const todoId = result.current.todos[0]?.id;
      expect(todoId).toBeDefined();

      act(() => {
        result.current.toggleTodo(todoId!);
      });

      expect(result.current.todos[0]?.completed).toBe(true);

      act(() => {
        result.current.toggleTodo(todoId!);
      });

      expect(result.current.todos[0]?.completed).toBe(false);
    });
  });

  describe('deleteTodo', () => {
    it('todo를 삭제할 수 있어야 한다', () => {
      const { result } = renderHook(() => useTodos());

      act(() => {
        result.current.addTodo({ text: 'Test todo' });
      });

      const todoId = result.current.todos[0]?.id;

      act(() => {
        result.current.deleteTodo(todoId!);
      });

      expect(result.current.todos).toHaveLength(0);
    });
  });

  describe('clearCompleted', () => {
    it('완료된 todo들을 모두 삭제해야 한다', () => {
      const { result } = renderHook(() => useTodos());

      act(() => {
        result.current.addTodo({ text: 'Active todo' });
        result.current.addTodo({ text: 'Completed todo 1' });
        result.current.addTodo({ text: 'Completed todo 2' });
      });

      const [, todo2, todo3] = result.current.todos;

      act(() => {
        result.current.toggleTodo(todo2!.id);
        result.current.toggleTodo(todo3!.id);
      });

      expect(result.current.stats.completed).toBe(2);

      act(() => {
        result.current.clearCompleted();
      });

      expect(result.current.todos).toHaveLength(1);
      expect(result.current.todos[0]?.text).toBe('Active todo');
    });
  });

  describe('필터링', () => {
    it('active 필터는 미완료 todo만 표시해야 한다', () => {
      const { result } = renderHook(() => useTodos());

      act(() => {
        result.current.addTodo({ text: 'Active todo' });
        result.current.addTodo({ text: 'Completed todo' });
      });

      const [, todo2] = result.current.todos;

      act(() => {
        result.current.toggleTodo(todo2!.id);
        result.current.setFilter('active');
      });

      expect(result.current.todos).toHaveLength(1);
      expect(result.current.todos[0]?.text).toBe('Active todo');
    });

    it('completed 필터는 완료된 todo만 표시해야 한다', () => {
      const { result } = renderHook(() => useTodos());

      act(() => {
        result.current.addTodo({ text: 'Active todo' });
        result.current.addTodo({ text: 'Completed todo' });
      });

      const [, todo2] = result.current.todos;

      act(() => {
        result.current.toggleTodo(todo2!.id);
        result.current.setFilter('completed');
      });

      expect(result.current.todos).toHaveLength(1);
      expect(result.current.todos[0]?.text).toBe('Completed todo');
    });

    it('all 필터는 모든 todo를 표시해야 한다', () => {
      const { result } = renderHook(() => useTodos());

      act(() => {
        result.current.addTodo({ text: 'Active todo' });
        result.current.addTodo({ text: 'Completed todo' });
        result.current.setFilter('all');
      });

      expect(result.current.todos).toHaveLength(2);
    });
  });

  describe('통계', () => {
    it('올바른 통계를 계산해야 한다', () => {
      const { result } = renderHook(() => useTodos());

      act(() => {
        result.current.addTodo({ text: 'Todo 1' });
        result.current.addTodo({ text: 'Todo 2' });
        result.current.addTodo({ text: 'Todo 3' });
      });

      const [todo1] = result.current.todos;

      act(() => {
        result.current.toggleTodo(todo1!.id);
      });

      expect(result.current.stats).toEqual({
        total: 3,
        active: 2,
        completed: 1,
      });
    });
  });
});
