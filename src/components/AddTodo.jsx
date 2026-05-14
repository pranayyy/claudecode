import { useState } from 'react'
import { Plus, Flag, Calendar } from 'lucide-react'

const PRIORITIES = [
  { value: 'low', label: 'Low', color: 'text-emerald-500' },
  { value: 'medium', label: 'Med', color: 'text-amber-500' },
  { value: 'high', label: 'High', color: 'text-rose-500' },
]

export default function AddTodo({ onAdd }) {
  const [text, setText] = useState('')
  const [priority, setPriority] = useState('medium')
  const [dueDate, setDueDate] = useState('')
  const [expanded, setExpanded] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    onAdd({ text: trimmed, priority, dueDate: dueDate || null })
    setText('')
    setDueDate('')
    setPriority('medium')
    setExpanded(false)
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="flex gap-2">
        <input
          type="text"
          value={text}
          onChange={e => setText(e.target.value)}
          onFocus={() => setExpanded(true)}
          placeholder="Add a new task…"
          className="flex-1 px-4 py-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all text-sm shadow-sm"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="px-4 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 disabled:opacity-40 disabled:cursor-not-allowed text-white font-medium transition-all shadow-sm shadow-sky-500/30 flex items-center gap-1.5 text-sm"
        >
          <Plus className="w-4 h-4" />
          Add
        </button>
      </div>

      {expanded && (
        <div className="mt-2 flex gap-3 items-center px-1">
          <div className="flex items-center gap-1.5">
            <Flag className="w-3.5 h-3.5 text-slate-400" />
            <div className="flex gap-1">
              {PRIORITIES.map(p => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => setPriority(p.value)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                    priority === p.value
                      ? 'bg-slate-200 dark:bg-slate-600 ' + p.color
                      : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1.5 ml-auto">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <input
              type="date"
              value={dueDate}
              onChange={e => setDueDate(e.target.value)}
              className="text-xs bg-transparent text-slate-600 dark:text-slate-300 focus:outline-none cursor-pointer"
            />
          </div>
        </div>
      )}
    </form>
  )
}
