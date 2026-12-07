export const FILTERS = ["All", "Active", "Completed"];

export default function TodoFilters({ current, onChange }) {
  return (
    <div className="filters" role="group" aria-label="Filter todos">
      {FILTERS.map((name) => (
        <button
          key={name}
          type="button"
          className={name === current ? "selected" : ""}
          aria-pressed={name === current}
          onClick={() => onChange(name)}
        >
          {name}
        </button>
      ))}
    </div>
  );
}
