import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import yaml from "js-yaml";

const sourcePath = resolve(process.argv[2] ?? "windows_v503.yaml");
const reportPath = resolve(process.argv[3] ?? "HARDENING_GENERATED_SCRIPT_VALIDATION.md");
const collection = yaml.load(readFileSync(sourcePath, "utf8"));

if (!collection || !Array.isArray(collection.actions)) {
  throw new Error("Collection must contain an actions array.");
}

const steps = collection.actions.flatMap((category) =>
  (category.children ?? []).map((step) => ({ ...step, category: category.category }))
);
const modes = [
  ["Apply", "code"],
  ["Audit", "checkCode"],
  ["Undo", "revertCode"],
];
const findings = [];

const duplicateIds = [...new Set(steps.map((step) => step.id))].filter(
  (id) => steps.filter((step) => step.id === id).length > 1
);
if (duplicateIds.length) findings.push(`ERROR: duplicate action IDs: ${duplicateIds.join(", ")}`);

for (const [mode, field] of modes) {
  const emittedIds = [];
  for (const step of steps) {
    const source = String(step[field] ?? "");
    emittedIds.push(step.id);
    if (!step.manual && !source.trim()) {
      findings.push(`ERROR: ${mode} has no command for automatic action ${step.id}`);
    }
    if (step.manual && /(?:Set-|New-ItemProperty|Remove-Item|Set-Service|Stop-Service|Disable-|Enable-|cmdkey\s+\/delete)/i.test(source)) {
      findings.push(`ERROR: ${mode} manual-only action ${step.id} contains a state-changing command`);
    }
    if (mode === "Audit" && /(?:Set-ItemProperty|New-ItemProperty|Remove-Item|Set-Service|Stop-Service|Disable-ScheduledTask|Enable-ScheduledTask|cmdkey\s+\/delete)/i.test(source)) {
      findings.push(`ERROR: Audit command for ${step.id} contains a state-changing command`);
    }
    if (!step.manual && /\.StartupType|\.StartType/.test(source) && mode === "Audit") {
      findings.push(`ERROR: Audit command for ${step.id} relies on a non-guaranteed service startup property`);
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
  `- **Action occurrences:** ${steps.length}`,
  `- **Automatic actions:** ${steps.filter((step) => !step.manual).length}`,
  `- **Manual-only actions:** ${steps.filter((step) => step.manual).length}`,
  `- **Apply/Audit/Undo action coverage:** ${steps.length} occurrences per mode`,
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
