import TaskCounter from './components/TaskCounter.jsx'
import NewTask from './components/NewTask.jsx'
import TaskSection from './components/TaskSection.jsx'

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

        <TaskSection
          tasks={[]}
          currentFilter="all"
          activeCount={0}
          onFilterChange={() => {}}
          onToggle={() => {}}
          onDelete={() => {}}
          onUpdate={() => {}}
        />
      </main>
    </div>
  )
}

export default App
