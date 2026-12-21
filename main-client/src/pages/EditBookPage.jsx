import { Link, useNavigate, useParams } from 'react-router'
import AddBookForm from '../components/AddBookForm'
import { useBook, useUpdateBook } from '../queries/books'

function EditBookPage() {
  const { id } = useParams()
  const { data: book, isPending } = useBook(id)
  const updateMutation = useUpdateBook()
  const navigate = useNavigate()

  if (isPending) return <p className="text-gray-500">Loading...</p>

  if (!book) {
    return (
      <div className="text-center">
        <h1 className="text-2xl font-bold">Book not found</h1>
        <Link
          to="/shelf"
          className="mt-4 inline-block text-indigo-600 hover:underline"
        >
          Back to shelf
        </Link>
      </div>
    )
  }

async function handleSave(fields) {
  await updateMutation.mutateAsync({
    id: book.id,
    changes: fields,
  })
  navigate(`/books/${book.id}`)
}

  return (
    <div className="mx-auto max-w-2xl">
      <AddBookForm
        heading={`Edit "${book.title}"`}
        submitLabel="Save changes"
        initialValues={{
          ...book,
          pages: String(book.pages),
          description: book.description ?? '',
        }}
        onSubmit={handleSave}
      />
    </div>
  )
}

export default EditBookPage