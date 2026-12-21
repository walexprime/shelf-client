import { useNavigate } from "react-router";
import AddBookForm from "../components/AddBookForm";
import { useAddBook } from "../queries/books";

function AddBookPage() {
  const addMutation = useAddBook()
  const navigate = useNavigate()

async function handleAdd(fields) {
  await addMutation.mutateAsync(fields)
  navigate('/shelf') // only reached if the save succeeded
}
  return (
    <div className="mx-auto max-w-2xl">
      <AddBookForm onSubmit={handleAdd} />
    </div>
  );
}

export default AddBookPage;