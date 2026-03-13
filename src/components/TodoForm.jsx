import { useState } from 'react'
import './TodoForm.css'

export default function TodoForm({ onSubmit, placeholder = 'Add a task...' }) {
  const [value, setValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(value)
    setValue('')
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="todo-form-input"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        aria-label="New task"
        autoComplete="off"
      />
      <button type="submit" className="todo-form-submit" aria-label="Add task">
        Add
      </button>
    </form>
  )
}
