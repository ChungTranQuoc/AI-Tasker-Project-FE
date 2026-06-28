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
      <p className="font-semibold">Project workspace is not available.</p>
      <Button className="mt-4" variant="outline" onClick={onBack}>
        <ArrowLeft className="size-4" />
        Back
      </Button>
    </CardContent>
  </Card>
);

export default ProjectWorkspaceInvalidState;
