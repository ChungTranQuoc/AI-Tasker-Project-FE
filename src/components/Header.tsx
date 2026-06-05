import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { NAVIGATE_kEY, ROUTES } from "@/models/routePath";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-100 bg-[#EFE9E3]/80 backdrop-blur-md">
      <div className="flex h-16 w-full items-center justify-between px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
        {/* Left: Logo */}
        <div className="flex-1 flex justify-start">
          <Link
            to="/"
            className="flex items-center gap-2 text-zinc-950 hover:opacity-90 transition-opacity"
          >
            <svg
              className="h-12 w-12 text-zinc-950"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2L2 22h4.5l5.5-11 5.5 11H22L12 2zm0 6l3.5 7h-7L12 8z" />
            </svg>

            <span className="text-4xl font-bold tracking-tight text-zinc-950">
              AITasker
            </span>
          </Link>
        </div>

        {/* Center: Desktop Navbar */}
        <nav className="hidden md:flex items-center gap-8">
          {NAVIGATE_kEY.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className="text-[18px] font-medium text-zinc-600 transition-colors hover:text-zinc-950"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Right: Desktop CTA Buttons */}
        <div className="flex-1 hidden md:flex items-center justify-end gap-6">
          <Button
            onClick={() => navigate(`${ROUTES.AUTH_PAGE}/${ROUTES.LOGIN_PAGE}`)}
            className="  h-10 px-5 rounded-lg text-[14px] font-medium bg-zinc-900 text-white border border-zinc-900 transition-all duration-500 hover:bg-[#C9B59C] hover:text-zinc-900 hover:scale-125 active:scale-95"
          >
            Sign In
          </Button>
       <Button
  className=" group relative overflow-hidden h-10 rounded-lg bg-[#BFC9D1] px-5 text-[14px] font-semibold text-black border-2 border-black shadow-sm transition-all duration-300 ease-out hover:scale-110 active:scale-95"
  onClick={() => navigate(`${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`) }>
  <span
    className="
    absolute top-0 left-[-120%]
    h-full w-1/3
    bg-gradient-to-r
    from-transparent
    via-white/70
    to-transparent
    skew-x-12

    transition-all duration-700
    group-hover:left-[140%]
    "
  />

  <span className="relative z-10">
    Get Started
  </span>
</Button>
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-zinc-700"
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className="sr-only">Open main menu</span>
            {isOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navbar overlay */}
      {isOpen && (
        <div className="md:hidden border-b border-zinc-100 bg-white px-8 py-4 animate-in fade-in duration-200">
          <div className="flex flex-col gap-4">
            {NAVIGATE_kEY.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className="text-base font-medium text-zinc-600 hover:text-zinc-950 py-2 border-b border-zinc-50"
              >
                {item.name}
              </Link>
            ))}
            <div className="flex flex-col gap-3 pt-2">
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="flex h-10 items-center justify-center rounded-lg border border-zinc-200 text-base font-medium text-zinc-700 hover:bg-zinc-50"
              >
                Sign In
              </Link>
              <Button
                asChild
                className="h-10 rounded-lg bg-zinc-950 text-base font-semibold text-white shadow-sm hover:bg-zinc-800 w-full"
              >
                <Link to="/register" onClick={() => setIsOpen(false)}>
                  Get Started
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
