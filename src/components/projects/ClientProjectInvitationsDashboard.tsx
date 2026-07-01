import { useMemo, useState } from "react";
import {
  CalendarDays,
  Circle,
  CreditCard,
  Eye,
  FileText,
  Inbox,
  ListChecks,
  RefreshCcw,
  Search,
  UserRound,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import PaymentMethodDialog from "@/components/payments/PaymentMethodDialog";
import {
  formatDate,
  formatMoney,
  formatTimeLine,
  splitInvitationDetailText,
  statusStyles,
} from "@/components/expert/expertInvitations/ExpertInvitationsHelperCode";
import { useCreateSepayInvitationPayment } from "@/hooks/useCreateSepayInvitationPayment";
import { useClientInvitations } from "@/hooks/useInvitations";
import { cn } from "@/lib/utils";
import type { InvitationResponse } from "@/types/invitation.type";
import type { PaymentMethod } from "@/types/payment.type";
import { safeSubmitSepayCheckoutForm } from "@/utils/safeSubmitSepayCheckoutForm";
import { toast } from "react-toastify";

function formatStatus(status: string) {
  return status.replaceAll("_", " ");
}

function getExpertLabel(invitation: InvitationResponse) {
  return invitation.expertName?.trim() || "Unknown expert";
}

function matchesSearch(invitation: InvitationResponse, keyword: string) {
  if (!keyword) return true;

  const searchableText = [
    invitation.projectTitle,
    invitation.jobPostTitle,
    invitation.expertName,
    invitation.finalRequirement,
    invitation.expectedOutput,
    invitation.acceptanceCriteria,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  return searchableText.includes(keyword.toLowerCase());
}

function ClientProjectInvitationsDashboard() {
  const [search, setSearch] = useState("");
  const [selectedInvitation, setSelectedInvitation] =
    useState<InvitationResponse | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [paymentInvitation, setPaymentInvitation] =
    useState<InvitationResponse | null>(null);

  const {
    data: invitations = [],
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useClientInvitations();

  const paymentMutation = useCreateSepayInvitationPayment((payment) => {
    safeSubmitSepayCheckoutForm(payment.checkoutForm);
    setPaymentOpen(false);
    setPaymentInvitation(null);
  });

  const filteredInvitations = useMemo(() => {
    const keyword = search.trim();
    return invitations.filter((invitation) => matchesSearch(invitation, keyword));
  }, [invitations, search]);

  const invitationCountLabel = useMemo(() => {
    if (!filteredInvitations.length) return "No invitations";
    return `${filteredInvitations.length} invitation${filteredInvitations.length > 1 ? "s" : ""}`;
  }, [filteredInvitations.length]);

  const openDetail = (invitation: InvitationResponse) => {
    setSelectedInvitation(invitation);
    setDetailOpen(true);
  };

  const handlePay = (invitation: InvitationResponse) => {
    setPaymentInvitation(invitation);
    setPaymentOpen(true);
  };

  const handlePaymentMethod = (method: PaymentMethod) => {
    if (!paymentInvitation) return;

    if (method === "WALLET") {
      toast.info("Backend has no wallet escrow payment API yet.");
      return;
    }

    paymentMutation.mutate(paymentInvitation.invitationId);
  };

  const handlePaymentOpenChange = (open: boolean) => {
    setPaymentOpen(open);

    if (!open) {
      setPaymentInvitation(null);
    }
  };

  const isPayingInvitation = (invitationId: number) => {
    return paymentMutation.isPending && paymentMutation.variables === invitationId;
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Invitations</h1>
          <p className="mt-1 text-muted-foreground">
            View project invitations from newest to oldest and pay escrow after the expert accepts.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <span className="text-sm font-medium text-muted-foreground">
            {invitationCountLabel}
          </span>
          <Button
            type="button"
            variant="outline"
            onClick={() => void refetch()}
            disabled={isFetching}
          >
            <RefreshCcw className={cn("size-4", isFetching && "animate-spin")} />
            Refresh
          </Button>
        </div>
      </div>

      <div className="relative max-w-xl">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search invitations..."
          className="pl-9"
        />
      </div>

      {isError && (
        <Card className="border-destructive/30 bg-destructive/5">
          <CardContent className="p-4 text-sm text-destructive">
            Failed to load invitations. Please refresh and try again.
          </CardContent>
        </Card>
      )}

      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1040px] text-sm">
              <thead className="bg-muted/50">
                <tr className="text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <th className="px-6 py-4">Project & Expert</th>
                  <th className="px-6 py-4">Budget & Timeline</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Dates</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>

              <tbody>
                {isLoading && <ClientInvitationRowsSkeleton />}

                {!isLoading &&
                  filteredInvitations.map((invitation) => {
                    const canPay = invitation.invitationStatus === "ACCEPTED";
                    const isPaying = isPayingInvitation(invitation.invitationId);

                    return (
                      <tr
                        key={invitation.invitationId}
                        className="border-t transition-colors hover:bg-muted/30"
                      >
                        <td className="px-6 py-5">
                          <div className="font-semibold text-foreground">
                            {invitation.projectTitle}
                          </div>
                          <div className="mt-2 flex items-center gap-2 text-muted-foreground">
                            <UserRound className="size-4" />
                            <span>{getExpertLabel(invitation)}</span>
                          </div>
                        </td>

                        <td className="px-6 py-5">
                          <div className="font-semibold text-primary">
                            {formatMoney(invitation.finalOfferedPrice)}
                          </div>
                          <div className="mt-2 flex items-center gap-2 text-muted-foreground">
                            <FileText className="size-4" />
                            <span>{formatTimeLine(invitation)}</span>
                          </div>
                        </td>

                        <td className="px-6 py-5">
                          <Badge
                            variant="secondary"
                            className={cn(
                              "border uppercase",
                              statusStyles[invitation.invitationStatus],
                            )}
                          >
                            {formatStatus(invitation.invitationStatus)}
                          </Badge>
                        </td>

                        <td className="px-6 py-5 text-xs text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <CalendarDays className="size-4" />
                            <span>
                              Created: {formatDate(invitation.createAt)}
                            </span>
                          </div>
                          <div className="mt-2">
                            Expires: {formatDate(invitation.expiresAt)}
                          </div>
                          {invitation.respondedAt && (
                            <div className="mt-2">
                              Responded: {formatDate(invitation.respondedAt)}
                            </div>
                          )}
                        </td>

                        <td className="px-6 py-5">
                          <div className="flex justify-end gap-2">
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => openDetail(invitation)}
                            >
                              <Eye className="size-4" />
                              Detail
                            </Button>

                            {canPay && (
                              <Button
                                type="button"
                                size="sm"
                                disabled={isPaying}
                                onClick={() => handlePay(invitation)}
                              >
                                {isPaying ? (
                                  <Spinner />
                                ) : (
                                  <CreditCard className="size-4" />
                                )}
                                Payment Escrow
                              </Button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}

                {!isLoading && filteredInvitations.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-16">
                      <div className="flex flex-col items-center justify-center text-center">
                        <div className="flex size-12 items-center justify-center rounded-full bg-muted">
                          <Inbox className="size-6 text-muted-foreground" />
                        </div>
                        <h3 className="mt-4 font-semibold">
                          No project invitations found
                        </h3>
                        <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                          Sent invitations will appear here. Pay escrow becomes available after an expert accepts.
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {!isLoading && filteredInvitations.length > 0 && (
            <div className="border-t px-6 py-4 text-xs text-muted-foreground">
              Showing {filteredInvitations.length} invitation
              {filteredInvitations.length === 1 ? "" : "s"}
            </div>
          )}
        </CardContent>
      </Card>

      <ClientInvitationDetailDialog
        invitation={selectedInvitation}
        open={detailOpen}
        onOpenChange={setDetailOpen}
        onPay={handlePay}
        isPaying={
          selectedInvitation
            ? isPayingInvitation(selectedInvitation.invitationId)
            : false
        }
      />

      <PaymentMethodDialog
        open={paymentOpen}
        onOpenChange={handlePaymentOpenChange}
        title="Payment escrow"
        description="Choose how you want to fund this accepted invitation."
        amount={paymentInvitation?.finalOfferedPrice}
        walletDisabledReason="Backend has no wallet escrow payment API yet."
        isSubmitting={paymentMutation.isPending}
        onConfirm={handlePaymentMethod}
      />
    </section>
  );
}

function ClientInvitationRowsSkeleton() {
  return (
    <>
      {Array.from({ length: 4 }).map((_, index) => (
        <tr key={index} className="border-t">
          {Array.from({ length: 5 }).map((__, cellIndex) => (
            <td key={cellIndex} className="px-6 py-5">
              <div className="h-4 w-3/4 animate-pulse rounded bg-muted" />
              <div className="mt-3 h-3 w-1/2 animate-pulse rounded bg-muted" />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

type ClientInvitationDetailDialogProps = {
  invitation: InvitationResponse | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onPay: (invitation: InvitationResponse) => void;
  isPaying: boolean;
};

function ClientInvitationDetailDialog({
  invitation,
  open,
  onOpenChange,
  onPay,
  isPaying,
}: ClientInvitationDetailDialogProps) {
  if (!invitation) return null;

  const canPay = invitation.invitationStatus === "ACCEPTED";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-4xl lg:max-w-5xl">
        <DialogHeader>
          <DialogTitle className="text-2xl">
            {invitation.projectTitle}
          </DialogTitle>
          <DialogDescription>{getExpertLabel(invitation)}</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="grid gap-4 rounded-xl border bg-muted/30 p-5 text-sm sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-muted-foreground">Offered price</p>
              <p className="font-semibold">
                {formatMoney(invitation.finalOfferedPrice)}
              </p>
            </div>

            <div>
              <p className="text-muted-foreground">Timeline</p>
              <p className="font-semibold">{formatTimeLine(invitation)}</p>
            </div>

            <div>
              <p className="text-muted-foreground">Status</p>
              <Badge
                variant="secondary"
                className={cn(
                  "mt-1 border uppercase",
                  statusStyles[invitation.invitationStatus],
                )}
              >
                {formatStatus(invitation.invitationStatus)}
              </Badge>
            </div>

            <div>
              <p className="text-muted-foreground">Job post</p>
              <p className="font-semibold">{invitation.jobPostTitle}</p>
            </div>
          </div>

          <div className="rounded-xl border bg-background p-4">
            <div className="mb-3 flex items-center gap-2 font-semibold">
              <FileText className="size-4 text-primary" />
              <h4>Final Requirement</h4>
            </div>
            <p className="whitespace-pre-wrap text-sm leading-6 text-muted-foreground">
              {invitation.finalRequirement || "N/A"}
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <DetailList
              title="Expected output"
              value={invitation.expectedOutput}
            />
            <DetailList
              title="Acceptance criteria"
              value={invitation.acceptanceCriteria}
            />
          </div>

          <div className="grid gap-3 rounded-xl border p-4 text-sm sm:grid-cols-3">
            <div>
              <p className="text-muted-foreground">Created</p>
              <p className="font-medium">{formatDate(invitation.createAt)}</p>
            </div>

            <div>
              <p className="text-muted-foreground">Expires</p>
              <p className="font-medium">{formatDate(invitation.expiresAt)}</p>
            </div>

            <div>
              <p className="text-muted-foreground">Responded</p>
              <p className="font-medium">
                {formatDate(invitation.respondedAt)}
              </p>
            </div>
          </div>
        </div>

        <DialogFooter className="gap-2 sm:justify-end">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          {canPay && (
            <Button type="button" disabled={isPaying} onClick={() => onPay(invitation)}>
              {isPaying ? <Spinner /> : <CreditCard className="size-4" />}
              Payment Escrow
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

type DetailListProps = {
  title: string;
  value: string | null | undefined;
};

function DetailList({ title, value }: DetailListProps) {
  const items = splitInvitationDetailText(value);

  return (
    <div className="rounded-xl border bg-background p-4">
      <div className="mb-3 flex items-center gap-2 font-semibold">
        <ListChecks className="size-4 text-primary" />
        <h4>{title}</h4>
      </div>

      {items.length > 0 ? (
        <ul className="space-y-2 text-sm text-muted-foreground">
          {items.map((item) => (
            <li key={item} className="flex gap-2 leading-6">
              <Circle className="mt-2 size-2 shrink-0 fill-primary text-primary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">N/A</p>
      )}
    </div>
  );
}

export default ClientProjectInvitationsDashboard;
