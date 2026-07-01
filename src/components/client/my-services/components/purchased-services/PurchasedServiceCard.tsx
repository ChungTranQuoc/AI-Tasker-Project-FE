import { Download, Eye, ImageIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import AIServiceVideoDemoButton from "@/components/ai-services/AIServiceVideoDemoButton";
import { getFileUrl } from "@/components/projects/workspace/workspaceHelpers";
import type { ClientServiceResponse } from "@/types/aiService.type";

import {
  formatCurrency,
  getPurchasedDescription,
  getPurchasedCurrency,
  getPurchasedFee,
  getPurchasedImage,
  getPurchasedProductFile,
  getPurchasedServiceType,
  getPurchasedSkills,
  getPurchasedVideoDemo,
} from "../../utils";
import DownloadButton from "../shared/DownloadButton";

type PurchasedServiceCardProps = {
  item: ClientServiceResponse;
  onViewDetail: () => void;
};

const PurchasedServiceCard = ({
  item,
  onViewDetail,
}: PurchasedServiceCardProps) => {
  const description = getPurchasedDescription(item);
  const imageUrl = getFileUrl(getPurchasedImage(item));
  const price = formatCurrency(getPurchasedFee(item), getPurchasedCurrency(item));
  const productFile = getPurchasedProductFile(item);
  const skills = getPurchasedSkills(item).slice(0, 3);
  const serviceType = getPurchasedServiceType(item);
  const videoDemo = getPurchasedVideoDemo(item) ?? undefined;

  return (
    <Card className="overflow-hidden rounded-lg border border-blue-100 bg-white shadow-md shadow-blue-950/5">
      <div className="grid md:grid-cols-[240px_minmax(0,1fr)]">
        <div className="relative min-h-52 bg-slate-100 md:min-h-full">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={item.serviceName}
              className="size-full object-cover"
            />
          ) : (
            <div className="flex size-full min-h-52 flex-col items-center justify-center gap-2 bg-blue-50 text-blue-500">
              <ImageIcon className="size-9" />
              <span className="text-xs font-semibold">No image</span>
            </div>
          )}
          {serviceType ? (
            <Badge className="absolute left-3 top-3 bg-white/95 text-blue-700 shadow-sm hover:bg-white">
              {serviceType}
            </Badge>
          ) : null}
        </div>

        <div className="flex min-w-0 flex-col gap-4 p-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div className="min-w-0">
              <h2 className="truncate text-xl font-bold text-foreground">
                {item.serviceName}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2 md:justify-end">
              <p className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-bold text-blue-700">
                {price}
              </p>
            </div>
          </div>

          {description ? (
            <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">
              {description}
            </p>
          ) : null}

          {skills.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Badge key={skill.skillId} variant="secondary">
                  {skill.skillName}
                </Badge>
              ))}
            </div>
          ) : null}

          <div className="mt-auto flex flex-wrap gap-2 border-t pt-4">
            <AIServiceVideoDemoButton
              compact
              videoDemo={videoDemo}
              className="border border-blue-100 bg-blue-50 text-blue-700 hover:bg-blue-100 hover:text-blue-800"
            />
            <Button type="button" variant="outline" onClick={onViewDetail}>
              <Eye className="size-4" />
              View detail
            </Button>
            <DownloadButton
              href={productFile}
              icon={Download}
              label="Download product"
            />
          </div>
        </div>
      </div>
    </Card>
  );
};

export default PurchasedServiceCard;
