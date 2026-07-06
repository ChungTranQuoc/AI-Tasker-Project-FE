import api from "@/configs/api";
import type { APIResponse } from "@/types/auth";
import type { Category } from "@/types/category";

export const categoryApi = {
  getCategories: async (): Promise<Category[]> => {
    const res = await api.get<APIResponse<Category[]>>("/category");
    return Array.isArray(res.data.result) ? res.data.result : [];
  },
};
