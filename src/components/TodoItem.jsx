import { useState, useRef, useEffect } from 'react'
import './TodoItem.css'

export default function TodoItem({ item, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false)
  const [editValue, setEditValue] = useState(item.text)
  const inputRef = useRef(null)

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [editing])

  const handleSubmitEdit = () => {
    const trimmed = editValue.trim()
    if (trimmed && trimmed !== item.text) {
      onEdit(item.id, trimmed)
    } else if (!trimmed) {
      setEditValue(item.text)
    }
    setEditing(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubmitEdit()
    if (e.key === 'Escape') {
      setEditValue(item.text)
      setEditing(false)
    }
  }

  return (
    <li
      className={`todo-item ${item.completed ? 'todo-item--completed' : ''} ${editing ? 'todo-item--editing' : ''}`}
      data-id={item.id}
    >
      <button
        type="button"
        className="todo-item-check"
        onClick={() => onToggle(item.id)}
        aria-label={item.completed ? 'Mark incomplete' : 'Mark complete'}
        aria-pressed={item.completed}
      >
        {item.completed && (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
            <path d="M11.5 3.5L5.5 9.5L2.5 6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      {editing ? (
        <input
          ref={inputRef}
          type="text"
          className="todo-item-input"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onBlur={handleSubmitEdit}
          onKeyDown={handleKeyDown}
          aria-label="Edit task"
        />
      ) : (
        <span
          className="todo-item-text"
          onDoubleClick={() => setEditing(true)}
        >
          {item.text}
        </span>
      )}

      <button
        type="button"
        className="todo-item-delete"
        onClick={() => onDelete(item.id)}
        aria-label="Delete task"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
          <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
    </li>
  )
}
