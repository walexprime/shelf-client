import {useState} from 'react'

const statusOption = ['want to read', 'reading', 'finnished']  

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
  const [isHovered, setIsHovered] = useState(false)

 
  

  function handleStatusChange(newStatus) {
    setStatus(newStatus)

    if (newStatus === 'finished') {
      setPageRead(pages)
    } else if (newStatus === 'want to read') {
      setPageRead(0)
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
    <article
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      >
      <h2>{title}</h2>
      <p>by {author}</p>
      <p>{genre}, {pages} pages</p>

      {isHovered && <p>You're hovering this card</p>}


        {/*status */}

      <p className={badgeStyle[status]}>Status: {status}</p>
      {statusOption.map(option => (
        <button key={option} onClick={() => handleStatusChange(option)}>
          {option[0].toUpperCase() + option.slice(1)}
        </button>
      ))}

      <p>Progress: {pageRead} / {pages} pages</p>
      <button onClick={handleAddPage}>+10 pages</button>
      <button onClick={handleReset}>Reset</button>

      {pageRead === pages && <p>Done!</p>}

      <p>Rating: {'★'.repeat(rating)}{'☆'.repeat(5 - rating)}</p>
      <button onClick={handleRate}>
        Add ★
      </button>

      {/* Details toggle */}
      <div>
        <button onClick={handleToggleDetails}>
        {showDetails ? 'Hide Details' : 'Show details'}
        </button>
        {showDetails && <p>{description}</p>}
      </div>
    </article>
  )
}

export default BookCard
