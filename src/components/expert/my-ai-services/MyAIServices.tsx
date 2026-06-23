import {
  AIServiceEmpty,
  AIServiceError,
  AIServiceLoading,
} from "@/components/ai-services/AIServiceStates";
import { useMyAIServices } from "@/hooks/useMyAIServices";

import MyAIServiceCard from "./MyAIServiceCard";

function MyAIServices() {
  const {
    data: services = [],
    isLoading,
    isError,
    refetch,
  } = useMyAIServices();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">My AI Services</h1>
        <p className="mt-1 text-muted-foreground">
          Manage the AI services you publish to the marketplace
        </p>
      </div>

      {isLoading ? (
        <AIServiceLoading />
      ) : isError ? (
        <AIServiceError onRetry={refetch} />
      ) : services.length === 0 ? (
        <AIServiceEmpty scope="mine" />
      ) : (
        <div className="space-y-5">
          {services.map((service) => (
            <MyAIServiceCard key={service.serviceId} service={service} />
          ))}
        </div>
      )}
    </div>
  );
}

export default MyAIServices;
