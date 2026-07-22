import { cn } from "@/lib/utils";

import type { ApplicationsTab } from "./jobPostApplications.types";

const APPLICATION_TABS: { value: ApplicationsTab; label: string }[] = [
  { value: "all", label: "Tất cả" },
  { value: "unlocked", label: "Đã mở khóa" },
];

type JobPostApplicationsTabsProps = {
  activeTab: ApplicationsTab;
  onTabChange: (tab: ApplicationsTab) => void;
};

/**
 * Thanh điều hướng giữa toàn bộ application và proposal đã mở khóa.
 */
function JobPostApplicationsTabs({
  activeTab,
  onTabChange,
}: JobPostApplicationsTabsProps) {
  return (
    <div className="flex gap-6 px-6 pt-3" role="tablist">
      {APPLICATION_TABS.map((tab) => {
        const isActive = activeTab === tab.value;

        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onTabChange(tab.value)}
            className={cn(
              "relative pb-3 text-sm font-medium transition-colors",
              isActive
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {tab.label}
            {isActive && (
              <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-foreground" />
            )}
          </button>
        );
      })}
    </div>
  );
}

export default JobPostApplicationsTabs;
