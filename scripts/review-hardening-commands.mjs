import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import yaml from "js-yaml";

const sourcePath = resolve(process.argv[2] ?? "windows_v503.yaml");
const reportPath = resolve(process.argv[3] ?? "HARDENING_COMMAND_INVENTORY.md");
const collection = yaml.load(readFileSync(sourcePath, "utf8"));

if (!collection || !Array.isArray(collection.actions)) {
  throw new Error("Collection must contain an actions array.");
}

const actions = collection.actions.flatMap((category) =>
  (category.children ?? []).map((action) => ({ ...action, category: category.category }))
);

const byId = new Map();
const byName = new Map();
for (const action of actions) {
  const idEntries = byId.get(action.id) ?? [];
  idEntries.push(action);
  byId.set(action.id, idEntries);
  const normalizedName = String(action.name ?? "")
    .toLowerCase()
    .replace(/\(manual review\)/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
  const nameEntries = byName.get(normalizedName) ?? [];
  nameEntries.push(action);
  byName.set(normalizedName, nameEntries);
}

function escapeCell(value) {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .replace(/\|/g, "\\|")
    .trim();
}

function reviewAction(action) {
  const applyCode = String(action.code ?? "");
  const auditCode = String(action.checkCode ?? "");
  const undoCode = String(action.revertCode ?? "");
  const findings = [];
  const automatic = !action.manual;

  if (automatic && !applyCode.trim()) findings.push("ERROR: automatic action has no Apply command");
  if (automatic && !auditCode.trim()) findings.push("ERROR: automatic action has no Audit command");
  if (automatic && !undoCode.trim()) findings.push("ERROR: automatic action has no Undo command");
  if (automatic && /Remove-Item\b/i.test(applyCode)) findings.push("REVIEW: destructive Remove-Item command");
  if (automatic && /cmdkey\s+\/delete/i.test(applyCode)) findings.push("REVIEW: irreversible credential deletion");
  if (automatic && /Set-NetConnectionProfile\b/i.test(applyCode)) findings.push("REVIEW: network-category change requires state backup");
  if (automatic && /\.StartupType|\.StartType/.test(auditCode)) findings.push("REVIEW: Get-Service startup-type property may be unavailable; verify with CIM service state");
  if (automatic && /New-ItemProperty\s+-Path\s+"HKLM:\\SOFTWARE\\Policies\\Google\\Chrome"/i.test(applyCode) && !/New-Item\s+-Path\s+"HKLM:\\SOFTWARE\\Policies\\Google\\Chrome"/i.test(applyCode)) {
    findings.push("REVIEW: Chrome policy parent key is not created before writing values");
  }
  if (action.manual && (applyCode.includes("Remove-Item") || applyCode.includes("Set-ItemProperty") || applyCode.includes("Set-Service"))) {
    findings.push("ERROR: manual-only action contains a system-changing command");
  }
  if (!action.source) findings.push("ERROR: source URL missing");
  if (!action.caution && automatic) findings.push("REVIEW: compatibility caution missing");

  return findings.length ? findings : ["PASS: complete Apply/Audit/Undo metadata and no static high-risk pattern detected"];
}

function profileReferenceCount(action) {
  if (Array.isArray(action.recommend)) return action.recommend.filter((profile) => String(profile).trim()).length;
  return String(action.recommend ?? "")
    .split(",")
    .map((profile) => profile.trim())
    .filter(Boolean).length;
}

const duplicateIds = [...byId.entries()].filter(([, entries]) => entries.length > 1);
const duplicateNames = [...byName.entries()].filter(([, entries]) => entries.length > 1);
const rows = actions.map((action) => {
  const findings = reviewAction(action);
  return `| ${action.id} | ${escapeCell(action.category)} | ${action.manual ? "Manual-only" : "Automatic"} | ${profileReferenceCount(action)} | ${findings.join("; ")} |`;
});

const report = [
  "# PrivacyWarden Command-by-Command Inventory",
  "",
  `Generated from \`${sourcePath.split("/").pop()}\`. This is a static release gate: it verifies collection structure and flags commands for human Windows validation; it does not execute Windows commands on the host running this report.`,
  "",
  `- **Action occurrences:** ${actions.length}`,
  `- **Unique IDs:** ${byId.size}`,
  `- **Manual-only occurrences:** ${actions.filter((action) => action.manual).length}`,
  `- **Automatic occurrences:** ${actions.filter((action) => !action.manual).length}`,
  `- **Duplicate IDs:** ${duplicateIds.length}`,
  `- **Duplicate normalized names:** ${duplicateNames.length}`,
  "",
  "## Duplicate-ID findings",
  "",
  duplicateIds.length
    ? duplicateIds.map(([id, entries]) => `- **${id}**: ${entries.map((entry) => entry.category).join("; ")}`).join("\n")
    : "No duplicate action IDs detected.",
  "",
  "## Duplicate-name findings",
  "",
  duplicateNames.length
    ? duplicateNames.map(([name, entries]) => `- **${name}**: ${entries.map((entry) => `${entry.id} (${entry.category})`).join("; ")}`).join("\n")
    : "No duplicate normalized action names detected.",
  "",
  "## Full command inventory",
  "",
  "| ID | Category | Execution mode | Profile references | Static validation result |",
  "|---|---|---:|---:|---|",
  ...rows,
  "",
].join("\n");

writeFileSync(reportPath, report, "utf8");
console.log(`Wrote ${reportPath} with ${actions.length} action occurrences.`);

if (duplicateIds.length) {
  console.error("Duplicate action IDs require correction before release.");
  process.exitCode = 2;
}
