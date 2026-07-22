import type { ReactNode } from "react";
import { AlertTriangle, CheckCircle2, X } from "lucide-react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { ROUTES } from "@/models/routePath";
import type { RootState } from "@/redux/store";

type PaymentNotificationVariant = "success" | "cancel" | "error";

type PaymentNotificationViewProps = {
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

function PaymentNotificationView({
  variant,
  eyebrow = "Dịch vụ thanh toán",
  title,
  description,
  primaryAction,
  secondaryAction,
  supportText,
}: PaymentNotificationViewProps) {
  const Icon = iconMap[variant];
  const navigate = useNavigate();
  const userInfo = useSelector((state: RootState) => state.currentUser);
  const dashboardBase =
    userInfo?.role === "EXPERT" ? ROUTES.EXPERT_PAGE : ROUTES.CLIENT_PAGE;

  return (
    <main className="min-h-screen border-t-4 border-primary bg-background px-6 py-8 text-foreground">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-3xl flex-col">
        <header className="flex items-center justify-between text-xs font-semibold">
          <span>{eyebrow}</span>
          {variant !== "success" ? (
            <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Hỗ trợ
            </span>
          ) : null}
        </header>

        <section className="flex flex-1 items-center justify-center py-14">
          <div className="w-full max-w-md rounded-md border border-border bg-card px-8 py-9 text-center shadow-sm">
            <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-muted">
              <div className="flex size-9 items-center justify-center rounded-full border border-primary text-primary">
                <Icon className="size-5" />
              </div>
            </div>

            <h1 className="mt-7 text-2xl font-bold tracking-tight">{title}</h1>
            <p className="mx-auto mt-4 max-w-xs text-sm leading-6 text-muted-foreground">
              {description}
            </p>

            {(primaryAction || secondaryAction) && (
              <div className="mt-8 space-y-3">
                {primaryAction ? (
                  <button
                    type="button"
                    className="h-11 w-full rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-dark"
                    onClick={() =>
                      navigate(`${dashboardBase}/${ROUTES.DASHBOARD_PAGE}`)
                    }
                  >
                    {primaryAction}
                  </button>
                ) : null}

                {secondaryAction ? (
                  <button
                    type="button"
                    className="h-11 w-full rounded-md border border-border bg-card px-4 text-sm font-semibold text-foreground hover:bg-muted"
                    onClick={() => navigate(`${dashboardBase}/${ROUTES.WALLET}`)}
                  >
                    {secondaryAction}
                  </button>
                ) : null}
              </div>
            )}

            {supportText ? (
              <div className="mt-8 border-t border-border pt-5 text-xs text-muted-foreground">
                {supportText}
              </div>
            ) : null}
          </div>
        </section>

        <footer className="pb-6 text-center text-[10px] uppercase tracking-wide text-muted-foreground/70">
          <div className="mb-4 flex justify-center gap-6 normal-case tracking-normal text-muted-foreground">
            <span>Hỗ trợ</span>
            <span>Quyền riêng tư</span>
            <span>Điều khoản</span>
          </div>
          © 2024 Payment Systems Inc. Bảo lưu mọi quyền.
        </footer>
      </div>
    </main>
  );
}

export default PaymentNotificationView;
