export function preserveGitlinkSkills(generated, previous, collections, gitlinks) {
  const linked = new Set(gitlinks);
  const preservedSources = new Set();
  for (const collection of collections) {
    if (!linked.has(collection.path)) continue;
    const found = generated.some((skill) => skill.source === collection.source);
    if (!found) preservedSources.add(collection.source);
  }
  const kept = previous.filter((skill) => preservedSources.has(skill.source));
  return [...generated, ...kept];
}
