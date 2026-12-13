/**
 * Which schemes a foreign employee is in, by work situation, for the English (/en) calculators.
 * Sources: FOREIGN_WORKER_SOURCES.employmentInsuranceForeign, employmentInsurancePr2026 and
 * pensionForeignProfessionals (Ministry of Labor Q&A on the 2026 pension change).
 */

export type WorkerStatus = "migrant" | "professional" | "professional-pr" | "spouse" | "pr-other";

/** "new" = Labor Pension Act personal account; "old" = Labor Standards Act retirement rules. */
export type PensionSystem = "new" | "old";

export interface WorkerStatusOption {
  value: WorkerStatus;
  label: string;
  /** Employment insurance applies. */
  ei: boolean;
  /** Covered by the personal-account pension scheme by default. */
  pension: boolean;
  /**
   * Foreign professionals employed before 1 January 2026 who stayed with the same employer could
   * choose in writing by 30 June 2026 to keep the old system. The calculators let them say so.
   */
  canKeepOldPension: boolean;
}

export const WORKER_STATUS_OPTIONS: WorkerStatusOption[] = [
  { value: "migrant", label: "Migrant worker (factory, construction, care institution, farming)", ei: false, pension: false, canKeepOldPension: false },
  { value: "professional", label: "Foreign professional (white-collar work permit, Gold Card)", ei: false, pension: true, canKeepOldPension: true },
  { value: "professional-pr", label: "Foreign professional with permanent residency (APRC)", ei: true, pension: true, canKeepOldPension: true },
  { value: "spouse", label: "Married to a Taiwanese national, with a residence permit", ei: true, pension: true, canKeepOldPension: false },
  { value: "pr-other", label: "Other permanent resident (APRC)", ei: false, pension: true, canKeepOldPension: false },
];

export const PENSION_SYSTEM_OPTIONS: { value: PensionSystem; label: string }[] = [
  { value: "new", label: "Personal pension account (new system)" },
  { value: "old", label: "Kept the old system (chose in writing by 30 June 2026)" },
];

export interface WorkerCoverage {
  status: WorkerStatusOption;
  employmentInsurance: boolean;
  /** Personal pension account: employer 6% and optional voluntary contribution. */
  pensionAccount: boolean;
  /** Old Labor Standards Act retirement rules apply instead of a personal account. */
  oldPensionSystem: boolean;
}

export function findWorkerStatus(status: WorkerStatus): WorkerStatusOption {
  return WORKER_STATUS_OPTIONS.find((o) => o.value === status) ?? WORKER_STATUS_OPTIONS[0];
}

/**
 * Resolve scheme coverage. The pension choice only changes the pension; employment insurance
 * stays as the work situation sets it. A choice of "old" is ignored where the law gives no such choice.
 */
export function resolveWorkerCoverage(status: WorkerStatus, pensionSystem: PensionSystem = "new"): WorkerCoverage {
  const info = findWorkerStatus(status);
  const oldPensionSystem = info.pension && info.canKeepOldPension && pensionSystem === "old";
  return {
    status: info,
    employmentInsurance: info.ei,
    pensionAccount: info.pension && !oldPensionSystem,
    oldPensionSystem,
  };
}
