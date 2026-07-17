import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";
import type {
  ProjectCard,
  ProjectDeliverable,
  ProjectMilestone,
} from "@/types/project.type";

const getDownloadFileName = (contentDisposition?: string) => {
  if (!contentDisposition) {
    return null;
  }

  const utf8Match = contentDisposition.match(/filename\*=UTF-8''([^;]+)/i);
  if (utf8Match?.[1]) {
    return decodeURIComponent(utf8Match[1]);
  }

  const filenameMatch = contentDisposition.match(/filename="?([^";]+)"?/i);
  return filenameMatch?.[1] ? decodeURIComponent(filenameMatch[1]) : null;
};

export const projectApi = {
  getMyProjects: async (search = ""): Promise<ProjectCard[]> => {
    const response = await api.get<APIResponse<ProjectCard[]>>("/projects/my", {
      params: { search },
    });

    return response.data.result ?? [];
  },

  getProject: async (projectId: number): Promise<ProjectCard> => {
    const response = await api.get<APIResponse<ProjectCard>>(
      `/projects/${projectId}`,
    );

    return response.data.result;
  },

  getProjectMilestone: async (projectId: number): Promise<ProjectMilestone> => {
    const response = await api.get<APIResponse<ProjectMilestone>>(
      `/projects/${projectId}/milestone`,
    );

    return response.data.result;
  },

  getProjectDeliverables: async (
    projectId: number,
  ): Promise<ProjectDeliverable[]> => {
    const response = await api.get<APIResponse<ProjectDeliverable[]>>(
      `/projects/${projectId}/deliverables`,
    );

    return response.data.result ?? [];
  },

  submitProjectMilestone: async ({
    projectId,
    file,
  }: {
    projectId: number;
    file: File;
  }): Promise<ProjectMilestone> => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await api.post<APIResponse<ProjectMilestone>>(
      `/projects/${projectId}/milestone/submit`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      },
    );

    return response.data.result;
  },

  approveProjectMilestone: async (
    projectId: number,
  ): Promise<ProjectMilestone> => {
    const response = await api.post<APIResponse<ProjectMilestone>>(
      `/projects/${projectId}/milestone/approve`,
    );

    return response.data.result;
  },

  requestProjectRevision: async (
    projectId: number,
  ): Promise<ProjectMilestone> => {
    const response = await api.post<APIResponse<ProjectMilestone>>(
      `/projects/${projectId}/milestone/request-revision`,
    );

    return response.data.result;
  },

  downloadProjectDeliverableFile: async ({
    projectId,
    serviceFileId,
  }: {
    projectId: number;
    serviceFileId: number;
  }): Promise<{ blob: Blob; fileName: string | null }> => {
    const response = await api.get<Blob>(
      `/projects/${projectId}/deliverables/files/${serviceFileId}/download`,
      { responseType: "blob" },
    );

    return {
      blob: response.data,
      fileName: getDownloadFileName(response.headers["content-disposition"]),
    };
  },

  deleteProject: async (projectId: number): Promise<void> => {
    await api.delete<APIResponse<void>>(`/projects/${projectId}`);
  },
};
