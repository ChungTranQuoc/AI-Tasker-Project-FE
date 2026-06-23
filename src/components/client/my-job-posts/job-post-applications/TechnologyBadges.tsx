import { Badge } from "@/components/ui/badge";

import { parseTechnologies } from "../../../../utils/jobPostApplications.utils";

type TechnologyBadgesProps = {
  technologies: string | null | undefined;
};

/**
 * Hiển thị chuỗi technologies của backend thành các badge riêng biệt.
 */
function TechnologyBadges({ technologies }: TechnologyBadgesProps) {
  const technologyItems = parseTechnologies(technologies);

  if (technologyItems.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-1.5">
      {technologyItems.map((technology) => (
        <Badge key={technology} variant="secondary" className="text-[10px]">
          {technology}
        </Badge>
      ))}
    </div>
  );
}

export default TechnologyBadges;
