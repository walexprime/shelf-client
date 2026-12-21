import {useState} from 'react'
import {
    FaHeart,
    FaRegHeart,
    FaStar,
    FaRegStar,
    FaCircle,
    FaPlus,  

    FaUndo
} from "react-icons/fa"
import { LuPartyPopper } from "react-icons/lu"

const statusOption = ['want to read', 'reading', 'finished']

const badgeStyle  = {
  'want to read': 'bg-amber-100 text-amber-800',
  reading: 'bg-blue-100 text-green-800',
  finished : 'bg-green-100 text-green-800'
}


const BookCard = () => {
  const title = 'Dune'
  const author = 'Frank Herbert'
  const genre = 'Sci-fi'
  const pages = 412
  const description = 'A science-fiction novel set on the desert planet Arrakis.'

  const [status, setStatus] = useState('want to read')
  const [pageRead, setPageRead] = useState(0)
  const [rating, setRating] = useState(0)
  const [showDetails, setShowDetails] = useState(false)
  const [isFavorite, setIsFavorite] = useState(false)

  const percent = Math.round((pageRead / pages) * 100)

  function handleStatusChange(newStatus) {
    setStatus(newStatus)

    if (newStatus === 'finished') {
      setPageRead(pages)
    } else if (newStatus === 'want to read') {
      setPageRead(0)
    } else if (newStatus === 'reading' && pageRead === 0) {
      setPageRead(1)
    }
  }

  function handleAddPage() {
    const nextPage = Math.min(pageRead + 10, pages)
    setPageRead(nextPage)

    if (nextPage === pages) {
      setStatus('finished')
    } else if (status === 'want to read') {
      setStatus('reading')
    }
  }

  function handleReset() {
    setPageRead(0)
    setStatus('want to read')
    setRating(0)
  }

  function handleRate(){
    setRating(prev => Math.min(prev + 1, 5))
  }

  function handleToggleDetails(){
    setShowDetails(prev => !prev)
  }

  return (
    <article className='flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md' >
     <div className='flex items-start justify-between  gap-2' >
      <div>
      <h2 className='text-xl font-semibold'>{title}</h2>
      <p className='text-sm text-gray-600'>by {author}</p>
      <p className='text-xs text-gray-400'>{genre}, {pages} pages</p>
      {genre} 
          <FaCircle size={4}/>
      {pages} pages
      </div>

      <button onClick={() => setIsFavorite(prev => !prev)} aria-label="Toggle favorite" className='text-2xl text-rose-500 transition hover:scale-110'>
        {isFavorite ? <FaHeart/> : <FaRegHeart/> }
      </button>
     </div>

     


        {/*status badge */}

        <span className={`w-fit rounded-full px-3 py-1 text-xs font-medium capitalize ${badgeStyle[status]}`}>
          {status}
        </span>
      
    <div className='flex flex-wrap gap-2'>
        {statusOption.map(option => (
          <button 
          key={option}
          onClick={() => handleStatusChange(option)}
          className={`rounded-md border px-3 py-1 text-sm capitalize transition ${status === option
            ? 'border-indigo-600 bg-indigo-600 text-white'
            : "border-gray-300 bg-white text-gray-700 hover:bg-gray-100"
          }`}
          >
            {option}
          </button>
        ))}
    </div>
        {/* {progress} */}
      <div>
        <div className='mb-1 flex justify-between text-sm text-gray-600'>
          <span>{pageRead} / {pages} pages</span>
          <span>{percent}</span>
        </div>

        <div className='h-2 overflow-hidden rounded-full bg-gray-200'>
           <div className='h-full rounded-full bg-indigo-500 transition-all duration-300'
           style={{width: `${percent}%`}}
           >


          </div>
            </div>
            <div className='mt-3 flex gap-2'>
            <button 
            onClick={handleAddPage}
            disabled={pageRead === pages}
            className='inline-flex items-center gap-1.5 rounded-md bg-indigo-600 px-3 py-1 text-sm text-white hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-300
            focus:outline-none disabled:cursor-not-allowed disabled: opacity'
            >
              <FaPlus size={12}/>10 pages
            </button>

            <button
            onClick={handleReset}
            className='inline-flex items-center gap-1.5 rounded-md border border-gray-300 px-3 py-1 text-sm text-gray-700 hover:bg-gray-300'>
              <FaUndo size={12}/>
              Reset
            </button>
      </div>
          {pageRead ===  pages && (
            <p className='mt-2 flex item-center gap-1.5 tetx-sm font-medium text-green-600'>
              <LuPartyPopper/>
              Done!</p>
          )}
      </div>

      {/* Rating */}

          <div className='flex items-center gap-3'>
            <span className='flex gap-0.5 text-lg text-yellow-500' aria-lable={`Rating: ${rating} 1 out of 5`}>
            {[1,2,3,4,5].map (n =>
              n <= rating ? <FaStar key={n}/> : <FaRegStar key={n}/> 
              )}
            </span>
            <button 
            onClick={handleRate}
            className='rounded-md borde border-gray-300 px-2 py-0.5 text-sm hover:ng-grey-100'
            >
              Rate
            </button>
          </div>
     

      {/* Details toggle */}
      <div className='border-t border-gray-100 pt-3'>
        <button 
        onClick={handleToggleDetails}
        className='text-sm font-medium text-indigo-600 hover:underline'
        >

        {showDetails ? 'Hide Details' : 'Show details'}
        </button>
        {showDetails &&
         <p className='mt-2 text-sm leading-relaxed text-gray-600'>
          {description}
         </p>}
      </div>
    </article>
  )
}

export default BookCard ;
