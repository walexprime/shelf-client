import { Link, useNavigate } from "react-router";
import { useBooks } from "../queries/books";
import { useShelfView } from "../Context/ShelfViewContext";

function HomePage() {
    const {data: books} = useBooks() //Already in cache, so there's no new request
    const { setFilter } = useShelfView()
    const navigate = useNavigate()

    const finished = books.filter(b => b.status === 'finished').length;
    const reading = books.filter(b => b.status === 'reading');
    const wantToRead = books.filter(b => b.status === 'want to read').length;

    const stats = [
        {label: 'Finished', value: finished, filter: 'finished'},
        {label: 'Reading', value: reading.length, filter: 'reading'},
        {label: 'Want to read', value: wantToRead, filter: 'want to read'},
    ]

    function openShelf(filter) {
        setFilter(filter)
        navigate('/shelf')
    }

    return (
        <div className="space-y-8">
            <section>
                <h1 className="text-3xl font-bold">Welcome back</h1>
                <p className="mt-1 text-gray-500">Here's where your reading stands.</p>
            </section>

            <section className="grid gap-4 sm:grid-cols-3">
                {stats.map((stat) => (
                    <button key={stat.label} onClick={() => openShelf(stat.filter)} className="rounded-xl border border-gray-200 bg-white p-5 text-center shadow-sm">
                        <p className="text-3xl font-bold text-indigo-600">{stat.value}</p>
                        <p className="text-sm text-gray-500">{stat.label}</p>
                    </button>
                ))}
            </section>

            <section>
                <h2 className="mb-3 text-lg font-semibold">Currently reading</h2>
                {reading.length === 0 ? (
                    <p className="text-gray-500">
                        Nothing in progress.{' '}
                        <Link to="/shelf" className="text-indigo-600 hover:underline">
                            Pick something from the shelf
                        </Link>
                        .
                    </p>
                ) : (
                    <ul className="space-y-2">
                        {reading.map((book) => (
                            <li key={book.id} className="flex items-center justify-between rounded-lg border border-gray-200 bg-white px-4 py-3">
                                <Link to={`/books/${book.id}`} className="font-medium text-indigo-600 hover:underline">
                                    {book.title}
                                </Link>
                                <span className="text-sm text-gray-500">
                                    {Math.round((book.pagesRead / book.pages) * 100)}%
                                </span>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </div>
    )
}

export default HomePage;