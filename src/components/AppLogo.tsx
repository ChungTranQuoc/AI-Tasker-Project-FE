import { cn } from "@/lib/utils";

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
    <div
      aria-label="AITasker logo"
      className={`inline-flex items-center gap-2 ${className}`}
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
    </div>
  );
}

export default AppLogo;
