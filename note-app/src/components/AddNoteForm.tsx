import { useNoteStore } from '../Store/Store'

const priorities = [1, 2, 3, 4, 5]
const categories = ['Personal', 'Work', 'Other']

function AddNoteForm() {
  const {
    content,
    setContent,
    notePriority,
    setNotePriority,
    category,
    setCategory,
    addNote,
    noteBeingEdited,
    cancelEdit,
  } = useNoteStore()

  const isEditing = Boolean(noteBeingEdited?._id)

  async function  handleSubmit (){
    if (!content || !notePriority || !category) return

    const note = {
      content,
      priority: notePriority,
      category,
    }

    await addNote(note)
  }

  return (
    <div className="w-96 bg-slate-50 border-l border-slate-100 p-8 flex flex-col gap-6">
      <div>
        <h2 className="text-lg font-semibold text-sky-700">
          {isEditing ? 'Edit Note' : 'New Note'}
        </h2>
      </div>

      <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Content
          </label>
          <textarea
            className="border border-slate-200 bg-white rounded-xl p-3 text-sm h-28 resize-none focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent shadow-sm placeholder-slate-300"
            value={content}
            onChange={e => setContent(e.target.value)}
            placeholder="What's on your mind?"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Priority
          </label>
          <div className="flex flex-wrap gap-2">
            {priorities.map(priority => (
              <label
                key={priority}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full cursor-pointer border text-xs font-medium transition-all
                  ${notePriority === priority
                    ? 'bg-blue-100 text-blue-700 border-blue-200 shadow-sm scale-105'
                    : 'bg-white border-slate-200 text-slate-400 hover:border-slate-300'
                  }`}
              >
                <input
                  type="radio"
                  name="priority"
                  value={priority}
                  checked={notePriority === priority}
                  onChange={() => setNotePriority(priority)}
                  className="hidden"
                />
                P{priority}
              </label>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Category
          </label>
          <select
            className="border border-slate-200 bg-white rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent shadow-sm"
            value={category}
            onChange={e => setCategory(e.target.value)}
          >
            <option value="">Select a category</option>
            {categories.map(categoryOption => (
              <option key={categoryOption}>{categoryOption}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2 pt-1">
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 active:scale-95 cursor-pointer text-white text-m font-semibold py-3 rounded-xl shadow-md shadow-blue-200 transition-all"
          >
            {isEditing ? 'Update Note' : 'Add Note'}
          </button>

          {isEditing && (
            <button
              type="button"
              onClick={cancelEdit}
              className="border border-slate-400 hover:bg-slate-200 active:scale-95 cursor-pointer text-slate-400 text-m py-2.5 rounded-xl transition-all"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  )
}

export default AddNoteForm
