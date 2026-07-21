export const getStatusClassName = (value?: string | null) => {
  switch (value) {
    case "OPEN":
      return "border-emerald-200 bg-emerald-50 text-emerald-700";
    case "PENDING_REVIEW":
    case "DRAFT":
      return "border-amber-200 bg-amber-50 text-amber-700";
    case "REJECTED":
    case "HIDDEN":
      return "border-border bg-muted text-muted-foreground";
    case "CANCELED":
    case "DELETED":
      return "border-red-200 bg-red-50 text-red-700";
    case "CLOSED":
      return "border-orange-200 bg-orange-50 text-orange-700";
    default:
      return "border-border bg-muted text-muted-foreground";
  }
};
