function FilterBar({ currentFilter = 'all', onChange }) {
  return (
    <div className="segmented" role="tablist" aria-label="Filter tasks">
      <button
        type="button"
        className={`segmented-button ${currentFilter === 'all' ? 'active' : ''}`}
        onClick={() => onChange('all')}
      >
        All
      </button>

      <button
        type="button"
        className={`segmented-button ${currentFilter === 'open' ? 'active' : ''}`}
        onClick={() => onChange('open')}
      >
        Open
      </button>

      <button
        type="button"
        className={`segmented-button ${currentFilter === 'completed' ? 'active' : ''}`}
        onClick={() => onChange('completed')}
      >
        Completed
      </button>
    </div>
  )
}

export default FilterBar
