import { useState } from "react";

import { Button } from "@/components/ui/button";

type FilterTabsProps = {
  items: string[];
  value?: string;
  onValueChange?: (value: string) => void;
};

function FilterTabs({ items, value, onValueChange }: FilterTabsProps) {
  const [internalValue, setInternalValue] = useState(items[0] ?? "");
  const activeValue = value ?? internalValue;

  const handleSelect = (item: string) => {
    setInternalValue(item);
    onValueChange?.(item);
  };

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => {
        const isActive = activeValue === item;

        return (
          <Button
            key={item}
            type="button"
            variant={isActive ? "default" : "outline"}
            aria-pressed={isActive}
            onClick={() => handleSelect(item)}
          >
            {item}
          </Button>
        );
      })}
    </div>
  );
}

export default FilterTabs;
