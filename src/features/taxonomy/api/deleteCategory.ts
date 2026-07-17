import api from "@/configs/api";

export const deleteCategory = async (categoryId: number): Promise<void> => {
  await api.delete(`/category/${categoryId}`);
};
