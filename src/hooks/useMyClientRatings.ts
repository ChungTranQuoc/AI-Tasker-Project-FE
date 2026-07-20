import { useQueries } from "@tanstack/react-query";

import { clientProjectRatingQueryKeys } from "@/hooks/useClientProjectRating";
import { clientServiceRatingQueryKeys } from "@/hooks/useCreateClientServiceRating";
import { clientProjectRatingApi } from "@/services/clientProjectRatingApi";
import { clientServiceRatingApi } from "@/services/clientServiceRatingApi";
import type {
  ClientOwnReview,
  ClientRatingRecord,
} from "@/types/clientRating.type";
import type { ClientServiceResponse } from "@/types/aiService.type";
import type { ProjectCard } from "@/types/project.type";

const getRatingTimestamp = (review: ClientOwnReview) => {
  const value = review.rating.updateAt ?? review.rating.createAt;
  return value ? new Date(value).getTime() : 0;
};

export function useMyClientRatings({
  projects,
  services,
}: {
  projects: ProjectCard[];
  services: ClientServiceResponse[];
}) {
  const validProjects = projects.filter(
    (project): project is ProjectCard & { projectId: number } =>
      Boolean(project.projectId),
  );

  const serviceQueries = useQueries({
    queries: services.map((service) => ({
      queryKey: clientServiceRatingQueryKeys.my(service.serviceId),
      queryFn: () => clientServiceRatingApi.getMy(service.serviceId),
      retry: false,
    })),
  });

  const projectQueries = useQueries({
    queries: validProjects.map((project) => ({
      queryKey: clientProjectRatingQueryKeys.my(project.projectId),
      queryFn: () => clientProjectRatingApi.getMy(project.projectId),
      retry: false,
    })),
  });

  const serviceReviews: ClientOwnReview[] = serviceQueries.flatMap(
    (query, index) => {
      const rating = query.data;
      const service = services[index];
      if (!rating || !service) return [];

      return [
        {
          rating: rating as ClientRatingRecord,
          sourceId: service.serviceId,
          sourceTitle:
            rating.expertServiceName || service.serviceName || "AI Service",
          sourceType: "AI_SERVICE" as const,
        },
      ];
    },
  );

  const projectReviews: ClientOwnReview[] = projectQueries.flatMap(
    (query, index) => {
      const rating = query.data;
      const project = validProjects[index];
      if (!rating || !project) return [];

      return [
        {
          rating: rating as ClientRatingRecord,
          sourceId: project.projectId,
          sourceTitle: rating.projectTitle || project.title || "Project",
          sourceType: "PROJECT" as const,
        },
      ];
    },
  );

  const reviews = [...serviceReviews, ...projectReviews].sort(
    (left, right) => getRatingTimestamp(right) - getRatingTimestamp(left),
  );
  const allQueries = [...serviceQueries, ...projectQueries];

  return {
    reviews,
    isLoading: allQueries.some((query) => query.isLoading),
    isError: allQueries.some((query) => query.isError),
    refetch: async () => {
      await Promise.all(allQueries.map((query) => query.refetch()));
    },
  };
}
