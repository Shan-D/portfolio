export function applyDocumentMeta(title: string, description?: string): void {
  if (typeof document === "undefined") return;
  document.title = title;
  if (description) {
    const meta = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]'
    );
    if (meta) {
      meta.content = description;
    }
  }
}
