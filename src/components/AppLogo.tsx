import { cn } from "@/lib/utils";

const appLogoSrc = "/0dd711c8-8192-40a0-b065-db0e8cd1003a.png";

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
    <div className={cn("inline-flex items-center", className)}>
      <span
        aria-hidden="true"
        className={cn(
          "hidden h-10 w-14 shrink-0 items-center justify-center rounded-lg bg-[#0B5CFF] text-2xl font-extrabold leading-none text-white shadow-sm ring-1 ring-white/20 group-data-[collapsible=icon]:flex",
          iconClassName,
        )}
      >
        AI
      </span>

      <img
        src={appLogoSrc}
        alt="AI-Tasker"
        className={cn(
          "h-10 w-44 shrink-0 rounded-lg object-cover object-center shadow-sm",
          textClassName,
        )}
      />
    </div>
  );
}

export default AppLogo;
