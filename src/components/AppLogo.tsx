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
          "hidden size-9 shrink-0 overflow-hidden rounded-lg bg-primary shadow-sm group-data-[collapsible=icon]:block",
          iconClassName,
        )}
      >
        <img
          src={appLogoSrc}
          alt=""
          className="h-full w-full scale-[2.8] object-cover object-[22%_50%]"
        />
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
