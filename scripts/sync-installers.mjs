import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const generatedPath = resolve(repoRoot, "src/installers.generated.js");
const isCheck = process.argv.includes("--check");

const [installSh, installCliSh, installPs1] = await Promise.all([
  readFile(resolve(repoRoot, "public/install.sh"), "utf8"),
  readFile(resolve(repoRoot, "public/install-cli.sh"), "utf8"),
  readFile(resolve(repoRoot, "public/install.ps1"), "utf8"),
]);

const rendered = `// Generated from public/install.sh, public/install-cli.sh, and public/install.ps1.
// Run \`npm run sync:installers\` after updating any public installer script.

export const INSTALL_SH = ${JSON.stringify(installSh)};

export const INSTALL_CLI_SH = ${JSON.stringify(installCliSh)};

export const INSTALL_PS1 = ${JSON.stringify(installPs1)};
`;

if (isCheck) {
  const current = await readFile(generatedPath, "utf8").catch(() => "");
  if (current !== rendered) {
    console.error(
      "Installer bundle drift detected. Run `npm run sync:installers` from coreblow.com.",
    );
    process.exitCode = 1;
  }
} else {
  await writeFile(generatedPath, rendered, "utf8");
  console.log(`Synced ${generatedPath}`);
}
