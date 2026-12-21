import { createContext, useContext, useEffect, useMemo } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

const ThemeContext = createContext(null)

function getSystemTheme() {
    //saved choice if there is one, otherwise the os prefrenxe
    return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useLocalStorage('shelf:theme', getSystemTheme)
    const isDark = theme === 'dark'
    // syncing with the outside world (the <html> tag )is still an effect
    useEffect(() => {
        document.documentElement.classList.toggle('dark', isDark)
    }, [isDark] )
    
    //memorize so consumer only re-render when the theme actually changes
    const value = useMemo(
        () => ({
            theme,
            isDark,
            toggleTheme: () => setTheme(pre => (pre === 'dark' ? 'light' : 'dark'))
        }),
        [theme, isDark, setTheme]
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