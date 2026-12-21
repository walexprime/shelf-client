import { useEffect, useState } from "react";

export function useLocalStorage(Key, initialValue) {
    const [value, setValue] = useState(() => {
        try {
            const saved = localStorage.getItem(Key)
            if (saved !== null) return JSON.parse(saved)
        } catch {
            // Invalid or inaccessible storage: use the fallback.
        }

        // Like useState, the fallback may be a function that computes the value.
        return typeof initialValue === 'function' ? initialValue() : initialValue
    })

    useEffect(() => {
        try {
            localStorage.setItem(Key, JSON.stringify(value))
        } catch {
            // Storage is full or blocked; the app still works, but will not persist.
        }
    }, [Key, value])

    return [value, setValue]
}

