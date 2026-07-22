import { Link } from "react-router-dom";

import AppLogo from "@/components/AppLogo";
import { mainNavigationItems } from "@/components/navigation/navigationItems";
import { ROUTES } from "@/models/routePath";

const footerSections = [
  {
    title: "Tài nguyên",
    links: [
      { label: "Tài liệu hướng dẫn", href: ROUTES.ABOUT_PAGE },
      { label: "Hướng dẫn tích hợp AI", href: ROUTES.ABOUT_PAGE },
      { label: "An toàn ký quỹ", href: ROUTES.ABOUT_PAGE },
      { label: "Câu chuyện thành công", href: ROUTES.ABOUT_PAGE },
    ],
  },
  {
    title: "Pháp lý",
    links: [
      { label: "Chính sách quyền riêng tư", href: ROUTES.ABOUT_PAGE },
      { label: "Điều khoản dịch vụ", href: ROUTES.ABOUT_PAGE },
      { label: "Thỏa thuận ký quỹ", href: ROUTES.ABOUT_PAGE },
      { label: "Cài đặt cookie", href: ROUTES.ABOUT_PAGE },
    ],
  },
];

function Footer() {
  return (
    <footer className="w-full border-t bg-muted/40">
      <div className="w-full px-6 py-12 sm:px-8 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4 lg:gap-16">
          <div className="flex flex-col items-start gap-5">
            <AppLogo />

            <p className="max-w-md text-sm leading-7 text-muted-foreground">
              Chợ dịch vụ kết nối doanh nghiệp với các nhà phát triển AI, kỹ sư prompt và chuyên gia học máy đã được tuyển chọn.
            </p>
          </div>

          <div className="flex flex-col gap-5">
            <h5 className="text-sm font-bold uppercase text-foreground">
              Điều hướng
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

export default Footer;
