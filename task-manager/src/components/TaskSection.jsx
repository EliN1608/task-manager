import FilterBar from './FilterBar.jsx'
import TaskCounter from './TaskCounter.jsx'
import TaskList from './TaskList.jsx'

function TaskSection({
  tasks = [],
  currentFilter = 'all',
  activeCount = 0,
  onFilterChange,
  onToggle,
  onDelete,
  onUpdate
}) {
  return (
    <section className="card" aria-labelledby="tasks-section-title">
      <h2 id="tasks-section-title" className="card-title">My Tasks</h2>

      <div className="tasks-topbar">
        <FilterBar currentFilter={currentFilter} onChange={onFilterChange} />
        <TaskCounter activeCount={activeCount} />
      </div>

      <div className="card-body">
        <TaskList
          tasks={tasks}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      </div>
    </section>
  )
}

export default TaskSection
