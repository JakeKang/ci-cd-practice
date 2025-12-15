import type { TodoFilter as FilterType } from '@/types/todo.types';

interface TodoFilterProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  stats: {
    total: number;
    active: number;
    completed: number;
  };
  onClearCompleted: () => void;
}

const FILTERS: { label: string; value: FilterType }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
];

/**
 * TodoFilter 컴포넌트
 *
 * 디자인 패턴:
 * - 버튼 그룹을 배열로 관리하여 확장성 확보
 * - 현재 선택된 필터에 active 클래스 적용
 * - 통계 정보 표시로 사용자 피드백 제공
 */
export const TodoFilter = ({
  currentFilter,
  onFilterChange,
  stats,
  onClearCompleted,
}: TodoFilterProps) => {
  return (
    <div className="todo-filter" data-testid="todo-filter">
      <div className="filter-buttons">
        {FILTERS.map(({ label, value }) => (
          <button
            key={value}
            onClick={() => onFilterChange(value)}
            className={`filter-button ${currentFilter === value ? 'active' : ''}`}
            data-testid={`filter-${value}`}
            aria-pressed={currentFilter === value}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="stats" data-testid="todo-stats">
        <span>
          {stats.active} {stats.active === 1 ? 'item' : 'items'} left
        </span>
        {stats.completed > 0 && (
          <button
            onClick={onClearCompleted}
            className="clear-completed"
            data-testid="clear-completed-button"
          >
            Clear completed ({stats.completed})
          </button>
        )}
      </div>
    </div>
  );
};
