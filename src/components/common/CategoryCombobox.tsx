import { useQuery } from "@tanstack/react-query";
import { Check, ChevronsUpDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { categoryApi } from "@/services/categoryApi";
import type { Category } from "@/types/category";

//======Kiểu dữ liệu riêng cho props của component CategoryCombobox========
type CategoryComboboxProps = {
  value?: number;
  onValueChange: (categoryId: number) => void;
  label?: string;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyMessage?: string;
  disabled?: boolean;
  error?: string;
  triggerClassName?: string;
};

function CategoryCombobox({
  value = 0,
  onValueChange,
  label = "Category (choose one)",
  placeholder = "Select category...",
  searchPlaceholder = "Search categories...",
  emptyMessage = "No category found.",
  disabled = false,
  error,
  triggerClassName,
}: CategoryComboboxProps) {
  const {
    data: categories = [],
    isError,
    isLoading,
    refetch,
  } = useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: categoryApi.getCategories,
  });

  const selectedCategory = categories.find(
    (category) => category.categoryId === value,
  );

  return (
    <div className="space-y-2">
      {label && (
        <label className="text-sm font-semibold text-foreground">{label}</label>
      )}

      <Popover>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="outline"
            className={cn(
              "min-h-11 w-full justify-between rounded-md bg-card px-3 text-left font-normal",
              triggerClassName,
            )}
            disabled={disabled || isLoading || isError}
          >
            <span className={cn(!selectedCategory && "text-muted-foreground")}>
              {selectedCategory
                ? selectedCategory.categoryName
                : isLoading
                  ? "Loading categories..."
                  : isError
                    ? "Could not load categories"
                    : placeholder}
            </span>

            <ChevronsUpDown className="ml-2 size-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>

        <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
          <Command>
            <CommandInput placeholder={searchPlaceholder} />

            <CommandList>
              <CommandEmpty>{emptyMessage}</CommandEmpty>

              <CommandGroup>
                {categories.map((category) => {
                  const checked = value === category.categoryId;

                  return (
                    <CommandItem
                      key={category.categoryId}
                      value={category.categoryName}
                      onSelect={() => onValueChange(category.categoryId)}
                    >
                      <Check
                        className={cn(
                          "mr-2 size-4",
                          checked ? "opacity-100" : "opacity-0",
                        )}
                      />
                      <div>
                        <p className="font-medium">{category.categoryName}</p>
                        {category.description && (
                          <p className="text-xs text-muted-foreground">
                            {category.description}
                          </p>
                        )}
                      </div>
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      {isError ? (
        <p className="text-sm text-destructive">
          Could not load categories from database.{" "}
          <button
            type="button"
            className="font-semibold underline underline-offset-4"
            onClick={() => void refetch()}
          >
            Retry
          </button>
        </p>
      ) : null}

      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}

export default CategoryCombobox;
