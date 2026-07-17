import { filterAIServices } from "@/features/admin/content-moderation/api/filterAIServices";
import { filterJobPosts } from "@/features/admin/content-moderation/api/filterJobPosts";
import { removeAIService } from "@/features/admin/content-moderation/api/removeAIService";
import { removeJobPost } from "@/features/admin/content-moderation/api/removeJobPost";

export const adminContentApi = {
  filterJobPosts,
  removeJobPost,
  filterAIServices,
  removeAIService,
};
