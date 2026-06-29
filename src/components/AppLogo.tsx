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
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <img
        src="/ai-logo.png"
        alt=""
        className={cn("size-9 shrink-0 rounded-md object-contain", iconClassName)}
      />
      <span
        className={`whitespace-nowrap font-heading text-2xl font-extrabold leading-none tracking-normal ${textClassName}`}
      >
        AI - Tasker
      </span>
    </div>
  );
}

export default AppLogo;
