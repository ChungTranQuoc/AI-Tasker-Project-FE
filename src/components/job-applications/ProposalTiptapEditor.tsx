import { useEffect } from "react";
import type { Editor } from "@tiptap/core";
import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import { Placeholder } from "@tiptap/extensions";
import StarterKit from "@tiptap/starter-kit";
import {
  Bold,
  Code2,
  Heading2,
  Italic,
  List,
  ListOrdered,
  Quote,
  Redo2,
  Strikethrough,
  Undo2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ProposalTiptapEditorProps = {
  value: string;
  onChange: (html: string) => void;
  onBlur?: () => void;
  error?: string;
};

type ToolbarButtonProps = {
  label: string;
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
  children: React.ReactNode;
};

function ToolbarButton({
  label,
  active = false,
  disabled = false,
  onClick,
  children,
}: ToolbarButtonProps) {
  return (
    <Button
      type="button"
      variant={active ? "secondary" : "ghost"}
      size="icon-sm"
      title={label}
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </Button>
  );
}

function ProposalEditorToolbar({ editor }: { editor: Editor }) {
  const state = useEditorState({
    editor,
    selector: ({ editor: currentEditor }) => ({
      isBold: currentEditor.isActive("bold"),
      isItalic: currentEditor.isActive("italic"),
      isStrike: currentEditor.isActive("strike"),
      isHeading: currentEditor.isActive("heading", { level: 2 }),
      isBulletList: currentEditor.isActive("bulletList"),
      isOrderedList: currentEditor.isActive("orderedList"),
      isBlockquote: currentEditor.isActive("blockquote"),
      isCodeBlock: currentEditor.isActive("codeBlock"),
      canUndo: currentEditor.can().chain().focus().undo().run(),
      canRedo: currentEditor.can().chain().focus().redo().run(),
    }),
  });

  return (
    <div
      className="flex flex-wrap items-center gap-1 border-b bg-muted/30 p-2"
      role="toolbar"
      aria-label="Định dạng đề xuất"
    >
      <ToolbarButton
        label="In đậm"
        active={state.isBold}
        onClick={() => editor.chain().focus().toggleBold().run()}
      >
        <Bold />
      </ToolbarButton>

      <ToolbarButton
        label="In nghiêng"
        active={state.isItalic}
        onClick={() => editor.chain().focus().toggleItalic().run()}
      >
        <Italic />
      </ToolbarButton>

      <ToolbarButton
        label="Gạch ngang"
        active={state.isStrike}
        onClick={() => editor.chain().focus().toggleStrike().run()}
      >
        <Strikethrough />
      </ToolbarButton>

      <ToolbarButton
        label="Tiêu đề cấp 2"
        active={state.isHeading}
        onClick={() =>
          editor.chain().focus().toggleHeading({ level: 2 }).run()
        }
      >
        <Heading2 />
      </ToolbarButton>

      <ToolbarButton
        label="Danh sách dấu đầu dòng"
        active={state.isBulletList}
        onClick={() => editor.chain().focus().toggleBulletList().run()}
      >
        <List />
      </ToolbarButton>

      <ToolbarButton
        label="Danh sách đánh số"
        active={state.isOrderedList}
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
      >
        <ListOrdered />
      </ToolbarButton>

      <ToolbarButton
        label="Trích dẫn"
        active={state.isBlockquote}
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
      >
        <Quote />
      </ToolbarButton>

      <ToolbarButton
        label="Khối mã"
        active={state.isCodeBlock}
        onClick={() => editor.chain().focus().toggleCodeBlock().run()}
      >
        <Code2 />
      </ToolbarButton>

      <div className="mx-1 h-5 w-px bg-border" aria-hidden="true" />

      <ToolbarButton
        label="Hoàn tác"
        disabled={!state.canUndo}
        onClick={() => editor.chain().focus().undo().run()}
      >
        <Undo2 />
      </ToolbarButton>

      <ToolbarButton
        label="Làm lại"
        disabled={!state.canRedo}
        onClick={() => editor.chain().focus().redo().run()}
      >
        <Redo2 />
      </ToolbarButton>
    </div>
  );
}

function ProposalTiptapEditor({
  value,
  onChange,
  onBlur,
  error,
}: ProposalTiptapEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [2],
        },
      }),
      Placeholder.configure({
        placeholder: "Mô tả giải pháp kỹ thuật và quy trình thực hiện...",
      }),
    ],
    content: value,
    editorProps: {
      attributes: {
        class: [
          "min-h-64 px-4 py-3 text-sm leading-6 outline-none",
          "[&_p]:my-2",
          "[&_h2]:my-3 [&_h2]:text-xl [&_h2]:font-semibold",
          "[&_ul]:my-2 [&_ul]:list-disc [&_ul]:pl-6",
          "[&_ol]:my-2 [&_ol]:list-decimal [&_ol]:pl-6",
          "[&_li]:my-1",
          "[&_blockquote]:my-3 [&_blockquote]:border-l-4",
          "[&_blockquote]:border-border [&_blockquote]:pl-4",
          "[&_blockquote]:text-muted-foreground",
          "[&_pre]:my-3 [&_pre]:overflow-x-auto",
          "[&_pre]:rounded-md [&_pre]:bg-muted [&_pre]:p-3",
          "[&_code]:font-mono",
          "[&_.is-editor-empty:first-child::before]:pointer-events-none",
          "[&_.is-editor-empty:first-child::before]:float-left",
          "[&_.is-editor-empty:first-child::before]:h-0",
          "[&_.is-editor-empty:first-child::before]:text-muted-foreground",
          "[&_.is-editor-empty:first-child::before]:content-[attr(data-placeholder)]",
        ].join(" "),
      },
    },
    onUpdate: ({ editor: currentEditor }) => {
      onChange(currentEditor.isEmpty ? "" : currentEditor.getHTML());
    },
    onBlur: () => {
      onBlur?.();
    },
  });

  const characterCount = useEditorState({
    editor,
    selector: ({ editor: currentEditor }) =>
      currentEditor?.getText().length ?? 0,
  });

  useEffect(() => {
    if (!editor) return;

    const currentValue = editor.isEmpty ? "" : editor.getHTML();

    if (currentValue !== value) {
      editor.commands.setContent(value || "", {
        emitUpdate: false,
      });
    }
  }, [editor, value]);

  if (!editor) {
    return (
      <div className="min-h-64 animate-pulse rounded-lg border bg-muted/30" />
    );
  }

  return (
    <div className="space-y-2">
      <div
        className={cn(
          "overflow-hidden rounded-lg border bg-background shadow-xs transition-[border-color,box-shadow]",
          "focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50",
          error &&
            "border-destructive focus-within:border-destructive focus-within:ring-destructive/20",
        )}
        aria-invalid={Boolean(error)}
      >
        <ProposalEditorToolbar editor={editor} />
        <EditorContent editor={editor} />
      </div>

      <div className="flex justify-end text-xs text-muted-foreground">
        {characterCount} ký tự
      </div>
    </div>
  );
}

export default ProposalTiptapEditor;
