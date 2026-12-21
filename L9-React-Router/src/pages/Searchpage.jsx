import { useSearchParams } from "react-router";

function SearchPage() {
   const [searchParams, setSearchParams] = useSearchParams()
  const q = searchParams.get('q') ?? ""

   function handleChange(e) {
    const value = e.target.value
    //writing to the url ; an empty value removes the param
    setSearchParams(value ? {q: value} : {})
   }

   return (
    <div>
      <h1 className="mb-4 text-2xl font-bold"> search Book</h1>

      <input
        type="text"
        value={q}
        onChange={handleChange}
        placeholder="Search by title or author..."
        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-300 focus:outline-none"
      />
      <p className="mt-4 text-sm text-gray-500">
        {q
          ? `you searched for "${q}". resulte arrive in brick 11.`
          :  `Type something to search.`
        }
      </p>
    </div>
   )
}

export default SearchPage;