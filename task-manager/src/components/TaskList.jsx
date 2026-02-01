import TaskItem from './TaskItem.jsx'

function TaskList({ tasks = [], currentFilter = 'all', onToggle, onDelete, onUpdate }) {
  if (!tasks || tasks.length === 0) {
    const emptyMessage =
      currentFilter === 'active'
        ? "No open tasks — you're all caught up ✅"
        : currentFilter === 'completed'
          ? 'No completed tasks yet — finish one to see it here 🏁'
          : 'No tasks yet. Add your first task to get started! 🎉'

    return (
      <div className="empty-state" role="status" aria-live="polite">
        {emptyMessage}
      </div>
    )
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  )
}

export default TaskList
