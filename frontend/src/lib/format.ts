// Formatting and small pure helpers.

export function formatPoints(value: number): string {
  return new Intl.NumberFormat("en-ZM").format(value);
}

export function formatMoney(value: number): string {
  return `K${new Intl.NumberFormat("en-ZM", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)}`;
}

export function formatMoneyCompact(value: number): string {
  return `K${new Intl.NumberFormat("en-ZM", {
    maximumFractionDigits: 0,
  }).format(value)}`;
}

export function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("en-ZM", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function formatDateTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString("en-ZM", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** Short weekday label for a YYYY-MM-DD string. */
export function weekdayShort(dateStr: string): string {
  const date = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString("en-ZM", { weekday: "short" });
}

/** Human friendly label for a ledger reason, e.g. verify:RCP-DEMO-OK */
export function describeReason(reason: string): string {
  if (reason.startsWith("verify:")) {
    return `Receipt verified · ${reason.slice("verify:".length)}`;
  }
  if (reason.startsWith("redeem:")) {
    return `Redeemed · ${reason.slice("redeem:".length)}`;
  }
  return reason;
}

/** Validate the loose phone shapes accepted by the API. */
export function isValidPhoneShape(input: string): boolean {
  const cleaned = input.replace(/[\s\-()]/g, "");
  return (
    /^09\d{8}$/.test(cleaned) ||
    /^2609\d{8}$/.test(cleaned) ||
    /^\+2609\d{8}$/.test(cleaned)
  );
}

/** Extract a bare receipt ID from a bare value or a URL containing ?id=. */
export function normalizeReceiptId(value: string): string {
  const raw = value.trim();
  if (!raw) return "";

  const queryIndex = raw.indexOf("?");
  if (queryIndex >= 0) {
    const id = new URLSearchParams(raw.slice(queryIndex + 1)).get("id")?.trim();
    if (id) return id;
  }

  return raw;
}