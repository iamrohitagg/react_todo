import { useState } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import TodoFilters, { FILTERS } from "./components/TodoFilters";
import useLocalStorage from "./useLocalStorage";
import "./App.css";

const matchesFilter = {
  All: () => true,
  Active: (todo) => !todo.completed,
  Completed: (todo) => todo.completed,
};

export default function App() {
  const [todos, setTodos] = useLocalStorage("todos", []);
  const [filter, setFilter] = useState(FILTERS[0]);

  const addTodo = (title) =>
    setTodos((prev) => [
      ...prev,
      { id: crypto.randomUUID(), title, completed: false },
    ]);

  const toggleTodo = (id) =>
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );

  const deleteTodo = (id) =>
    setTodos((prev) => prev.filter((t) => t.id !== id));

  const clearCompleted = () =>
    setTodos((prev) => prev.filter((t) => !t.completed));

  const toggleAll = () => {
    const allDone = todos.every((t) => t.completed);
    setTodos((prev) => prev.map((t) => ({ ...t, completed: !allDone })));
  };

  const visibleTodos = todos.filter(matchesFilter[filter]);
  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.length - activeCount;

  return (
    <main className="app">
      <header className="app-header">
        <h1>todos</h1>
        <p className="subtitle">
          {todos.length === 0
            ? "Nothing on your plate yet."
            : `${completedCount} of ${todos.length} done`}
        </p>
      </header>

      <section className="card">
        <TodoInput
          onAdd={addTodo}
          onToggleAll={toggleAll}
          hasTodos={todos.length > 0}
          allCompleted={todos.length > 0 && activeCount === 0}
        />

        <TodoList
          todos={visibleTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          emptyMessage={
            todos.length === 0
              ? "Add your first task above."
              : `No ${filter.toLowerCase()} tasks.`
          }
        />

        {todos.length > 0 && (
          <footer className="card-footer">
            <span className="count">
              {activeCount} {activeCount === 1 ? "item" : "items"} left
            </span>
            <TodoFilters current={filter} onChange={setFilter} />
            <button
              type="button"
              className="link-button"
              onClick={clearCompleted}
              disabled={completedCount === 0}
            >
              Clear completed
            </button>
          </footer>
        )}
      </section>

      <p className="hint">Click a task's circle to mark it done.</p>
    </main>
  );
}
