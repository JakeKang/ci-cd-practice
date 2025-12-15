import { useState, type FormEvent } from 'react';

interface TodoInputProps {
  onAdd: (text: string) => void;
}

/**
 * TodoInput 컴포넌트
 *
 * Controlled Component 패턴 사용:
 * - React state가 input의 값을 완전히 제어
 * - 입력값의 유효성 검사가 쉬움
 * - 테스트하기 편함
 *
 * Uncontrolled 대신 Controlled를 사용하는 이유:
 * - 실시간 유효성 검사 가능
 * - 값 변환이나 포맷팅 적용 가능
 * - React DevTools에서 상태 추적 가능
 */
export const TodoInput = ({ onAdd }: TodoInputProps) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedText = text.trim();
    if (trimmedText === '') return;

    onAdd(trimmedText);
    setText(''); // 입력 필드 초기화
  };

  return (
    <form onSubmit={handleSubmit} className="todo-input-form">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What needs to be done?"
        className="todo-input"
        data-testid="todo-input"
        aria-label="New todo input"
      />
      <button
        type="submit"
        className="add-button"
        data-testid="add-todo-button"
        aria-label="Add todo"
      >
        Add
      </button>
    </form>
  );
};
