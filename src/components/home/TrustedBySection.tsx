import React from 'react'

function TrustedBySection() {
  return (
    <section className="border-t border-b border-zinc-150/70 bg-zinc-50/50 py-8 w-full">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 text-left">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Trusted by innovative startups
          </span>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-6 lg:gap-x-12">
            {/* Replit */}
            <div className="flex items-center gap-2 text-zinc-400 hover:text-zinc-950 transition-colors duration-200">
              <svg className="h-4.5 w-4.5 fill-current" viewBox="0 0 24 24">
                <path d="M2 3h8v6H2V3zm12 0h8v6h-8V3zM2 15h8v6H2v-6zm12 0h8v6h-8v-6z" />
              </svg>
              <span className="font-extrabold tracking-tight text-[15px]">
                replit
              </span>
            </div>

            {/* Vercel */}
            <div className="flex items-center gap-2 text-zinc-400 hover:text-zinc-950 transition-colors duration-200">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2L2 22h20L12 2z" />
              </svg>
              <span className="font-extrabold tracking-tight text-[15px]">
                Vercel
              </span>
            </div>

            {/* Tana */}
            <div className="flex items-center gap-1 text-zinc-400 hover:text-zinc-950 transition-colors duration-200">
              <svg
                className="h-4.5 w-4.5 stroke-current fill-none"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75"
                />
              </svg>
              <span className="font-black italic tracking-tighter text-[16px]">
                tana
              </span>
            </div>

            {/* Perplexity */}
            <div className="flex items-center gap-2 text-zinc-400 hover:text-zinc-950 transition-colors duration-200">
              <svg className="h-4.5 w-4.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm1 14.5h-2v-2h2zm0-3.5h-2V7h2z" />
              </svg>
              <span className="font-extrabold tracking-tight text-[14px]">
                perplexity
              </span>
            </div>

            {/* Linear */}
            <div className="flex items-center gap-2 text-zinc-400 hover:text-zinc-950 transition-colors duration-200">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 13v1c0 1.1.9 2 2 2h2v3.93zM18.79 16.21C18.29 15.5 17 14 15 14v-2c1.1 0 2-.9 2-2V8l-3.21 3.21C13.21 11.08 13 10.62 13 10V4.07c3.95.49 7 3.85 7 7.93 0 1.61-.48 3.11-1.21 4.21z" />
              </svg>
              <span className="font-semibold tracking-wide text-[15px]">
                Linear
              </span>
            </div>

            {/* LottieFiles */}
            <div className="flex items-center gap-2 text-zinc-400 hover:text-zinc-950 transition-colors duration-200">
              <svg className="h-4.5 w-4.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
              <span className="font-bold text-[14px]">LottieFiles</span>
            </div>

            {/* Supabase */}
            <div className="flex items-center gap-1 text-zinc-400 hover:text-zinc-950 transition-colors duration-200">
              <svg
                className="h-4.5 w-4.5 fill-current text-zinc-400"
                viewBox="0 0 24 24"
              >
                <path d="M12 2L3.5 12h6.5v10l8.5-10h-6.5L12 2z" />
              </svg>
              <span className="font-bold tracking-tight text-[15px]">
                supabase
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default TrustedBySection;