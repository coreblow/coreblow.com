import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const installShPath = path.join(repoRoot, "public", "install.sh");
const installCliShPath = path.join(repoRoot, "public", "install-cli.sh");
const installPs1Path = path.join(repoRoot, "public", "install.ps1");

function parseNdjson(stdout) {
  return stdout
    .trim()
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => JSON.parse(line));
}

async function createNoNodeShimPath(shimBin) {
  await fs.mkdir(shimBin, { recursive: true });
  for (const tool of [
    "sh",
    "awk",
    "sed",
    "cut",
    "grep",
    "cat",
    "rm",
    "mv",
    "mkdir",
    "chmod",
    "mktemp",
    "dirname",
    "date",
    "head",
    "stat",
    "tar",
    "gzip",
    "uname",
    "curl",
    "wget",
    "shasum",
    "sha256sum",
    "openssl",
    "git",
  ]) {
    const res = spawnSync("which", [tool], { encoding: "utf8" });
    if (res.status !== 0) continue;
    const binPath = res.stdout.trim().split(/\r?\n/)[0];
    if (!binPath) continue;
    await fs.symlink(binPath, path.join(shimBin, tool)).catch(() => {});
  }
}

const tempRoot = await fs.mkdtemp(path.join(os.tmpdir(), "coreblow-web-inst-"));
try {
  // 1. POSIX sh syntax check on both install.sh and install-cli.sh
  for (const scriptPath of [installShPath, installCliShPath]) {
    const syntax = spawnSync("sh", ["-n", scriptPath], { encoding: "utf8" });
    assert.equal(syntax.status, 0, `sh -n failed for ${scriptPath}: ${syntax.stderr}`);
  }

  // 2. Verify manifests & distinction between install.sh and install-cli.sh
  const webManifest = JSON.parse(
    spawnSync("sh", [installShPath, "--manifest"], { encoding: "utf8" }).stdout,
  );
  const cliManifest = JSON.parse(
    spawnSync("sh", [installCliShPath, "--manifest"], { encoding: "utf8" }).stdout,
  );
  assert.equal(webManifest.name, "coreblow-web-installer");
  assert.equal(cliManifest.name, "coreblow-cli-installer");
  assert.equal(cliManifest.headlessDefault, true);
  assert.deepEqual(webManifest.channels, ["stable", "beta", "next", "dev", "main"]);

  // 3. Dry-run JSON test with spaces in --state-dir and channel mapping (beta -> npm, dev -> git-source)
  const fakeHome = path.join(tempRoot, "home");
  await fs.mkdir(fakeHome, { recursive: true });
  const spacedState = path.join(tempRoot, "coreblow web dir");

  const webDry = spawnSync(
    "sh",
    [installShPath, "--dry-run", "--json", "--channel", "beta", "--state-dir", spacedState],
    { encoding: "utf8", env: { ...process.env, HOME: fakeHome } },
  );
  assert.equal(webDry.status, 0);
  const webResult = parseNdjson(webDry.stdout).at(-1);
  assert.equal(webResult.ok, true);
  assert.equal(webResult.channel, "beta");
  assert.equal(webResult.mode, "npm");
  assert.equal(webResult.installDir, "coreblow@beta");
  assert.equal(webResult.stateDir, spacedState);

  const cliDry = spawnSync(
    "sh",
    [installCliShPath, "--dry-run", "--json", "--channel", "dev", "--state-dir", spacedState],
    { encoding: "utf8", env: { ...process.env, HOME: fakeHome } },
  );
  assert.equal(cliDry.status, 0);
  const cliResult = parseNdjson(cliDry.stdout).at(-1);
  assert.equal(cliResult.ok, true);
  assert.equal(cliResult.channel, "dev");
  assert.equal(cliResult.mode, "git-source");

  // 4. SHA-256 verification fail-closed + pass on install.sh & install-cli.sh
  const nodeOs = process.platform === "darwin" ? "darwin" : process.platform === "linux" ? "linux" : null;
  const nodeArch = process.arch === "arm64" ? "arm64" : process.arch === "x64" ? "x64" : null;
  if (nodeOs && nodeArch) {
    const shimBin = path.join(tempRoot, "shim-bin");
    const distDir = path.join(tempRoot, "dist");
    const staged = path.join(tempRoot, "staged");
    await createNoNodeShimPath(shimBin);
    await fs.mkdir(distDir, { recursive: true });

    const pkgBase = `node-v22.88.0-${nodeOs}-${nodeArch}`;
    const pkgBin = path.join(staged, pkgBase, "bin");
    await fs.mkdir(pkgBin, { recursive: true });
    await fs.writeFile(
      path.join(pkgBin, "node"),
      "#!/bin/sh\nif [ \"${1:-}\" = \"-v\" ]; then echo 'v22.88.0'; exit 0; fi\nexit 0\n",
      { encoding: "utf8", mode: 0o755 },
    );
    const tgzName = `${pkgBase}.tar.gz`;
    const tgzPath = path.join(distDir, tgzName);
    execFileSync("tar", ["-czf", tgzPath, "-C", staged, pkgBase]);
    const realSha = crypto.createHash("sha256").update(await fs.readFile(tgzPath)).digest("hex");

    await fs.writeFile(path.join(distDir, "SHASUMS256.txt"), `${"f".repeat(64)}  ${tgzName}\n`, "utf8");
    const badShaRes = spawnSync(
      "sh",
      [installShPath, "--stage", "runtime", "--state-dir", spacedState, "--json"],
      {
        encoding: "utf8",
        env: { HOME: fakeHome, PATH: shimBin, TMPDIR: os.tmpdir(), COREBLOW_NODE_DIST_URL: `file://${distDir}` },
      },
    );
    assert.notEqual(badShaRes.status, 0);
    assert.match(badShaRes.stdout, /SHA-256 mismatch/);

    await fs.writeFile(path.join(distDir, "SHASUMS256.txt"), `${realSha}  ${tgzName}\n`, "utf8");
    const goodShaRes = spawnSync(
      "sh",
      [installCliShPath, "--stage", "runtime", "--state-dir", spacedState, "--json"],
      {
        encoding: "utf8",
        env: { HOME: fakeHome, PATH: shimBin, TMPDIR: os.tmpdir(), COREBLOW_NODE_DIST_URL: `file://${distDir}` },
      },
    );
    assert.equal(goodShaRes.status, 0);
    const nodeVerOut = spawnSync(path.join(spacedState, "runtime", "node", "bin", "node"), ["-v"], {
      encoding: "utf8",
    });
    assert.equal(nodeVerOut.stdout.trim(), "v22.88.0");
  }

  // 5. PowerShell installer static invariants
  const ps1Content = await fs.readFile(installPs1Path, "utf8");
  assert.match(ps1Content, /Get-FileHash\s+-Path\s+\$zipPath\s+-Algorithm\s+SHA256/);
  assert.match(ps1Content, /COREBLOW_VERSION.*?"2\.6\.0"/);
  assert.doesNotMatch(ps1Content, /2\.4\.0/);

  // 6. Worker routes serve distinct exact payloads from public/*
  const workerStage = path.join(tempRoot, "worker-stage");
  await fs.mkdir(workerStage, { recursive: true });
  await fs.writeFile(path.join(workerStage, "package.json"), '{"type":"module"}\n', "utf8");
  for (const fname of ["index.js", "installers.generated.js", "corehub-catalog.generated.js"]) {
    await fs.copyFile(path.join(repoRoot, "src", fname), path.join(workerStage, fname));
  }
  const workerCheck = spawnSync(
    "node",
    [
      "--input-type=module",
      "-e",
      `
        import fs from "node:fs/promises";
        import assert from "node:assert/strict";
        import worker from "./index.js";
        const [diskWeb, diskCli, diskPs1] = await Promise.all([
          fs.readFile(${JSON.stringify(installShPath)}, "utf8"),
          fs.readFile(${JSON.stringify(installCliShPath)}, "utf8"),
          fs.readFile(${JSON.stringify(installPs1Path)}, "utf8"),
        ]);
        const resWeb = await worker.fetch(new Request("https://coreblow.com/install.sh"), {});
        const resCli = await worker.fetch(new Request("https://coreblow.com/install-cli.sh"), {});
        const resPs1 = await worker.fetch(new Request("https://coreblow.com/install.ps1"), {});
        assert.equal(await resWeb.text(), diskWeb);
        assert.equal(await resCli.text(), diskCli);
        assert.equal(await resPs1.text(), diskPs1);
        assert.notEqual(diskWeb, diskCli);
        assert.equal(resWeb.headers.get("X-Content-Type-Options"), "nosniff");

        const assertSecurityHeaders = (res, expectedType, expectHtmlCsp = false) => {
          const ct = (res.headers.get("Content-Type") || "").toLowerCase();
          assert.ok(ct.includes(expectedType), "Expected Content-Type to include " + expectedType + ", got " + ct);
          assert.equal(res.headers.get("X-Content-Type-Options"), "nosniff");
          assert.equal(res.headers.get("X-Frame-Options"), "DENY");
          assert.equal(res.headers.get("Referrer-Policy"), "strict-origin-when-cross-origin");
          if (expectHtmlCsp) {
            const csp = res.headers.get("Content-Security-Policy") || "";
            assert.match(csp, /default-src 'self'/);
            assert.match(csp, /frame-ancestors 'none'/);
            assert.equal(csp.includes("unpkg.com"), false);
          }
        };

        // 7. Verify /, /corehub, /assets/coreblow-vortex.png, /health, and CoreHub API routes
        const homeRes = await worker.fetch(new Request("https://coreblow.com/"), {});
        assert.equal(homeRes.status, 200);
        assertSecurityHeaders(homeRes, "text/html", true);
        const homeHtml = await homeRes.text();
        assert.ok(homeHtml.includes("#1a73e8"), "Expected Chrome blue CTA accent");
        assert.ok(homeHtml.includes("#ffffff"), "Expected clean light background");
        assert.ok(homeHtml.includes("/assets/coreblow-vortex.png"), "Expected canonical 3D Vortex logo");
        assert.ok(homeHtml.includes("v2.6.0"), "Expected canonical v2.6.0 release marker");
        assert.equal(homeHtml.includes("v2.6.1"), false, "Expected no stale v2.6.1 label on /");
        assert.equal(homeHtml.includes("unpkg.com"), false, "Expected zero external unpkg.com script dependency");
        for (const idToken of ["#studio", "#fast", "#memory", "#safe", "#install", "#faq", "dtTabSessions", "dtToggleInspector"]) {
          assert.ok(homeHtml.includes(idToken), "Expected landing interactive surface marker: " + idToken);
        }

        for (const hubPath of ["/corehub", "/corehub/"]) {
          const hubRes = await worker.fetch(new Request("https://coreblow.com" + hubPath), {});
          assert.equal(hubRes.status, 200);
          assertSecurityHeaders(hubRes, "text/html", true);
          const hubHtml = await hubRes.text();
          assert.equal(hubHtml.includes("unpkg.com"), false, "Expected zero external unpkg.com script on /corehub");
          assert.ok(hubHtml.includes("/assets/coreblow-vortex.png"));
          assert.ok(hubHtml.includes("corehub-home-search"));
          assert.ok(hubHtml.includes("featuredRail"));
          assert.ok(hubHtml.includes("directoryGrid"));
          assert.ok(hubHtml.includes("corehub-directory-data"));
          for (const kind of ["all", "skill", "plugin", "provider", "channel"]) {
            assert.ok(hubHtml.includes('data-kind-filter="' + kind + '"'), "Expected filter tab: " + kind);
          }
          if (hubPath === "/corehub") {
            assert.ok(hubHtml.includes("corehub install @coreblow/discord --registry https://coreblow.com/corehub"));
            assert.ok(hubHtml.includes("corehub install plugin-lab --registry https://coreblow.com/corehub"));
            assert.ok(hubHtml.includes("coreblow plugins enable amazon-bedrock"));
            assert.ok(hubHtml.includes("coreblow plugins enable amazon-bedrock-mantle"));
            assert.ok(hubHtml.includes("coreblow skills info 1password"));
            const { COREHUB_CATALOG } = await import("./corehub-catalog.generated.js");
            for (const entry of COREHUB_CATALOG) {
              const dl = Array.isArray(entry.versions) && entry.versions.some((v) => v?.artifact?.downloadEnabled === true);
              if (!dl) {
                assert.equal(
                  hubHtml.includes('title="corehub install ' + entry.id + ' '),
                  false,
                  "Must not generate corehub install for metadata-only entry: " + entry.id,
                );
              }
            }
          }
        }

        const logoRes = await worker.fetch(new Request("https://coreblow.com/assets/coreblow-vortex.png"), {});
        assert.equal(logoRes.status, 200);
        assertSecurityHeaders(logoRes, "image/png", false);
        const logoBytes = new Uint8Array(await logoRes.arrayBuffer());
        assert.deepEqual([...logoBytes.slice(0, 4)], [0x89, 0x50, 0x4e, 0x47], "Expected valid PNG magic bytes");

        const healthRes = await worker.fetch(new Request("https://coreblow.com/health"), {});
        assert.equal(healthRes.status, 200);
        assertSecurityHeaders(healthRes, "application/json", false);
        assert.deepEqual(await healthRes.json(), { status: "ok" });

        const catalogRes = await worker.fetch(new Request("https://coreblow.com/corehub/catalog.json"), {});
        assert.equal(catalogRes.status, 200);
        assertSecurityHeaders(catalogRes, "application/json", false);
        const catalogData = await catalogRes.json();
        assert.ok(Array.isArray(catalogData) && catalogData.length > 0);

        const entriesRes = await worker.fetch(new Request("https://coreblow.com/corehub/api/v1/entries"), {});
        assert.equal(entriesRes.status, 200);
        assertSecurityHeaders(entriesRes, "application/json", false);
        const entriesPayload = await entriesRes.json();
        assert.ok(Array.isArray(entriesPayload.data) && entriesPayload.data.length > 0);

        const searchRes = await worker.fetch(new Request("https://coreblow.com/corehub/api/v1/search?q=discord"), {});
        assert.equal(searchRes.status, 200);
        assertSecurityHeaders(searchRes, "application/json", false);
        const searchPayload = await searchRes.json();
        assert.ok(Array.isArray(searchPayload.data));

        for (const [kind, minCount] of [["skill", 54], ["plugin", 67], ["provider", 49], ["channel", 23]]) {
          const kindRes = await worker.fetch(new Request("https://coreblow.com/corehub/api/v1/entries?kind=" + kind), {});
          assert.equal(kindRes.status, 200);
          assertSecurityHeaders(kindRes, "application/json", false);
          const kindPayload = await kindRes.json();
          assert.ok(Array.isArray(kindPayload.data) && kindPayload.data.length >= minCount, "Expected >= " + minCount + " for kind=" + kind);
        }
      `,
    ],
    { encoding: "utf8", cwd: workerStage },
  );
  assert.equal(workerCheck.status, 0, `Worker route check failed: ${workerCheck.stderr}`);

  console.log("✓ coreblow.com verification passed (POSIX sh, SHA-256, PowerShell, Security headers, Worker & CoreHub routes)");
} finally {
  await fs.rm(tempRoot, { recursive: true, force: true }).catch(() => {});
}
