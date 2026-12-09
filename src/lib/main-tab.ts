export type MainTabId = "mixer" | "browser" | "create" | "howto" | "faq";

export function tabFromParam(value: string | null | undefined): MainTabId {
  if (
    value === "browser" ||
    value === "create" ||
    value === "mixer" ||
    value === "howto" ||
    value === "faq"
  ) {
    return value;
  }
  return "mixer";
}
