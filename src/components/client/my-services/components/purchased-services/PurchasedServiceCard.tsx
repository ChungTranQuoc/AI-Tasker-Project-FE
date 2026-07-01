import { Download, Eye } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { ClientServiceResponse } from "@/types/aiService.type";

import {
  formatDate,
  getPurchasedDescription,
  getPurchasedProductFile,
  getPurchasedServiceType,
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
  const productFile = getPurchasedProductFile(item);
  const serviceType = getPurchasedServiceType(item);

  return (
    <Card className="rounded-lg border border-blue-100 bg-white shadow-md shadow-blue-950/5">
      <CardContent className="space-y-4 p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-bold text-foreground">
                {item.serviceName}
              </h2>
              {serviceType ? (
                <Badge variant="secondary">{serviceType}</Badge>
              ) : null}
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              Purchased {formatDate(item.receivedAt ?? item.createdAt)}
            </p>
          </div>
          {item.invoiceId ? (
            <Badge variant="outline">Invoice #{item.invoiceId}</Badge>
          ) : null}
        </div>

        {description ? (
          <p className="line-clamp-3 text-sm leading-6 text-muted-foreground">
            {description}
          </p>
        ) : null}

        <div className="flex flex-wrap gap-2 border-t pt-4">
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
      </CardContent>
    </Card>
  );
};

export default PurchasedServiceCard;
