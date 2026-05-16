import Note from './Note'
import { useNoteStore } from '../Store/Store'

const priorities: Array<number | 'all'> = ['all', 1, 2, 3, 4, 5]
const categories = ['all', 'Personal', 'Work', 'Other']


function NotesList() {
  const { notes, filteredNotes, setFilterPriority, setFilterCategory, filterPriority, filterCategory } = useNoteStore()
  const filtered = filteredNotes()

  return (
    <div className="flex-1 p-8 overflow-y-auto">

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
          All Notes
        </h2>
        <span className="text-xs bg-slate-100 text-slate-400 px-2.5 py-1 rounded-full font-medium">
          {filtered.length} / {notes.length} {notes.length === 1 ? 'note' : 'notes'}
        </span>
      </div>

      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Filter by</p>
      <div className="flex items-center gap-2 flex-wrap mb-6">

        <span className="text-xs text-slate-400 whitespace-nowrap">Priority:</span>
        <div className="flex gap-1">
          {priorities.map(p => (
            <button
              key={p}
              onClick={() => setFilterPriority(p)}
              className={`px-2.5 py-0.5 text-xs rounded-full cursor-pointer border transition-all font-medium
                ${filterPriority === p
                  ? 'bg-blue-500 text-white border-blue-500'
                  : 'bg-white text-slate-400 border-slate-200 hover:border-slate-300'
                }`}
            >
              {p === 'all' ? 'All' : `P${p}`}
            </button>
          ))}
        </div>

        <div className="w-px h-4 bg-slate-200" />

        <span className="text-xs text-slate-400 whitespace-nowrap">Category:</span>
        <div className="flex gap-1">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setFilterCategory(c)}
              className={`px-2.5 py-0.5 text-xs rounded-full cursor-pointer border transition-all font-medium
                ${filterCategory === c
                  ? 'bg-blue-500 text-white border-blue-500'
                  : 'bg-white text-slate-400 border-slate-200 hover:border-slate-300'
                }`}
            >
              {c === 'all' ? 'All' : c}
            </button>
          ))}
        </div>

      </div>

      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center h-48 gap-3">
          <div className="text-5xl">📝</div>
          <p className="text-slate-400 text-sm font-medium">
            {notes.length === 0 ? 'No notes yet' : 'No notes match your filters'}
          </p>
        </div>
      )}

      <div className="flex flex-col gap-3">
        {filtered.map((note) => (
          <Note key={note._id} note={note} />
        ))}
      </div>

    </div>
  )
}

export default NotesList
