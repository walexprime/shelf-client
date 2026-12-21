import { Routes, Route } from "react-router";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import ShelfPage from "./pages/ShelfPage";
import AddBookPage from "./pages/AddBookPage";
import SearchPage from "./pages/SearchPage";
import BookDetailPage from "./pages/BookDetailPage";
import NotFoundPage from "./pages/NotFoundPage";
import EditBookPage from "./pages/EditBookPage";

const App = () => {
  console.log("Development mode:", import.meta.env.DEV);
  console.log("Production mode:", import.meta.env.PROD);

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="shelf" element={<ShelfPage />} />
        <Route path="add" element={<AddBookPage />} />
        <Route path="search" element={<SearchPage />} />
        <Route path="books/:id" element={<BookDetailPage />} />
        <Route path="books/:id/edit" element={<EditBookPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
};

export default App;