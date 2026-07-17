import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";
import type { Skill } from "@/features/taxonomy/types/skill.type";
import type { SkillPayload } from "@/features/taxonomy/types/skillPayload.type";

export const updateSkill = async ({
  skillId,
  payload,
}: {
  skillId: number;
  payload: SkillPayload;
}): Promise<Skill> => {
  const res = await api.put<APIResponse<Skill>>(`/skill/${skillId}`, payload);
  return res.data.result;
};
