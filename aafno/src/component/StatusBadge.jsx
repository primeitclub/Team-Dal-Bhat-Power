const STATUS_STYLES = {
  open: { label: "Open", dot: "bg-brand-700", pill: "bg-brand-50 text-brand-700" },
  waiting_for_claim: { label: "Waiting", dot: "bg-waiting-600", pill: "bg-waiting-50 text-waiting-700" },
  waiting_for_claimant: { label: "Waiting", dot: "bg-waiting-600", pill: "bg-waiting-50 text-waiting-700" },
  completed: { label: "Returned", dot: "bg-success-600", pill: "bg-success-50 text-success-700" },
};

const TYPE_STYLES = {
  lost: { label: "Lost", dot: "bg-lost-600", pill: "bg-lost-50 text-lost-700" },
  found: { label: "Found", dot: "bg-success-600", pill: "bg-success-50 text-success-700" },
};

function Pill({ dot, pill, label, small }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-bold leading-tight
        ${small ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-xs"} ${pill}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      {label}
    </span>
  );
}

/** status: item.status → "Open / Waiting / Returned" pill */
export function StatusBadge({ status, small }) {
  const s = STATUS_STYLES[status] ?? STATUS_STYLES.open;
  return <Pill {...s} small={small} />;
}

/** type: item.type ("lost" | "found") → red/green pill */
export function TypeBadge({ type, small }) {
  const s = TYPE_STYLES[type] ?? TYPE_STYLES.found;
  return <Pill {...s} small={small} />;
}
