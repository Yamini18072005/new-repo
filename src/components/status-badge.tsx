import { cn } from "@/lib/utils";

/** Single source of truth for status colors across the whole app. */
const TONES = {
  completed: "bg-success/12 text-success border-success/25",
  paid: "bg-success/12 text-success border-success/25",
  active: "bg-success/12 text-success border-success/25",
  "in-stock": "bg-success/12 text-success border-success/25",
  pending: "bg-warning/15 text-warning border-warning/30",
  unpaid: "bg-warning/15 text-warning border-warning/30",
  "low-stock": "bg-warning/15 text-warning border-warning/30",
  "in-progress": "bg-info/12 text-info border-info/25",
  cancelled: "bg-destructive/12 text-destructive border-destructive/25",
  overdue: "bg-destructive/12 text-destructive border-destructive/25",
  "out-of-stock": "bg-destructive/12 text-destructive border-destructive/25",
  inactive: "bg-muted text-muted-foreground border-border",
} as const;

export type StatusKey = keyof typeof TONES;

const LABELS: Partial<Record<StatusKey, string>> = {
  "in-progress": "In Progress",
  "low-stock": "Low Stock",
  "in-stock": "In Stock",
  "out-of-stock": "Out of Stock",
};

export function StatusBadge({ status, className }: { status: StatusKey; className?: string }) {
  const label = LABELS[status] ?? status.charAt(0).toUpperCase() + status.slice(1);
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize",
        TONES[status],
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
}
