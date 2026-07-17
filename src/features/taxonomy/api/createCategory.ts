import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";
import type { Category } from "@/features/taxonomy/types/category.type";
import type { CategoryPayload } from "@/features/taxonomy/types/categoryPayload.type";

export const createCategory = async (
  payload: CategoryPayload,
): Promise<Category> => {
  const res = await api.post<APIResponse<Category>>("/category", payload);
  return res.data.result;
};
