import { useTodos } from './hooks/useTodos';
import { TodoInput } from './components/TodoInput';
import { TodoList } from './components/TodoList';
import { TodoFilter } from './components/TodoFilter';
import './App.css';

/**
 * App 컴포넌트
 *
 * Composition 패턴:
 * - 각 컴포넌트는 단일 책임만 가짐
 * - useTodos 훅이 모든 상태와 로직을 관리
 * - App은 단순히 컴포넌트를 조합하는 역할만 수행
 *
 * 이 구조의 장점:
 * 1. 각 컴포넌트를 독립적으로 테스트 가능
 * 2. UI 변경이 로직에 영향을 주지 않음
 * 3. 새로운 기능 추가 시 기존 코드 수정 최소화
 */
function App() {
  const { todos, filter, stats, addTodo, toggleTodo, deleteTodo, clearCompleted, setFilter } =
    useTodos();

  return (
    <div className="app" data-testid="app">
      <header className="app-header">
        <h1>Todo App</h1>
        <p className="subtitle">A simple CI/CD demo project</p>
      </header>

      <main className="app-main">
        <TodoInput onAdd={(text) => addTodo({ text })} />

        <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />

        {stats.total > 0 && (
          <TodoFilter
            currentFilter={filter}
            onFilterChange={setFilter}
            stats={stats}
            onClearCompleted={clearCompleted}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>Built with React + TypeScript + Vite</p>
      </footer>
    </div>
  );
}

export default App;
