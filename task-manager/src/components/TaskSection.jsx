import FilterBar from './FilterBar.jsx'
import TaskCounter from './TaskCounter.jsx'
import TaskList from './TaskList.jsx'

function TaskSection({
  tasks = [],
  currentFilter = 'all',
  activeCount = 0,
  completedCount = 0,
  onFilterChange,
  onToggle,
  onDelete,
  onUpdate,
  onClearCompleted
}) {
  return (
    <section className="card" aria-labelledby="tasks-section-title">
      <h2 id="tasks-section-title" className="card-title">My Tasks</h2>

      <div className="tasks-topbar">
        <button
          type="button"
          className="clear-completed-btn"
          onClick={onClearCompleted}
          disabled={completedCount === 0}
          aria-label="Clear completed tasks"
        >
          Clear completed
        </button>
        <div className="tasks-topbar-right">
          <FilterBar currentFilter={currentFilter} onChange={onFilterChange} />
          <TaskCounter activeCount={activeCount} />
        </div>
      </div>

      <div className="card-body">
        <TaskList
          tasks={tasks}
          currentFilter={currentFilter}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      </div>
    </section>
  )
}

export default TaskSection
