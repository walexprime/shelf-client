import BookCard from "./components/BookCard"
import Footer from "./components/Footer"
import Header from "./components/Header"


const App = () => {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50 text-gray-900">
     <Header/>
     <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
       <BookCard/>
     <BookCard/>
     <BookCard/>
    </div>
     </main>
     <Footer/>
    </div>
  )
}

export default App
