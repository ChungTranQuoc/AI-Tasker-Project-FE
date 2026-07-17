import { createSkill } from "@/features/taxonomy/api/createSkill";
import { deleteSkill } from "@/features/taxonomy/api/deleteSkill";
import { getSkills } from "@/features/taxonomy/api/getSkills";
import { updateSkill } from "@/features/taxonomy/api/updateSkill";
import type { SkillPayload } from "@/features/taxonomy/types/skillPayload.type";

export type { SkillPayload };

export const skillApi = {
  getSkills,
  createSkill,
  updateSkill,
  deleteSkill,
};
