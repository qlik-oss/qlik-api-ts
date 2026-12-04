// oxlint-disable no-console
/**
 * Checks, after the build, that the ES modules in npm/ also serve CommonJS consumers. @qlik/api is published as ES
 * modules only, and CommonJS code loads them with require(), which Node supports for ES modules since 20.19 and 22.12
 * as long as no module of the graph uses top-level await. The check fails when that stops being true, e.g. when a
 * module gets a top-level await, or a new dependency cannot be loaded that way.
 *
 * In a temporary CommonJS project that has the built package as node_modules/@qlik/api, it:
 * - requires every entry point of the package's exports in a fresh Node process;
 * - type-checks and compiles a TypeScript consumer with the settings of CommonJS projects, `module: commonjs` (with
 *   the `node10` resolution of NestJS and older TypeScript projects) and `module: nodenext`, then runs its output.
 *
 * usage: node ./tools/check-commonjs.js
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs/promises";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const built = path.join(root, "npm");
const require = createRequire(import.meta.url);

let packageJSON;
try {
  packageJSON = JSON.parse(await fs.readFile(path.join(built, "package.json"), "utf8"));
} catch {
  console.error(`${built} has no package.json, run the build first`);
  process.exit(1);
}

const entries = Object.keys(packageJSON.exports).map((name) => path.posix.join(packageJSON.name, name));

/** The TypeScript settings to check a CommonJS consumer with. */
const tsConfigs = [
  { module: "commonjs", moduleResolution: "node10", esModuleInterop: true, ignoreDeprecations: "6.0" },
  { module: "nodenext", moduleResolution: "nodenext" },
];

const consumerTS = `import qlikApi, { qix, spaces } from "@qlik/api";
import { getSpaces } from "@qlik/api/spaces";
import type { Space } from "@qlik/api/spaces";

const space: Space | undefined = undefined;
const values = { defaultSpaces: qlikApi.spaces, qix: qix.openAppSession, spaces: spaces.getSpaces, getSpaces, space };
for (const [name, value] of Object.entries(values)) {
  if (name !== "space" && value === undefined) {
    throw new Error(\`\${name} is undefined\`);
  }
}
`;

const consumerCJS = `const entries = ${JSON.stringify(entries)};
const failed = [];
for (const entry of entries) {
  try {
    require(entry);
  } catch (error) {
    failed.push(\`\${entry}: \${error.code ?? error.message}\`);
  }
}
if (failed.length > 0) {
  console.error(\`\${failed.length} of \${entries.length} entry points cannot be required:\\n\${failed.join("\\n")}\`);
  process.exit(1);
}
`;

const dir = await fs.mkdtemp(path.join(os.tmpdir(), "qlik-api-commonjs-"));
let ok = true;
try {
  await fs.mkdir(path.join(dir, "node_modules", "@qlik"), { recursive: true });
  // Node and TypeScript follow the link to npm/, so the package's dependencies resolve from its own node_modules.
  await fs.symlink(built, path.join(dir, "node_modules", packageJSON.name), "dir");
  await fs.writeFile(path.join(dir, "package.json"), JSON.stringify({ private: true, type: "commonjs" }));
  await fs.writeFile(path.join(dir, "require-entries.cjs"), consumerCJS);
  await fs.writeFile(path.join(dir, "consumer.ts"), consumerTS);

  const node = (args) => execFileSync(process.execPath, args, { cwd: dir, stdio: "inherit" });
  const check = (description, run) => {
    try {
      run();
      console.log(`✔ ${description}`);
    } catch {
      console.error(`✘ ${description}`);
      ok = false;
    }
  };

  check(`require() of each of the ${entries.length} entry points`, () => node(["require-entries.cjs"]));

  const tsc = require.resolve("typescript/bin/tsc");
  const projects = tsConfigs.map((options) => ({
    options,
    outDir: `out-${options.module}`,
    tsconfig: `tsconfig.${options.module}.json`,
  }));
  await Promise.all(
    projects.map(({ options, outDir, tsconfig }) => {
      const compilerOptions = {
        ...options,
        target: "es2022",
        lib: ["es2022", "dom"],
        types: [],
        strict: true,
        skipLibCheck: false,
        outDir,
      };
      return fs.writeFile(path.join(dir, tsconfig), JSON.stringify({ compilerOptions, files: ["consumer.ts"] }));
    }),
  );
  for (const { options, outDir, tsconfig } of projects) {
    const description = `TypeScript consumer with module ${options.module}, moduleResolution ${options.moduleResolution}`;
    check(description, () => {
      node([tsc, "-p", tsconfig]);
      node([path.join(outDir, "consumer.js")]);
    });
  }
} finally {
  await fs.rm(dir, { recursive: true, force: true });
}

if (!ok) {
  console.error("The built package cannot be used from CommonJS, see above");
  process.exit(1);
}
