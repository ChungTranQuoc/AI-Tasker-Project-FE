import { Controller, type UseFormReturn } from "react-hook-form";
import { ShieldCheck } from "lucide-react";

import { Checkbox } from "@/components/ui/checkbox";
import TermsDocumentLink from "@/components/invitations/TermsDocumentLink";
import type { InvitationFormValues } from "@/validation/invitation";

type InvitationTermsProps = {
  form: UseFormReturn<InvitationFormValues>;
  disabled: boolean;
};

/**
 * Shows the client confirmation terms before sending an invitation.
 */
function InvitationTerms({ form, disabled }: InvitationTermsProps) {
  return (
    <section className="rounded-xl border border-primary/20 bg-primary/5 p-4 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
          <ShieldCheck className="size-5" />
        </div>
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-foreground">
            Điều khoản lời mời
          </h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-xs leading-5 text-muted-foreground">
            <li>
              Khách hàng xác nhận phạm vi, sản phẩm bàn giao, mức giá đề nghị và thời gian ở trên là thông tin cuối cùng gửi tới chuyên gia.
            </li>
            <li>
              Dự án chỉ được tạo sau khi chuyên gia chấp nhận lời mời và đồng ý với các điều khoản dự án.
            </li>
            <li>
              Lời mời sẽ hết hạn sau 24 giờ nếu chuyên gia không phản hồi.
            </li>
            <li>
              Mọi thay đổi sau khi chấp nhận phải được cả hai bên đồng ý và ghi nhận trên hệ thống.
            </li>
          </ul>
          <p className="mt-3 text-xs leading-5 text-muted-foreground">
            Các nội dung trên là phần tóm tắt. Bạn nên đọc toàn văn trước khi
            gửi lời mời.{" "}
            <TermsDocumentLink label="Xem điều khoản và hợp đồng" />
          </p>
        </div>
      </div>

      <Controller
        name="clientAcceptedTerms"
        control={form.control}
        render={({ field, fieldState }) => (
          <div className="mt-4">
            <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-primary/20 bg-background px-3 py-3 transition-colors hover:bg-primary/5">
              <Checkbox
                checked={field.value}
                disabled={disabled}
                aria-invalid={fieldState.invalid}
                className="size-5 shrink-0 border-2 data-[state=checked]:border-primary data-[state=checked]:bg-primary"
                onCheckedChange={(checked) => field.onChange(checked === true)}
              />
              <span className="text-sm font-medium leading-5 text-foreground">
                Tôi đã đọc, hiểu và đồng ý với các điều khoản lời mời cùng
                điều khoản và hợp đồng của AITaster.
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
