import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import UpdateAIServiceFields from "@/components/expert/update-service/UpdateAIServiceFields";
import CreateAIServiceHeader from "@/components/expert/create-service/CreateAIServiceHeader";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/models/routePath";
import { useGetServiceDetail } from "@/hooks/useGetServiceDetail";
import { useUpdateAIService } from "@/hooks/useUpdateAIService";
import {
  updateAIServiceSchema,
  type UpdateAIServiceFormValues,
} from "@/validation/updateAIService";

function UpdateAIService() {
  const navigate = useNavigate();
  const { serviceId } = useParams<{ serviceId: string }>();
  const parsedServiceId = Number(serviceId);

  const { data: service, isLoading: isLoadingService } = useGetServiceDetail(parsedServiceId);
  const updateServiceMutation = useUpdateAIService(parsedServiceId);

  const form = useForm<UpdateAIServiceFormValues>({
    resolver: zodResolver(updateAIServiceSchema),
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

  // Đổ dữ liệu vào form sau khi tải xong chi tiết service.
  useEffect(() => {
    if (service) {
      form.reset({
        serviceName: service.serviceName,
        serviceDescription: service.serviceDescription,
        serviceFee: service.serviceFee,
        serviceImage: undefined,
        videoDemo: undefined,
        selectedCategoryId: service.category?.categoryId ?? 0,
        selectedSkillIds: service.skills?.map((skill) => skill.skillId) ?? [],
        docFile: undefined,
        sourceFile: undefined,
      });
    }
  }, [service, form]);

  const getErrorMessage = (error: unknown) => {
    if (error instanceof Error) return error.message;
    if (
      typeof error === "object" &&
      error !== null &&
      "message" in error &&
      typeof error.message === "string"
    )
      return error.message;
    return "Update AI service failed";
  };

  const onSubmit = (values: UpdateAIServiceFormValues) => {
    updateServiceMutation.mutate({
      ...values,
      currentServiceImage: service?.serviceImage,
      currentVideoDemo: service?.videoDemo,
    }, {
      onSuccess: () => {
        toast.success("Update AI service successfully");
        navigate(`${ROUTES.EXPERT_PAGE}/${ROUTES.MYAISERVICES}`);
      },
      onError: (error) => {
        const message = getErrorMessage(error);
        console.error("Update AI service failed:", error);
        toast.error(message);
      },
    });
  };

  if (isLoadingService) {
    return (
      <div className="mx-auto w-full max-w-6xl px-8 py-8">
        <div className="flex min-h-[400px] items-center justify-center">
          <p className="text-muted-foreground">Loading service...</p>
        </div>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="mx-auto w-full max-w-6xl px-8 py-8">
        <div className="flex min-h-[400px] items-center justify-center">
          <p className="text-muted-foreground">Service not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-8 py-8">
      <CreateAIServiceHeader />

      <form
        id="update-ai-service-form"
        onSubmit={form.handleSubmit(onSubmit)}
        className="rounded-xl border bg-card p-10 shadow-sm"
      >
        <UpdateAIServiceFields
          control={form.control}
          initialService={{
            serviceImage: service.serviceImage,
            videoDemo: service.videoDemo,
            hasExistingDocFile: !!service.serviceFileResponse?.productFile,
            hasExistingSourceFile: !!service.serviceFileResponse?.productFile,
          }}
        />

        <div className="mt-8 flex justify-end gap-3 border-t pt-6">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate(`${ROUTES.EXPERT_PAGE}/${ROUTES.MYAISERVICES}`)}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            disabled={updateServiceMutation.isPending}
            className="bg-primary text-primary-foreground hover:bg-primary-dark"
          >
            {updateServiceMutation.isPending ? "Updating..." : "Update Service"}
          </Button>
        </div>
      </form>
    </div>
  );
}

export default UpdateAIService;
