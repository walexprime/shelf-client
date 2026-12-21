function FormField({ label, htmlFor, error, children}) {
    return(
        <div className="flex flex-col gap-2">
            <label htmlFor={htmlFor} className="text-sm font-medium text-gray-700">{label}                
            </label>
            {children}
            {error && <p className="text-sm text-red-600">{error}</p>}
        </div>
    )
}

export default FormField