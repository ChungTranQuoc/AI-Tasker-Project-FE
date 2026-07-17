import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";
import type { Skill } from "@/features/taxonomy/types/skill.type";
import type { SkillPayload } from "@/features/taxonomy/types/skillPayload.type";

export const createSkill = async (payload: SkillPayload): Promise<Skill> => {
  const res = await api.post<APIResponse<Skill>>("/skill", payload);
  return res.data.result;
};
