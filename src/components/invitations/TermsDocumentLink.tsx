import { ExternalLink } from "lucide-react";

import { cn } from "@/lib/utils";

type TermsDocumentLinkProps = {
  className?: string;
  label?: string;
};

export const TERMS_DOCUMENT_PATH = "/dieu-khoan-su-dung.html";

function TermsDocumentLink({
  className,
  label = "Đọc đầy đủ điều khoản và hợp đồng",
}: TermsDocumentLinkProps) {
  return (
    <a
      href={TERMS_DOCUMENT_PATH}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "inline-flex items-center gap-1.5 font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        className,
      )}
    >
      <span>{label}</span>
      <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
    </a>
  );
}

export default TermsDocumentLink;
