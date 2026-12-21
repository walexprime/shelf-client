import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  getLists, getList, createList, deleteList, addBookToList, removeBookFromList,
} from '../api/listsApi'

const LISTS_KEY = ['lists']

export function useLists() {
  return useQuery({ queryKey: LISTS_KEY, queryFn: ({ signal }) => getLists(signal) })
}

// ['lists', id] is under the ['lists'] prefix, so invalidating ['lists'] refreshes both
export function useList(id) {
  return useQuery({
    queryKey: [...LISTS_KEY, id],
    queryFn: ({ signal }) => getList(id, signal),
  })
}

export function useCreateList() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createList,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: LISTS_KEY }),
  })
}

export function useDeleteList() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: deleteList,
    // The server pulled this list's id out of every book, so books are stale too
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: LISTS_KEY }),
        queryClient.invalidateQueries({ queryKey: ['books'] }),
      ]),
  })
}

// member: true = add the book to the list, false = remove it
export function useSetMembership() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ listId, bookId, member }) =>
      member ? addBookToList(listId, bookId) : removeBookFromList(listId, bookId),
    onSettled: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: LISTS_KEY }),
        queryClient.invalidateQueries({ queryKey: ['books'] }),
      ]),
  })
}