import { useNavigate, useOutletContext } from "react-router";
import AddBookForm from '../components/AddBookForm'

function AddBookPage() {
  const {onAddBook} = useOutletContext()
  const navigate = useNavigate()

  function handleAdd(newBook) {
    onAddBook(newBook);
    navigate("/shelf");
  }

  return (
    <div className="mx-auto max-w-2xl">
      <AddBookForm onAddBook={handleAdd}/>
    </div>
  );
}

export default AddBookPage;

