import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";
import type { Category } from "@/features/taxonomy/types/category.type";
import type { CategoryPayload } from "@/features/taxonomy/types/categoryPayload.type";

export const updateCategory = async ({
  categoryId,
  payload,
}: {
  categoryId: number;
  payload: CategoryPayload;
}): Promise<Category> => {
  const res = await api.put<APIResponse<Category>>(
    `/category/${categoryId}`,
    payload,
  );
  return res.data.result;
};
