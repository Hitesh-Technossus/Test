import { Task } from './types'

const STORAGE_KEY = 'todo-app.tasks.v1'

export interface LoadTasksResult {
  tasks: Task[]
  error: string | null
}

export function loadTasks(): LoadTasksResult {
  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (!raw) return { tasks: [], error: null }
  try {
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      return { tasks: [], error: 'Saved task data was corrupted and could not be loaded.' }
    }
    return { tasks: parsed as Task[], error: null }
  } catch {
    return { tasks: [], error: 'Saved task data was corrupted and could not be loaded.' }
  }
}

export function saveTasks(tasks: Task[]): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

export function generateId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}
