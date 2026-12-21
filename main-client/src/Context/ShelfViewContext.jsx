/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useMemo } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
useLocalStorage

export const ShelfViewContext = createContext(null);

export function ShelfViewProvider({ children }) {
    const [filter, setFilter] = useLocalStorage('shelf:filter', 'all')
    const [query, setQuery] = useLocalStorage('shelf:query', '');
    const [sortBy, setSortBy] = useLocalStorage('shelf:sort','newest');

    const value = useMemo(
        () => ({
            filter,
            setFilter,
            query,
            setQuery,
            sortBy,
            setSortBy,
            clearFilters: () => {
                setFilter('all');
                setQuery('');
            },
        }),
        [filter, query, sortBy, setFilter, setQuery, setSortBy],
    );

    return (
        <ShelfViewContext.Provider value={value}>
            {children}
        </ShelfViewContext.Provider>
    );
}

export function useShelfView() {
    const context = useContext(ShelfViewContext);
    if (context === null) {
        throw new Error('useShelfView must be used inside <ShelfViewProvider>');
    }
    return context;
}