import api from "@/configs/api";

export const deleteSkill = async (skillId: number): Promise<void> => {
  await api.delete(`/skill/${skillId}`);
};
