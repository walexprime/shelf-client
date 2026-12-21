import { useState } from 'react'
import { FaTrash } from 'react-icons/fa'
import { useAddNote, useDeleteNote } from '../queries/books'
import { getErrorMessage } from '../api/errors'

function NotesSection({ book }) {
  const addNote = useAddNote(book.id)
  const deleteNote = useDeleteNote(book.id)
  const [text, setText] = useState('')
  const [page, setPage] = useState('')

  const notes = book.notes ?? []

  async function handleSubmit(e) {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return

    try {
      await addNote.mutateAsync({
        text: trimmed,
        ...(page !== '' && { page: Number(page) }), // the server rejects null, so omit it
      })
      setText('')
      setPage('')
    } catch {
      // shown below
    }
  }

  return (
    <section>
      <h2 className="mb-3 text-lg font-semibold">Notes ({notes.length})</h2>

      <form onSubmit={handleSubmit} className="mb-4 space-y-2">
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          rows={2}
          maxLength={1000}
          placeholder="A quote, a thought..."
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-300 focus:outline-none"
        />
        <div className="flex items-center gap-2">
          <input
            type="number"
            min="0"
            max="5000"
            value={page}
            onChange={e => setPage(e.target.value)}
            placeholder="Page"
            className="w-24 rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:ring-2 focus:ring-indigo-300 focus:outline-none"
          />
          <button
            type="submit"
            disabled={addNote.isPending || !text.trim()}
            className="rounded-md bg-indigo-600 px-3 py-1.5 text-sm text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            {addNote.isPending ? 'Adding...' : 'Add note'}
          </button>
        </div>
        {addNote.isError && (
          <p role="alert" className="text-xs text-red-600">
            {getErrorMessage(addNote.error)}
          </p>
        )}
      </form>

      {notes.length === 0 ? (
        <p className="text-sm text-gray-500">No notes yet.</p>
      ) : (
        <ul className="space-y-2">
          {notes.map(note => (
            <li
              key={note.id}
              className="flex items-start justify-between gap-3 rounded-lg border border-gray-200 px-3 py-2"
            >
              <div>
                <p className="text-sm whitespace-pre-wrap">{note.text}</p>
                <p className="mt-1 text-xs text-gray-400">
                  {note.page != null && `p. ${note.page} · `}
                  {new Date(note.createdAt).toLocaleDateString()}
                </p>
              </div>
              <button
                onClick={() => deleteNote.mutate(note.id)}
                aria-label="Delete note"
                className="p-1 text-gray-400 hover:text-red-600"
              >
                <FaTrash size={12} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default NotesSection