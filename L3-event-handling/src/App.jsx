import BookCard from "./components/BookCard"
import Footer from "./components/Footer"
import Header from "./components/Header"


const App = () => {
  return (
    <div>
     <Header/>
     <main>
     <BookCard/>
     <BookCard/>
     <BookCard/>
     </main>
     <Footer/>
    </div>
  )
}

export default App
