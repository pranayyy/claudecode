import { Trash2 } from 'lucide-react'

const TABS = ['all', 'active', 'completed']

export default function FilterBar({ filter, onFilter, completedCount, onClearCompleted }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div className="flex gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
        {TABS.map(tab => (
          <button
            key={tab}
            onClick={() => onFilter(tab)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${
              filter === tab
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {completedCount > 0 && (
        <button
          onClick={onClearCompleted}
          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Clear {completedCount}
        </button>
      )}
    </div>
  )
}
