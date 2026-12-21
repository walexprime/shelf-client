import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createBook, deleteBook, getBooks, updateBook, addNote, deleteNote } from "../api/booksApi"

const BOOKS_KEY = ['books']

//READ: the list. A number of components can call this, but only one request is made.
export function useBooks(options = {}) {
    return useQuery ({
        queryKey: BOOKS_KEY,
        queryFn:({ signal }) => getBooks(signal),
        ...options,
    })
}

//READ (one) : same cache entry, narrowed down with `select`,
//Return undefined if no book has id
export function useBook(id) {
    return useBooks({
        select: books => books.find(book => book.id === id ),
    })
}

//CREATE (pessimistic): wait for the server, then refetch the list
export function useAddBook() {
    const queryClient = useQueryClient() 

    return useMutation({
        mutationFn: createBook,
        //Returning the promise keeps the mutation "pending" until the list is fresh, so callers see the new book by the time the mutation finishes
        onSuccess: () => queryClient.invalidateQueries({ queryKey: BOOKS_KEY}),
    })
}

// UPDATE (optimistic): edit the cache now, roll back on failure
export function useUpdateBook() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ id, changes}) => updateBook(id, changes),

        onMutate: async ({ id, changes }) => {
            //1. stop any in-flight refetch from overwriting our optimistic edit
            await  queryClient.cancelQueries({ queryKey: BOOKS_KEY})

            //2.snapshot the cache so we can roll back
            const previous = queryClient.getQueryData(BOOKS_KEY)

            //3. Edit the cache immediately (a new array never a mutation)
            queryClient.setQueryData(BOOKS_KEY, old =>
                old.map(book => (book.id === id ? {...book, ...changes} : book))
            )

            //4. Whatever we return becomes `context` in `onError`
            return {previous}

        },
        onError: (_error, _variable, context) => {
            queryClient.setQueryData(BOOKS_KEY, context.previous)

        },
        //success or failure , re-sync with the server's truth
        onSettled: () => queryClient.invalidateQueries({ queryKey: BOOKS_KEY}),
    })
}

//Delete (pessimistic)
export function useDeleteBook() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: deleteBook,
        onSuccess: () => {
            //Deliberately NOT returned, the caller navigates away right after the delete succeeds. If we waited for the refetch, the detail page would re-render without its book ("Book not found") before the redirection
            queryClient.invalidateQueries({queryKey: BOOKS_KEY})
        }
    })
}

//Notes Live in the book document, so refreshing ['book] refreshes them

export function useAddNote(bookId){
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: note => addNote(bookId, note),
        onSuccess: () => queryClient.invalidateQueries({queryKey: BOOKS_KEY})
    })
}
export function useDeleteNote(bookId){
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: noteId => deleteNote(bookId, noteId),
        onSuccess: () => queryClient.invalidateQueries({queryKey: BOOKS_KEY})
    })
}