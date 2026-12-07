import { useState } from "react";

export default function TodoInput({ onAdd, onToggleAll, hasTodos, allCompleted }) {
  const [text, setText] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const title = text.trim();
    if (!title) return;
    onAdd(title);
    setText("");
  };

  return (
    <form className="todo-input" onSubmit={handleSubmit}>
      <button
        type="button"
        className={`toggle-all ${allCompleted ? "is-on" : ""}`}
        onClick={onToggleAll}
        disabled={!hasTodos}
        aria-label="Mark all as complete"
        title="Mark all as complete"
      >
        ❯
      </button>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What needs to be done?"
        aria-label="New todo"
        autoFocus
      />
      <button type="submit" className="add-button" disabled={!text.trim()}>
        Add
      </button>
    </form>
  );
}
