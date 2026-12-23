import { createContext, useContext, useEffect, useState } from 'react'
import { themedIcons } from './assets/assets'

const ThemeContext = createContext()

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  const getIcon = (name) => themedIcons[name]?.[theme]

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, getIcon }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)