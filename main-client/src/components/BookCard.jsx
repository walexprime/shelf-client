import { useEffect, useState } from "react";
import { FaHeart, FaRegHeart, FaCircle, FaTrash } from "react-icons/fa";
import StatusSelector from "./StatusSelector";
import ProgressSelection from "./ProgressSection";
import Rating from "./Rating";
import { badgeStyles } from "../constants";
import { Link } from "react-router";
import { useBookActions } from "../hooks/useBookActions";

const BookCard = ({ book }) => {

  const {
    id,
    title,
    author,
    genre,
    pages,
    description,
    status,
    pagesRead,
    rating,
    isFavorite,
  } = book;

  const actions = useBookActions(book)

  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    if (!showDetails) return;

    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setShowDetails(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showDetails]);

  function handleDelete() {
    if (window.confirm(`Remove "${title}" from your shelf?`)) {
      actions.remove()
    }
  }

  return (
    <article className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="text-xl font-semibold">
            <Link to={`/books/${id}`} className="hover:text-indigo-600 hover:underline">
              {title}
            </Link>
          </h2>
          <p className="text-sm text-gray-600">by {author}</p>
          <p className="flex items-center gap-2 text-xs text-gray-400">
            {genre}
            <FaCircle size={4} />
            {pages} pages
          </p>
        </div>
        <button
          onClick={actions.toggleFavorite}
          aria-label="Toggle favorite"
          className="text-2xl text-rose-500 transition hover:scale-110"
        >
          {isFavorite ? <FaHeart /> : <FaRegHeart />}
        </button>
      </div>

      {/* status badge */}

      <span
        className={`w-fit rounded-full px-3 py-1 text-xs font-medium capitalize ${badgeStyles[status]}`}
      >
        {status}
      </span>

      {/* status Buttons: handler drilled BookCard -> StatusSelector -> StatusButton*/}
      <StatusSelector status={status} onChange={actions.changeStatus} />

      {/* Progress  */}
      <ProgressSelection
        pagesRead={pagesRead}
        pages={pages}
        onAddPages={actions.addPages}
        onReset={actions.reset}
      />

      {/* Rating */}
      <Rating rating={rating} onRate={actions.rate} />

      {/* Details */}
      <div className="flex items-start justify-between border-t border-gray-100 pt-3">
        <div>
          <button
            onClick={() => setShowDetails((prev) => !prev)}
            className="text-sm font-medium text-indigo-600 hover:underline"
          >
            {showDetails ? "Hide details" : "Show details"}
          </button>
          {showDetails && (
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              {description}
            </p>
          )}
        </div>

        <button
          onClick={handleDelete}
          aria-label={`Delete ${title}`}
          className="p-1 text-gray-400 transition hover:text-red-600"
        >
          <FaTrash size={14} />
        </button>
      </div>
    </article>
  );
};

export default BookCard;