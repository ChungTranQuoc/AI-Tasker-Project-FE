import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

type AIServiceDetailHeaderProps = {
  onBack: () => void;
};

function AIServiceDetailHeader({ onBack }: AIServiceDetailHeaderProps) {
  return (
    <div className="flex items-center gap-3">
      <Button type="button" variant="ghost" onClick={onBack} className="gap-2">
        <ChevronLeft className="size-4" />
        Quay lại
      </Button>
    </div>
  );
}

export default AIServiceDetailHeader;
