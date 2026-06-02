import React from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/models/routePath";
import { ArrowLeftIcon } from "lucide-react";

function LeftBradingPanel() {

    const navigate = useNavigate();
  return (
    <section className="hidden lg:flex lg:w-[42%] bg-gradient-to-br from-[#123C2F] via-[#0F2F25] to-[#164B3A] text-white p-12 flex-col justify-between relative overflow-hidden select-none">
      {/* Subtle Decorative Radial Light Glow */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-[100px] -mr-32 -mt-32 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-emerald-700/20 rounded-full blur-[80px] -ml-20 -mb-20 pointer-events-none" />

      {/* Top Header Logo */}
      <div className="flex items-center gap-2.5 z-10">
      
        <ArrowLeftIcon onClick={() => navigate(ROUTES.HOME_PAGE)} />
        {/* <svg
          className="h-6 w-6 text-emerald-400"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <path d="m3 21 9-18 9 18H3z" />
          <path d="M12 3v18" />
        </svg>
        <span className="font-bold text-lg tracking-tight font-sans"> */}
        {/* <BackButton/> */}
        {/* </span> */}
      </div>

      {/* Center Headline & Subtitle */}
      <div className="flex flex-col gap-6 max-w-md my-auto z-10">
        <h1 className="text-4xl xl:text-5xl font-bold tracking-tight leading-[1.15] text-white">
          The premium hub for AI execution.
        </h1>
        <p className="text-zinc-300 text-sm xl:text-base leading-relaxed font-light">
          Connect with the world's most elite AI experts and orchestrate your
          vision with architectural precision.
        </p>

        {/* Trusted users section */}
        <div className="flex items-center gap-4 mt-6">
          <div className="flex -space-x-3">
            <img
              className="inline-block h-8 w-8 rounded-full ring-2 ring-[#0F2F25] object-cover"
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120&h=120"
              alt="User 1"
            />
            <img
              className="inline-block h-8 w-8 rounded-full ring-2 ring-[#0F2F25] object-cover"
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=120&h=120"
              alt="User 2"
            />
            <img
              className="inline-block h-8 w-8 rounded-full ring-2 ring-[#0F2F25] object-cover"
              src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=120&h=120"
              alt="User 3"
            />
            <img
              className="inline-block h-8 w-8 rounded-full ring-2 ring-[#0F2F25] object-cover"
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=120&h=120"
              alt="User 4"
            />
          </div>
          <div className="text-[10px] font-bold tracking-widest text-emerald-400 uppercase">
            JOIN 10,000+ VISIONARIES
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center text-[10px] xl:text-xs tracking-widest text-zinc-400/80 font-mono z-10 border-t border-white/10 pt-6">
        <span>ARCHITECTURAL AI EXCELLENCE</span>
        <span>© 2026</span>
      </div>
    </section>
  );
}

<section className="hidden lg:flex lg:w-[42%] bg-gradient-to-br from-[#123C2F] via-[#0F2F25] to-[#164B3A] text-white p-12 flex-col justify-between relative overflow-hidden select-none">
  {/* Subtle Decorative Radial Light Glow */}
  <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-[100px] -mr-32 -mt-32 pointer-events-none" />
  <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-emerald-700/20 rounded-full blur-[80px] -ml-20 -mb-20 pointer-events-none" />

  {/* Top Header Logo */}
  <div className="flex items-center gap-2.5 z-10">
    <svg
      className="h-6 w-6 text-emerald-400"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <path d="m3 21 9-18 9 18H3z" />
      <path d="M12 3v18" />
    </svg>
    <span className="font-bold text-lg tracking-tight font-sans">AITasker</span>
  </div>

  {/* Center Headline & Subtitle */}
  <div className="flex flex-col gap-6 max-w-md my-auto z-10">
    <h1 className="text-4xl xl:text-5xl font-bold tracking-tight leading-[1.15] text-white">
      The premium hub for AI execution.
    </h1>
    <p className="text-zinc-300 text-sm xl:text-base leading-relaxed font-light">
      Connect with the world's most elite AI experts and orchestrate your vision
      with architectural precision.
    </p>

    {/* Trusted users section */}
    <div className="flex items-center gap-4 mt-6">
      <div className="flex -space-x-3">
        <img
          className="inline-block h-8 w-8 rounded-full ring-2 ring-[#0F2F25] object-cover"
          src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120&h=120"
          alt="User 1"
        />
        <img
          className="inline-block h-8 w-8 rounded-full ring-2 ring-[#0F2F25] object-cover"
          src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=120&h=120"
          alt="User 2"
        />
        <img
          className="inline-block h-8 w-8 rounded-full ring-2 ring-[#0F2F25] object-cover"
          src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=120&h=120"
          alt="User 3"
        />
        <img
          className="inline-block h-8 w-8 rounded-full ring-2 ring-[#0F2F25] object-cover"
          src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=120&h=120"
          alt="User 4"
        />
      </div>
      <div className="text-[10px] font-bold tracking-widest text-emerald-400 uppercase">
        JOIN 10,000+ VISIONARIES
      </div>
    </div>
  </div>

  {/* Footer */}
  <div className="flex justify-between items-center text-[10px] xl:text-xs tracking-widest text-zinc-400/80 font-mono z-10 border-t border-white/10 pt-6">
    <span>ARCHITECTURAL AI EXCELLENCE</span>
    <span>© 2026</span>
  </div>
</section>;
export default LeftBradingPanel;
