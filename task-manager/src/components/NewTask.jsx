import { useState, useRef } from 'react'

function NewTask({ onAdd }) {
  const [text, setText] = useState('')
  const inputRef = useRef(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setText('')
    inputRef.current?.focus()
  }

  return (
    <form className="newtask-form" onSubmit={handleSubmit}>
      <input
        ref={inputRef}
        className="newtask-input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new task..."
        aria-label="New task"
      />
      <button type="submit" className="newtask-button">＋ Add</button>
    </form>
  )
}

export default NewTask
