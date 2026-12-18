// The All / Active / Done buttons and the "Clear done" button.
// Props:
//   filter         – the filter that is selected now
//   onFilterChange – a function from App that changes the filter
//   doneCount      – how many tasks are done
//   onClearDone    – a function from App that removes done tasks

const FILTERS = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "done", label: "Done" },
];

function TodoFilters({ filter, onFilterChange, doneCount, onClearDone }) {
  return (
    <div className="todo-filters">
      <div className="filter-group">
        {FILTERS.map((item) => (
          <button
            key={item.value}
            type="button"
            className={filter === item.value ? "filter-btn active" : "filter-btn"}
            onClick={() => onFilterChange(item.value)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Only show "Clear done" when there is something to clear */}
      {doneCount > 0 && (
        <button type="button" className="link-btn" onClick={onClearDone}>
          Clear done ({doneCount})
        </button>
      )}
    </div>
  );
}

export default TodoFilters;
