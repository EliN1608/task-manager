function TaskCounter({ activeCount }) {
  return (
    <div className="counter-badge" role="status" aria-live="polite">
      Open tasks left: {activeCount}
    </div>
  )
}

export default TaskCounter
