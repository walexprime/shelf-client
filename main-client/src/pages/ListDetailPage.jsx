import { Link, useNavigate, useParams } from 'react-router'
import { FaArrowLeft } from 'react-icons/fa'
import { useList, useDeleteList, useSetMembership } from '../queries/lists'

function ListDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: list, isPending, isError, error } = useList(id)
  const remove = useDeleteList()
  const membership = useSetMembership()

  if (isPending) return <p className="text-gray-500">Loading...</p>

  if (isError) {
    const notFound = error.response?.status === 404 || error.response?.status === 400
    return (
      <div className="text-center">
        <h1 className="text-2xl font-bold">{notFound ? 'List not found' : 'Something went wrong'}</h1>
        <Link to="/lists" className="mt-4 inline-block text-indigo-600 hover:underline">
          Back to lists
        </Link>
      </div>
    )
  }

  async function handleDelete() {
    if (!window.confirm(`Delete the list "${list.name}"?`)) return
    await remove.mutateAsync(list.id)
    navigate('/lists')
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        to="/lists"
        className="mb-4 inline-flex items-center gap-2 text-sm text-indigo-600 hover:underline"
      >
        <FaArrowLeft size={12} /> Back to lists
      </Link>

      <div className="mb-6 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold">{list.name}</h1>
          {list.description && <p className="text-gray-500">{list.description}</p>}
        </div>
        <button onClick={handleDelete} className="text-sm text-red-600 hover:underline">
          Delete list
        </button>
      </div>

      {list.books.length === 0 ? (
        <p className="rounded-xl border border-dashed border-gray-300 p-10 text-center text-gray-500">
          This list is empty. Add books from a book's detail page.
        </p>
      ) : (
        <ul className="space-y-2">
          {list.books.map(book => (
            <li
              key={book.id}
              className="flex items-center justify-between rounded-lg border border-gray-200 bg-white px-4 py-3"
            >
              <div>
                <Link to={`/books/${book.id}`} className="font-medium text-indigo-600 hover:underline">
                  {book.title}
                </Link>
                <p className="text-xs text-gray-500">by {book.author}</p>
              </div>
              <button
                onClick={() =>
                  membership.mutate({ listId: list.id, bookId: book.id, member: false })
                }
                disabled={membership.isPending}
                className="text-sm text-gray-500 hover:text-red-600 disabled:opacity-50"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default ListDetailPage