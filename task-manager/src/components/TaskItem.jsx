import { useState } from "react";

function TaskItem({ task, onToggle, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftText, setDraftText] = useState(task.text);

  const handleToggle = () => onToggle?.(task.id);
  const handleDelete = () => onDelete?.(task.id);

  const handleEditClick = () => {
    setIsEditing(true);
    setDraftText(task.text);
  };

  const handleSave = () => {
    const trimmed = draftText.trim();
    if (trimmed) {
      onUpdate?.(task.id, trimmed);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setDraftText(task.text);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSave();
    } else if (e.key === "Escape") {
      handleCancel();
    }
  };

  if (isEditing) {
    return (
      <div className="task-card">
        <div className="edit-row">
          <button
            type="button"
            className="task-action cancel"
            onClick={handleCancel}
            aria-label="Cancel edit"
          >
            ✕ Cancel
          </button>
          <button
            type="button"
            className="task-action save"
            onClick={handleSave}
            aria-label="Save task"
          >
            💾 Save
          </button>
          <input
            autoFocus
            type="text"
            className="task-edit-input"
            value={draftText}
            onChange={(e) => setDraftText(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="Edit task text"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="task-card">
      <div className="task-actions">
        <button
          type="button"
          className="task-action delete"
          onClick={handleDelete}
          aria-label="Delete task"
        >
          🗑️ Delete
        </button>
        <button
          type="button"
          className="task-action edit"
          onClick={handleEditClick}
          aria-label="Edit task"
        >
          ✏️ Edit
        </button>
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

        <div className={`task-text ${task.completed ? "completed" : ""}`}>
          {task.text}
        </div>
      </div>
    </div>
  );
}

export default TaskItem;
