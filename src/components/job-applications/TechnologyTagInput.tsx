import { X } from "lucide-react";
import { useState } from "react";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";

type TechnologyTagInputProps = {
  value: string[];
  onChange: (value: string[]) => void;
  error?: string;
};

function TechnologyTagInput({
  value,
  onChange,
  error,
}: TechnologyTagInputProps) {
  const [inputValue, setInputValue] = useState("");

  const addTechnologies = (rawValue: string) => {
    // Cho phép nhập "React, Spring Boot" cùng một lúc.
    const newTechnologies = rawValue
      .split(",")
      .map((technology) => technology.trim())
      .filter(Boolean);

    if (newTechnologies.length === 0) {
      return;
    }

    const nextTechnologies = [...value];

    newTechnologies.forEach((technology) => {
      const existed = nextTechnologies.some(
        (item) => item.toLowerCase() === technology.toLowerCase(),
      );

      if (!existed) {
        nextTechnologies.push(technology);
      }
    });

    onChange(nextTechnologies);
    setInputValue("");
  };

  const removeTechnology = (technology: string) => {
    onChange(value.filter((item) => item !== technology));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" || event.key === ",") {
      // Ngăn Enter submit toàn bộ Proposal Form.
      event.preventDefault();
      addTechnologies(inputValue);
    }

    // Nhấn Backspace khi input rỗng để xóa tag cuối.
    if (event.key === "Backspace" && !inputValue && value.length > 0) {
      onChange(value.slice(0, -1));
    }
  };

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">Technologies</label>

      <div className="rounded-lg border bg-background p-2">
        {value.length > 0 && (
          <div className="mb-2 flex flex-wrap gap-2">
            {value.map((technology) => (
              <Badge key={technology} variant="secondary" className="gap-1">
                {technology}

                <button
                  type="button"
                  onClick={() => removeTechnology(technology)}
                  className="rounded-full hover:text-destructive"
                >
                  <X className="size-3" />
                  <span className="sr-only">Remove {technology}</span>
                </button>
              </Badge>
            ))}
          </div>
        )}

        <Input
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={() => addTechnologies(inputValue)}
          placeholder="Type technology and press Enter..."
          className="border-0 px-1 shadow-none focus-visible:ring-0"
        />
      </div>

      <p className="text-xs text-muted-foreground">
        Press Enter or comma to create a tag.
      </p>

      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}

export default TechnologyTagInput;
