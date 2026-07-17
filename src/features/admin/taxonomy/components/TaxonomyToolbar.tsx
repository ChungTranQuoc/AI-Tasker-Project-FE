import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { TaxonomyTab } from "@/features/admin/taxonomy/types/adminTaxonomy.type";

type TaxonomyToolbarProps = {
  search: string;
  tab: TaxonomyTab;
  onSearchChange: (value: string) => void;
  onTabChange: (tab: TaxonomyTab) => void;
};

function TaxonomyToolbar({
  search,
  tab,
  onSearchChange,
  onTabChange,
}: TaxonomyToolbarProps) {
  return (
    <Card>
      <CardContent className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
        <div className="flex rounded-md border p-1">
          <Button
            type="button"
            size="sm"
            variant={tab === "CATEGORY" ? "default" : "ghost"}
            onClick={() => onTabChange("CATEGORY")}
          >
            Categories
          </Button>
          <Button
            type="button"
            size="sm"
            variant={tab === "SKILL" ? "default" : "ghost"}
            onClick={() => onTabChange("SKILL")}
          >
            Skills
          </Button>
        </div>
        <Input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search name, slug, description..."
          className="md:max-w-sm"
        />
      </CardContent>
    </Card>
  );
}

export default TaxonomyToolbar;
