import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTheme } from '../Themecontext'
import { useTranslation } from 'react-i18next'

export default function Register() {
  const { getIcon, toggleTheme } = useTheme()
  const [showPassword, setShowpassword]=useState('false')
  const [theme, usestate] = useState('light')
  const {t, i18n} = useTranslation()

  const togglePassword = () => {
    setShowpassword((prev) => !prev)
  }


  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirm_password: '',
  })
  const [error, setError] = useState('')
  
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!formData.username || !formData.email || !formData.password || !formData.confirm_password) {
      setError('Complete all, spaces that you have please')
      return
    }

    if (formData.password !== formData.confirm_password) {
      setError("Passwords don't match")
      return
    }

    navigate('/login')
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-neutral-50 px-4 py-12">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white border border-neutral-200 rounded-2xl p-8 shadow-sm"
      >
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 mb-6 text-center">
          {t('register.title')}
        </h1>
        {error && (
          <p className="mb-4 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-600">
            {error}
          </p>
        )}
        <div className="mb-4">
          <label htmlFor="username" className="block text-sm font-medium text-neutral-700 mb-1.5">
            {t('register.username')}
          </label>
          <input
            type="text"
            id="username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder={t('register.usernamePlaceholder')}
            className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 transition-colors"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-1.5">
            {t('register.email')}
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder={t('register.emailPlaceholder')}
            className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 transition-colors"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="password" className="block text-sm font-medium text-neutral-700 mb-1.5">
           {t('register.password')}
          </label>
          <div className="relative">
            <input
              type={showPassword ? 'password' : 'text'}
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder={t('register.passwordPlaceholder')}
              className="w-full rounded-lg border border-neutral-300 bg-white pl-3.5 pr-11 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 transition-colors"
            />
            <button
              id="show-password"
              type="button"
              onClick={togglePassword}
              aria-label="Toggle password visibility"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:opacity-70 transition-opacity cursor-pointer"
            >
              <img src={getIcon('search')} alt="toggle password" className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="mb-6">
          <label
            htmlFor="confirm-password"
            className="block text-sm font-medium text-neutral-700 mb-1.5"
          >
            {t('register.confirmPassword')}
          </label>
          <div className="relative">
            <input
              type={showPassword ? 'password' : 'text'}
              id="confirm-password"
              name="confirm_password"
              value={formData.confirm_password}
              onChange={handleChange}
              placeholder={t('register.confirmPasswordPlaceholder')}
              className="w-full rounded-lg border border-neutral-300 bg-white pl-3.5 pr-11 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 transition-colors"
            />
            <button
              id="show-confirm-password"
              type="button"
              onClick={togglePassword}
              aria-label="Toggle confirm password visibility"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:opacity-70 transition-opacity cursor-pointer"
            >
              <img src={getIcon('search')} alt="toggle confirm password" className="w-5 h-5" />
            </button>
          </div>
        </div>
        <button
          type="submit"
          className="w-full rounded-lg bg-neutral-900 py-2.5 text-sm font-semibold text-white hover:bg-neutral-800 active:bg-neutral-950 transition-colors cursor-pointer"
        >
           {t('register.submit')}
        </button>

        <div className="mt-5 flex flex-col items-center gap-2">
          <Link
            to="/login"
            className="text-sm text-neutral-600 hover:text-neutral-900 underline underline-offset-4 transition-colors"
          >
             {t('register.haveAccount')}
          </Link>
          <Link to="/" className="text-sm text-neutral-500 hover:text-neutral-900 transition-colors">
             {t('register.goHome')}
          </Link>
        </div>
      </form>
    </div>
  )
}
