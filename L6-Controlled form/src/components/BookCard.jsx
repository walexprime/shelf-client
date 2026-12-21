import { useState } from 'react'
import { FaHeart, FaRegHeart } from 'react-icons/fa'
import StatusSelector from './StatusSelector';
import Rating from './Rating';
import { badgeStyles } from '../constant';
import ProgressSelection from './ProgressSelection';

const BookCard = ( {book} ) => {
  const {title,author,genre,pages,description} = book
  const initialStatus =book.status ?? 'want to read'

  const [status, setStatus] = useState(initialStatus)
  const [pagesRead, setPagesRead] = useState(initialStatus === 'finished' ? pages : 0)
  const [rating, setRating] = useState(0)
  const [showDetails, setShowDetails] = useState(false)
  const [isFavorite, setIsFavorite] = useState(book.isFavorite ?? false)

  function handleStatusChange(newStatus) {
    setStatus(newStatus)

    if (newStatus === 'finished') {
      setPagesRead(pages)
    } else if (newStatus === 'want to read') {
      setPagesRead(0)
    } else if (newStatus === 'reading' && pagesRead === 0) {
      setPagesRead(1)
    }
  }

  function handleAddPages() {
    const nextPage = Math.min(pagesRead + 10, pages)
    setPagesRead(nextPage)

    if (nextPage === pages) {
      setStatus('finished')
    } else if (status === 'want to read') {
      setStatus('reading')
    }
  }

  function handleReset() {
    setPagesRead(0)
    setStatus('want to read')
    setRating(0)
  }

  function handleRate() {
    setRating(prev => (prev + 1) % 6)
  }

 

  return (
    <article className='flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md' >
     <div className='flex items-start justify-between  gap-2' >
      <div>
      <h2 className='text-xl font-semibold'>{title}</h2>
      <p className='text-sm text-gray-600'>by {author}</p>
      <p className='text-xs text-gray-400'>{genre}, {pages} pages</p>
      </div>

      <button type="button" onClick={() => setIsFavorite(prev => !prev)} aria-label="Toggle favorite" aria-pressed={isFavorite} className='text-2xl text-rose-500 transition hover:scale-110'>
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
      <div className="border-t border-gray-100 pt-3">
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
    </article>
  )
}

export default BookCard ;
