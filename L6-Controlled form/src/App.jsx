import { useState } from 'react'
import Header from './components/Header'
import BookCard from './components/BookCard'
import Footer from './components/Footer'
import { books as initialBooks } from './assets/data/book'
import  AddBookForm from './components/AddBookForm'

const  App = () => {
  const [books, setBooks] = useState(initialBooks)

  function handleAddBook(newBook) {
    // New array (neverpush): put the new book first.
    setBooks(prev => [newBook, ...prev])
    }
  return (
    <div className="flex min-h-screen flex-col bg-gray-50 text-gray-900">
      <Header title="Shelf" subtitle="My reading list" />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
        <AddBookForm onAddBook={handleAddBook} />
        
        {/* .map() render one card per book. brick 8 covers this properly */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
         {books.map(book => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </main>
      <Footer appName="Shelf" />
    </div>
  )
}

export default App