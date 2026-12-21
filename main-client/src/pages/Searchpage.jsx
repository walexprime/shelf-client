import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router'
import { useQuery, keepPreviousData } from '@tanstack/react-query'
import { FaSearch } from 'react-icons/fa'
import { searchBooks } from '../api/openLibrary'
import { getErrorMessage } from '../api/errors'
import { useBooks, useAddBook } from '../queries/books'
import { useDebounce } from '../hooks/useDebounce'
import SearchResultCard from '../components/SearchResultCard'

function SearchPage() {
  const { data: books } = useBooks()
  const addMutation = useAddBook()

  const [searchParams, setSearchParams] = useSearchParams()
  const [input, setInput] = useState(searchParams.get('q') ?? '')

  const trimmed = input.trim()
  const q = useDebounce(trimmed, 500) // the value that actually drives the search
  const isWaiting = trimmed !== q // user is still typing, or the timer is running
  const canSearch = q.length >= 2

  // Keep the URL in sync with the debounced query. replace avoids
  // creating a history entry for every pause. The guard prevents a loop
  useEffect(() => {
    if ((searchParams.get('q') ?? '') === q) return
    setSearchParams(q ? { q } : {}, { replace: true })
  }, [q, searchParams, setSearchParams])

  const {
    data: results = [],
    isLoading,
    isError,
    isSuccess,
    isPlaceholderData,
    error,
    refetch,
  } = useQuery({
    queryKey: ['search', q],
    queryFn: ({ signal }) => searchBooks(q, signal),
    enabled: canSearch,
    staleTime: 5 * 60_000,
    // Keep showing the previous results while the next ones load
    placeholderData: keepPreviousData,
  })

  function handleAdd(result) {
    addMutation.mutate({
      title: result.title,
      author: result.author,
      genre: 'Other',
      pages: result.pages ?? 300,
      description: '',
      status: 'want to read',
      pagesRead: 0,
      rating: 0,
      isFavorite: false,
      openLibraryKey: result.key,
      ...(result.coverUrl && {coverUrl: result.coverUrl})
    })
  }

  const isOnShelf = result =>
    books.some(book => book.openLibraryKey === result.key)

  const isAdding = result =>
    addMutation.isPending &&
    addMutation.variables?.openLibraryKey === result.key

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Search books</h1>

      <form
        role="search"
        onSubmit={e => e.preventDefault()} // Enter shouldn't reload the page
        className="relative mb-2"
      >
        <FaSearch
          className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
          size={14}
        />
        <input
          type="search"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Search by title or author..."
          className="w-full rounded-md border border-gray-300 py-2 pr-3 pl-9 text-sm focus:ring-2 focus:ring-indigo-300 focus:outline-none"
        />
      </form>

      <p className="mb-6 h-5 text-xs text-gray-400" aria-live="polite">
        {trimmed.length === 1
          ? 'Keep typing... at least 2 characters.'
          : isWaiting && trimmed.length >= 2
            ? 'Waiting for you to finish typing...'
            : ''}
      </p>

      {!canSearch && trimmed.length === 0 && (
        <p className="text-sm text-gray-500">
          Search the Open Library catalogue and add books to your shelf.
        </p>
      )}

      {canSearch && isLoading && (
        <ul className="grid gap-4 sm:grid-cols-2" aria-busy="true">
          {Array.from({ length: 6 }, (_, i) => (
            <li
              key={i}
              className="h-36 animate-pulse rounded-xl border border-gray-200 bg-gray-100"
            />
          ))}
        </ul>
      )}

      {canSearch && isError && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-6 text-center"
        >
          <p className="font-medium text-red-700">Search failed</p>
          <p className="mt-1 text-sm text-red-600">{getErrorMessage(error)}</p>
          <button
            onClick={() => refetch()}
            className="mt-3 rounded-md bg-red-600 px-4 py-1.5 text-sm text-white hover:bg-red-700"
          >
            Try again
          </button>
        </div>
      )}

      {canSearch && isSuccess && (
        <div
          className={`transition-opacity ${isPlaceholderData ? 'opacity-50' : ''}`}
        >
          <p className="mb-4 text-sm text-gray-500">
            {isPlaceholderData
              ? 'Updating results...'
              : `${results.length} results for "${q}"`}
          </p>

          {results.length === 0 ? (
            <p className="rounded-xl border border-dashed border-gray-300 p-10 text-center text-gray-500">
              No books found. Try a different search.
            </p>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2">
              {results.map(result => (
                <SearchResultCard
                  key={result.key}
                  result={result}
                  isOnShelf={isOnShelf(result)}
                  isAdding={isAdding(result)}
                  onAdd={handleAdd}
                />
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}

export default SearchPage