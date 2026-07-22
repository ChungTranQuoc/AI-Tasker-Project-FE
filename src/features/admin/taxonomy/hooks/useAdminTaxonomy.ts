import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { createCategory } from "@/features/taxonomy/api/createCategory";
import { createSkill } from "@/features/taxonomy/api/createSkill";
import { deleteCategory } from "@/features/taxonomy/api/deleteCategory";
import { deleteSkill } from "@/features/taxonomy/api/deleteSkill";
import { getCategories } from "@/features/taxonomy/api/getCategories";
import { getSkills } from "@/features/taxonomy/api/getSkills";
import { updateCategory } from "@/features/taxonomy/api/updateCategory";
import { updateSkill } from "@/features/taxonomy/api/updateSkill";
import type { Category } from "@/features/taxonomy/types/category.type";
import type { CategoryPayload } from "@/features/taxonomy/types/categoryPayload.type";
import type { Skill } from "@/features/taxonomy/types/skill.type";
import type { SkillPayload } from "@/features/taxonomy/types/skillPayload.type";
import { getApiErrorMessage } from "@/utils/apiErrorMessage";
import type {
  TaxonomyRow,
  TaxonomyTab,
  TaxonomyTarget,
} from "@/features/admin/taxonomy/types/adminTaxonomy.type";

export const categoriesQueryKey = ["admin", "taxonomy", "categories"] as const;
export const skillsQueryKey = ["admin", "taxonomy", "skills"] as const;

export const useAdminTaxonomy = () => {
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<TaxonomyTab>("CATEGORY");
  const [search, setSearch] = useState("");
  const [formTarget, setFormTarget] = useState<TaxonomyTarget | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<TaxonomyTarget | null>(null);

  const categoriesQuery = useQuery({
    queryKey: categoriesQueryKey,
    queryFn: getCategories,
  });
  const skillsQuery = useQuery({
    queryKey: skillsQueryKey,
    queryFn: getSkills,
  });

  const createCategoryMutation = useMutation({
    mutationFn: createCategory,
    onSuccess: async () => {
      toast.success("Đã tạo danh mục");
      setFormTarget(null);
      await queryClient.invalidateQueries({ queryKey: categoriesQueryKey });
    },
    onError: (error) =>
      toast.error(getApiErrorMessage(error, "Tạo danh mục thất bại")),
  });
  const updateCategoryMutation = useMutation({
    mutationFn: updateCategory,
    onSuccess: async () => {
      toast.success("Đã cập nhật danh mục");
      setFormTarget(null);
      await queryClient.invalidateQueries({ queryKey: categoriesQueryKey });
    },
    onError: (error) =>
      toast.error(getApiErrorMessage(error, "Cập nhật danh mục thất bại")),
  });
  const deleteCategoryMutation = useMutation({
    mutationFn: deleteCategory,
    onSuccess: async () => {
      toast.success("Đã xóa danh mục");
      setDeleteTarget(null);
      await queryClient.invalidateQueries({ queryKey: categoriesQueryKey });
    },
    onError: (error) =>
      toast.error(getApiErrorMessage(error, "Xóa danh mục thất bại")),
  });
  const createSkillMutation = useMutation({
    mutationFn: createSkill,
    onSuccess: async () => {
      toast.success("Đã tạo kỹ năng");
      setFormTarget(null);
      await queryClient.invalidateQueries({ queryKey: skillsQueryKey });
    },
    onError: (error) =>
      toast.error(getApiErrorMessage(error, "Tạo kỹ năng thất bại")),
  });
  const updateSkillMutation = useMutation({
    mutationFn: updateSkill,
    onSuccess: async () => {
      toast.success("Đã cập nhật kỹ năng");
      setFormTarget(null);
      await queryClient.invalidateQueries({ queryKey: skillsQueryKey });
    },
    onError: (error) =>
      toast.error(getApiErrorMessage(error, "Cập nhật kỹ năng thất bại")),
  });
  const deleteSkillMutation = useMutation({
    mutationFn: deleteSkill,
    onSuccess: async () => {
      toast.success("Đã xóa kỹ năng");
      setDeleteTarget(null);
      await queryClient.invalidateQueries({ queryKey: skillsQueryKey });
    },
    onError: (error) =>
      toast.error(getApiErrorMessage(error, "Xóa kỹ năng thất bại")),
  });

  const visibleCategories = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    return (categoriesQuery.data ?? []).filter((item) =>
      [item.categoryName, item.slug, item.description]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(keyword)),
    );
  }, [categoriesQuery.data, search]);

  const visibleSkills = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    return (skillsQuery.data ?? []).filter((item) =>
      [item.skillName, item.slug, item.description]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(keyword)),
    );
  }, [search, skillsQuery.data]);

  const activeRows: TaxonomyRow[] =
    tab === "CATEGORY"
      ? visibleCategories.map((item) => ({
          id: item.categoryId,
          name: item.categoryName,
          slug: item.slug,
          description: item.description,
          raw: item,
        }))
      : visibleSkills.map((item) => ({
          id: item.skillId,
          name: item.skillName,
          slug: item.slug,
          description: item.description,
          raw: item,
        }));

  const refresh = () => {
    void categoriesQuery.refetch();
    void skillsQuery.refetch();
  };

  const submitTaxonomyForm = (payload: CategoryPayload | SkillPayload) => {
    if (!formTarget) return;

    if (formTarget.type === "CATEGORY") {
      const item = formTarget.item as Category | undefined;
      if (item) {
        updateCategoryMutation.mutate({
          categoryId: item.categoryId,
          payload: payload as CategoryPayload,
        });
      } else {
        createCategoryMutation.mutate(payload as CategoryPayload);
      }
      return;
    }

    const item = formTarget.item as Skill | undefined;
    if (item) {
      updateSkillMutation.mutate({
        skillId: item.skillId,
        payload: payload as SkillPayload,
      });
    } else {
      createSkillMutation.mutate(payload as SkillPayload);
    }
  };

  const confirmDeleteTaxonomy = () => {
    if (!deleteTarget?.item) return;
    if (deleteTarget.type === "CATEGORY") {
      deleteCategoryMutation.mutate(
        (deleteTarget.item as Category).categoryId,
      );
    } else {
      deleteSkillMutation.mutate((deleteTarget.item as Skill).skillId);
    }
  };

  return {
    activeRows,
    categoriesQuery,
    confirmDeleteTaxonomy,
    deleteTarget,
    formTarget,
    isDeletePending:
      deleteCategoryMutation.isPending || deleteSkillMutation.isPending,
    isFormPending:
      createCategoryMutation.isPending ||
      updateCategoryMutation.isPending ||
      createSkillMutation.isPending ||
      updateSkillMutation.isPending,
    refresh,
    search,
    setDeleteTarget,
    setFormTarget,
    setSearch,
    setTab,
    skillsQuery,
    submitTaxonomyForm,
    tab,
  };
};
