import type { Bullet } from "@/content/schema";

// Bulleted list where related bullets can be nested under a heading
export function BulletList({
  bullets,
  className,
}: {
  bullets: Bullet[];
  // Spacing between bullets, and above the list if needed
  className: string;
}) {
  return (
    <ul className={`list-disc pl-5 marker:text-ink-muted ${className}`}>
      {bullets.map((bullet) =>
        typeof bullet === "string" ? (
          <li key={bullet}>{bullet}</li>
        ) : (
          <li key={bullet.heading}>
            <span className="font-semibold">{bullet.heading}:</span>
            <ul className="mt-1 list-[circle] space-y-1 pl-5 marker:text-ink-muted">
              {bullet.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ),
      )}
    </ul>
  );
}
