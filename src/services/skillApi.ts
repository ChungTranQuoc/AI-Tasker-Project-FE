import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";
import type { Skill } from "@/types/skill";

export const skillApi = {
  getSkills: async (): Promise<Skill[]> => {
    const res = await api.get<APIResponse<Skill[]>>("/skill");
    return Array.isArray(res.data.result) ? res.data.result : [];
  },
};
