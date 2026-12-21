import { useEffect, useState } from "react";

export function useDebounce(value, delay =400) {
    const [debonced, setDEbounced] = useState(value)

    useEffect(() => {
        const timer = setTimeout(() => setDEbounced(value), delay)
        return () => clearTimeout(timer) // typing again cancell the pending update
    }, [value, delay])
    return debonced
}