import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import yaml from "js-yaml";

const sourcePath = resolve(process.argv[2] ?? "windows_v503.yaml");
const collection = yaml.load(readFileSync(sourcePath, "utf8"));
const actions = (collection.actions ?? []).flatMap((category) =>
  (category.children ?? []).map((step) => ({ ...step, category: category.category }))
);
const profiles = new Map();

for (const action of actions) {
  const recommendations = Array.isArray(action.recommend)
    ? action.recommend
    : String(action.recommend ?? "").split(",");
  for (const profile of recommendations.map((item) => String(item).trim()).filter(Boolean)) {
    if (!profiles.has(profile)) profiles.set(profile, []);
    profiles.get(profile).push(action);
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
  const selectedCode = selected.map((action) => String(action.code ?? "")).join("\n");
  for (const { label, pattern } of prohibitedDefaultPatterns) {
    if (pattern.test(selectedCode)) {
      failures.push(`${profile}: prohibited ${label} is still recommended by default.`);
    }
  }
}

const manualActions = actions.filter((action) => action.manual === true);
for (const action of manualActions) {
  const recommendations = Array.isArray(action.recommend)
    ? action.recommend.filter((profile) => String(profile).trim())
    : String(action.recommend ?? "")
        .split(",")
        .map((profile) => profile.trim())
        .filter(Boolean);
  if (recommendations.length) {
    failures.push(`${action.id}: manual-only action must not be assigned to a profile.`);
  }
  const applyCode = String(action.code ?? "");
  if (!applyCode.includes("[MANUAL]")) {
    failures.push(`${action.id}: manual step does not emit a manual-only notice.`);
  }
  if (/(Set-ItemProperty|New-ItemProperty|Set-Service|Set-DnsClientServerAddress|Add-Content|Set-Content|Remove-Item|Set-Acl|Disable-ScheduledTask)/i.test(applyCode)) {
    failures.push(`${action.id}: manual step still contains a system-changing command.`);
  }
}

for (const id of ["MAL03", "MAL05", "MAL06", "MAL09", "THR11"]) {
  const action = actions.find((candidate) => candidate.id === id);
  if (!action) {
    failures.push(`${id}: reviewed action is missing.`);
    continue;
  }
  for (const field of ["description", "caution", "docs", "source", "checkCode", "revertCode"]) {
    if (!String(action[field] ?? "").trim()) failures.push(`${id}: required ${field} is missing.`);
  }
}

const hostsBlockingActionIds = ["THR11", "NET06", "NET12", "SBK01", "SBK02", "SBK03", "SBK04"];
for (const id of hostsBlockingActionIds) {
  const action = actions.find((candidate) => candidate.id === id);
  const hasProfileRecommendations = Array.isArray(action?.recommend)
    ? action.recommend.length > 0
    : String(action?.recommend ?? "").trim().length > 0;
  if (!action?.manual || hasProfileRecommendations) {
    failures.push(`${id}: large or static hosts blocking must remain manual-only and outside default profiles.`);
  }
}

if (failures.length) {
  console.error("Reviewed collection validation failed:\n- " + failures.join("\n- "));
  process.exit(1);
}

console.log(`Reviewed collection validation passed: ${actions.length} actions, ${profiles.size} default profiles, ${manualActions.length} manual-only actions.`);
