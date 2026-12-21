import { useNavigate, useOutletContext } from "react-router";
import AddBookForm from '../components/AddBookForm'

function AddBookPage() {
  const {onAddBook} = useOutletContext()
  const navigate = useNavigate()

async function handleAdd(fields) {
    const ok = await onAddBook({
      ...fields,
      pagesRead: fields.status === 'finished' ? fields.pages : 0,
      rating:0,
      // no id: the server assigns it 
    })
    if (ok) navigate('/shelf')  //on failure, stay put so noting typed is lost
  }

  return (
    <div className="mx-auto max-w-2xl">
      <AddBookForm onAddBook={handleAdd}/>
    </div>
  );
}

export default AddBookPage;

