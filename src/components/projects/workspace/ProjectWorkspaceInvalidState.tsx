import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type ProjectWorkspaceInvalidStateProps = {
  onBack: () => void;
};

const ProjectWorkspaceInvalidState = ({
  onBack,
}: ProjectWorkspaceInvalidStateProps) => (
  <Card>
    <CardContent className="p-8">
      <p className="font-semibold">Không gian làm việc dự án không khả dụng.</p>
      <Button className="mt-4" variant="outline" onClick={onBack}>
        <ArrowLeft className="size-4" />
        Quay lại
      </Button>
    </CardContent>
  </Card>
);

export default ProjectWorkspaceInvalidState;
