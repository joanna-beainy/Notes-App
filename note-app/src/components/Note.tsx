import { useNoteStore } from '../Store/Store'

const CATEGORY_STYLES: Record<string, { card: string; badge: string; avatar: string }> = {
  Personal: {
    card:   'bg-purple-50 border-purple-100',
    badge:  'bg-purple-100 text-purple-600',
    avatar: 'bg-purple-200 text-purple-700',
  },
  Work: {
    card:   'bg-blue-50 border-blue-100',
    badge:  'bg-blue-100 text-blue-600',
    avatar: 'bg-blue-200 text-blue-700',
  },
  Other: {
    card:   'bg-amber-50 border-amber-100',
    badge:  'bg-amber-100 text-amber-600',
    avatar: 'bg-amber-200 text-amber-700',
  },
}

const PRIORITY_COLORS: Record<number, string> = {
  1: 'bg-red-100 text-red-600',
  2: 'bg-orange-100 text-orange-600',
  3: 'bg-blue-100 text-blue-600',
  4: 'bg-green-100 text-green-600',
  5: 'bg-gray-100 text-gray-500',
}


function Note({ note }: { note: any }) {
  const editNote = useNoteStore((state) => state.editNote)
  const deleteNote = useNoteStore((state) => state.deleteNote)
  const style = CATEGORY_STYLES[note.category]
  const priorityColor = PRIORITY_COLORS[note.priority]

  return (
    <div className={`flex items-center justify-between rounded-2xl px-4 py-3.5 border ${style.card} hover:shadow-md transition-shadow`}>

      <div className="flex items-center gap-3 min-w-0">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${style.avatar}`}>
          {note.content[0].toUpperCase()}
        </div>

        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-700 truncate">{note.content}</p>
          <div className="flex gap-1.5 mt-1.5">
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${priorityColor}`}>
              P{note.priority}
            </span>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${style.badge}`}>
              {note.category}
            </span>
          </div>
        </div>
      </div>

      <div className="flex gap-1.5 ml-3 flex-shrink-0">
        <button
          onClick={() => editNote(note._id)}
          className="text-xs text-blue-500 border border-blue-200 bg-white cursor-pointer px-3 py-1.5 rounded-lg hover:bg-blue-50 transition-colors font-medium"
        >
          Edit
        </button>
        <button
          onClick={() => deleteNote(note._id)}
          className="text-xs text-red-400 border border-red-200 bg-white cursor-pointer px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors font-medium"
        >
          Delete
        </button>
      </div>

    </div>
  )
}

export default Note
