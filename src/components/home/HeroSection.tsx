import {
  ArrowUpRight,
  Star,
  MessageSquare,
  Search,
  Bell,
  Folder,
  FileText,
  CheckCircle,
  Shield,
  BarChart3,
  Settings,
} from "lucide-react";
import { Button } from "../ui/button";
import { Link } from "react-router-dom";
function HeroSection() {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 pt-12 pb-16 lg:pt-16 lg:pb-24">
      <div className="w-full grid grid-cols-1 lg:grid-cols-[0.38fr_0.62fr] gap-10 xl:gap-14 items-center">
        {/* Left Column: Hero Text & Info */}
        <div className="flex flex-col items-start text-left w-full">
          {/* Badge */}
          {/* <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 border border-emerald-100 mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              #1 AI EXPERT MARKETPLACE
            </div> */}

          {/* Main Title */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-zinc-950 leading-[1.1] mb-6">
            Build AI <br />
            Products With <br />
            Trusted Experts
          </h1>

          {/* Subtitle */}
          <p className="text-base md:text-lg text-zinc-600 mb-8 max-w-xl leading-relaxed">
            Hire verified AI experts, manage projects, and scale workflows on
            one modern platform.
          </p>

          {/* Call to Actions */}
          <div className="flex flex-wrap gap-4 mb-10 w-full sm:w-auto">
            <Button
              asChild
              className="group h-12 rounded-lg bg-zinc-950 px-6 text-sm font-semibold text-white shadow-md hover:bg-zinc-800 transition-all flex items-center justify-center"
            >
              <Link to="/projects">
                Start a Project
                <ArrowUpRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-12 rounded-lg border-zinc-200 bg-white px-6 text-sm font-semibold text-zinc-950 shadow-sm hover:bg-zinc-50 hover:text-zinc-950 transition-all flex items-center justify-center"
            >
              <Link to="/experts">Explore Experts</Link>
            </Button>
          </div>

          {/* Social Proof & Stars
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              <img
                className="inline-block h-9 w-9 rounded-full ring-2 ring-[#FAFAFA] object-cover"
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120&h=120"
                alt="User 1"
              />
              <img
                className="inline-block h-9 w-9 rounded-full ring-2 ring-[#FAFAFA] object-cover"
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=120&h=120"
                alt="User 2"
              />
              <img
                className="inline-block h-9 w-9 rounded-full ring-2 ring-[#FAFAFA] object-cover"
                src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=120&h=120"
                alt="User 3"
              />
              <img
                className="inline-block h-9 w-9 rounded-full ring-2 ring-[#FAFAFA] object-cover"
                src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=120&h=120"
                alt="User 4"
              />
            </div>
            <div className="flex flex-col gap-0.5">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-current stroke-current"
                  />
                ))}
              </div>
              <p className="text-xs font-semibold text-zinc-500">
                Trusted by 10,000+ startups and teams
              </p>
            </div>
          </div> */}
        </div>

        {/* Right Column: Interactive Dashboard Mockup */}
        <div className="flex justify-end w-full min-w-0 lg:pl-8 lg:pr-16 xl:pl-12 xl:pr-20 overflow-visible">
          {/* Relative overflow-visible mockup wrapper to bounds absolute cards */}
          <div className="relative overflow-visible w-full">
            {/* The main dashboard mockup container */}
            <div className="w-full rounded-xl border border-zinc-200/80 bg-white shadow-2xl shadow-zinc-200/60 overflow-hidden flex flex-row text-[10px] md:text-[11px] text-zinc-800 select-none animate-in fade-in slide-in-from-right-4 duration-1000">
              {/* Mockup Sidebar */}
              <div className="w-[125px] bg-zinc-50/70 border-r border-zinc-100 p-3 flex flex-col gap-4">
                {/* Logo */}
                {/* <div className="flex items-center gap-1.5 px-1.5 py-0.5">
                  <svg
                    className="h-3.5 w-3.5 text-zinc-950"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path d="m3 21 9-18 9 18H3z" />
                    <path d="M12 3v18" />
                  </svg>
                  <span className="font-bold text-[11px] tracking-tight text-zinc-950">
                    AITasker
                  </span>
                </div> */}

                {/* Navigation items */}
                {/* <div className="flex flex-col gap-0.5">
                  <div className="flex items-center gap-2 px-2 py-1 rounded bg-zinc-200/60 font-semibold text-zinc-900">
                    <svg
                      className="h-3 w-3"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect x="3" y="3" width="7" height="9" rx="1" />
                      <rect x="14" y="3" width="7" height="5" rx="1" />
                      <rect x="14" y="12" width="7" height="9" rx="1" />
                      <rect x="3" y="16" width="7" height="5" rx="1" />
                    </svg>
                    <span>Dashboard</span>
                  </div>
                  <div className="flex items-center gap-2 px-2 py-1 text-zinc-500 hover:text-zinc-900 transition-colors">
                    <Folder className="h-3 w-3" />
                    <span>Projects</span>
                  </div>
                  <div className="flex items-center gap-2 px-2 py-1 text-zinc-500 hover:text-zinc-900 transition-colors">
                    <FileText className="h-3 w-3" />
                    <span>Proposals</span>
                  </div>
                  <div className="flex items-center gap-2 px-2 py-1 text-zinc-500 hover:text-zinc-900 transition-colors">
                    <CheckCircle className="h-3 w-3" />
                    <span>Tasks</span>
                  </div>
                  <div className="flex items-center gap-2 px-2 py-1 text-zinc-500 hover:text-zinc-900 transition-colors">
                    <MessageSquare className="h-3 w-3" />
                    <span>Messages</span>
                  </div>
                  <div className="flex items-center gap-2 px-2 py-1 text-zinc-500 hover:text-zinc-900 transition-colors">
                    <svg
                      className="h-3 w-3"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect x="2" y="5" width="20" height="14" rx="2" />
                      <line x1="2" y1="10" x2="22" y2="10" />
                    </svg>
                    <span>Payments</span>
                  </div>
                  <div className="flex items-center gap-2 px-2 py-1 text-zinc-500 hover:text-zinc-900 transition-colors">
                    <Shield className="h-3 w-3" />
                    <span>Contracts</span>
                  </div>
                  <div className="flex items-center gap-2 px-2 py-1 text-zinc-500 hover:text-zinc-900 transition-colors">
                    <BarChart3 className="h-3 w-3" />
                    <span>Analytics</span>
                  </div>
                  <div className="flex items-center gap-2 px-2 py-1 text-zinc-500 hover:text-zinc-900 transition-colors">
                    <Settings className="h-3 w-3" />
                    <span>Settings</span>
                  </div>
                </div> */}
              </div>

              {/* Mockup Main pane */}
              {/* <div className="flex-1 bg-white p-3.5 flex flex-col gap-3.5"> */}
                {/* Search Bar / Profile Header */}
                {/* <div className="flex items-center justify-between">
                  <div className="relative flex-1 max-w-[200px]">
                    <Search className="absolute left-2.5 top-1.5 h-2.5 w-2.5 text-zinc-400" />
                    <input
                      type="text"
                      placeholder="Search projects, experts..."
                      disabled
                      className="w-full bg-zinc-50 border border-zinc-100 rounded pl-7 pr-2.5 py-1 text-[9px] outline-none text-zinc-500 placeholder-zinc-400"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Bell className="h-3.5 w-3.5 text-zinc-400" />
                    <img
                      className="h-5 w-5 rounded-full object-cover border border-zinc-100"
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100&h=100"
                      alt="Alex profile"
                    />
                  </div>
                </div> */}

                {/* Welcome Back Message */}
                {/* <div>
                  <h3 className="font-bold text-[13px] text-zinc-900">
                    Welcome back, Alex 👋
                  </h3>
                  <p className="text-[9px] text-zinc-400">
                    Here's what's happening with your projects today.
                  </p>
                </div> */}

                {/* Stats Grid */}
                {/* <div className="grid grid-cols-4 gap-2">
                  <div className="border border-zinc-100 bg-zinc-50/30 rounded p-2">
                    <span className="text-[8px] text-zinc-400 block mb-0.5">
                      Active Projects
                    </span>
                    <div className="flex items-baseline gap-1">
                      <span className="font-bold text-zinc-900 text-xs">
                        12
                      </span>
                      <span className="text-[7px] font-semibold text-emerald-600">
                        + 24%
                      </span>
                    </div>
                  </div>
                  <div className="border border-zinc-100 bg-zinc-50/30 rounded p-2">
                    <span className="text-[8px] text-zinc-400 block mb-0.5">
                      Proposals
                    </span>
                    <div className="flex items-baseline gap-1">
                      <span className="font-bold text-zinc-900 text-xs">
                        18
                      </span>
                      <span className="text-[7px] font-semibold text-emerald-600">
                        + 16%
                      </span>
                    </div>
                  </div>
                  <div className="border border-zinc-100 bg-zinc-50/30 rounded p-2">
                    <span className="text-[8px] text-zinc-400 block mb-0.5">
                      Tasks in Progress
                    </span>
                    <div className="flex items-baseline gap-1">
                      <span className="font-bold text-zinc-900 text-xs">
                        32
                      </span>
                      <span className="text-[7px] font-semibold text-emerald-600">
                        + 28%
                      </span>
                    </div>
                  </div>
                  <div className="border border-zinc-100 bg-zinc-50/30 rounded p-2">
                    <span className="text-[8px] text-zinc-400 block mb-0.5">
                      Total Spend
                    </span>
                    <div className="flex items-baseline gap-1">
                      <span className="font-bold text-zinc-900 text-xs">
                        $24,350
                      </span>
                      <span className="text-[7px] font-semibold text-emerald-600">
                        + 18%
                      </span>
                    </div>
                  </div>
                </div> */}

                {/* Recent Projects Table */}
                {/* <div className="flex flex-col gap-1.5 border border-zinc-100 rounded-lg p-2.5 bg-white">
                  <div className="flex justify-between items-center pb-1 border-b border-zinc-50">
                    <span className="font-bold text-zinc-900">
                      Recent Projects
                    </span>
                  </div>
                  <div className="flex flex-col gap-2 pt-1"> */}
                    {/* Row 1 */}
                    {/* <div className="flex items-center justify-between py-0.5">
                      <div className="flex items-center gap-1.5 w-1/3">
                        <div className="h-5 w-5 bg-zinc-100 rounded flex items-center justify-center font-bold text-[9px] text-zinc-600">
                          💬
                        </div>
                        <div className="flex flex-col truncate">
                          <span className="font-bold text-zinc-900 leading-tight">
                            AI Chatbot Dev
                          </span>
                          <span className="text-[7px] text-zinc-400 truncate">
                            Conversational SaaS
                          </span>
                        </div>
                      </div>
                      <span className="text-[7.5px] font-medium text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">
                        In Progress
                      </span>
                      <div className="w-16 bg-zinc-100 h-1 rounded-full overflow-hidden">
                        <div
                          className="bg-zinc-800 h-full rounded-full"
                          style={{ width: "75%" }}
                        ></div>
                      </div>
                      <span className="text-[8px] text-zinc-500">Due 7d</span>
                      <span className="font-bold text-zinc-900">$4,250</span>
                    </div> */}
                    {/* Row 2 */}
                    {/* <div className="flex items-center justify-between py-0.5">
                      <div className="flex items-center gap-1.5 w-1/3">
                        <div className="h-5 w-5 bg-zinc-100 rounded flex items-center justify-center font-bold text-[9px] text-zinc-600">
                          📄
                        </div>
                        <div className="flex flex-col truncate">
                          <span className="font-bold text-zinc-900 leading-tight">
                            Doc Intel System
                          </span>
                          <span className="text-[7px] text-zinc-400 truncate">
                            AI document processing
                          </span>
                        </div>
                      </div>
                      <span className="text-[7.5px] font-medium text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">
                        In Review
                      </span>
                      <div className="w-16 bg-zinc-100 h-1 rounded-full overflow-hidden">
                        <div
                          className="bg-zinc-800 h-full rounded-full"
                          style={{ width: "40%" }}
                        ></div>
                      </div>
                      <span className="text-[8px] text-zinc-500">Due 4d</span>
                      <span className="font-bold text-zinc-900">$3,600</span>
                    </div> */}
                    {/* Row 3 */}
                    {/* <div className="flex items-center justify-between py-0.5">
                      <div className="flex items-center gap-1.5 w-1/3">
                        <div className="h-5 w-5 bg-zinc-100 rounded flex items-center justify-center font-bold text-[9px] text-zinc-600">
                          📈
                        </div>
                        <div className="flex flex-col truncate">
                          <span className="font-bold text-zinc-900 leading-tight">
                            Predictive Model
                          </span>
                          <span className="text-[7px] text-zinc-400 truncate">
                            Sales forecasting ML
                          </span>
                        </div>
                      </div>
                      <span className="text-[7.5px] font-medium text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                        Completed
                      </span>
                      <div className="w-16 bg-zinc-100 h-1 rounded-full overflow-hidden">
                        <div
                          className="bg-zinc-800 h-full rounded-full"
                          style={{ width: "100%" }}
                        ></div>
                      </div>
                      <span className="text-[8px] text-zinc-500">
                        Completed
                      </span>
                      <span className="font-bold text-zinc-900">$2,050</span>
                    </div>
                  </div>
                  <button
                    disabled
                    className="mt-1.5 self-center border border-zinc-100 hover:bg-zinc-50 text-[8px] font-semibold text-zinc-600 px-3 py-1 rounded bg-white transition-colors cursor-default"
                  >
                    View all projects
                  </button>
                </div> */}

                {/* Recent Proposals */}
                {/* <div className="flex flex-col gap-1 border border-zinc-100 rounded-lg p-2.5 bg-white">
                  <div className="flex justify-between items-center pb-0.5">
                    <span className="font-bold text-zinc-900">
                      Recent Proposals
                    </span>
                    <span className="text-[8px] text-zinc-400 font-semibold cursor-default">
                      View all
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-2">
                      <img
                        className="h-6 w-6 rounded-full object-cover border border-zinc-100"
                        src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100&h=100"
                        alt="Sarah Johnson"
                      />
                      <div className="flex flex-col">
                        <span className="font-bold text-zinc-900">
                          Sarah Johnson
                        </span>
                        <span className="text-[7px] text-zinc-400">
                          AI & Machine Learning Expert
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col text-right">
                      <span className="font-bold text-zinc-900">$3,600</span>
                      <span className="text-[7px] text-zinc-400">
                        14 days delivery
                      </span>
                    </div>
                    <span className="text-[8px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                      Match 96%
                    </span>
                  </div>
                </div> */}
              {/* </div> */}

              {/* Floating Card 1: Project Budget (Middle/Right overlap) */}
              {/* <div className="hidden sm:flex flex-col gap-1.5 absolute top-[46%] -right-4 lg:-right-6 xl:-right-10 w-[170px] rounded-lg border border-zinc-200 bg-white p-3.5 shadow-xl z-20 animate-bounce duration-1000" style={{ animationDuration: '3s' }}>
              <span className="text-[9px] font-bold text-zinc-400">Project Budget</span>
              <div className="flex items-baseline gap-1">
                <span className="text-sm font-extrabold text-zinc-950">$24,350</span>
                <span className="text-[8px] text-zinc-400">of $35,000</span>
              </div>
              <div className="w-full bg-zinc-100 h-1.5 rounded-full overflow-hidden mt-0.5">
                <div className="bg-zinc-900 h-full rounded-full" style={{ width: '69%' }}></div>
              </div>
              <div className="flex justify-between items-center text-[8px] text-zinc-400 font-semibold mt-0.5">
                <span>vs last month</span>
                <span className="text-zinc-900">69%</span>
              </div>
            </div> */}

              {/* Floating Card 2: AI Assistant (Bottom/Right overlay) */}
              {/* <div className="hidden sm:flex flex-col gap-1.5 absolute top-[66%] -right-4 lg:-right-6 xl:-right-10 w-[160px] rounded-lg border border-zinc-200 bg-white p-3.5 shadow-xl z-20">
              <div className="flex items-center justify-between">
                <span className="text-[9.5px] font-bold text-zinc-950">AI Assistant</span>
                <span className="inline-flex items-center gap-0.5 text-[7.5px] font-semibold text-emerald-600">
                  <span className="h-1 w-1 rounded-full bg-emerald-500"></span> Online
                </span>
              </div>
              <p className="text-[9px] text-zinc-500 leading-normal">
                I can help you find the right expert for your project.
              </p>
              <div className="mt-1 flex items-center justify-between border-t border-zinc-50 pt-2">
                <span className="text-[8px] text-zinc-400">Ask a question</span>
                <div className="h-5 w-5 rounded-full bg-zinc-950 flex items-center justify-center text-white cursor-pointer hover:bg-zinc-800 transition-colors">
                  <ArrowRight className="h-3 w-3" />
                </div>
              </div>
            </div> */}

              {/* Close relative mockup wrapper */}
            </div>
          </div>





        </div>
      </div>
    </section>
  );
}

export default HeroSection;
