import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";
import type { ProjectCard } from "@/types/project.type";

export const projectApi = {
  getMyProjects: async (search = ""): Promise<ProjectCard[]> => {
    const response = await api.get<APIResponse<ProjectCard[]>>("/projects/my", {
      params: { search },
    });

    return response.data.result ?? [];
  },
};
