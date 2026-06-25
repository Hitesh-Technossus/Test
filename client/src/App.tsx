import { useEffect, useState } from 'react'
import { Note, createNote, deleteNote, listNotes, updateNote } from './api'

type View = { mode: 'list' } | { mode: 'create' } | { mode: 'edit'; note: Note }

function truncate(text: string, max = 100): string {
  if (text.length <= max) return text
  return `${text.slice(0, max)}…`
}

export default function App() {
  const [notes, setNotes] = useState<Note[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [view, setView] = useState<View>({ mode: 'list' })

  const refresh = () => {
    setLoading(true)
    setError(null)
    listNotes()
      .then(setNotes)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(refresh, [])

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this note? This cannot be undone.')) return
    try {
      await deleteNote(id)
      setView({ mode: 'list' })
      refresh()
    } catch (err) {
      setError((err as Error).message)
    }
  }

  const handleCreate = async (title: string, content: string) => {
    await createNote({ title, content })
    setView({ mode: 'list' })
    refresh()
  }

  const handleUpdate = async (id: string, title: string, content: string) => {
    await updateNote(id, { title, content })
    setView({ mode: 'list' })
    refresh()
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Notes</h1>
        {view.mode === 'list' && (
          <button onClick={() => setView({ mode: 'create' })}>New Note</button>
        )}
      </header>

      {error && <p className="error">{error}</p>}

      {view.mode === 'list' && (
        <NotesList
          notes={notes}
          loading={loading}
          onSelect={(note) => setView({ mode: 'edit', note })}
        />
      )}

      {view.mode === 'create' && (
        <NoteForm
          onCancel={() => setView({ mode: 'list' })}
          onSubmit={(title, content) => handleCreate(title, content)}
        />
      )}

      {view.mode === 'edit' && (
        <NoteForm
          initialTitle={view.note.title}
          initialContent={view.note.content}
          onCancel={() => setView({ mode: 'list' })}
          onSubmit={(title, content) => handleUpdate(view.note.id, title, content)}
          onDelete={() => handleDelete(view.note.id)}
        />
      )}
    </div>
  )
}

function NotesList({
  notes,
  loading,
  onSelect,
}: {
  notes: Note[]
  loading: boolean
  onSelect: (note: Note) => void
}) {
  if (loading) return <p>Loading…</p>
  if (notes.length === 0) return <p>No notes yet. Create one to get started.</p>

  return (
    <ul className="notes-list">
      {notes.map((note) => (
        <li key={note.id} className="notes-list-item" onClick={() => onSelect(note)}>
          <h3>{note.title || 'Untitled'}</h3>
          <p>{truncate(note.content)}</p>
        </li>
      ))}
    </ul>
  )
}

function NoteForm({
  initialTitle = '',
  initialContent = '',
  onCancel,
  onSubmit,
  onDelete,
}: {
  initialTitle?: string
  initialContent?: string
  onCancel: () => void
  onSubmit: (title: string, content: string) => void
  onDelete?: () => void
}) {
  const [title, setTitle] = useState(initialTitle)
  const [content, setContent] = useState(initialContent)
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      await onSubmit(title, content)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <label>
        Title
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Note title"
        />
      </label>
      <label>
        Content
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your note…"
          rows={10}
        />
      </label>
      <div className="note-form-actions">
        <button type="submit" disabled={saving}>
          {saving ? 'Saving…' : 'Save'}
        </button>
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
        {onDelete && (
          <button type="button" className="danger" onClick={onDelete}>
            Delete
          </button>
        )}
      </div>
    </form>
  )
}
