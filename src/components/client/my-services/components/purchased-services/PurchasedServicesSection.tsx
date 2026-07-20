import { Sparkles } from "lucide-react";

import {
  AIServiceError,
  AIServiceLoading,
} from "@/components/ai-services/AIServiceStates";
import type { ClientServiceResponse } from "@/types/aiService.type";

import EmptyState from "../shared/EmptyState";
import PurchasedServiceCard from "./PurchasedServiceCard";

type PurchasedServicesSectionProps = {
  isError: boolean;
  isLoading: boolean;
  onRetry: () => void;
  onReviewService: (service: ClientServiceResponse) => void;
  onSelectService: (service: ClientServiceResponse) => void;
  services: ClientServiceResponse[];
};

const PurchasedServicesSection = ({
  isError,
  isLoading,
  onRetry,
  onReviewService,
  onSelectService,
  services,
}: PurchasedServicesSectionProps) => {
  if (isLoading) return <AIServiceLoading />;

  if (isError) return <AIServiceError onRetry={onRetry} />;

  if (services.length === 0) {
    return (
      <EmptyState
        icon={Sparkles}
        title="No purchased AI services"
        description="AI services you buy from the marketplace will appear here."
      />
    );
  }

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      {services.map((item) => (
        <PurchasedServiceCard
          key={item.clientServiceId ?? item.serviceId}
          item={item}
          onReview={() => onReviewService(item)}
          onViewDetail={() => onSelectService(item)}
        />
      ))}
    </div>
  );
};

export default PurchasedServicesSection;
