function TaskItem({ task, onToggle, onDelete, onUpdate }) {
  const handleToggle = () => onToggle?.(task.id)
  const handleDelete = () => onDelete?.(task.id)
  const handleEdit = () => onUpdate?.(task.id)

  return (
    <div className="task-card">
      <div className="task-actions">
        <button type="button" className="task-action edit" onClick={handleEdit} aria-label="Edit task">✏️ Edit</button>
        <button type="button" className="task-action delete" onClick={handleDelete} aria-label="Delete task">🗑️ Delete</button>
      </div>

      <div className="task-main">
        <label className="task-checkbox">
          <input
            type="checkbox"
            checked={!!task.completed}
            onChange={handleToggle}
            aria-checked={!!task.completed}
          />
        </label>

        <div className={`task-text ${task.completed ? 'completed' : ''}`}>
          {task.text}
        </div>
      </div>
    </div>
  )
}

export default TaskItem
