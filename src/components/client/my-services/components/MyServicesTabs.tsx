import { FolderCheck, Sparkles, type LucideIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

import type { MyServicesTab } from "../types";

type MyServicesTabsProps = {
  activeTab: MyServicesTab;
  completedProjectCount: number;
  onTabChange: (tab: MyServicesTab) => void;
  purchasedServiceCount: number;
};

const MyServicesTabs = ({
  activeTab,
  completedProjectCount,
  onTabChange,
  purchasedServiceCount,
}: MyServicesTabsProps) => {
  const tabs: {
    count: number;
    icon: LucideIcon;
    label: string;
    value: MyServicesTab;
  }[] = [
    {
      count: purchasedServiceCount,
      icon: Sparkles,
      label: "AI services",
      value: "ai-services",
    },
    {
      count: completedProjectCount,
      icon: FolderCheck,
      label: "Completed projects",
      value: "completed-projects",
    },
  ];

  return (
    <div
      className="flex w-full gap-1 rounded-md border border-border bg-card p-1 shadow-sm sm:w-auto"
      role="tablist"
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.value;
        const Icon = tab.icon;

        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onTabChange(tab.value)}
            className={cn(
              "flex h-9 min-w-0 flex-1 items-center justify-center gap-2 rounded-md px-3 text-sm font-bold transition-colors sm:flex-none",
              isActive
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            <Icon className="size-4" />
            <span className="truncate">{tab.label}</span>
            <Badge
              variant={isActive ? "secondary" : "outline"}
              className={cn("shrink-0", isActive && "border-transparent")}
            >
              {tab.count}
            </Badge>
          </button>
        );
      })}
    </div>
  );
};

export default MyServicesTabs;
