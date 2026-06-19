import { Eye } from "lucide-react";
import { Badge } from "../ui/badge";
import type { ProposalFormValues } from "@/validation/jobApplication";

type ProposalPreviewProps = {
  proposal: ProposalFormValues;
};

function ProposalPreview({ proposal }: ProposalPreviewProps) {
  return (
    <aside className="space-y-4">
      <div className="rounded-xl border bg-muted/30 p-4">
        <div className="mb-4 flex items-center gap-2">
          <Eye className="size-4" />

          <h3 className="font-semibold">Draft Preview</h3>
        </div>

        <h4 className="font-semibold">{proposal.title || "Proposal title"}</h4>

        <div className="mt-3 flex flex-wrap gap-2">
          {proposal.technologies.length > 0 ? (
            proposal.technologies.map((technology) => (
              <Badge key={technology} variant="secondary">
                {technology}
              </Badge>
            ))
          ) : (
            <span className="text-xs text-muted-foreground">
              No technology selected
            </span>
          )}
        </div>

        {/*
          Không dùng dangerouslySetInnerHTML ở đây.

          Preview hiển thị text trực tiếp nên React tự escape HTML,
          tránh nguy cơ XSS.
        */}
        <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-muted-foreground">
          {proposal.detailContent || "Your detailed solution will appear here."}
        </p>

        <div className="mt-4 border-t pt-4">
          <p className="text-xs text-muted-foreground">Unlock price</p>

          <p className="font-semibold">${proposal.priceToUnlock || 0}</p>
        </div>
      </div>

      <div className="rounded-xl border bg-muted/30 p-4">
        <h3 className="font-semibold">Pro Tips</h3>

        <ul className="mt-3 space-y-2 text-xs leading-5 text-muted-foreground">
          <li>• Focus on the value delivered to the client.</li>
          <li>• Use bullet points to explain the workflow.</li>
          <li>• Explain why the technologies were chosen.</li>
        </ul>
      </div>
    </aside>
  );
}

export default ProposalPreview;
