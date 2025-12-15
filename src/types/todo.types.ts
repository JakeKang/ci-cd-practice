/**
 * Todo 항목의 타입 정의
 *
 * id: 고유 식별자 (UUID 대신 타임스탬프 사용으로 간소화)
 * text: Todo 내용
 * completed: 완료 여부
 * createdAt: 생성 시간 (정렬이나 통계에 활용 가능)
 */
export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
}

/**
 * Todo 생성 시 필요한 데이터
 * Omit을 사용하여 자동 생성되는 필드 제외
 */
export type CreateTodoInput = Pick<Todo, 'text'>;

/**
 * Todo 필터 타입
 * 사용자가 선택할 수 있는 필터 옵션
 */
export type TodoFilter = 'all' | 'active' | 'completed';
