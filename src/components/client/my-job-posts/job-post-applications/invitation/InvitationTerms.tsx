import { Controller, type UseFormReturn } from "react-hook-form";
import { ShieldCheck } from "lucide-react";

import { Checkbox } from "@/components/ui/checkbox";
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
            Invitation terms
          </h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-xs leading-5 text-muted-foreground">
            <li>
              The client confirms that the scope, deliverables, offered price,
              and timeline above are the final details sent to the expert.
            </li>
            <li>
              The project is created only after the expert accepts the
              invitation and agrees to the project terms.
            </li>
            <li>
              This invitation expires after 24 hours if the expert does not
              respond.
            </li>
            <li>
              Any changes after acceptance must be agreed by both parties and
              recorded in the system.
            </li>
          </ul>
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
                I have read, understood, and agree to the invitation terms
                above.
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
