import { Routes, Route } from 'react-router'
import RequireAuth from './components/RequireAuth'
import PublicOnly from './components/PublicOnly'
import Layout from './components/Layout'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import HomePage from './pages/HomePage'
import ShelfPage from './pages/Shelfpage'
import AddBookPage from './pages/Addbookpage'
import EditBookPage from './pages/EditBookPage'
import SearchPage from './pages/Searchpage'
import BookDetailPage from './pages/BookDetailPage'
import ListsPage from './pages/ListsPage'
import ListDetailPage from './pages/ListDetailPage'
import NotFoundPage from './pages/NotFoundpage'

function App() {
  return (
    <Routes>
      <Route element={<PublicOnly />}>
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
      </Route>

      <Route element={<RequireAuth />}>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="shelf" element={<ShelfPage />} />
          <Route path="add" element={<AddBookPage />} />
          <Route path="search" element={<SearchPage />} />
          <Route path="books/:id" element={<BookDetailPage />} />
          <Route path="books/:id/edit" element={<EditBookPage />} />
          <Route path="lists" element={<ListsPage />} />
          <Route path="lists/:id" element={<ListDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Route>
    </Routes>
  )
}

export default App