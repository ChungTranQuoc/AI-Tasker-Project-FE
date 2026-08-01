import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

import CreateAIServiceFields from "@/components/expert/create-service/CreateAIServiceFields";
import CreateAIServiceHeader from "@/components/expert/create-service/CreateAIServiceHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { aiServicesQueryKeys } from "@/hooks/useInfiniteAIServices";
import { ROUTES } from "@/models/routePath";
import type { RootState } from "@/redux/store";
import { aiServiceApi } from "@/services/aiServiceApi";
import {
  getExpertVerificationMessage,
  isExpertVerified,
} from "@/utils/expertProfile";
import {
  createAIServiceSchema,
  type CreateAIServiceFormValues,
} from "@/validation/createAIService";

function CreateAIService() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const expertProfile = useSelector(
    (state: RootState) => state.currentUser?.expertProfile,
  );
  const verified = isExpertVerified(expertProfile);

  const form = useForm<CreateAIServiceFormValues>({
    resolver: zodResolver(createAIServiceSchema),
    mode: "onChange",
    reValidateMode: "onChange",
    shouldFocusError: true,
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
    return "Tạo dịch vụ AI thất bại";
  };

  const createServiceMutation = useMutation({
    mutationFn: aiServiceApi.createAIService,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-ai-services"] });
      queryClient.invalidateQueries({ queryKey: aiServicesQueryKeys.all });
      toast.success("Đã gửi dịch vụ AI để quản trị viên xét duyệt");
      navigate(`${ROUTES.EXPERT_PAGE}/${ROUTES.REVIEW_CENTER}`);
    },
    onError: (error) => {
      const message = getErrorMessage(error);
      console.error("Tạo dịch vụ AI thất bại:", error);
      toast.error(message);
    },
  });

  const onSubmit = (values: CreateAIServiceFormValues) => {
    if (!verified) {
      toast.error(getExpertVerificationMessage(expertProfile));
      return;
    }

    createServiceMutation.mutate(values);
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-8 py-8">
      <CreateAIServiceHeader />

      {!verified ? (
        <Card className="mb-6 border-amber-200 bg-amber-50">
          <CardContent className="p-4 text-sm font-medium text-amber-800">
            {getExpertVerificationMessage(expertProfile)}
          </CardContent>
        </Card>
      ) : null}

      <form
        id="create-ai-service-form"
        onSubmit={form.handleSubmit(onSubmit, () => {
          toast.error("Vui lòng kiểm tra lại các trường chưa hợp lệ");
        })}
        className="rounded-xl border bg-card p-10 shadow-sm"
      >
        <CreateAIServiceFields control={form.control} />

        <div className="mt-8 flex justify-end gap-3 border-t pt-6">
          <Button type="button" variant="outline" onClick={() => navigate(-1)}>
            Hủy
          </Button>

          <Button
            type="submit"
            disabled={createServiceMutation.isPending || !verified}
            className="bg-primary text-primary-foreground hover:bg-primary-dark"
          >
            {createServiceMutation.isPending
              ? "Đang gửi..."
              : "Gửi để xét duyệt"}
          </Button>
        </div>
      </form>
    </div>
  );
}

export default CreateAIService;
