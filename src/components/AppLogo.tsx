import { Link } from "react-router-dom";

import { cn } from "@/lib/utils";
import { ROUTES } from "@/models/routePath";

type AppLogoProps = {
  className?: string;
  iconClassName?: string;
  textClassName?: string;
};

function AppLogo({
  className = "",
  iconClassName = "",
  textClassName = "",
}: AppLogoProps) {
  return (
    <Link
      to={ROUTES.HOME_PAGE}
      aria-label="AITasker home"
      className={`inline-flex items-center gap-2 transition-opacity hover:opacity-85 ${className}`}
    >
      <img
        src="/ai-logo.png"
        alt=""
        className={cn("size-8 shrink-0 rounded-md object-contain", iconClassName)}
      />
      <span
        className={`font-heading text-2xl font-extrabold leading-none ${textClassName}`}
      >
        AITasker
      </span>
    </Link>
  );
}

export default AppLogo;
