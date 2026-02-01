import TaskItem from './TaskItem.jsx'

function TaskList({ tasks = [], onToggle, onDelete, onUpdate }) {
  if (!tasks || tasks.length === 0) {
    return (
      <div className="empty-state" role="status" aria-live="polite">
        No tasks yet. Add your first task to get started! 🎉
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
