import { useEffect, useState } from "react";
import { Routes, Route } from "react-router";
import Layout from "./components/Layout";
import Shelfpage from "./pages/Shelfpage";
import AddBookPage from "./pages/Addbookpage";
import Searchpage from "./pages/Searchpage";
import BookDetailpage from "./pages/Addbookpage";
import NotFoundpage from "./pages/NotFoundpage";
import HomePage from "./pages/HomePage";
import EditBookPage from "./pages/EditBookPage";
import { getBooks, createBook, deleteBook, updateBook } from "./api/booksApi";
import { getErrorMessage, isCancel } from "./api/openLibrary";


const App = () => {

  const [books, setBooks] = useState([]);
  const [loadStatus, setLoadStatus] = useState('loading') // loading | suceess| error
  const [loadError, setLoadError] = useState("")
  const [notice, setNotice] = useState ("") //errors from create/ update/ delete
  const [attempt, setAttempt] =useState("")

// ------ Read: load the list once on mount  (and again on "try again")
  useEffect(() => {
     const controller = new AbortController()

     async function load() {
        setLoadStatus('loading')
        setLoadError('')

        try {
            const data = await getBooks(controller.signal)
            setBooks(data)
            setLoadStatus('success')
        } catch (error) {
          if (isCancel(error)) return
          setLoadError(getErrorMessage(error))
          setLoadStatus('error')
        }
     }

     load()
     return () => controller.abort()
  }, [attempt]);


  const readingCount = books.filter(b => b.status === 'reading').length


  // Keep the browser tab title in sync with the reading count.
  useEffect(() => {
    document.title =
      readingCount > 0 ? `shelf (${readingCount} reading)` : "shelf";

    return () => {
      document.title = "shelf";
    };
  }, [readingCount]);

// ---- CREATE (pessimistic): wait for the server, then update the screen
async function handleAddBook(newBook) {
    setNotice('')
    try{
      const created = await createBook(newBook) // has the server assigned id
      setBooks(prev => [created, ...prev])
      return true
    } catch (error) {
      setNotice(`could not sure save the book. ${getErrorMessage(error)}`)
      return false 
    }
}
// UPDATE (OPTIMISTIC)
   async function handleUpdateBook(id, changes) {
    setNotice('')
    const snapshot = books.find((book) => book.id === id)
    
    
    setBooks((pre) =>
      pre.map((book) => (book.id === id ? { ...book, ...changes } : book)),
    );

    try{
        await updateBook (id, changes)
        return true
    } catch (error) {
        setBooks((pre) => pre.map(book => (book.id === id  ?  snapshot : book)))
        setNotice(`could notsave your change. ${getErrorMessage(error)} `)
        return false 
    }
  }
// ---- DELETE (PESSIMISTIC)-----
  async function handleDeleteBook(id) {
    setNotice('')
    try{
    await deleteBook(id)
     setBooks((prev) => prev.filter((book) => book.id !== id))
    return true
    } catch (error) {
      setNotice(`could not delete the book. ${getErrorMessage(error)}`)
      return false
    }
  }

// Hooks are all above this line.Early return come atfer
if(loadStatus === "loading") {
  return(
    <div className="flex min-h-screen items-center justify-center text-gray-500">
      Loading your shelf
    </div>
  )
}


if (loadStatus === 'error'){
  return(
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 p-4 text-center">
      <p className="text-lg font-semibold text-red-700">
        could't Load your shelf
      </p>
      <p className="text-sm text-gray-600">{loadError}</p>
      <p className="text-sm text-gray-400">
    Is json-server runing ? try <code>npm run server</code>
      </p>

      <button
        onClick={() => setAttempt(n => n+ 1)}
        className="rounded-md bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-700"
      >
        Try again
      </button>
    </div>
  )
}



  // everything the pages need, bundle into one object.
  const shelf = {
    books,
    onAddBook: handleAddBook,
    onUpdateBook: handleUpdateBook,
    onDeleteBook: handleDeleteBook,
  };

  return (
    <Routes>
      <Route element={<Layout shelf={shelf} notice={notice} onDismissNotice={() => setNotice("")} />}>
        <Route index element={<HomePage />} />
        <Route path="shelf" element={<Shelfpage />} />
        <Route path="add" element={<AddBookPage />} />
        <Route path="search" element={<Searchpage />} />
        <Route path="books/:id" element={<BookDetailpage />} />
        <Route path="books/:id/edit" element={<EditBookPage/>} />
        <Route path="*" element={<NotFoundpage />} />
      </Route>
    </Routes>
  );
};

export default App;
