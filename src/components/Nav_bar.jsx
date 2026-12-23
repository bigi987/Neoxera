import React, { useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'
import { useTheme } from '../Themecontext'

export default function Nav_bar() {
  const [theme,setTheme] = useState('light')
  const { getIcon, toggleTheme } = useTheme()

  const [lang, setLang] = useState('ru')

  const handleChangeLang = (event) => {
    setLang(event.target.value)
  }
  return (
    <header className="w-full bg-white border-b border-neutral-200 sticky top-0 z-50 transition-colors" id={theme}>
      <nav className="max-w-[1440px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center shrink-0">
          <img
            src={getIcon('logo')}
            alt="NEXORA"
            className="h-9 md:h-10 w-auto object-contain"
          />
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          <li>
            <Link
              to="/shop"
              className="text-sm font-semibold text-neutral-900 hover:text-neutral-500 transition-colors"
            >
              Shop
            </Link>
          </li>
          <li>
            <Link
              to="/audio"
              className="text-sm font-semibold text-neutral-900 hover:text-neutral-500 transition-colors"
            >
              Audio
            </Link>
          </li>
          <li>
            <Link
              to="/technology"
              className="text-sm font-semibold text-neutral-900 hover:text-neutral-500 transition-colors"
            >
              Technology
            </Link>
          </li>
          <li>
            <Link
              to="/fashion"
              className="text-sm font-semibold text-neutral-900 hover:text-neutral-500 transition-colors"
            >
              Fashion
            </Link>
          </li>
          <li>
            <Link
              to="/lifestyle"
              className="text-sm font-semibold text-neutral-900 hover:text-neutral-500 transition-colors"
            >
              Lifestyle
            </Link>
          </li>
        </ul>

        <div className="flex items-center gap-5 shrink-0">
          <select
            name="change-lang"
            id="change-lang"
            value={lang}
            onChange={handleChangeLang}
            className="text-xs font-medium text-neutral-700 bg-transparent border border-neutral-200 rounded-md px-2 py-1 cursor-pointer focus:outline-none focus:border-neutral-400 hover:border-neutral-400 transition-colors"
          >
            <option value="ru">RU</option>
            <option value="ro">RO</option>
            <option value="en">EN</option>
          </select>

          <div className="flex items-center gap-4">
            <Link
              to="/search"
              aria-label="Search"
              className="p-1 text-neutral-900 hover:opacity-60 transition-opacity"
            >
              <img src={getIcon('search')} alt="search-icon" className="w-5 h-5" />
            </Link>
            <Link
              to="/login"
              aria-label="Account"
              className="p-1 text-neutral-900 hover:opacity-60 transition-opacity"
            >
              <img src={getIcon('user')} alt="user-icon" className="w-5 h-5" />
            </Link>
            <Link
              to="/cart"
              aria-label="Cart"
              className="p-1 text-neutral-900 hover:opacity-60 transition-opacity"
            >
              <img src={getIcon('shopp')} alt="shopping-icon" className="w-5 h-5" />
            </Link>
            <button
              type="button"
              aria-label="Toggle theme"
              className="p-1 cursor-pointer hover:opacity-60 transition-opacity"
            >
              <img
                src={getIcon('themechanger')}
                alt="theme-icon"
                onClick={toggleTheme}
                className="w-5 h-5"
              />
            </button>
          </div>
        </div>
      </nav>
    </header>
  )
}
