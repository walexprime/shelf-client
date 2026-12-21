import { Routes, Route } from "react-router";
import Layout from "./components/Layout";
import Shelfpage from "./pages/Shelfpage";
import AddBookPage from "./pages/Addbookpage";
import Searchpage from "./pages/Searchpage";
import BookDetailpage from "./pages/Addbookpage";
import NotFoundpage from "./pages/NotFoundpage";
import HomePage from "./pages/HomePage";
import EditBookPage from "./pages/EditBookPage";


const App = () => {


  return (
    <Routes>
      <Route element={<Layout />}>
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
