import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { nextPatchVersion } from "./lib/next-version.js";

const pkgPath = process.argv[2] || "package.json";
const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
let published = "0.0.0";
try {
  published = execFileSync("npm", ["view", pkg.name, "version"], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  }).trim();
} catch {
  published = "0.0.0";
}
const next = nextPatchVersion(pkg.version, published.split(/\s+/)[0] || "0.0.0");
const updated = { ...pkg, version: next };
fs.writeFileSync(pkgPath, `${JSON.stringify(updated, null, 2)}\n`);
if (process.env.GITHUB_OUTPUT) {
  fs.appendFileSync(process.env.GITHUB_OUTPUT, `version=${next}\n`);
}
console.log(next);
