import { Link } from "react-router-dom";
import { NAVIGATE_kEY } from "@/models/routePath";

function Footer() {
  return (
    <footer className="w-full border-t border-zinc-300/70 bg-[#D9CFC7]">
      <div className="w-full px-6 py-12 sm:px-8 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4 lg:gap-24">
          {/* Brand Info Column */}
          <div className="flex flex-col items-start gap-6">
            <Link to="/" className="flex items-center gap-3 text-zinc-950">
              <svg
                className="h-8 w-8 text-zinc-950"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
              >
                <path d="m3 21 9-18 9 18H3z" />
                <path d="M12 3v18" />
              </svg>

              <span className="text-2xl font-extrabold tracking-tight text-zinc-950">
                AITasker
              </span>
            </Link>

            <p className="max-w-md text-[18px] font-medium leading-9 text-zinc-600">
              The premier marketplace connecting forward-thinking businesses
              with vetted AI developers, Prompt Engineers, and Machine Learning
              experts.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="flex flex-col gap-6">
            <h5 className="text-[22px] font-extrabold uppercase tracking-wider text-zinc-950">
              Navigation
            </h5>

            <ul className="flex flex-col gap-5">
              {NAVIGATE_kEY.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-[17px] font-medium text-zinc-600 transition-colors hover:text-zinc-950"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Column */}
          <div className="flex flex-col gap-6">
            <h5 className="text-[22px] font-extrabold uppercase tracking-wider text-zinc-950">
              Resources
            </h5>

            <ul className="flex flex-col gap-5">
              <li>
                <Link
                  to="/about"
                  className="text-[17px] font-medium text-zinc-600 transition-colors hover:text-zinc-950"
                >
                  Documentation
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-[17px] font-medium text-zinc-600 transition-colors hover:text-zinc-950"
                >
                  AI Integration Guide
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-[17px] font-medium text-zinc-600 transition-colors hover:text-zinc-950"
                >
                  Escrow Security
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-[17px] font-medium text-zinc-600 transition-colors hover:text-zinc-950"
                >
                  Success Stories
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Column */}
          <div className="flex flex-col gap-6">
            <h5 className="text-[22px] font-extrabold uppercase tracking-wider text-zinc-950">
              Legal
            </h5>

            <ul className="flex flex-col gap-5">
              <li>
                <Link
                  to="/about"
                  className="text-[17px] font-medium text-zinc-600 transition-colors hover:text-zinc-950"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-[17px] font-medium text-zinc-600 transition-colors hover:text-zinc-950"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-[17px] font-medium text-zinc-600 transition-colors hover:text-zinc-950"
                >
                  Escrow Agreement
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-[17px] font-medium text-zinc-600 transition-colors hover:text-zinc-950"
                >
                  Cookie Settings
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom Row */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-zinc-300/80 pt-7 sm:flex-row">
          <p className="text-[15px] font-semibold text-zinc-600">
            &copy; {new Date().getFullYear()} AITasker. All rights reserved.
            Built with trusted AI experts.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-5">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-zinc-500 text-zinc-700 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
            >
              <svg
                className="h-[22px] w-[22px] fill-current"
                viewBox="0 0 24 24"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-zinc-500 text-zinc-700 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
            >
              <svg
                className="h-[22px] w-[22px] fill-current"
                viewBox="0 0 24 24"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.577.688.479C19.138 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z"
                />
              </svg>
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-zinc-500 text-zinc-700 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
            >
              <svg
                className="h-[22px] w-[22px] fill-current"
                viewBox="0 0 24 24"
              >
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
