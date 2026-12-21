function StatusButton({option, isActive, onSelect}) {
    return (
        <button
        type="button"
        aria-pressed={isActive}
        onClick={() => onSelect(option)}
        className={`rounded-md border px-3 py-1 text-sm capitalize transition
            ${isActive
            ? "border-indigo-600 bg-indigo-600 text-white"
            : "border-gray-300 bg-white text-gray-700 hover:bg-gray-100"
            }`}
        >
            {option}
        </button>
    )
}

export default StatusButton