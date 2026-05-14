import { useState, useEffect, useMemo, useRef } from 'react'
import './index.css'
import { useTodos } from './hooks/useTodos'
import Header from './components/Header'
import AddTodo from './components/AddTodo'
import FilterBar from './components/FilterBar'
import TodoList from './components/TodoList'
import Celebration from './components/Celebration'
import BigCelebration from './components/BigCelebration'
import CarScene from './components/CarScene'
import { useCarPosition } from './hooks/useCarPosition'

export default function App() {
  const [darkMode, setDarkMode] = useState(
    () => window.matchMedia('(prefers-color-scheme: dark)').matches
  )
  const [filter, setFilter] = useState('all')
  const [celebKey, setCelebKey] = useState(0)
  const [celebrating, setCelebrating] = useState(false)
  const celebTimer = useRef(null)
  const [bigCelebrating, setBigCelebrating] = useState(false)
  const was100 = useRef(false)
  const bigCelebTimer = useRef(null)

  const { todos, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted, reorder } = useTodos()
  const { target, rotation, duration, onCarClick } = useCarPosition()

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  const filtered = useMemo(() => {
    if (filter === 'active') return todos.filter(t => !t.completed)
    if (filter === 'completed') return todos.filter(t => t.completed)
    return todos
  }, [todos, filter])

  const completedCount = todos.filter(t => t.completed).length

  useEffect(() => {
    const is100 = todos.length > 0 && completedCount === todos.length
    if (is100 && !was100.current) {
      clearTimeout(bigCelebTimer.current)
      setBigCelebrating(true)
      bigCelebTimer.current = setTimeout(() => setBigCelebrating(false), 2000)
    }
    was100.current = is100
  }, [completedCount, todos.length])

  function handleToggle(id) {
    const todo = todos.find(t => t.id === id)
    if (todo && !todo.completed) {
      const willBe100 = todos.length > 0 && completedCount + 1 === todos.length
      if (!willBe100) {
        clearTimeout(celebTimer.current)
        setCelebKey(k => k + 1)
        setCelebrating(true)
        celebTimer.current = setTimeout(() => setCelebrating(false), 5000)
      }
    }
    toggleTodo(id)
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300" onClick={onCarClick}>
      {celebrating && <Celebration key={celebKey} />}
      {bigCelebrating && <BigCelebration onDismiss={() => setBigCelebrating(false)} />}
      <CarScene target={target} rotation={rotation} duration={duration} darkMode={darkMode} />
      <div className="max-w-lg mx-auto px-4 py-10">
        <Header
          darkMode={darkMode}
          onToggleDark={() => setDarkMode(d => !d)}
          total={todos.length}
          completed={completedCount}
        />
        <AddTodo onAdd={addTodo} />
        <FilterBar
          filter={filter}
          onFilter={setFilter}
          completedCount={completedCount}
          onClearCompleted={clearCompleted}
        />
        <TodoList
          todos={filtered}
          filter={filter}
          onToggle={handleToggle}
          onDelete={deleteTodo}
          onEdit={editTodo}
          onReorder={reorder}
        />
      </div>
    </div>
  )
}
