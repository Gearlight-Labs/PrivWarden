import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import yaml from "js-yaml";

const sourcePath = resolve(process.argv[2] ?? "windows_v503.yaml");
const reportPath = resolve(process.argv[3] ?? "HARDENING_GENERATED_SCRIPT_VALIDATION.md");
const collection = yaml.load(readFileSync(sourcePath, "utf8"));

if (!collection || !Array.isArray(collection.actions)) {
  throw new Error("Collection must contain an actions array.");
}

const actions = collection.actions.flatMap((category) =>
  (category.children ?? []).map((action) => ({ ...action, category: category.category }))
);
const modes = [
  ["Apply", "code"],
  ["Audit", "checkCode"],
  ["Undo", "revertCode"],
];
const findings = [];

const duplicateIds = [...new Set(actions.map((action) => action.id))].filter(
  (id) => actions.filter((action) => action.id === id).length > 1
);
if (duplicateIds.length) findings.push(`ERROR: duplicate action IDs: ${duplicateIds.join(", ")}`);

for (const [mode, field] of modes) {
  const emittedIds = [];
  for (const action of actions) {
    const payload = String(action[field] ?? "");
    emittedIds.push(action.id);
    if (!action.manual && !payload.trim()) {
      findings.push(`ERROR: ${mode} has no command for automatic action ${action.id}`);
    }
    if (action.manual && /(?:Set-|New-ItemProperty|Remove-Item|Set-Service|Stop-Service|Disable-|Enable-|cmdkey\s+\/delete)/i.test(payload)) {
      findings.push(`ERROR: ${mode} manual-only action ${action.id} contains a state-changing command`);
    }
    if (mode === "Audit" && /(?:Set-ItemProperty|New-ItemProperty|Remove-Item|Set-Service|Stop-Service|Disable-ScheduledTask|Enable-ScheduledTask|cmdkey\s+\/delete)/i.test(payload)) {
      findings.push(`ERROR: Audit command for ${action.id} contains a state-changing command`);
    }
    if (!action.manual && /\.StartupType|\.StartType/.test(payload) && mode === "Audit") {
      findings.push(`ERROR: Audit command for ${action.id} relies on a non-guaranteed service startup property`);
    }
  }
  if (new Set(emittedIds).size !== emittedIds.length) {
    findings.push(`ERROR: ${mode} generation would include non-unique action identifiers`);
  }
}

const summary = [
  "# Generated Hardening Script Validation",
  "",
  `Source: \`${sourcePath.split("/").pop()}\``,
  "",
  `- **Action occurrences:** ${actions.length}`,
  `- **Automatic actions:** ${actions.filter((action) => !action.manual).length}`,
  `- **Manual-only actions:** ${actions.filter((action) => action.manual).length}`,
  `- **Apply/Audit/Undo action coverage:** ${actions.length} occurrences per mode`,
  `- **Status:** ${findings.length ? "FAIL" : "PASS"}`,
  "",
  "## Findings",
  "",
  ...(findings.length ? findings.map((finding) => `- ${finding}`) : ["- PASS: Every automatic action has Apply, Audit, and Undo content; manual-only steps cannot emit state-changing commands; and no duplicate IDs were found."]),
  "",
  "This static validator deliberately does not execute Windows commands. Windows runtime execution requires a disposable, supported Windows test environment with a pre-change snapshot.",
  "",
].join("\n");

writeFileSync(reportPath, summary, "utf8");
console.log(`Wrote ${reportPath} (${findings.length ? "FAIL" : "PASS"}).`);
if (findings.length) process.exitCode = 2;
