import { ClipboardList } from 'lucide-react'

const MESSAGES = {
  all: { title: 'No tasks yet', sub: 'Add a task above to get started.' },
  active: { title: 'Nothing active', sub: 'All tasks are completed!' },
  completed: { title: 'Nothing completed', sub: 'Complete a task to see it here.' },
}

export default function EmptyState({ filter }) {
  const { title, sub } = MESSAGES[filter] || MESSAGES.all
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800 mb-4">
        <ClipboardList className="w-8 h-8 text-slate-400 dark:text-slate-500" />
      </div>
      <p className="text-sm font-medium text-slate-600 dark:text-slate-300">{title}</p>
      <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{sub}</p>
    </div>
  )
}
