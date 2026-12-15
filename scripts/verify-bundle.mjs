// Guards the public bundle: the admin dashboard (axios, auth token handling,
// /vc-portal routing) must stay in the lazy AdminApp chunk. If any of it leaks
// back into the entry bundle, fail the build/deploy.
import fs from "node:fs";
import path from "node:path";

const assetsDir = path.join("dist", "assets");
const entry = fs.readdirSync(assetsDir).find((f) => /^index-.*\.js$/.test(f));
if (!entry) {
  console.error("verify-bundle: no index-*.js entry bundle found in dist/assets");
  process.exit(1);
}

const source = fs.readFileSync(path.join(assetsDir, entry), "utf8");
const forbidden = ["vidacare_auth", "AxiosHeaders", "axios.create"];
const leaked = forbidden.filter((needle) => source.includes(needle));

if (leaked.length) {
  console.error(`verify-bundle: admin/API code leaked into ${entry}: ${leaked.join(", ")}`);
  process.exit(1);
}

console.log(`verify-bundle: ${entry} is clean (${Math.round(source.length / 1024)} KB)`);
