import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type SepaySandboxInputGroupProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
};

const SepaySandboxInputGroup = ({
  id,
  label,
  value,
  onChange,
}: SepaySandboxInputGroupProps) => (
  <div className="space-y-2">
    <Label htmlFor={id}>{label}</Label>
    <Input
      id={id}
      value={value}
      inputMode="numeric"
      onChange={(event) => onChange(event.target.value)}
    />
  </div>
);

export default SepaySandboxInputGroup;
