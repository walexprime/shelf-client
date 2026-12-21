import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { useSearchParams } from "react-router";
import SearchResultCard from "../components/SearchResultCard";
import { useQuery } from "@tanstack/react-query";
import { useBooks, useAddBook } from "../queries/books";
import { getErrorMessage } from "../api/errors";
import { searchBooks } from "../api/openLibrary";

function SearchPage() {
  const { data: books } = useBooks();
  const addMutation = useAddBook();

  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get("q") ?? "";

  const [input, setInput] = useState(q);

  const {
    data: results = [],
    isLoading,
    isError,
    isSuccess,
    error,
    refetch,
  } = useQuery({
    queryKey: ["search", q],
    queryFn: ({ signal }) => searchBooks(q, signal),
    enabled: q !== "",
    staleTime: 5 * 60_000,
  });

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    setSearchParams({ q: trimmed });
  }

 async  function handleAdd(result) {
    addMutation.mutate({
      title: result.title,
      author: result.author,
      genre: "other",
      pages: result.pages ?? 300,
      description: "",
      status: "want to read",
      pagesRead: 0,
      rating: 0,
      isFavorite: false,
      openLibraryKey: result.key,
      coverUrl: result.coverUrl,
    });
  }

  const isOnShelf = (result) =>
    books.some((book) => book.openLibraryKey === result.key);

  const isAdding = (result) =>
    addMutation.isPending &&
    addMutation.variables?.openLibraryKey === result.key;

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Search Books</h1>
      <form onSubmit={handleSubmit} className="mb-6 flex gap-2">
        <div className="relative flex-1">
          <FaSearch
            className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
            size={14}
          />
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search by title or author..."
            className="w-full rounded-md border border-gray-300 py-2 pr-3 pl-9 text-sm focus:ring-2 focus:ring-indigo-300 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          Search
        </button>
      </form>

      {!q && (
        <p className="text-sm text-gray-500">
          {" "}
          Search the open Library catlogue and add books to your shelf.
        </p>
      )}

      {q && isLoading && (
        <ul className="grid gap-4 sm:grid-cols-2" aria-busy="true">
          {Array.from({ length: 6 }, (_, i) => (
            <li
              key={i}
              className="h-36 animate-pulse rounded-xl border border-gray-200 bg-gray-100"
            />
          ))}
        </ul>
      )}

      {q && isError && (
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

      {q && isSuccess && (
        <>
          <p className="mb-4 text-sm text-gray-500">
            {results.length} results for "{q}"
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
        </>
      )}
    </div>
  );
}

export default SearchPage;
