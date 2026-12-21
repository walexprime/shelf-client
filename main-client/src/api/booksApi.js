import { api } from "./client"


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


export async function deleteNote(bookId, noteId) {
         await api.delete(`/books/${bookId}/note/${noteId}`)
}
export async function addNote(bookId, note) {
    const res = await api.post(`/books/${bookId}/note`, note)
    return res.data
}