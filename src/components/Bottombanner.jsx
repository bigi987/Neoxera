import React from 'react'
import { assets } from '../assets/assets'

export default function Bottombanner() {
  const handleSubmit = (e) => {
    e.preventDefault()
  }

  return (
    <section className="w-full">
      <div className="w-full max-w-[1400px] mx-auto px-4 md:px-6 pt-6 pb-14">
        <div className="group grid grid-cols-1 md:grid-cols-[1.32fr_0.88fr] min-h-[360px] lg:min-h-[400px] rounded-[18px] overflow-hidden border border-black/5 shadow-[0_16px_40px_-24px_rgba(0,0,0,0.18)] bg-[#e6e9e0]">
          <div className="relative min-h-[300px] md:min-h-full overflow-hidden bg-[#2a2926]">
            <img
              src={assets.story}
              alt="bottom-banner"
              className="w-full h-full object-cover object-center block transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          </div>

          <div className="bg-[#e6e9e0] px-7 py-10 sm:px-10 lg:px-14 flex flex-col justify-center items-start">
            <h2 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold tracking-[-0.04em] leading-[0.98] text-[#111311] mb-5">
              Fewer, better
              <br />
              things.
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#454a42] max-w-[360px]">
              We look for the small decisions that make a big difference: a
              finish that wears well, a tool that feels right, and objects
              worth keeping.
            </p>
          </div>
        </div>
      </div>
      <div className="w-full bg-[#bbf867]">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-10 md:py-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <h2 className="text-3xl md:text-[38px] font-extrabold tracking-tight leading-[1.1] text-[#111210]">
              Good things in your inbox.
            </h2>
            <p className="text-sm text-[#2d3126] mt-2">
              New drops, field notes, and early access. No noise.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex w-full max-w-md items-stretch"
          >
            <input
              type="email"
              required
              placeholder="Email address"
              className="flex-1 min-w-0 bg-[#ffffff] px-4 py-3 text-sm text-[#141512] placeholder:text-[#7c7f77] focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-[#141512] px-6 py-3 text-sm font-medium text-white hover:bg-[#262822] transition-colors cursor-pointer shrink-0"
            >
              <span>Sign up</span>
              <span aria-hidden="true">→</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
