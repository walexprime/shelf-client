import { FaPlus } from "react-icons/fa";
import { LuPartyPopper } from "react-icons/lu";


function ProgressSelection({pagesRead, pages, onAddPages, onReset }) {
    const percent = pages > 0
    ? Math.round((pagesRead / pages) * 100)
    :0;
    const isDone = pages > 0 && pagesRead >= pages

    return (
        <div>
            <div className="mb-1 flex justify-between text-sm text-gray-600">
                <span>
                    {pagesRead} / {pages} pages
                </span>
                <span>{percent}%</span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-gray-200">
                <div
                    className="h-full rounded-full bg-indigo-500 transition-all duration-300"
                    style={{ width: `${percent}%` }}
                />
            </div>

            <div className="mt-3 flex gap-2">
                <button
                    type="button"
                    onClick={onAddPages}
                    disabled={isDone}
                    className="inline-flex items-center gap-1.5 rounded-md bg-indigo-600 px-3 py-1 text-sm text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-300 disabled:opacity-50"
                >
                    <FaPlus size={12} />
                     pages
                </button>
                <button
                    type="button"
                    onClick={onReset}
                    className="rounded-md border border-gray-300 px-3 py-1 text-sm text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                >

                    Reset
                </button>
            </div>

            {isDone && (
                <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-green-600">
                    <LuPartyPopper />
                    All pages read!
                </p>
            )}

        </div>
    );
}

export default ProgressSelection;
