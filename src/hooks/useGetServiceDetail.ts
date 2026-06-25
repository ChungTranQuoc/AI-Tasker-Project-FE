import { useQuery } from "@tanstack/react-query";
import { updateAIServiceApi } from "@/services/updateAIServiceApi";

export const useGetServiceDetail = (serviceId: number) => {
  return useQuery({
    queryKey: ["my-ai-service-detail", serviceId],
    queryFn: () => updateAIServiceApi.getServiceDetail(serviceId),
    enabled: serviceId > 0,
  });
};
