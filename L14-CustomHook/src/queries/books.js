import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createBook, deleteBook, getBooks, updateBook } from "../api/booksApi"

const BOOKS_KEY = ['books']

//READ: the list. An number of component can call this, but only one request is made.
export function useBooks(options = {}) {
    return useQuery ({
        queryKey: BOOKS_KEY,
        queryFn:({ signal }) => getBooks(signal),
        ...options,
    })
}

//READ (one) : same cahce entry, narroed down with `select`,
//Return undefined if no book has id
export function useBook(id) {
    return useBooks({
        select: books => books.find(book => book.id === Number (id)),
    })
}

//CREATE (pesssimistic): waith for the serer, then refecth the list
export function useAddBook() {
    const queryClient = useQueryClient() 

    return useMutation({
        mutationFn: createBook,
        //Returing the promise keeps  the mutation "pending" until the list is fresh, so callers see the new book by the time the mutation finnished
        onSuccess: () => queryClient.invalidateQueries({ queryKey: BOOKS_KEY}),
    })
}

// UPDATE (optimistic): edit the cache nw, roll back on failure
export function useUpdateBook() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ id, changes}) => updateBook(id, changes),

        onMutate: async ({ id, changes }) => {
            //1. stop any in-flight refecth from overwriting our optimistic edit
            await  queryClient.cancelQueries({ queryKey: BOOKS_KEY})

            //2.snapshot the cahce so we can roll back
            const previous = queryClient.getQueryData(BOOKS_KEY)

            //3. Edit the cache immediately (a new array never a mutation)
            queryClient.setQueryData(BOOKS_KEY, old =>
                old.map(book => (book.id === id ? {...book, ...changes} : book))
            )

            //4. Whatever we return becomes `context in on Error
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
            //Deliberately NOT retuned, the caller navigate away right after the delete  succeds. if we watied for the refetch,the detail page would re-render without its book ("Book not found") before the redirection
            queryClient.invalidateQueries({queryKey: BOOKS_KEY})
        }
    })
}