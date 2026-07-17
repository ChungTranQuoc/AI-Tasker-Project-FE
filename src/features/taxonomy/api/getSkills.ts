import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";
import type { Skill } from "@/features/taxonomy/types/skill.type";

export const getSkills = async (): Promise<Skill[]> => {
  const res = await api.get<APIResponse<Skill[]>>("/skill");
  return Array.isArray(res.data.result) ? res.data.result : [];
};
