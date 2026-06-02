import type { ReactNode } from "react";

type SectionCardProps = {
  title: string;
  actionText?: string;
  children: ReactNode;
};

function SectionCard({ title, actionText, children }: SectionCardProps) {
  return (
    // ô section: Active Projects, Recent Proposals, Spending Trends...
    <div className="rounded-xl border bg-white">
      <div className="flex items-center justify-between border-b p-6">
        <h2 className="text-xl font-bold text-[#10251d]">{title}</h2>

        {actionText && (
          <button className="text-sm font-medium text-[#123f32]">
            {actionText}
          </button>
        )}
      </div>

      <div className="p-6">{children}</div>
    </div>
  );
}

export default SectionCard;