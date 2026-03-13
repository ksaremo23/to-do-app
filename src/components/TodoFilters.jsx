import './TodoFilters.css'

export default function TodoFilters({ filter, onFilterChange, activeCount }) {
  return (
    <div className="todo-filters" role="tablist" aria-label="Filter tasks">
      <button
        type="button"
        role="tab"
        aria-selected={filter === 'all'}
        className={`todo-filter ${filter === 'all' ? 'todo-filter--active' : ''}`}
        onClick={() => onFilterChange('all')}
      >
        All
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={filter === 'active'}
        className={`todo-filter ${filter === 'active' ? 'todo-filter--active' : ''}`}
        onClick={() => onFilterChange('active')}
      >
        Active
        {activeCount > 0 && (
          <span className="todo-filter-count">{activeCount}</span>
        )}
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={filter === 'completed'}
        className={`todo-filter ${filter === 'completed' ? 'todo-filter--active' : ''}`}
        onClick={() => onFilterChange('completed')}
      >
        Completed
      </button>
    </div>
  )
}
