import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import yaml from "js-yaml";

const sourcePath = resolve(process.argv[2] ?? "windows_v503.yaml");
const raw = yaml.load(readFileSync(sourcePath, "utf8"));
const steps = (raw.actions ?? []).flatMap((action) => (action.children ?? []).map((step) => ({ ...step, category: action.category })));
const profiles = new Map();

for (const step of steps) {
  const recommended = Array.isArray(step.recommend)
    ? step.recommend
    : String(step.recommend ?? "").split(",");
  for (const profile of recommended.map((item) => String(item).trim()).filter(Boolean)) {
    if (!profiles.has(profile)) profiles.set(profile, []);
    profiles.get(profile).push(step);
  }
}

const failures = [];
const prohibitedDefaultPatterns = [
  { label: "hosts-file mutation", pattern: /drivers\\+etc\\+hosts|Add-Content.*hosts|Set-Content.*hosts/i },
  { label: "DNS Client disable", pattern: /Dnscache.*(?:Disabled|Stop-Service)/i },
  { label: "fixed resolver", pattern: /Set-DnsClientServerAddress|NameServer.*76\.76\./i },
  { label: "dangerous Discord DevTools flag", pattern: /DANGEROUS_ENABLE_DEVTOOLS/i },
  { label: "automatic artifact deletion", pattern: /Remove-Item.*(?:AppData|Temp|winlogon\.exe)/i },
  { label: "browser credential ACL mutation", pattern: /Set-Acl|icacls.*Login Data/i },
];

for (const [profile, selected] of profiles) {
  const code = selected.map((step) => String(step.code ?? "")).join("\n");
  for (const { label, pattern } of prohibitedDefaultPatterns) {
    if (pattern.test(code)) failures.push(`${profile}: prohibited ${label} is still recommended by default.`);
  }
}

const manualSteps = steps.filter((step) => step.manual === true);
for (const step of manualSteps) {
  const code = String(step.code ?? "");
  if (!code.includes("[MANUAL]")) failures.push(`${step.id}: manual step does not emit a manual-only notice.`);
  if (/(Set-ItemProperty|New-ItemProperty|Set-Service|Set-DnsClientServerAddress|Add-Content|Set-Content|Remove-Item|Set-Acl|Disable-ScheduledTask)/i.test(code)) {
    failures.push(`${step.id}: manual step still contains a system-changing command.`);
  }
}

for (const id of ["MAL03", "MAL05", "MAL06", "MAL09", "THR11"]) {
  const step = steps.find((candidate) => candidate.id === id);
  if (!step) {
    failures.push(`${id}: reviewed action is missing.`);
    continue;
  }
  for (const field of ["description", "caution", "docs", "source", "checkCode", "revertCode"]) {
    if (!String(step[field] ?? "").trim()) failures.push(`${id}: required ${field} is missing.`);
  }
}

const knownHostsActions = ["THR11", "NET06", "NET12", "SBK01", "SBK02", "SBK03", "SBK04"];
for (const id of knownHostsActions) {
  const step = steps.find((candidate) => candidate.id === id);
  if (!step?.manual || (Array.isArray(step.recommend) ? step.recommend.length : String(step.recommend ?? "").trim().length > 0)) {
    failures.push(`${id}: large or static hosts blocking must remain manual-only and outside default profiles.`);
  }
}

if (failures.length) {
  console.error("Reviewed collection validation failed:\n- " + failures.join("\n- "));
  process.exit(1);
}

console.log(`Reviewed collection validation passed: ${steps.length} actions, ${profiles.size} default profiles, ${manualSteps.length} manual-only actions.`);
