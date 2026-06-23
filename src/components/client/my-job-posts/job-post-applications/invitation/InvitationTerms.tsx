import { Controller, useWatch, type UseFormReturn } from "react-hook-form";
import { ShieldCheck } from "lucide-react";

import { Checkbox } from "@/components/ui/checkbox";
import { formatUsd } from "../../../../../utils/jobPostApplications.utils";
import type { InvitationFormValues } from "@/validation/invitation";

const PLATFORM_FEE_RATE = 0.1;

type InvitationTermsProps = {
  form: UseFormReturn<InvitationFormValues>;
  disabled: boolean;
};

/**
 * Hiển thị điều khoản giao dịch và bắt buộc client xác nhận phí sàn 10%.
 */
function InvitationTerms({ form, disabled }: InvitationTermsProps) {
  const projectValue =
    useWatch({
      control: form.control,
      name: "finalOfferedPrice",
    }) || 0;
  const platformFee = Math.round(projectValue * PLATFORM_FEE_RATE * 100) / 100;
  const estimatedTotal = Math.round((projectValue + platformFee) * 100) / 100;

  return (
    <section className="rounded-xl border bg-muted/30 p-4">
      <div className="flex items-start gap-3">
        <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" />
        <div>
          <h3 className="font-semibold">Điều khoản gửi lời mời</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-xs leading-5 text-muted-foreground">
            <li>
              Client xác nhận phạm vi công việc, kết quả bàn giao, giá và
              timeline phía trên là nội dung cuối cùng gửi tới Expert.
            </li>
            <li>
              AITasker áp dụng phí nền tảng bằng 10% tổng giá trị dự án. Khoản
              phí này được cộng vào tổng số tiền Client thanh toán.
            </li>
            <li>
              Dự án chỉ được xác lập sau khi Expert chấp nhận lời mời và đồng ý
              điều khoản. Lời mời hết hạn sau 24 giờ.
            </li>
            <li>
              Mọi thay đổi sau khi Expert chấp nhận cần được hai bên thống nhất
              và lưu lại trên hệ thống.
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-4 space-y-2 rounded-lg border bg-background p-3 text-sm">
        <div className="flex justify-between gap-4">
          <span className="text-muted-foreground">Project value</span>
          <span>{formatUsd(projectValue)}</span>
        </div>
        <div className="flex justify-between gap-4">
          <span className="text-muted-foreground">Platform fee (10%)</span>
          <span>{formatUsd(platformFee)}</span>
        </div>
        <div className="flex justify-between gap-4 border-t pt-2 font-semibold">
          <span>Estimated total</span>
          <span>{formatUsd(estimatedTotal)}</span>
        </div>
      </div>

      <Controller
        name="clientAcceptedTerms"
        control={form.control}
        render={({ field, fieldState }) => (
          <div className="mt-4">
            <label className="flex cursor-pointer items-start gap-3">
              <Checkbox
                checked={field.value}
                disabled={disabled}
                aria-invalid={fieldState.invalid}
                onCheckedChange={(checked) => field.onChange(checked === true)}
              />
              <span className="text-sm leading-5">
                Tôi đã đọc, hiểu và đồng ý với các điều khoản trên, bao gồm phí
                nền tảng 10% trên tổng giá trị dự án.
              </span>
            </label>

            {fieldState.error && (
              <p className="mt-2 text-sm text-destructive">
                {fieldState.error.message}
              </p>
            )}
          </div>
        )}
      />
    </section>
  );
}

export default InvitationTerms;
