import { useEffect, useState } from 'react'
import { books as initialBooks } from './data/book'
import { Routes, Route } from 'react-router'
import Layout from './components/Layout'
import Shelfpage from './pages/Shelfpage'
import AddBookPage from './pages/Addbookpage'
import Searchpage from './pages/Searchpage'
import BookDetailpage from './pages/Addbookpage'
import NotFoundpage from './pages/NotFoundpage'
import HomePage from './pages/HomePage'

const STORAGE_KEY ="shelf:books";

// Runs only on first render, because we pass the function itself to usestate
function loadBooks() {
  try{
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : initialBooks
  } catch {
    // corrupted JSON or storage blocked: fall back to the starter data
    return initialBooks
  }
}

const  App = () => {
  // ----Real state----
  const [books, setBooks] = useState(loadBooks)
  const readingCount = books.filter(book => book.status === 'reading').length

  // Persist books whenever they change.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(books))
    } catch (error) {
      console.error('could not save books:', error)
    }
  }, [books])

  // Keep the browser tab title in sync with the reading count.
  useEffect(() => {
    document.title = readingCount > 0 ? `shelf (${readingCount} reading)` : 'shelf'

    return () => {
      document.title = 'shelf'
    }
  }, [readingCount])

  function handleAddBook(newBook) {
    // New array (neverpush): put the new book first.
    setBooks(prev => [newBook, ...prev])
    }
    function handleUpdateBook(id, changes) {
      setBooks(pre =>
        pre.map(book => book.id === id ? { ...book , ...changes} : book)
      )
    }

    function handleDeleteBook(id) {
      setBooks(prev => prev.filter(book => book.id !== id))
    }

    // everything the pages need, bundle into one object.
    const shelf = {
      books,
      onAddBook: handleAddBook,
      onUpdateBook: handleUpdateBook,
      onDeleteBook: handleDeleteBook,
    }

   

  return (
    <Routes>
      <Route element={<Layout shelf={shelf} />}>
        <Route index element={<HomePage />} />
        <Route path="shelf" element={<Shelfpage />} />
        <Route path="add" element={<AddBookPage />} />
        <Route path="search" element={<Searchpage />} />
        <Route path="books/:id" element={<BookDetailpage />} />
        <Route path="*" element={<NotFoundpage />} />
      </Route>
    </Routes>
  );
}

export default App