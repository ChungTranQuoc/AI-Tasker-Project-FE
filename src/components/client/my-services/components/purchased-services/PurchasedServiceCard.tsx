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
  getPurchasedServiceFileId,
  getPurchasedServiceType,
  getPurchasedSkills,
  getPurchasedVideoDemo,
} from "../../utils";
import ServiceFileDownloadButton from "../shared/ServiceFileDownloadButton";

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
  const serviceFileId = getPurchasedServiceFileId(item);
  const skills = getPurchasedSkills(item).slice(0, 3);
  const serviceType = getPurchasedServiceType(item);
  const videoDemo = getPurchasedVideoDemo(item) ?? undefined;

  return (
    <Card className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
      <div className="grid min-h-full sm:grid-cols-[132px_minmax(0,1fr)]">
        <div className="relative aspect-[16/9] bg-muted sm:aspect-auto sm:min-h-full">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={item.serviceName}
              className="size-full object-cover"
            />
          ) : (
            <div className="flex size-full min-h-28 flex-col items-center justify-center gap-2 bg-muted text-muted-foreground">
              <ImageIcon className="size-8" />
              <span className="text-xs font-semibold">No image</span>
            </div>
          )}
          {serviceType ? (
            <Badge className="absolute left-2 top-2 max-w-[calc(100%-16px)] truncate border border-border bg-white/95 text-foreground shadow-sm hover:bg-white">
              {serviceType}
            </Badge>
          ) : null}
        </div>

        <div className="flex min-w-0 flex-col gap-3 p-4">
          <div className="flex min-w-0 flex-col gap-2">
            <div className="min-w-0">
              <h2 className="truncate text-base font-extrabold text-foreground">
                {item.serviceName}
              </h2>
            </div>

            <p className="w-fit rounded-md border border-border bg-muted px-2 py-1 text-xs font-bold text-foreground">
              {price}
            </p>
          </div>

          {description ? (
            <p className="line-clamp-2 text-sm leading-5 text-muted-foreground">
              {description}
            </p>
          ) : null}

          {skills.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Badge key={skill.skillId} variant="secondary" className="max-w-full">
                  {skill.skillName}
                </Badge>
              ))}
            </div>
          ) : null}

          <div className="mt-auto grid gap-2 border-t border-border pt-3 sm:grid-cols-3">
            <AIServiceVideoDemoButton
              allowExternalOpen={false}
              videoDemo={videoDemo}
              className="w-full border border-border bg-background text-foreground hover:bg-muted"
            />
            <Button
              type="button"
              variant="outline"
              className="w-full rounded-md"
              onClick={onViewDetail}
            >
              <Eye className="size-4" />
              Details
            </Button>
            <ServiceFileDownloadButton
              fallbackHref={productFile}
              icon={Download}
              kind="product"
              label="Download"
              serviceFileId={serviceFileId}
              serviceId={item.serviceId}
              className="w-full rounded-md"
            />
          </div>
        </div>
      </div>
    </Card>
  );
};

export default PurchasedServiceCard;
