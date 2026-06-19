import { Textarea } from "../ui/textarea";

type ProposalRichTextEditorProps = {
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: string;
};

function ProposalRichTextEditor({
  value,
  onChange,
  onBlur,
  error,
}: ProposalRichTextEditorProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">Detailed solution</label>

      <Textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
        rows={12}
        aria-invalid={Boolean(error)}
        placeholder={`Describe your solution...

Example:
I will build the project in three phases.

- Analyze requirements
- Develop backend APIs
- Build frontend interface
- Deploy and test`}
        className="min-h-64 resize-y"
      />

      <div className="flex justify-between gap-3 text-xs text-muted-foreground">
        <span>Use "-" for bullet lists and "1." for numbered lists.</span>

        <span>{value.length} characters</span>
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}

export default ProposalRichTextEditor;
