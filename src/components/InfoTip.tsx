import styles from "./InfoTip.module.css";

// An "i" button that opens a short note. Uses the native popover, so Esc and clicking outside close it.
export function InfoTip({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: string;
}) {
  return (
    <>
      <button
        type="button"
        popoverTarget={id}
        className="inline-grid size-6 shrink-0 place-items-center rounded-full border border-line align-[0.1em] font-serif text-xs text-ink-muted italic transition-colors hover:border-ink hover:text-ink"
      >
        <span aria-hidden="true">i</span>
        <span className="sr-only">{label}</span>
      </button>
      <div
        id={id}
        popover="auto"
        className={`${styles.tip} rounded-lg border border-line bg-surface p-4 text-sm text-ink shadow-lg`}
      >
        {children}
      </div>
    </>
  );
}
