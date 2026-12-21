import Header from './components/Header'
import BookCard from './components/BookCard'
import Footer from './components/Footer'
import { books } from './assets/data/book'

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50 text-gray-900">
      <Header title="Shelf" subtitle="My reading list" />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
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