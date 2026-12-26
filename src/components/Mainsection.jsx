import React from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'

export default function Mainsection() {
  return (
    <section className="w-full max-w-[1400px] mx-auto px-4 md:px-6 py-6">
      <div className="group grid grid-cols-1 md:grid-cols-[0.88fr_1.32fr] min-h-[360px] lg:min-h-[420px] rounded-[18px] overflow-hidden">
        {/* Left dark content panel */}
        <div className="bg-[#1e1f1c] flex flex-col justify-center items-start px-7 py-10 sm:px-10 lg:px-14">
          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold text-white leading-[0.98] tracking-[-0.03em]">
            Better feels
            <br />
            different.
          </h1>
          <p className="mt-5 text-sm sm:text-base text-neutral-300 leading-relaxed max-w-[360px]">
            Considered tech, utility wear, and objects that make the everyday feel anything but.
          </p>
          <Link
            to="/shop"
            className="mt-7 inline-flex items-center gap-3 bg-[#c8f558] hover:bg-[#b8e648] active:bg-[#a9d83d] text-[#111210] text-sm font-semibold px-6 py-3 rounded-[8px] transition-colors"
          >
            <span>Start shopping now</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M3 8H13M13 8L9 4M13 8L9 12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>

        {/* Right hero image panel */}
        <div className="relative min-h-[320px] md:min-h-full bg-[#2a2926] overflow-hidden">
          <img
            src={assets.hero}
            alt="Model wearing headphones"
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>
      </div>
    </section>
  )
}
