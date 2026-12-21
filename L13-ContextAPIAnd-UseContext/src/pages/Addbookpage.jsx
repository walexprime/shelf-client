import { useNavigate  } from "react-router";
import AddBookForm from '../components/AddBookForm'
import { useAddBook } from "../queries/books";

function AddBookPage() {
  const addMutation = useAddBook()
  const navigate = useNavigate()

  async function handleAddBook(fields) {
    try {
      await addMutation.mutateAsync({
        ...fields,
        pagesRead: fields.status === 'finished' ? fields.pages : 0,
        rating: 0
      })
      navigate('/shelf')
    } catch {
      // the banner reports it; staying here keeps what the user typed
    }
  }



  return (
    <div className="mx-auto max-w-2xl">
      <AddBookForm onSubmit={handleAddBook}/>
    </div>
  );
}

export default AddBookPage;

