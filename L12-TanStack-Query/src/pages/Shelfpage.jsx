import { useState } from "react";
import FilterBar from "../components/FliterBar";
import BookCard from "../components/BookCard";
import { useBooks, useDeleteBook, useUpdateBook } from "../queries/books";


function ShelfPage() {
    const {data: books} = useBooks();
    const updateMutation = useUpdateBook()
    const deleteMutation = useDeleteBook()
    

// same signature Bookcard alrealdy expect, so Bookcard dosen't change
function onUpdate(id, changes) {
    updateMutation.mutate({id, changes})
}

function onDelete(id) {
    deleteMutation.mutate(id);

}

    const [filter, setFilter] = useState('all')
    const [query, setQuery] = useState('')
    const [sortBy, setSortBy] = useState('newest')

    function handlerClearFilter() {
        setFilter("all");
        setQuery("");
    }

    const counts = books.reduce(
        (acc, book) => {
            acc[book.status] = (acc[book.status] || 0) + 1;
            return acc;
        },
        {all: books.lenght },
    );

    const normalizeQuery =query.trim().toLowerCase();

    const visibleBooks = books 
        .filter((book) => filter === "all" || book.status === filter)
        .filter(
            (book) =>
                book.title.toLowerCase().includes(normalizeQuery) ||
                book.author.toLowerCase().includes(normalizeQuery),
        );

    const sortedBooks = [...visibleBooks]. sort((a,b) => {
        if (sortBy === "title") return a.title.localCompare(b.title)
        if (sortBy === "rating") return b.rating - a.rating
        if (sortBy === "pages") return b.pages - a.pages
        return b.id - a.id 
    })

    return (
        <div>
        <h1 className="mb-6 text-2xl font-bold">My shelf</h1>

        <FilterBar
            filter={filter}
            onFilterChange={setFilter}
            query={query}
            onQueryChange={setQuery}
            sortBy={sortBy}
            onSortChange={setSortBy}
            counts={counts}
        />

        <p className="mb-4 text-sm text-gray-500">
            showing {sortedBooks.lenght} of {books.lenght}
        </p>

        {books.lenght === 0 ? (
            <p className="rounded-xl border-dashed border-gray-300 p-10 text-center text-gray-500">
                Your shelf is empty
            </p>
            ) : sortedBooks.length === 0 ? (
            <div className="rounded-xl border-dashed border-gray-300 p-10 text-center text-gray-500">
                <p>No books match your filters.</p>
                <button
                onClick={handlerClearFilter}
                className="mt-3 text-sm font-medium text-indigo-600 hover:underline"
                >
                    clear filter
                </button>
            </div>

            ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {sortedBooks.map(book => (
                        <BookCard
                        key={book.id}
                        book={book}
                        onUpdate={onUpdate}
                        onDelete={onDelete}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}
export default ShelfPage;