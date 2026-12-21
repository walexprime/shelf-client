import axios from "axios";

const api = axios.create({
    // Falls back ti local json-server; a real deploy would ser to  VITE_API_URL
    baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:3001',
    timeout: 5000,
})

//Read (list of books)
export async function getBooks(signal) {
    const res = await api.get('/books', {signal})
    return res.data
}

// Read (one)

export async function getBook(id, signal) {
    const res = await api.get(`/books/${id}`, {signal})
    return res.data
}

//Create: the server assigns the id and returns the saved book

export async function createBook(book){
    const res = await api.post('/books', book)
    return res.data
}

//update: patch merges, so we can send only what changed

export async function  updateBook(id, changes){
    const res = await api.patch(`/books/${id}`, changes)
    return res.data
}

// DELETE
// ...existing code...
export async function deleteBook(id) {
  return api.delete(`/books/${id}`);
}
