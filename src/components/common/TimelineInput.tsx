import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { TimelineUnit } from "@/types/timeline.type";

type TimelineInputProps = {
  value: number | undefined;
  unit: TimelineUnit;
  onValueChange: (value: number | undefined) => void;
  onUnitChange: (unit: TimelineUnit) => void;
  valueError?: string;
  unitError?: string;
  disabled?: boolean;
};

/**
 * Input timeline dùng chung cho Job Post, Apply và Invite.
 * Người dùng nhập số lượng riêng và chọn DAY/WEEK/MONTH riêng.
 */
function TimelineInput({
  value,
  unit,
  onValueChange,
  onUnitChange,
  valueError,
  unitError,
  disabled = false,
}: TimelineInputProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">Timeline</label>

      <div className="grid grid-cols-[minmax(0,1fr)_130px] gap-2">
        <Input
          type="number"
          min={1}
          step={1}
          value={value ?? ""}
          disabled={disabled}
          aria-invalid={Boolean(valueError)}
          onChange={(event) =>
            onValueChange(
              event.target.value === ""
                ? undefined
                : event.target.valueAsNumber,
            )
          }
          placeholder="Quantity"
          className="h-11"
        />

        <Select
          value={unit}
          disabled={disabled}
          onValueChange={(nextUnit) =>
            onUnitChange(nextUnit as TimelineUnit)
          }
        >
          <SelectTrigger
            className="h-11 w-full"
            aria-invalid={Boolean(unitError)}
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="DAY">Day(s)</SelectItem>
            <SelectItem value="WEEK">Week(s)</SelectItem>
            <SelectItem value="MONTH">Month(s)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {(valueError || unitError) && (
        <p className="text-sm text-destructive">
          {valueError ?? unitError}
        </p>
      )}
    </div>
  );
}

export default TimelineInput;
