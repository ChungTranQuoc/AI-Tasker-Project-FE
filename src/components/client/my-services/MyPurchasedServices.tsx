import { Download, FileArchive, FileText, PlayCircle } from "lucide-react";

import {
  AIServiceEmpty,
  AIServiceError,
  AIServiceLoading,
} from "@/components/ai-services/AIServiceStates";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useMyPurchasedAIServices } from "@/hooks/useMyPurchasedAIServices";
import type { ClientServiceResponse } from "@/types/aiService.type";

const formatDate = (value?: string | null) => {
  if (!value) return "N/A";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "N/A";

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
};

const DownloadButton = ({
  href,
  icon: Icon,
  label,
}: {
  href?: string | null;
  icon: typeof FileText;
  label: string;
}) => {
  if (href) {
    return (
      <Button type="button" variant="outline" asChild>
      <a href={href} target="_blank" rel="noreferrer">
        <Icon className="size-4" />
        {label}
      </a>
      </Button>
    );
  }

  return (
    <Button type="button" variant="outline" disabled>
      <Icon className="size-4" />
      {label}
    </Button>
  );
};

const PurchasedServiceCard = ({ item }: { item: ClientServiceResponse }) => {
  return (
    <Card className="rounded-lg border bg-background shadow-none">
      <CardContent className="space-y-4 p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-bold text-foreground">
                {item.serviceName}
              </h2>
              {item.serviceType ? (
                <Badge variant="secondary">{item.serviceType}</Badge>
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

        {item.description ? (
          <p className="line-clamp-3 text-sm leading-6 text-muted-foreground">
            {item.description}
          </p>
        ) : null}

        <div className="flex flex-wrap gap-2 border-t pt-4">
          <DownloadButton
            href={item.instructionFile}
            icon={FileText}
            label="Instruction"
          />
          <DownloadButton
            href={item.serviceFile}
            icon={FileArchive}
            label="Source/Data"
          />
          <DownloadButton
            href={item.videoDemo}
            icon={PlayCircle}
            label="Video"
          />
          <Button type="button" variant="ghost" disabled={!item.serviceFile}>
            <Download className="size-4" />
            Download package
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

function MyPurchasedServices() {
  const { data = [], isError, isLoading, refetch } = useMyPurchasedAIServices();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">My Services</h1>
        <p className="mt-1 text-muted-foreground">
          Access AI services you purchased, newest first.
        </p>
      </div>

      {isLoading ? (
        <AIServiceLoading />
      ) : isError ? (
        <AIServiceError onRetry={refetch} />
      ) : data.length === 0 ? (
        <AIServiceEmpty scope="mine" />
      ) : (
        <div className="space-y-5">
          {data.map((item) => (
            <PurchasedServiceCard key={item.clientServiceId} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}

export default MyPurchasedServices;
