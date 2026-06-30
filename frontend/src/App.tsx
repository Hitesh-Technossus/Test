import { useEffect, useMemo, useRef, useState } from 'react'
import { checkBackendHealth } from './api'
import ReminderBanner from './components/ReminderBanner'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import { generateId, loadTasks, saveTasks } from './storage'
import { Task } from './types'
import { useReminder } from './useReminder'

type Tab = 'pending' | 'completed'

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [tab, setTab] = useState<Tab>('pending')
  const [storageError, setStorageError] = useState<string | null>(null)
  const [backendOnline, setBackendOnline] = useState<boolean | null>(null)
  const skipNextSaveRef = useRef(true)

  useEffect(() => {
    const { tasks: loaded, error } = loadTasks()
    setTasks(loaded)
    if (error) setStorageError(error)
    checkBackendHealth().then(setBackendOnline)
  }, [])

  useEffect(() => {
    if (skipNextSaveRef.current) {
      skipNextSaveRef.current = false
      return
    }
    try {
      saveTasks(tasks)
      setStorageError(null)
    } catch {
      setStorageError('Unable to save tasks to local storage. Your browser storage may be full or disabled.')
    }
  }, [tasks])

  const pendingTasks = useMemo(() => tasks.filter((t) => !t.completed), [tasks])
  const completedTasks = useMemo(() => tasks.filter((t) => t.completed), [tasks])

  const { message: reminderMessage, dismiss: dismissReminder } = useReminder(pendingTasks.length)

  const handleAdd = (title: string, description: string) => {
    const now = new Date().toISOString()
    const task: Task = {
      id: generateId(),
      title,
      description,
      completed: false,
      createdAt: now,
      updatedAt: now,
    }
    setTasks((prev) => [task, ...prev])
  }

  const handleToggle = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed, updatedAt: new Date().toISOString() } : t))
    )
  }

  const handleDelete = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  const handleEdit = (id: string, title: string, description: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, title, description, updatedAt: new Date().toISOString() } : t))
    )
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Tasks</h1>
        {backendOnline === false && (
          <span className="backend-status backend-status-offline">Backend offline — using local storage only</span>
        )}
      </header>

      {storageError && <p className="error">{storageError}</p>}
      {reminderMessage && <ReminderBanner message={reminderMessage} onDismiss={dismissReminder} />}

      <TaskForm onSubmit={handleAdd} />

      <nav className="task-tabs">
        <button
          type="button"
          className={tab === 'pending' ? 'task-tab task-tab-active' : 'task-tab'}
          onClick={() => setTab('pending')}
        >
          Pending ({pendingTasks.length})
        </button>
        <button
          type="button"
          className={tab === 'completed' ? 'task-tab task-tab-active' : 'task-tab'}
          onClick={() => setTab('completed')}
        >
          Completed ({completedTasks.length})
        </button>
      </nav>

      {tab === 'pending' && (
        <TaskList
          tasks={pendingTasks}
          emptyMessage="No pending tasks. Add one above to get started."
          onToggle={handleToggle}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
      )}

      {tab === 'completed' && (
        <TaskList
          tasks={completedTasks}
          emptyMessage="No completed tasks yet."
          onToggle={handleToggle}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
      )}
    </div>
  )
}
