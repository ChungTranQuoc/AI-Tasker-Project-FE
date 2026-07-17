import { ArrowUpRight, Menu, Sparkles } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

import AppLogo from "@/components/AppLogo";
import { mainNavigationItems } from "@/components/navigation/navigationItems";
import { Button } from "@/components/ui/button";
import { publicCategoryLinks } from "@/data/public-pages/landing";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ROUTES } from "@/models/routePath";

function PublicNavbar() {
  const loginPath = `${ROUTES.AUTH_PAGE}/${ROUTES.LOGIN_PAGE}`;
  const registerPath = `${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 shadow-sm backdrop-blur-md">
      <div className="flex min-h-10 w-full items-center justify-center gap-2 bg-[#070A12] px-4 py-2 text-center text-xs font-semibold text-white sm:text-sm">
        <Sparkles className="size-4 shrink-0 text-[#FF9D12]" />
        <span>
          AI-Tasker public beta - post an AI project, compare expert plans, and
          deliver with milestones.
        </span>
      </div>

      <div className="flex h-16 w-full items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
        <div className="flex min-w-0 flex-1 justify-start">
          <AppLogo iconClassName="size-10 rounded-md" textClassName="rounded-md" />
        </div>

        <nav className="hidden items-center gap-6 lg:flex">
          {mainNavigationItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `text-sm transition-colors hover:text-foreground ${
                  isActive
                    ? "font-extrabold text-foreground"
                    : "font-semibold text-muted-foreground"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="hidden flex-1 items-center justify-end gap-3 md:flex">
          <Button asChild variant="outline" className="h-10 rounded-md font-bold">
            <Link to={loginPath}>Sign In</Link>
          </Button>
          <Button
            asChild
            className="h-10 rounded-full bg-[#111827] px-5 font-extrabold text-white shadow-[0_12px_28px_rgb(15_23_42/0.18)] hover:bg-[#020617]"
          >
            <Link to={registerPath}>
              Post a Project
              <ArrowUpRight className="size-4" />
            </Link>
          </Button>
        </div>

        <div className="flex md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button type="button" variant="ghost" size="icon">
                <Menu className="size-5" />
                <span className="sr-only">Open main menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Navigation</SheetTitle>
              </SheetHeader>

              <div className="flex flex-col gap-2 px-4">
                {mainNavigationItems.map((item) => (
                  <SheetClose asChild key={item.name}>
                    <Button asChild variant="ghost" className="justify-start">
                      <NavLink
                        to={item.path}
                        className={({ isActive }) =>
                          isActive ? "font-bold text-foreground" : undefined
                        }
                      >
                        {item.name}
                      </NavLink>
                    </Button>
                  </SheetClose>
                ))}

                <div className="mt-3 grid gap-2 border-t pt-4">
                  <SheetClose asChild>
                    <Button asChild variant="outline" className="w-full">
                      <Link to={loginPath}>Sign In</Link>
                    </Button>
                  </SheetClose>
                  <SheetClose asChild>
                    <Button asChild className="w-full">
                      <Link to={registerPath}>Post a Project</Link>
                    </Button>
                  </SheetClose>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      <nav className="hidden w-full items-center justify-center gap-1 overflow-x-auto border-t border-border bg-background/90 px-4 py-2 lg:flex">
        {publicCategoryLinks.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.label}
              to={item.href}
              className="inline-flex h-8 shrink-0 items-center gap-2 rounded-full px-3 text-xs font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {Icon ? <Icon className="size-3.5" /> : null}
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}

export default PublicNavbar;
