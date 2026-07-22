import { useEffect } from "react";
import type { Editor } from "@tiptap/core";
import { Placeholder } from "@tiptap/extensions";
import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import {
  Bold,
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

type RichTextEditorProps = {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  disabled?: boolean;
  minHeightClassName?: string;
  ariaLabel?: string;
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

function RichTextToolbar({
  editor,
  disabled,
}: {
  editor: Editor;
  disabled?: boolean;
}) {
  const state = useEditorState({
    editor,
    selector: ({ editor: currentEditor }) => ({
      isBold: currentEditor.isActive("bold"),
      isItalic: currentEditor.isActive("italic"),
      isStrike: currentEditor.isActive("strike"),
      isBulletList: currentEditor.isActive("bulletList"),
      isOrderedList: currentEditor.isActive("orderedList"),
      isBlockquote: currentEditor.isActive("blockquote"),
      canUndo: currentEditor.can().chain().focus().undo().run(),
      canRedo: currentEditor.can().chain().focus().redo().run(),
    }),
  });

  return (
    <div
      className="flex flex-wrap items-center gap-1 border-b bg-muted/30 p-2"
      role="toolbar"
      aria-label="Định dạng văn bản"
    >
      <ToolbarButton
        label="In đậm"
        active={state.isBold}
        disabled={disabled}
        onClick={() => editor.chain().focus().toggleBold().run()}
      >
        <Bold />
      </ToolbarButton>
      <ToolbarButton
        label="In nghiêng"
        active={state.isItalic}
        disabled={disabled}
        onClick={() => editor.chain().focus().toggleItalic().run()}
      >
        <Italic />
      </ToolbarButton>
      <ToolbarButton
        label="Gạch ngang"
        active={state.isStrike}
        disabled={disabled}
        onClick={() => editor.chain().focus().toggleStrike().run()}
      >
        <Strikethrough />
      </ToolbarButton>
      <ToolbarButton
        label="Danh sách dấu đầu dòng"
        active={state.isBulletList}
        disabled={disabled}
        onClick={() => editor.chain().focus().toggleBulletList().run()}
      >
        <List />
      </ToolbarButton>
      <ToolbarButton
        label="Danh sách đánh số"
        active={state.isOrderedList}
        disabled={disabled}
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
      >
        <ListOrdered />
      </ToolbarButton>
      <ToolbarButton
        label="Trích dẫn"
        active={state.isBlockquote}
        disabled={disabled}
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
      >
        <Quote />
      </ToolbarButton>

      <div className="mx-1 h-5 w-px bg-border" aria-hidden="true" />

      <ToolbarButton
        label="Hoàn tác"
        disabled={disabled || !state.canUndo}
        onClick={() => editor.chain().focus().undo().run()}
      >
        <Undo2 />
      </ToolbarButton>
      <ToolbarButton
        label="Làm lại"
        disabled={disabled || !state.canRedo}
        onClick={() => editor.chain().focus().redo().run()}
      >
        <Redo2 />
      </ToolbarButton>
    </div>
  );
}

function RichTextEditor({
  value,
  onChange,
  placeholder = "Nhập nội dung chi tiết...",
  disabled = false,
  minHeightClassName = "min-h-40",
  ariaLabel = "Trình soạn thảo văn bản",
}: RichTextEditorProps) {
  const editor = useEditor({
    editable: !disabled,
    extensions: [
      StarterKit.configure({
        heading: false,
        codeBlock: false,
      }),
      Placeholder.configure({ placeholder }),
    ],
    content: value,
    editorProps: {
      attributes: {
        "aria-label": ariaLabel,
        class: cn(
          minHeightClassName,
          "max-w-full px-4 py-3 text-sm leading-6 outline-none",
          "break-words whitespace-pre-wrap",
          "[&_p]:my-2 [&_p]:break-words",
          "[&_ul]:my-2 [&_ul]:list-disc [&_ul]:pl-6",
          "[&_ol]:my-2 [&_ol]:list-decimal [&_ol]:pl-6",
          "[&_li]:my-1 [&_li]:break-words",
          "[&_blockquote]:my-3 [&_blockquote]:border-l-4",
          "[&_blockquote]:border-border [&_blockquote]:pl-4",
          "[&_blockquote]:text-muted-foreground",
          "[&_pre]:my-3 [&_pre]:whitespace-pre-wrap [&_pre]:break-words",
          "[&_pre]:rounded-md [&_pre]:bg-muted [&_pre]:p-3",
          "[&_code]:break-words [&_code]:font-mono",
          "[&_a]:break-all",
          "[&_.is-editor-empty:first-child::before]:pointer-events-none",
          "[&_.is-editor-empty:first-child::before]:float-left",
          "[&_.is-editor-empty:first-child::before]:h-0",
          "[&_.is-editor-empty:first-child::before]:text-muted-foreground",
          "[&_.is-editor-empty:first-child::before]:content-[attr(data-placeholder)]",
        ),
      },
    },
    onUpdate: ({ editor: currentEditor }) => {
      onChange(currentEditor.isEmpty ? "" : currentEditor.getHTML());
    },
  });

  useEffect(() => {
    editor?.setEditable(!disabled);
  }, [disabled, editor]);

  useEffect(() => {
    if (!editor) return;

    const currentValue = editor.isEmpty ? "" : editor.getHTML();

    if (currentValue !== value) {
      editor.commands.setContent(value || "", { emitUpdate: false });
    }
  }, [editor, value]);

  const characterCount = useEditorState({
    editor,
    selector: ({ editor: currentEditor }) =>
      currentEditor?.getText().length ?? 0,
  });

  if (!editor) {
    return (
      <div
        className={cn(
          minHeightClassName,
          "animate-pulse rounded-lg border bg-muted/30",
        )}
      />
    );
  }

  return (
    <div className="space-y-2">
      <div
        className={cn(
          "max-w-full overflow-hidden rounded-lg border bg-background shadow-xs transition-[border-color,box-shadow]",
          "focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50",
          disabled && "bg-muted/25 opacity-80",
        )}
      >
        <RichTextToolbar editor={editor} disabled={disabled} />
        <EditorContent editor={editor} />
      </div>
      <div className="flex justify-end text-xs text-muted-foreground">
        {characterCount} ký tự
      </div>
    </div>
  );
}

export default RichTextEditor;
