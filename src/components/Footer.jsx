import React from 'react'
import { Link } from 'react-router-dom'

const shopLinks = [
  { label: 'Shop all', to: '/shop' },
  { label: 'Audio', to: '/audio' },
  { label: 'New arrivals', to: '/shop' },
]

const helpLinks = [
  { label: 'Your account', to: '/login' },
  { label: 'Order history', to: '/orders' },
  { label: 'Your bag', to: '/cart' },
]

const followLinks = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'Pinterest', href: 'https://pinterest.com' },
]

export default function Footer() {
  return (
    <footer className="w-full bg-[#111210] text-[#f2f1ed] border-t border-[#262822]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 pt-14 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_auto] gap-10 lg:gap-16 items-start">
          <div className="space-y-3">
            <Link
              to="/"
              className="inline-block text-2xl md:text-3xl font-extrabold tracking-tight text-white hover:opacity-85 transition-opacity"
            >
              NEXORA
            </Link>
            <p className="text-sm text-[#8e9089] leading-relaxed">
              Objects for better living.
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b9df5c] mb-4">
              Shop
            </h3>
            <ul className="space-y-2.5">
              {shopLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm text-[#e8e7e3] hover:text-[#b9df5c] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b9df5c] mb-4">
              Help
            </h3>
            <ul className="space-y-2.5">
              {helpLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm text-[#e8e7e3] hover:text-[#b9df5c] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:min-w-[140px]">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b9df5c] mb-4">
              Follow
            </h3>
            <ul className="space-y-2.5">
              {followLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-sm text-[#e8e7e3] hover:text-[#b9df5c] transition-colors"
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className="text-xs text-[#9c9e97] group-hover:text-[#b9df5c] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    >
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-[#262822]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#c7c6c0]">
          <p>© 2026 NEXORA</p>
        </div>
      </div>
    </footer>
  )
}
