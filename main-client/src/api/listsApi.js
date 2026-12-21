import { api } from './client'

export async function getLists(signal) {
  const res = await api.get('/lists', { signal })
  return res.data
}

export async function getList(id, signal) {
  const res = await api.get(`/lists/${id}`, { signal })
  return res.data
}

export async function createList(fields) {
  const res = await api.post('/lists', fields)
  return res.data
}

export async function deleteList(id) {
  await api.delete(`/lists/${id}`)
}

export async function addBookToList(listId, bookId) {
  const res = await api.put(`/lists/${listId}/books/${bookId}`, {})
  return res.data
}

export async function removeBookFromList(listId, bookId) {
  await api.delete(`/lists/${listId}/books/${bookId}`)
}