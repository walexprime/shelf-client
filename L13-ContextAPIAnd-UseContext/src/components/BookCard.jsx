import { useEffect, useState } from 'react'
import { 
  FaHeart, 
  FaRegHeart,
  //FaCircle,
  FaTrash 
} from 'react-icons/fa'
import StatusSelector from './StatusSelector';
import Rating from './Rating';
import { badgeStyles } from '../constant';
import ProgressSelection from './ProgressSelection';
import { Link } from 'react-router';
import { useDeleteBook, useUpdateBook } from '../queries/books';
useUpdateBook
useDeleteBook


const BookCard = ( {book } ) => {
  const updateMutation = useUpdateBook()
  const deleteMutation = useDeleteBook()

  function onUpdate(bookId, changes) {
    updateMutation.mutate ({id: bookId, changes})
  }

  function onDelete(bookId) {
    deleteMutation.mutate(bookId)
  }

  const {id, title, author, genre, pages, description, status, pagesRead, rating, isFavorite} = book
 

  const [showDetails, setShowDetails] = useState(false)

  useEffect(() => {
    if (!showDetails) return

    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setShowDetails(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [showDetails])


  function handleStatusChange(newStatus) {
    if(newStatus === 'finished'){
      onUpdate(id, {status: newStatus, pagesRead: pages})
    }else if (newStatus === 'want to read'){
      onUpdate(id, {status: newStatus, pagesRead: 0})
    }else {
      onUpdate(id, {status: newStatus})
    }
  }

  function handleAddPages() {
    const next = Math.min(pagesRead + 10, pages)
    const nextStatus = 
    next === pages 
      ? "finished"
      : status === "want to read"
      ? "reading"
      : status;

      onUpdate(id, {pagesRead: next, status: nextStatus})
  }

  function handleReset() {
    onUpdate(id, {pagesRead: 0, status: "want to read", rating: 0})
  }

  function handleRate() {
    onUpdate(id, {rating: (rating + 1)  % 6})
  }

  function handleToggleFavorite() {
    onUpdate (id, {isFavorite: !isFavorite})
  }

  function handleDelete() {
    if (window.confirm (`Remove "${title}" from our shelf`)){
      onDelete(id);
    }
  }

 

  return (
    <article className='flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md' >
     <div className='flex items-start justify-between  gap-2' >
      <div>
      <h2 className='text-xl font-semibold'>
        <Link to={`/books/${id}`} className='hover:text-indigo-600 hover:underline'>
          {title}
        </Link>
      </h2>
      <p className='text-sm text-gray-600'>by {author}</p>
      <p className='text-xs text-gray-400'>{genre}, {pages} pages</p>
      </div>

      <button type="button" 
      onClick={handleToggleFavorite}
       aria-label="Toggle favorite" aria-pressed={isFavorite} 
       className='text-2xl text-rose-500 transition hover:scale-110'>
        {isFavorite ? <FaHeart/> : <FaRegHeart/> }
      </button>
     </div>

     


        {/*status badge */}

        <span className={`w-fit rounded-full px-3 py-1 text-xs font-medium capitalize ${badgeStyles[status]}`}>
          {status}
        </span>
      {/* status Buttons: handler drilled bookCard  -> statusselsector -> status Button */}
      <StatusSelector status={status} onChange={handleStatusChange}/>

        {/* {progress} */}
      <ProgressSelection
      pagesRead={pagesRead}
      pages={pages}
      onAddPages={handleAddPages}
      onReset={handleReset}
      />

      {/* Rating */}
       <Rating
       rating={rating}
       onRate={handleRate}

       />
      
     

      {/* Details  */}
      <div className='flex items-start justify-betwwen border-t border-gray-100 pt-3'>
        <div>
        <button
        onClick={() => setShowDetails(prev => !prev)}
        className='text-sm font-medium text-indigo-600 hover:underline'
        >
        {showDetails ? 'Hide details' : 'Show details'}
        </button>
        {showDetails && (
          <p className='mt-2 text-sm leading-relaxed text-gray-600'>
            {description}
          </p>
        )}
      </div>

      <button
        onClick={handleDelete}
        aria-label={`Delete ${title}`}
        className='p-1 text-gray-400 transition hover:text-red-600'
      >
        <FaTrash size={14}/>
      </button>
      </div>
    </article>
  )
}

export default BookCard ;
