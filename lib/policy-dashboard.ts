import type { CompanyPolicy, SupportStatus } from "./types";

export const statuses = ["yes", "partial", "no", "unknown"] as const;
export const legacyKeys = ["planning", "deceasedDeletion", "memorial", "records"] as const;
export const dashboardKeys = [...legacyKeys, "ownBackup", "legal"] as const;
export type DashboardKey = typeof dashboardKeys[number];

// Scope: records made available to relatives or a designated recipient, not account login.
// Public-content copies and prior consent count as conditional access. Own-account backups do not.
const recordOverrides: Record<string, SupportStatus> = {
  instagram: "partial", naver: "partial", kakao: "partial",
  x: "unknown", snapchat: "unknown",
};
const ownBackups: Record<string, SupportStatus> = {
  apple: "yes", google: "yes", meta: "yes", instagram: "yes",
  samsung: "partial", naver: "partial", kakao: "partial", x: "yes",
  microsoft: "yes", tiktok: "yes", snapchat: "yes", notion: "yes", dcinside: "unknown",
};

export function dashboardRows(policies: readonly CompanyPolicy[]) {
  return policies.map(company => {
    const values: Record<DashboardKey, SupportStatus> = {
      planning: company.preDeathPlanning,
      deceasedDeletion: company.accountDeletion,
      memorial: company.memorialAccount,
      records: recordOverrides[company.slug] ?? company.familyAccess,
      ownBackup: ownBackups[company.slug] ?? "unknown",
      legal: company.courtOrder,
    };
    const confirmed = legacyKeys.filter(key => values[key] === "yes" || values[key] === "partial").length;
    return { company, values, confirmed };
  }).sort((a, b) => b.confirmed - a.confirmed);
}

export function dashboardCounts(rows: ReturnType<typeof dashboardRows>, key: DashboardKey) {
  const counts: Record<SupportStatus, number> = { yes: 0, partial: 0, no: 0, unknown: 0 };
  for (const row of rows) counts[row.values[key]]++;
  return counts;
}

/** Home overview uses exactly the same published policies and support definition as the comparison. */
export function dashboardOverview(policies: readonly CompanyPolicy[]) {
  const rows = dashboardRows(policies);
  const supported = (key: DashboardKey) => {
    const counts = dashboardCounts(rows, key);
    return counts.yes + counts.partial;
  };
  return { total: rows.length, deceasedDeletion: supported("deceasedDeletion"), memorial: supported("memorial") };
}
