import { useState } from 'react'
import TaskCounter from './components/TaskCounter.jsx'
import NewTask from './components/NewTask.jsx'
import TaskSection from './components/TaskSection.jsx'

function App() {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('all')

  // Handlers
  const addTask = (text) => {
    const newTask = {
      id: crypto.randomUUID(),
      text,
      completed: false
    }
    setTasks([...tasks, newTask])
  }

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  const updateTask = (id, newText) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, text: newText } : task
      )
    )
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  // Derived state
  const visibleTasks =
    filter === 'completed'
      ? tasks.filter((t) => t.completed)
      : filter === 'active'
        ? tasks.filter((t) => !t.completed)
        : tasks

  const activeCount = tasks.filter((t) => !t.completed).length

  return (
    <div className="app-root">
      <header className="page-header">
        <h1>Task Manager</h1>
        <p className="subtitle">Lightweight tasks, minimal fuss</p>
      </header>

      <main className="container" role="main">
        <section className="card" aria-labelledby="add-task-title">
          <h2 id="add-task-title" className="card-title">Add Task</h2>
          <NewTask onAdd={addTask} />
          <div className="card-body" />
        </section>

        <TaskSection
          tasks={visibleTasks}
          currentFilter={filter}
          activeCount={activeCount}
          onFilterChange={setFilter}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onUpdate={updateTask}
        />
      </main>
    </div>
  )
}

export default App
