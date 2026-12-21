import { FaBook, FaPlus, FaCheck }  from 'react-icons/fa'

function SearchResultCard({result, isOnShelf, isAdding, onAdd}) {
    const { title, author, year, pages, coverUrl } = result

    return (
        <li className='flex gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm'>
            {coverUrl ? (
                <img
                    src={coverUrl}
                    alt={`cover of ${title}`}
                    loading='lazy'
                    className='h-28 w-20 shrink-0 rounded-md bg-gray-100 object-cover'
                />
            ): (
                <div className='flex h-28 w-20 shrink-0 items-center justify-center rounded-md bg-gray-100 text-gray-400'>
                    <FaBook size={24}/>
                </div>
            )}

            <div className='flex min-w-0 flex-1 flex-col justify-between'>
                <div>
                    <h2 className='truncate font-semibold'>{title}</h2>
                    <p className='text-sm text-gray-600'>by {author}</p>
                    <p>
                        {year ?? 'year unknown'}
                        {pages && ` · ${pages} pages`}
                    </p>
                </div>

                <button 
                    type='button'
                    onClick={() => onAdd(result)}
                    disabled={isOnShelf || isAdding}
                    className='mt-2 inline-flex w-fit items-center gap-1.5 rounded-md bg-indigo-600 px-3 py-1 text-sm text-white
                    hover:bg-indigo-700 disabled:bg-gray-200 disabled:text-gray-500'
                
                >
                    {isOnShelf ? <FaCheck size={12}/>  : <FaPlus size={12}/>}
                    {isOnShelf ? 'on your shelf': isAdding ? 'Adding...' : 'Add to shelf'}
                </button>
            </div>
        </li>
    )
}
export default SearchResultCard