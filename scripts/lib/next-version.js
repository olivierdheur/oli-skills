export function nextPatchVersion(localVersion, publishedVersion) {
  const parse = (value) =>
    String(value || "0.0.0")
      .split(".")
      .slice(0, 3)
      .map((part) => {
        const number = Number.parseInt(part, 10);
        return Number.isFinite(number) && number >= 0 ? number : 0;
      });
  const compare = (left, right) => {
    const a = parse(left);
    const b = parse(right);
    for (let index = 0; index < 3; index += 1) {
      const av = a[index] || 0;
      const bv = b[index] || 0;
      if (av !== bv) return av - bv;
    }
    return 0;
  };
  const base = compare(localVersion, publishedVersion) >= 0 ? localVersion : publishedVersion;
  const [major, minor, patch] = parse(base);
  return `${major || 0}.${minor || 0}.${(patch || 0) + 1}`;
}
