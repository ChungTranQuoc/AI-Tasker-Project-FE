export const getStatusClassName = (value?: string | null) => {
  switch (value) {
    case "OPEN":
      return "border-emerald-200 bg-emerald-50 text-emerald-700";
    case "PENDING_REVIEW":
    case "DRAFT":
      return "border-amber-200 bg-amber-50 text-amber-700";
    case "REJECTED":
    case "HIDDEN":
      return "border-slate-200 bg-slate-50 text-slate-700";
    case "CANCELED":
    case "DELETED":
      return "border-red-200 bg-red-50 text-red-700";
    case "CLOSED":
      return "border-blue-200 bg-blue-50 text-blue-700";
    default:
      return "border-border bg-muted text-muted-foreground";
  }
};
