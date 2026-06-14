import { Link } from "react-router-dom";

import AppLogo from "@/components/AppLogo";
import { mainNavigationItems } from "@/components/navigation/navigationItems";
import { ROUTES } from "@/models/routePath";

const footerSections = [
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: ROUTES.ABOUT_PAGE },
      { label: "AI Integration Guide", href: ROUTES.ABOUT_PAGE },
      { label: "Escrow Security", href: ROUTES.ABOUT_PAGE },
      { label: "Success Stories", href: ROUTES.ABOUT_PAGE },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: ROUTES.ABOUT_PAGE },
      { label: "Terms of Service", href: ROUTES.ABOUT_PAGE },
      { label: "Escrow Agreement", href: ROUTES.ABOUT_PAGE },
      { label: "Cookie Settings", href: ROUTES.ABOUT_PAGE },
    ],
  },
];

function PublicFooter() {
  return (
    <footer className="w-full border-t bg-muted/40">
      <div className="w-full px-6 py-12 sm:px-8 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4 lg:gap-16">
          <div className="flex flex-col items-start gap-5">
            <AppLogo />
            <p className="max-w-md text-sm leading-7 text-muted-foreground">
              A marketplace connecting businesses with vetted AI developers,
              prompt engineers, and machine learning experts.
            </p>
          </div>

          <div className="flex flex-col gap-5">
            <h5 className="text-sm font-bold uppercase text-foreground">
              Navigation
            </h5>
            <ul className="flex flex-col gap-3">
              {mainNavigationItems.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {footerSections.map((section) => (
            <div key={section.title} className="flex flex-col gap-5">
              <h5 className="text-sm font-bold uppercase text-foreground">
                {section.title}
              </h5>
              <ul className="flex flex-col gap-3">
                {section.links.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default PublicFooter;
