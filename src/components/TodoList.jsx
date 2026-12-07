export default function TodoList({ todos, onToggle, onDelete, emptyMessage }) {
  if (todos.length === 0) {
    return <p className="empty">{emptyMessage}</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <li key={todo.id} className={todo.completed ? "completed" : ""}>
          <label>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => onToggle(todo.id)}
            />
            <span className="checkmark" aria-hidden="true" />
            <span className="title">{todo.title}</span>
          </label>
          <button
            type="button"
            className="delete-button"
            onClick={() => onDelete(todo.id)}
            aria-label={`Delete ${todo.title}`}
          >
            ×
          </button>
        </li>
      ))}
    </ul>
  );
}
