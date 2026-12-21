import { Link } from "react-router";
import { useBooks } from "../queries/books";

function HomePage() {
    const {data: books} = useBooks(); //Already in cahce , so there's no new request

    const finished = books.filter(b => b.status === 'finished').length;
    const reading = books.filter(b => b.status === 'reading');
    const wantToRead = books.filter(b => b.status === 'want to read').length;

    const stats = [
        {label:'Finished' , value: finished},
        {label:'Reading' , value: reading.length},
        {label:'WantToRead' , value: wantToRead}
    ]

    return (
        <div className="spac-y-8">
            <section>
                <h1 className="text-3xl font-bold">welcome back</h1>
                <p className="mt-1 text-gray-500 ">Here's where your reafing stands.</p>
            </section>

            <section className="grid gap-2 sm:grid-cols-3"> 
                {stats.map((stat) =>(
                    <div key={stat.label}  className="rounded-xl border border-gray-200 bg-white p-5 text-centr shadow-sm">
                        <p className="text-3xl font-bold text-indigo-600">{stat.value}</p>
                        <p className="text-sm text-gray-500">{stat.label}</p>
                    </div>
                ))}
            </section>

            <section>
                <h2 className="mb-3 text-lg font-semibold">Currently reading</h2>
                {reading.length === 0 ? (
                 <p className="text-gray-500">Noting in progress.{' '}
                 <Link to="/shelf" className="text-indigo-600 hover:underlne">
                    Pick something from the shelf
                 </Link>
                 </p>   
                ):(

                    <ul className="space-y-2">
                      {reading.map((book) => (
                        <li key={book.id} className="flex items-center justify-between rounded-lg border-gray-200 bg-white px-4 py-3">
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