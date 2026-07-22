import { useMemo } from "react";
import { Eye } from "lucide-react";
import { Badge } from "../ui/badge";
import type { ProposalFormValues } from "@/validation/jobApplication";
import { sanitizeProposalHtml } from "@/utils/jobPostApplications.utils";
import { formatVnd } from "@/utils/vndFormat";

type ProposalPreviewProps = {
  proposal: ProposalFormValues;
};

function ProposalPreview({ proposal }: ProposalPreviewProps) {
  const safeDetailContent = useMemo(
    () => sanitizeProposalHtml(proposal.detailContent),
    [proposal.detailContent],
  );

  return (
    <aside className="space-y-4">
      <div className="rounded-xl border bg-muted/30 p-4">
        <div className="mb-4 flex items-center gap-2">
          <Eye className="size-4" />

          <h3 className="font-semibold">Xem trước bản nháp</h3>
        </div>

        <h4 className="font-semibold">{proposal.title || "Tiêu đề đề xuất"}</h4>

        <div className="mt-3 flex flex-wrap gap-2">
          {proposal.technologies.length > 0 ? (
            proposal.technologies.map((technology) => (
              <Badge key={technology} variant="secondary">
                {technology}
              </Badge>
            ))
          ) : (
            <span className="text-xs text-muted-foreground">
              Chưa chọn công nghệ
            </span>
          )}
        </div>

        {safeDetailContent ? (
          <div
            className={[
              "mt-4 text-sm leading-6 text-muted-foreground",
              "[&_p]:my-2",
              "[&_h2]:my-3 [&_h2]:text-lg [&_h2]:font-semibold",
              "[&_ul]:my-2 [&_ul]:list-disc [&_ul]:pl-5",
              "[&_ol]:my-2 [&_ol]:list-decimal [&_ol]:pl-5",
              "[&_li]:my-1",
              "[&_blockquote]:my-3 [&_blockquote]:border-l-4",
              "[&_blockquote]:border-border [&_blockquote]:pl-3",
              "[&_pre]:my-3 [&_pre]:overflow-x-auto",
              "[&_pre]:rounded-md [&_pre]:bg-muted [&_pre]:p-3",
              "[&_code]:font-mono",
            ].join(" ")}
            dangerouslySetInnerHTML={{ __html: safeDetailContent }}
          />
        ) : (
          <p className="mt-4 text-sm text-muted-foreground">
            Giải pháp chi tiết của bạn sẽ xuất hiện tại đây.
          </p>
        )}

        <div className="mt-4 border-t pt-4">
          <p className="text-xs text-muted-foreground">Giá mở khóa</p>

          <p className="font-semibold">{formatVnd(proposal.priceToUnlock)}</p>
        </div>
      </div>

      <div className="rounded-xl border bg-muted/30 p-4">
        <h3 className="font-semibold">Mẹo hữu ích</h3>

        <ul className="mt-3 space-y-2 text-xs leading-5 text-muted-foreground">
          <li>• Tập trung vào giá trị mang lại cho khách hàng.</li>
          <li>• Dùng danh sách gạch đầu dòng để giải thích quy trình.</li>
          <li>• Giải thích lý do lựa chọn các công nghệ.</li>
        </ul>
      </div>
    </aside>
  );
}

export default ProposalPreview;
