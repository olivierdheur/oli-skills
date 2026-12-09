export type JumpSection = "mixer" | "browser" | "packs" | "stacks";

export function activeJumpMatch(
  pathname: string,
  search: string,
  hash: string
): JumpSection | null {
  if (pathname.startsWith("/packs")) return "packs";
  if (pathname.startsWith("/stacks")) return "stacks";
  if (pathname !== "/") return null;
  if (hash === "#packs") return "packs";
  if (hash === "#stacks") return "stacks";
  const tab = new URLSearchParams(search).get("tab");
  if (tab === "browser" || tab === "create") return "browser";
  return "mixer";
}
