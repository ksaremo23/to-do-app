import { useState, useCallback } from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import TodoFilters from './components/TodoFilters'
import './App.css'

const STORAGE_KEY = 'todo-app-items'

function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveTodos(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
}

export default function App() {
  const [todos, setTodos] = useState(loadTodos)
  const [filter, setFilter] = useState('all') // 'all' | 'active' | 'completed'

  const persist = useCallback((next) => {
    setTodos((prev) => {
      const updated = typeof next === 'function' ? next(prev) : next
      saveTodos(updated)
      return updated
    })
  }, [])

  const addTodo = useCallback(
    (text) => {
      if (!text.trim()) return
      persist((prev) => [
        ...prev,
        { id: crypto.randomUUID(), text: text.trim(), completed: false },
      ])
    },
    [persist]
  )

  const toggleTodo = useCallback(
    (id) => {
      persist((prev) =>
        prev.map((t) =>
          t.id === id ? { ...t, completed: !t.completed } : t
        )
      )
    },
    [persist]
  )

  const deleteTodo = useCallback(
    (id) => {
      persist((prev) => prev.filter((t) => t.id !== id))
    },
    [persist]
  )

  const editTodo = useCallback(
    (id, newText) => {
      if (!newText.trim()) return
      persist((prev) =>
        prev.map((t) => (t.id === id ? { ...t, text: newText.trim() } : t))
      )
    },
    [persist]
  )

  const filtered =
    filter === 'active'
      ? todos.filter((t) => !t.completed)
      : filter === 'completed'
        ? todos.filter((t) => t.completed)
        : todos

  const activeCount = todos.filter((t) => !t.completed).length

  return (
    <main className="app">
      <header className="app-header">
        <h1 className="app-title">To-Do</h1>
        <p className="app-subtitle">Track tasks and get things done.</p>
      </header>

      <TodoForm onSubmit={addTodo} placeholder="What needs to be done?" />

      <TodoFilters
        filter={filter}
        onFilterChange={setFilter}
        activeCount={activeCount}
      />

      <TodoList
        items={filtered}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
        emptyMessage={
          filter === 'all'
            ? 'No tasks yet. Add one above.'
            : filter === 'active'
              ? 'No active tasks.'
              : 'No completed tasks.'
        }
      />
    </main>
  )
}
