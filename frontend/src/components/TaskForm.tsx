import { FormEvent, useState } from 'react'
import { validateTitle } from '../api'

interface TaskFormProps {
  initialTitle?: string
  initialDescription?: string
  submitLabel?: string
  onCancel?: () => void
  onSubmit: (title: string, description: string) => void
}

export default function TaskForm({
  initialTitle = '',
  initialDescription = '',
  submitLabel = 'Add Task',
  onCancel,
  onSubmit,
}: TaskFormProps) {
  const [title, setTitle] = useState(initialTitle)
  const [description, setDescription] = useState(initialDescription)
  const [error, setError] = useState<string | null>(null)
  const [validating, setValidating] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setValidating(true)
    setError(null)
    try {
      const result = await validateTitle(title)
      if (!result.valid) {
        setError(result.errors[0] ?? 'Invalid task title.')
        return
      }
      onSubmit(title.trim(), description.trim())
      setTitle('')
      setDescription('')
    } finally {
      setValidating(false)
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label>
        Title
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
        />
      </label>
      <label>
        Description
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add more details (optional)"
          rows={3}
        />
      </label>
      {error && <p className="error">{error}</p>}
      <div className="task-form-actions">
        <button type="submit" disabled={validating}>
          {validating ? 'Checking…' : submitLabel}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}
