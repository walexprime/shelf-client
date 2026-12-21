import { FaArrowLeft, FaTrash,FaPen } from "react-icons/fa";
import { Link, useNavigate, useParams } from "react-router";
import StatusSelector from "../components/StatusSelector";
import Rating from "../components/Rating";
import { badgeStyles } from "../constant";
import ProgressSelection from "../components/ProgressSelection";
import { useBook, useUpdateBook , useDeleteBook} from "../queries/books";
useBook

function BookDetailPage() {
  const { id } = useParams();
  const { data: books } = useBook(id);
  const navigate = useNavigate();
  const updateMutation = useUpdateBook()
  const deleteMutation= useDeleteBook()

  function onUpdate(boookId, charges) {
    updateMutation.mutate({ id: boookId, charges })
  }



  if (!books) {
    return (
      <div className="text-center">
        <h1 className="text-2xl font-bold">Book not found</h1>
        <p className="mt-2 text-gray-500">It may have been removed from your shelf.</p>
        <Link to="/shelf" className="mt-4 inline-block text-indigo-600 hover:underline">
          Back to shelf
        </Link>
      </div>
    );
  }

  const { title, author, genre, pages, description, status, pagesRead, rating } = books;

  function handleStatusChange(newStatus) {
    if (newStatus === "finished") {
      onUpdate(books.id, { status: newStatus, pagesRead: pages });
    } else if (newStatus === "want to read") {
      onUpdate(books.id, { status: newStatus, pagesRead: 0 });
    } else {
      onUpdate(books.id, { status: newStatus });
    }
  }

  function handleAddPages() {
    const next = Math.min(pagesRead + 10, pages);
    const nextStatus =
      next === pages
        ? "finished"
        : status === "want to read"
          ? "reading"
          : status;

    onUpdate(books.id, { pagesRead: next, status: nextStatus });
  }

  function handleReset() {
    onUpdate(books.id, { pagesRead: 0, status: "want to read", rating: 0 });
  }

 async function handleDelete() {
    if (!window.confirm(`Remove ${title} your shelf`)) return
    try {
      await deleteMutation.mutateAsync(books.id)
      navigate('/shelf')
    } catch  {
      // the banner reports it
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        to="/shelf"
        className="mb-4 inline-flex items-center gap-2 text-sm text-indigo-600 hover:underline"
      >
        <FaArrowLeft size={12} />
        Back to shelf
      </Link>

      <article className="space-y-5 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <header>
          <h1 className="text-3xl font-bold">{title}</h1>
          <p className="text-gray-600">by {author}</p>
          <p className="text-sm text-gray-400">
            {genre} - {pages} pages
          </p>
        </header>

        <span
          className={`inline-flex rounded-full px-3 py-1 text-sm font-medium capitalize ${badgeStyles[status]}`}
        >
          {status}
        </span>

        <p className="leading-relaxed text-gray-700">
          {description || "No description added"}
        </p>

        <StatusSelector status={status} onChange={handleStatusChange}/>

        <ProgressSelection
          pagesRead={pagesRead}
          pages={pages}
          status={status}
          onStatusChange={handleStatusChange}
          onAddPages={handleAddPages}
          onReset={handleReset}
        />

        <Rating
          rating={rating}
          onRate={() => onUpdate(books.id, { rating: (rating + 1) % 6 })}
        />

        <div className="flex items-center gap-5">

           <Link
          to={`/books/${books.id}/edit`}
          className="inline-flex items-center gap-2 text-sm text-indigo-600 hover:underline"
        >
          <FaPen size={12} />
          Edit
        </Link>

           <button
          onClick={handleDelete}
          className="inline-flex items-center gap-2 text-sm text-red-600 hover:underline"
        >
          <FaTrash size={12} />
          Delete book
        </button>
        </div>
       
      </article>
    </div>
  );
}

export default BookDetailPage;
