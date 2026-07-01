import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import CreateAIServiceFields from "@/components/expert/create-service/CreateAIServiceFields";
import CreateAIServiceHeader from "@/components/expert/create-service/CreateAIServiceHeader";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/models/routePath";
import { aiServiceApi } from "@/services/aiServiceApi";
import {
  createAIServiceSchema,
  type CreateAIServiceFormValues,
} from "@/validation/createAIService";

function CreateAIService() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const form = useForm<CreateAIServiceFormValues>({
    resolver: zodResolver(createAIServiceSchema),
    mode: "onBlur",
    defaultValues: {
      serviceName: "",
      serviceDescription: "",
      serviceFee: 0,
      serviceImage: undefined,
      videoDemo: undefined,
      selectedCategoryId: 0,
      selectedSkillIds: [],
      docFile: undefined,
      sourceFile: undefined,
    },
  });

  const getErrorMessage = (error: unknown) => {
    if (error instanceof Error) return error.message;
    if (
      typeof error === "object" &&
      error !== null &&
      "message" in error &&
      typeof error.message === "string"
    ) return error.message;
    return "Create AI service failed";
  };

  const createServiceMutation = useMutation({
    mutationFn: aiServiceApi.createAIService,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-ai-services"] });
      queryClient.invalidateQueries({ queryKey: ["ai-services"] });
      toast.success("Create AI service successfully");
      navigate(`${ROUTES.EXPERT_PAGE}/${ROUTES.MYAISERVICES}`);
    },
    onError: (error) => {
      const message = getErrorMessage(error);
      console.error("Create AI service failed:", error);
      toast.error(message);
    },
  });

  const onSubmit = (values: CreateAIServiceFormValues) => {
    createServiceMutation.mutate(values);
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-8 py-8">
      <CreateAIServiceHeader />

      <form
        id="create-ai-service-form"
        onSubmit={form.handleSubmit(onSubmit)}
        className="rounded-xl border bg-card p-10 shadow-sm"
      >
        <CreateAIServiceFields control={form.control} />

        <div className="mt-8 flex justify-end gap-3 border-t pt-6">
          <Button type="button" variant="outline" onClick={() => navigate(-1)}>
            Cancel
          </Button>

          <Button
            type="submit"
            disabled={createServiceMutation.isPending}
            className="bg-primary text-primary-foreground hover:bg-primary-dark"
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
