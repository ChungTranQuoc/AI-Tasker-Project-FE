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
    <div className="flex flex-wrap gap-2" role="tablist">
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
              "flex h-10 items-center gap-2 rounded-lg border px-3 text-sm font-semibold transition-colors",
              isActive
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-muted-foreground hover:text-foreground",
            )}
          >
            <Icon className="size-4" />
            {tab.label}
            <Badge
              variant={isActive ? "secondary" : "outline"}
              className={cn(isActive && "border-transparent")}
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
