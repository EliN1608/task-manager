import TaskCounter from './components/TaskCounter.jsx'
import NewTask from './components/NewTask.jsx'
import FilterBar from './components/FilterBar.jsx'

function App() {
  return (
    <div className="app-root">
      <header className="page-header">
        <h1>Task Manager</h1>
        <p className="subtitle">Lightweight tasks, minimal fuss</p>
      </header>

      <main className="container" role="main">
        <section className="card" aria-labelledby="add-task-title">
          <h2 id="add-task-title" className="card-title">Add Task</h2>
          <NewTask onAdd={() => {}} />
          <div className="card-body" />
        </section>

        <section className="card" aria-labelledby="tasks-title">
          <h2 id="tasks-title" className="card-title">Tasks</h2>
          <div className="tasks-topbar">
            <FilterBar currentFilter={"all"} onChange={() => {}} />
            <TaskCounter activeCount={0} />
          </div>
          <div className="card-body" />
        </section>
      </main>
    </div>
  )
}

export default App
