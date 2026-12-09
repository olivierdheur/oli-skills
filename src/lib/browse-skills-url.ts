/** Build the Browse Skills query string. Always keeps `tab=browser` so filter
 *  updates never drop the user back to the Mixer tab. */
export function browseSkillsHref(options: {
  q?: string;
  source?: string | null;
  category?: string | null;
}): string {
  const params = new URLSearchParams();
  params.set("tab", "browser");
  if (options.q) params.set("q", options.q);
  if (options.source) params.set("source", options.source);
  if (options.category) params.set("category", options.category);
  return `?${params.toString()}#catalog`;
}
