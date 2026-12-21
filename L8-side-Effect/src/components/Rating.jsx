import { FaRegStar, FaStar} from "react-icons/fa";

function Rating({rating, onRate, max =5}) {
    const stars = Array.from({length: max}, (_, i) => i + 1)


    return (
        <div className="flex items-center gap-3">
            <span 
            className="flex gap-0.35 text-lg text-yellow-500"
            aria-label={`Rating: ${rating} out of ${max}`}>
                {stars.map(n =>
                    n <= rating ? <FaStar key ={n}/> : <FaRegStar key={n}/>
                )}
            </span>
            <button
            type="button"
            onClick={onRate}
            className="rounded-md border border-gray-300 px-2 py-0.5 text-sm hover:bg-gray-100"
            >
                Rate
            </button>
        </div>
    )
}

export default  Rating;