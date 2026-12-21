import { FaSearch } from "react-icons/fa"; 
import { statusOptions } from "../constants";

const filters = ['all', ...statusOptions];

const sortOption = {
    newest: 'Newest first',
    title: 'Title (A-Z)',
    rating: 'Highest rated',
    pages: 'Most pages',
};

function FilterBar({
     filter, 
     onFilterChange,
     query,
     onQueryChange, 
     sortBy, 
     onSortChange,
     counts,
     }) {
        return (
            <div className="mb-6 flex flex-col gap-4">
                {/* status tabs, rendered from an array */}
                <div className="flex flex-wrap gap-2">
                    {filters.map(f => (
                        <button 
                        key={f}
                        onClick={() => onFilterChange(f)}
                        className={`rounded-full border px-4 py-1.5 text-sm capitalize transition ${filter === f
                            ? `border-indigo-600 bg-indigo-600 text-white `
                            : `border-gray-300 bg-white text-gray-700 hover:bg-gray-100`
                        }`}
                        >
                            {f} ({counts[f] ?? 0})
                        </button>
                    ))}

                </div>

               <div className="flex flex-col gap-3 sm:flex-row">
                {/* search */}
                <div className="relative flex-1">
                    <FaSearch className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" 
                    size={14}/>

                    <input
                        type="text"
                        value={query}
                        onChange={e => onQueryChange(e.target.value)}
                        placeholder="Search by title or author..."
                        className="w-full rounded-md border border-gray-300 py-2 pr-3 pl-9 text-sm focus:ring-2 focus:ring-indigo-300 focus:outline-none"
                    />
                </div>

                {/* sort */}
                <select
                    value={sortBy}
                    onChange={e=> onSortChange(e.target.value)}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-300 focus:outline-none"
                >
                    {Object.entries(sortOption).map(([value, label]) => (
                        <option key={value} value={value}>
                            {label}
                        </option>
                    ))}
                </select>
               </div>
            </div>
        )
     }

     export default FilterBar;