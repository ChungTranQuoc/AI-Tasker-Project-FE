import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import CreateAIServiceFields from "@/components/expert/create-service/CreateAIServiceFields";
import CreateAIServiceHeader from "@/components/expert/create-service/CreateAIServiceHeader";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/models/routePath";
import { aiServiceApi } from "@/services/aiServiceApi";
import { categoryApi } from "@/services/categoryApi";
import { skillApi } from "@/services/skillApi";
import type { Category } from "@/types/category";
import type { Skill } from "@/types/skill";
import {
  createAIServiceSchema,
  type CreateAIServiceFormValues,
} from "@/validation/createAIService";

function CreateAIService() {
  const navigate = useNavigate();

  const {
    data: skills = [],
    isError: isSkillError,
    isLoading: isLoadingSkills,
  } = useQuery<Skill[]>({
    queryKey: ["skills"],
    queryFn: skillApi.getSkills,
  }); // Api call to get all skills 

  const {
    data: categories = [],
    isError: isCategoryError,
    isLoading: isLoadingCategories,
  } = useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: categoryApi.getCategories,
  });

  const form = useForm<CreateAIServiceFormValues>({
    resolver: zodResolver(createAIServiceSchema),
    defaultValues: {
      serviceName: "",
      serviceDescription: "",
      serviceFee: 0,
      serviceImage: "",
      videoDemo: "",
      selectedCategoryId: 0,
      selectedSkillIds: [],
    },
  }); 

  const createServiceMutation = useMutation({
    mutationFn: aiServiceApi.createAIService,
    onSuccess: () => {
      toast.success("Create AI service successfully");
      navigate(`${ROUTES.EXPERT_PAGE}/${ROUTES.DASHBOARD_PAGE}`);
    },
    onError: () => {
      toast.error("Create AI service failed");
    },
  }); //Api call to create a new AI service, with success and error handling

  const onSubmit = (values: CreateAIServiceFormValues) => {
    createServiceMutation.mutate(values);
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-8 py-8">
      <CreateAIServiceHeader />

      <form
        id="create-ai-service-form"
        onSubmit={form.handleSubmit(onSubmit)}
        className="rounded-xl border bg-white p-10 shadow-sm"
      >
        <CreateAIServiceFields
          categories={categories}
          control={form.control}
          isCategoryError={isCategoryError}
          isLoadingCategories={isLoadingCategories}
          isSkillError={isSkillError}
          isLoadingSkills={isLoadingSkills}
          skills={skills}
        />



        <div className="mt-8 flex justify-end gap-3 border-t pt-6">
          <Button type="button" variant="outline" onClick={() => navigate(-1)}>
            Cancel
          </Button>

          <Button
            type="submit"
            disabled={createServiceMutation.isPending}
            className="bg-emerald-950 text-white hover:bg-emerald-900"
          >
            {createServiceMutation.isPending
              ? "Publishing..."
              : "Publish Service"}
          </Button>
        </div>
      </form>
    </div>
  );
}

export default CreateAIService;
