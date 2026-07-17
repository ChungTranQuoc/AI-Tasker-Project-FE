const ALLOWED_RICH_TEXT_TAGS = new Set([
  "P",
  "BR",
  "STRONG",
  "B",
  "EM",
  "I",
  "S",
  "U",
  "UL",
  "OL",
  "LI",
  "H1",
  "H2",
  "H3",
  "H4",
  "BLOCKQUOTE",
  "CODE",
  "PRE",
  "HR",
]);

const DANGEROUS_RICH_TEXT_TAGS = new Set([
  "SCRIPT",
  "STYLE",
  "IFRAME",
  "OBJECT",
  "EMBED",
  "LINK",
  "META",
  "FORM",
]);

export function sanitizeRichTextHtml(html?: string | null) {
  if (!html || typeof DOMParser === "undefined") return "";

  const document = new DOMParser().parseFromString(html, "text/html");
  const elements = Array.from(document.body.querySelectorAll("*"));

  elements.forEach((element) => {
    if (DANGEROUS_RICH_TEXT_TAGS.has(element.tagName)) {
      element.remove();
      return;
    }

    if (!ALLOWED_RICH_TEXT_TAGS.has(element.tagName)) {
      element.replaceWith(...Array.from(element.childNodes));
      return;
    }

    Array.from(element.attributes).forEach((attribute) => {
      element.removeAttribute(attribute.name);
    });
  });

  return document.body.innerHTML;
}

export function richTextToPlainText(html?: string | null) {
  if (!html) return "";

  if (typeof DOMParser === "undefined") {
    return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  }

  const document = new DOMParser().parseFromString(html, "text/html");

  return (document.body.textContent ?? "").replace(/\s+/g, " ").trim();
}
