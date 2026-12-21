import { Link, useNavigate,  useParams } from 'react-router'
import AddBookForm from '../components/AddBookForm'
import { useBook, useUpdateBook } from '../queries/books'


function EditBookPage() {
  const { id } = useParams()
  const {data:  books } = useBook(id)
  const updateMutation = useUpdateBook()
  const navigate = useNavigate()

  const book = books.find(b => b.id === Number(id))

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
    // Keep progress consistent with the edited page count and status
    let pagesRead = Math.min(book.pagesRead, fields.pages)
    if (fields.status === 'finished') pagesRead = fields.pages
    if (fields.status === 'want to read') pagesRead = 0

   try {
    await updateMutation.mutateAsync({
      id: book.id,
      changes: {...fields, pagesRead}
    })
    navigate('/books/${book.id}')
   } catch  {
    // The banner reports it 
   }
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