import { Link, useNavigate, useParams } from 'react-router'
import { FaArrowLeft, FaTrash, FaPen } from 'react-icons/fa'
import StatusSelector from '../components/StatusSelector'
import ProgressSection from '../components/ProgressSection'
import Rating from '../components/Rating'
import { badgeStyles } from '../constants'
import { useBook } from '../queries/books'
import { useBookActions } from '../hooks/useBookActions'
import NotesSection from '../components/NotesSection'
import ListPicker from '../components/ListPicker'


function BookDetailPage() {
  const { id } = useParams()
  const { data: book } = useBook(id)

  if (!book) {
    return (
      <div className="text-center">
        <h1 className="text-2xl font-bold">Book not found</h1>
        <p className="mt-2 text-gray-500">
          It may have been removed from your shelf.
        </p>
        <Link
          to="/shelf"
          className="mt-4 inline-block text-indigo-600 hover:underline"
        >
          Back to shelf
        </Link>
      </div>
    )
  }

  return <BookDetail book={book} />
}

function BookDetail({ book }) {
  const { title, author, genre, pages, description, status, pagesRead, rating } =
    book
  const actions = useBookActions(book)
  const navigate = useNavigate()

  function handleDelete() {
    if (!window.confirm(`Remove "${title}" from your shelf?`)) return
    actions.remove({ onSuccess: () => navigate('/shelf') })
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        to="/shelf"
        className="mb-4 inline-flex items-center gap-2 text-sm text-indigo-600 hover:underline"
      >
        <FaArrowLeft size={12} />
        Back to shelf
      </Link>

      <article className="space-y-5 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <header>
          <h1 className="text-3xl font-bold">{title}</h1>
          <p className="text-gray-600">by {author}</p>
          <p className="text-sm text-gray-400">
            {genre} · {pages} pages
          </p>
        </header>

        <span
          className={`inline-block rounded-full px-3 py-1 text-xs font-medium capitalize ${badgeStyles[status]}`}
        >
          {status}
        </span>

        <p className="leading-relaxed text-gray-700">
          {description || 'No description added.'}
        </p>

        <StatusSelector status={status} onChange={actions.changeStatus} />

        <ProgressSection
          pagesRead={pagesRead}
          pages={pages}
          onAddPages={actions.addPages}
          onReset={actions.reset}
        />

        <Rating rating={rating} onRate={actions.rate} />

        <div className="flex items-center gap-5">
          <Link
            to={`/books/${book.id}/edit`}
            className="inline-flex items-center gap-2 text-sm text-indigo-600 hover:underline"
          >
            <FaPen size={12} />
            Edit
          </Link>
          <button
            onClick={handleDelete}
            className="inline-flex items-center gap-2 text-sm text-red-600 hover:underline"
          >
            <FaTrash size={12} />
            Delete book
          </button>
        </div>

        <div className="border-t border-gray-100 pt-5">
          <ListPicker book={book}/>
        </div>
        <div className="border-t border-gray-100 pt-5">
          <NotesSection book={book}/>
        </div>
      </article>
    </div>
  )
}

export default BookDetailPage