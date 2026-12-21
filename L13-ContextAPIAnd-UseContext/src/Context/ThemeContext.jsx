import { createContext, useContext, useEffect, useMemo, useState } from "react";

const ThemeContext = createContext(null)
const STORAGE_KEY = 'shelf:theme'

function getInitialTheme() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY)
        if (saved === 'light' || saved=== 'dark') return saved
        } catch {
            //storage block: fall through to the os preference
        }
        return window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
}

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState(getInitialTheme)
    //side effect: sync React state to the outside to the otside world (the <html> tag and storage)
    useEffect(() => {
        document.documentElement.classList.toggle('dark', theme === 'dark')
        try{
            localStorage.setItem(STORAGE_KEY, theme)
        }catch {
            // ignore
        }
    }, [theme])
    //memorize so consumer only re-render when the theme actually changes
    const value = useMemo(
        () => ({
            theme,
            isDark: theme === 'dark',
            toggleTheme: () => setTheme(pre => (pre === 'dark' ? 'light' : 'dark'))
        }),
        [theme]
    )
    
    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

//consumers use this instead of useContext (ThemeContext) directly
// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
    const context = useContext(ThemeContext)
    if (context === null) {
        throw new Error ('useTheme must be used inside <ThemeProvide>')
    }
    return context 
}