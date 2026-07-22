import { applicationApi } from "@/services/applicationApi";
import type { ExpertApplicationResponse, SubmitJobApplicationVariables } from "@/types/application.type";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { toast } from "react-toastify";

type UseSubmitJobApplicationOptions = {
  onSuccess?: (data: ExpertApplicationResponse) => void;
};

export function useSubmitJobApplication(
  options: UseSubmitJobApplicationOptions = {},
) {
  const queryClient = useQueryClient();

  return useMutation<
  // Khai báo kiểu dữ liệu cho useMutation.
    ExpertApplicationResponse,
    unknown,
    SubmitJobApplicationVariables
  >({
    mutationFn: applicationApi.submitApplication,

    onSuccess: async (data) => {
      toast.success("Đã gửi hồ sơ ứng tuyển thành công");

     // Gọi lại API để lấy data mới sau khi gửi form.
      await queryClient.invalidateQueries({
        queryKey: ["job-posts"],
      });

      await queryClient.invalidateQueries({
        queryKey: ["my-applications"],
      });

      options.onSuccess?.(data); // Gọi hàm xử lý thành công nếu có.
    },

    onError: (error) => {
      const message = isAxiosError<{ messages?: string }>(error)
        ? error.response?.data?.messages
        : undefined;

      toast.error(message ?? "Gửi hồ sơ ứng tuyển thất bại");
    },
  });
}
