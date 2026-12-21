/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useMemo, useState } from "react";

export const ShelfViewContext = createContext(null);

export function ShelfViewProvider({ children }) {
    const [filter, setFilter] = useState('all');
    const [query, setQuery] = useState('');
    const [sortBy, setSortBy] = useState('newest');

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
        [filter, query, sortBy],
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