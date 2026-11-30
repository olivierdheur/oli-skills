const ALLOWED_PROTOCOLS = new Set(["http:", "https:", "mailto:"]);

export function safeHref(href: string | undefined | null): string | undefined {
  if (!href) return undefined;
  const value = href.trim();
  if (!value || /[\u0000-\u001F\u007F\\]/.test(value)) return undefined;
  if (value.startsWith("//")) return undefined;
  if (value.startsWith("#") || value.startsWith("./") || value.startsWith("../") || value.startsWith("/")) return value;
  if (!/^[a-z][a-z0-9+.-]*:/i.test(value)) return value;
  try {
    const url = new URL(value);
    if (!ALLOWED_PROTOCOLS.has(url.protocol)) return undefined;
    if (url.username || url.password) return undefined;
    return url.toString();
  } catch {
    return undefined;
  }
}
