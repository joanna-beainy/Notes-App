import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useNoteStore } from '../Store/Store'


const CATEGORY_STYLES: Record<string, string> = {
  Personal: 'bg-purple-100 text-purple-700',
  Work: 'bg-blue-100 text-blue-700',
  Other: 'bg-amber-100 text-amber-700',
}

const PRIORITY_STYLES: Record<number, string> = {
  1: 'bg-red-100 text-red-600',
  2: 'bg-orange-100 text-orange-600',
  3: 'bg-blue-100 text-blue-600',
  4: 'bg-green-100 text-green-600',
  5: 'bg-gray-100 text-gray-600',
}

function formatDeletedAt(value?: string) {
  if (!value) return 'Unknown time'

  return new Date(value).toLocaleString([], {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}

function History() {
  const { history, fetchHistory } = useNoteStore();

  useEffect(() => {
     fetchHistory()
  }, [fetchHistory])

  return (
    <div className="min-h-screen bg-blue-50 flex justify-center p-8">
      <div className="w-full max-w-5xl">
        <div className="mb-8 flex items-center justify-between gap-4">
        
          <h1 className="text-4xl font-bold text-sky-800 tracking-tight">
            Deleted Notes History
          </h1>

          <Link
            to="/"
            className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm transition-colors hover:border-slate-300 hover:text-slate-800"
          >
            Back to Notes
          </Link>
        </div>

        <div className="rounded-2xl bg-white shadow-xl overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-100 px-8 py-5">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Recently Deleted
            </h2>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">
              {history.length} {history.length === 1 ? 'item' : 'items'}
            </span>
          </div>

          {history.length === 0 ? (
            <div className="flex min-h-[360px] flex-col items-center justify-center gap-3 px-8 py-12 text-center">
              <div className="text-5xl">History</div>
              <p className="text-base font-medium text-slate-600">
                No deleted notes yet
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3 p-8">
              {history.map((h: any) => {
                const categoryLabel = h.category || 'Uncategorized'
                const priority = h.priority ?? 1
                const categoryStyle =
                  CATEGORY_STYLES[categoryLabel] || 'bg-slate-100 text-slate-600'
                const priorityStyle =
                  PRIORITY_STYLES[priority] || 'bg-slate-100 text-slate-600'

                return (
                  <div
                    key={h._id}
                    className="rounded-2xl border border-slate-100 bg-slate-50 px-5 py-4 transition-shadow hover:shadow-md"
                  >
                    <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-700">
                          {h.content}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-2">
                          <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${priorityStyle}`}>
                            P{priority}
                          </span>
                          <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${categoryStyle}`}>
                            {categoryLabel}
                          </span>
                        </div>
                      </div>

                      <div className="shrink-0 text-left md:text-right">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                          Deleted At
                        </p>
                        <p className="mt-1 text-sm text-slate-500">
                          {formatDeletedAt(h.deletedAt)}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default History
