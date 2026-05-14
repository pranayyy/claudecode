import { useState, useEffect } from 'react'
import { arrayMove } from '@dnd-kit/sortable'

const STORAGE_KEY = 'claude-todos'

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
  } catch {
    return []
  }
}

export function useTodos() {
  const [todos, setTodos] = useState(load)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  function addTodo({ text, priority, dueDate }) {
    setTodos(prev => [
      {
        id: crypto.randomUUID(),
        text,
        completed: false,
        priority: priority || 'medium',
        dueDate: dueDate || null,
        createdAt: Date.now(),
      },
      ...prev,
    ])
  }

  function toggleTodo(id) {
    setTodos(prev =>
      prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }

  function deleteTodo(id) {
    setTodos(prev => prev.filter(t => t.id !== id))
  }

  function editTodo(id, updates) {
    setTodos(prev =>
      prev.map(t => (t.id === id ? { ...t, ...updates } : t))
    )
  }

  function clearCompleted() {
    setTodos(prev => prev.filter(t => !t.completed))
  }

  function reorder(activeId, overId) {
    setTodos(prev => {
      const oldIndex = prev.findIndex(t => t.id === activeId)
      const newIndex = prev.findIndex(t => t.id === overId)
      return arrayMove(prev, oldIndex, newIndex)
    })
  }

  return { todos, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted, reorder }
}
