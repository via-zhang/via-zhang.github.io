// "Show more" on a line across the section, so it closes off cards of uneven heights
export function ShowMoreButton({
  expanded,
  hiddenCount,
  noun,
  onToggle,
}: {
  expanded: boolean;
  hiddenCount: number;
  noun: string;
  onToggle: () => void;
}) {
  return (
    <div className="relative mt-10 flex justify-center before:absolute before:inset-x-0 before:top-1/2 before:border-t before:border-line">
      <button
        type="button"
        aria-expanded={expanded}
        onClick={onToggle}
        className="relative rounded-full border border-line bg-paper px-5 py-2 text-sm font-semibold transition-colors hover:border-ink"
      >
        {expanded ? "Show fewer" : `Show ${hiddenCount} more ${noun}`}
      </button>
    </div>
  );
}
