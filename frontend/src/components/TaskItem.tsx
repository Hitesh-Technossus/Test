import { useState } from 'react'
import { Task } from '../types'
import TaskForm from './TaskForm'

interface TaskItemProps {
  task: Task
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string, title: string, description: string) => void
}

export default function TaskItem({ task, onToggle, onDelete, onEdit }: TaskItemProps) {
  const [editing, setEditing] = useState(false)

  if (editing) {
    return (
      <li className="task-item task-item-editing">
        <TaskForm
          initialTitle={task.title}
          initialDescription={task.description}
          submitLabel="Save"
          onCancel={() => setEditing(false)}
          onSubmit={(title, description) => {
            onEdit(task.id, title, description)
            setEditing(false)
          }}
        />
      </li>
    )
  }

  return (
    <li className={`task-item${task.completed ? ' task-item-completed' : ''}`}>
      <label className="task-item-checkbox">
        <input type="checkbox" checked={task.completed} onChange={() => onToggle(task.id)} />
      </label>
      <div className="task-item-body">
        <h3>{task.title}</h3>
        {task.description && <p>{task.description}</p>}
      </div>
      <div className="task-item-actions">
        <button type="button" onClick={() => setEditing(true)}>
          Edit
        </button>
        <button type="button" className="danger" onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </li>
  )
}
