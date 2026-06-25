const API_BASE = 'http://localhost:4000'

export interface Note {
  id: string
  title: string
  content: string
  createdAt: string
  updatedAt: string
}

export interface NoteInput {
  title: string
  content: string
}

async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`)
  }
  return res.json() as Promise<T>
}

export function listNotes(): Promise<Note[]> {
  return fetch(`${API_BASE}/api/notes`).then((res) => handle<Note[]>(res))
}

export function getNote(id: string): Promise<Note> {
  return fetch(`${API_BASE}/api/notes/${id}`).then((res) => handle<Note>(res))
}

export function createNote(input: NoteInput): Promise<Note> {
  return fetch(`${API_BASE}/api/notes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  }).then((res) => handle<Note>(res))
}

export function updateNote(id: string, input: NoteInput): Promise<Note> {
  return fetch(`${API_BASE}/api/notes/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  }).then((res) => handle<Note>(res))
}

export function deleteNote(id: string): Promise<void> {
  return fetch(`${API_BASE}/api/notes/${id}`, { method: 'DELETE' }).then((res) => {
    if (!res.ok) {
      throw new Error(`Request failed: ${res.status}`)
    }
  })
}
