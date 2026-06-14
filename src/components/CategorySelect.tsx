import { Check, ChevronsUpDown } from "lucide-react";
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";
import { useQuery } from "@tanstack/react-query";

import { cn } from "@/lib/utils";
import { categoryApi } from "@/services/categoryApi";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import type { Category } from "@/types/category";

//Định nghĩa component nhận props gì
type CategorySelectProps<TFormValues extends FieldValues> = {
  control: Control<TFormValues>; // control này phải thuộc form có kiểu dữ liệu như này
  name: Path<TFormValues>; // tên field
};

function CategorySelect<TFormValues extends FieldValues>({
  control,
  name,
}: CategorySelectProps<TFormValues>) {
  // Lấy data ra, nhưng đổi tên data thành categories.
  // Nếu data chưa có thì mặc định categories = [].
  // Lấy thêm isLoading.
  // useQuery không chặn code chạy xuống dưới
  const { data: categories = [], isLoading } = useQuery<Category[]>({
    // và useQuery trả về mảng category[]
    queryKey: ["categories"], // tên cache để lưu data vào cache
    queryFn: categoryApi.getCategories, //call API
  });

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => {
        const selectedId: number = typeof field.value === "number"
          ? field.value
          : 0; // lấy giá trị của selectedCategoryId

        // Lọc trong danh sách categories,
        // chỉ lấy category nào có categoryId bằng selectedId.
        const selectedCategory = categories.find(
          (category) => category.categoryId === selectedId,
        );

        // chọn category
        const selectCategory = (categoryId: number) => {
          field.onChange(categoryId);
        };

        return (
          <div className="space-y-2">
            <label className="text-sm font-semibold text-zinc-950">
              Category
            </label>

            <Popover>
              <PopoverTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  className="
                    min-h-11 w-full justify-between rounded-md bg-white px-3
                    text-left font-normal
                  "
                  disabled={isLoading}
                >
                  <span
                    className={cn(
                      !selectedCategory && "text-muted-foreground",
                    )}
                  >
                    {selectedCategory
                      ? selectedCategory.categoryName
                      : isLoading
                        ? "Loading categories..."
                        : "Select category..."}
                  </span>

                  <ChevronsUpDown className="ml-2 size-4 shrink-0 opacity-50" />
                </Button>
              </PopoverTrigger>
              {/*  //nghĩa là chiều rộng dropdown bằng chiều rộng button trigger. */}
              <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
                {/* Command của shadcn dùng để làm list có search. */}
                <Command>
                  <CommandInput placeholder="Search categories..." />

                  <CommandList>
                    <CommandEmpty>No category found.</CommandEmpty>

                    <CommandGroup>
                      {categories.map((category) => {
                        const checked = selectedId === category.categoryId;

                        return (
                          <CommandItem
                            key={category.categoryId}
                            value={category.categoryName}
                            onSelect={() =>
                              selectCategory(category.categoryId)
                            }
                          >
                            <Check
                              // là hàm gộp className của shadcn
                              className={cn(
                                "mr-2 size-4",
                                checked ? "opacity-100" : "opacity-0",
                              )}
                            />
                            <div>
                              <p className="font-medium">
                                {category.categoryName}
                              </p>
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

            {fieldState.error && (
              <p className="text-sm text-destructive">
                {fieldState.error.message}
              </p>
            )}
          </div>
        );
      }}
    />
  );
}

export default CategorySelect;
