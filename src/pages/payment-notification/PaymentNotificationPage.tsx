import type { ReactNode } from "react";

import { AlertTriangle, CheckCircle2, X } from "lucide-react";

type PaymentNotificationVariant = "success" | "cancel" | "error";

type PaymentNotificationPageProps = {
  variant: PaymentNotificationVariant;
  eyebrow?: string;
  title: string;
  description: string;
  primaryAction?: string;
  secondaryAction?: string;
  supportText?: ReactNode;
};

const iconMap = {
  success: CheckCircle2,
  cancel: AlertTriangle,
  error: X,
};

function PaymentNotificationPage({
  variant,
  eyebrow = "Payment Service",
  title,
  description,
  primaryAction,
  secondaryAction,
  supportText,
}: PaymentNotificationPageProps) {
  const Icon = iconMap[variant];

  return (
    <main className="min-h-screen border-t-4 border-violet-600 bg-[#f4f4f5] px-6 py-8 text-slate-950">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-3xl flex-col">
        <header className="flex items-center justify-between text-xs font-semibold">
          <span>{eyebrow}</span>
          {variant !== "success" && (
            <span className="text-[10px] uppercase tracking-[0.18em] text-slate-500">
              Support
            </span>
          )}
        </header>

        <section className="flex flex-1 items-center justify-center py-14">
          <div className="w-full max-w-md rounded-md border border-slate-200 bg-white px-8 py-9 text-center shadow-sm">
            <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-slate-100">
              <div className="flex size-9 items-center justify-center rounded-full border border-slate-950">
                <Icon className="size-5" />
              </div>
            </div>

            <h1 className="mt-7 text-2xl font-bold tracking-tight">{title}</h1>
            <p className="mx-auto mt-4 max-w-xs text-sm leading-6 text-slate-600">
              {description}
            </p>

            {(primaryAction || secondaryAction) && (
              <div className="mt-8 space-y-3">
                {primaryAction && (
                  <button
                    type="button"
                    className="h-11 w-full rounded-md bg-black px-4 text-sm font-semibold text-white"
                  >
                    {primaryAction}
                  </button>
                )}

                {secondaryAction && (
                  <button
                    type="button"
                    className="h-11 w-full rounded-md border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-950"
                  >
                    {secondaryAction}
                  </button>
                )}
              </div>
            )}

            {supportText && (
              <div className="mt-8 border-t border-slate-200 pt-5 text-xs text-slate-500">
                {supportText}
              </div>
            )}
          </div>
        </section>

        <footer className="pb-6 text-center text-[10px] uppercase tracking-wide text-slate-400">
          <div className="mb-4 flex justify-center gap-6 normal-case tracking-normal text-slate-600">
            <span>Support</span>
            <span>Privacy</span>
            <span>Terms</span>
          </div>
          © 2024 Payment Systems Inc. All rights reserved.
        </footer>
      </div>
    </main>
  );
}

export default PaymentNotificationPage;

