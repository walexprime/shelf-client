import { useState } from 'react'
import Header from './components/Header'
import BookCard from './components/BookCard'
import Footer from './components/Footer'
import { books as initialBooks } from './assets/data/book'
import  AddBookForm from './components/AddBookForm'
import FilterBar from './components/FliterBar'
const  App = () => {
  // ----Real state----
  const [books, setBooks] = useState(initialBooks)
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [sortBy, setSortBy] = useState('newest')    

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

    function handleClearFilters() {
      setFilter('all')
      setQuery('')
    }

    //---- Derived data: computed every render, nerver stored---
    const counts = books.reduce(
      (acc, book) => {
        acc[book.status] = (acc[book.status] || 0) + 1
        return acc 
      },
      {all: books.length}
    )

    const normalizeQuery = query.trim().toLowerCase()

    const visibleBook = books
      .filter(book => filter === 'all' || book.status === filter)
      .filter(book =>
        book.title.toLowerCase().includes(normalizeQuery) ||
         book.author.toLowerCase().includes(normalizeQuery) 
      )

      // sort() mutates the array, so make a copy first.
      const sortedBooks = [...visibleBook].sort((a,b) => {
        if (sortBy === 'title') return a.title.localeCompare(b.title)
        if (sortBy === 'rating') return b.rating - a.rating
        if (sortBy === 'pages') return b.pages - a.pages
        return b.id - a.id  // newest first (default)
      })

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 text-gray-900">
      <Header title="Shelf" subtitle="My reading list" />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
        <AddBookForm onAddBook={handleAddBook} />

        <FilterBar
          filter={filter}
          onFilterChange={setFilter}
          query ={query}
          onQueryChange= {setQuery}
          sortBy = {sortBy}
          onSortChange = {setSortBy}
          counts= {counts}
          />
        
        <p className='mb-4 text-sm text-gray-500'>
          showing {sortedBooks.length} of {books.length} books
        </p>

        {/* {Three possible outcomes: empty shelf, no matches, r the grid} */}

        {books.length === 0 ? (
          <p className='rounded-xl border border-dashed border-gray-300 p-10 text-center text-gray-500'>
            Your shelf is empty. Add a book to get started!
          </p>
        ) : sortedBooks.length === 0 ? (
          <div className='rounded-xl border border-dashed border-gray-300 p-10 text-center text-gray-500'>
            <p>No books macth your current filters.</p>
            <button
            onClick={handleClearFilters}
            className='mt-3 text-sm font-medium text-indigo-600 hover:underline'
            >
              Clear filter 
            </button>
          </div>
        ):(
          <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
          {sortedBooks.map(book => (
            <BookCard
              key={book.id}
              book={book}
              onUpdateBook={handleUpdateBook}
              onDeleteBook={handleDeleteBook}
            />
          ))}
          </div>
        )}
        
        
      </main>
      <Footer appName="Shelf" />
    </div>
  )
}

export default App