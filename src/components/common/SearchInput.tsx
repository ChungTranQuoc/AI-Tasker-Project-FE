import { Search } from "lucide-react";
import type * as React from "react";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type SearchInputProps = React.ComponentProps<typeof Input> & {
  containerClassName?: string;
  iconClassName?: string;
};

function SearchInput({
  className,
  containerClassName,
  iconClassName,
  ...props
}: SearchInputProps) {
  return (
    <div className={cn("relative", containerClassName)}>
      <Search
        className={cn(
          "absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground",
          iconClassName,
        )}
      />
      <Input className={cn("pl-9", className)} {...props} />
    </div>
  );
}

export default SearchInput;
