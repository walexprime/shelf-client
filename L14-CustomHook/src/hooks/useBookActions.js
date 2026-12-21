import { useUpdateBook, useDeleteBook } from '../queries/books'

export function useBookActions(book) {
    const updateMutation = useUpdateBook()
    const deleteMutation = useDeleteBook()

    const {id, pages, pagesRead, status, rating, isFavorite } = book 

    function update(changes) {
         updateMutation.mutate({ id, changes })
    }

    return {
        changesStatus(newStatus) {
            if (newStatus === 'finished') update({ status: newStatus, pagesRead: pages })
                else if (newStatus === 'want to read ') update({ status: newStatus, pagesRead:0 })
            else update ({ status: newStatus})
        },

        addPages() {
            const next = Math.min(pagesRead + 10, pages)
            const nextStatus = 
            next === pages ? 'finished' : status === 'want to read' ? 'reading' : status
            update({ pagesRead: next, status: nextStatus })
        },

        reset() {
            update ({ pagesRead: 0, status: 'want  to read', rating: 0 })
        },
        rate() {
            update({ rating: (rating + 1) % 6})
        } ,
        toggleFavorite() {
            update({ isFavorite: !isFavorite})
        },
        remove(options) {
            deleteMutation.mutate(id, options)
        }
    }
} 