export type MainTabId = "mixer" | "browser" | "create" | "howto";

export function tabFromParam(value: string | null | undefined): MainTabId {
  if (value === "browser" || value === "create" || value === "mixer" || value === "howto") {
    return value;
  }
  return "mixer";
}
