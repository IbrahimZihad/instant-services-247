import type { ServiceCategory } from "@/data/services";

export type InquiryStatus = "new" | "contacted" | "scheduled" | "closed";

/**
 * SQLite stores enum-like values as plain text. These guards keep the public
 * and admin surfaces typed without trusting whatever is in the database.
 */
export function toInquiryStatus(value: string): InquiryStatus {
  return value === "contacted" || value === "scheduled" || value === "closed"
    ? value
    : "new";
}

export function toServiceCategory(value: string): ServiceCategory {
  return value === "standard" ? "standard" : "emergency";
}
