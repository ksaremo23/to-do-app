import TodoItem from './TodoItem'
import './TodoList.css'

export default function TodoList({ items, onToggle, onDelete, onEdit, emptyMessage }) {
  if (items.length === 0) {
    return (
      <div className="todo-list-empty" role="status">
        <p className="todo-list-empty-text">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <ul className="todo-list" aria-label="Task list">
      {items.map((item) => (
        <TodoItem
          key={item.id}
          item={item}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  )
}
