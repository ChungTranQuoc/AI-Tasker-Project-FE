import { Plus, RefreshCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import type {
  TaxonomyTab,
  TaxonomyTarget,
} from "@/features/admin/taxonomy/types/adminTaxonomy.type";

type TaxonomyHeaderProps = {
  isFetching: boolean;
  tab: TaxonomyTab;
  onCreate: (target: TaxonomyTarget) => void;
  onRefresh: () => void;
};

function TaxonomyHeader({
  isFetching,
  tab,
  onCreate,
  onRefresh,
}: TaxonomyHeaderProps) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Taxonomy</h1>
        <p className="mt-1 text-muted-foreground">
          Manage categories and skills used by job posts, AI services, and
          expert profiles.
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" onClick={onRefresh}>
          <RefreshCcw
            className={isFetching ? "size-4 animate-spin" : "size-4"}
          />
          Refresh
        </Button>
        <Button type="button" onClick={() => onCreate({ type: tab })}>
          <Plus className="size-4" />
          New {tab === "CATEGORY" ? "Category" : "Skill"}
        </Button>
      </div>
    </div>
  );
}

export default TaxonomyHeader;
