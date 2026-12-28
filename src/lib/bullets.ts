import type { Bullet } from "@/content/schema";

// Every line of text in a list of bullets, with groups flattened, for searching
export function bulletText(bullets: Bullet[]): string[] {
  return bullets.flatMap((bullet) =>
    typeof bullet === "string" ? [bullet] : [bullet.heading, ...bullet.items],
  );
}
