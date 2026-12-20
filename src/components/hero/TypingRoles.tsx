"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

// Milliseconds per typed letter, per deleted letter, to hold a typed role, and before the next role
const TYPE_DELAY = 90;
const DELETE_DELAY = 45;
const HOLD_DELAY = 1800;
const NEXT_DELAY = 400;

// Types each role, deletes it, and moves to the next.
// Screen readers and reduced motion get the full list instead.
export function TypingRoles({ roles }: { roles: string[] }) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(roles[0].length);
  const [deleting, setDeleting] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const role = roles[index];
    let step: () => void;
    let delay: number;
    if (!deleting && length < role.length) {
      step = () => setLength(length + 1);
      delay = TYPE_DELAY;
    } else if (!deleting) {
      step = () => setDeleting(true);
      delay = HOLD_DELAY;
    } else if (length > 0) {
      step = () => setLength(length - 1);
      delay = DELETE_DELAY;
    } else {
      step = () => {
        setDeleting(false);
        setIndex((index + 1) % roles.length);
      };
      delay = NEXT_DELAY;
    }
    const timer = setTimeout(step, delay);
    return () => clearTimeout(timer);
  }, [roles, index, length, deleting, reducedMotion]);

  if (reducedMotion) {
    return (
      <p className="text-lg font-medium text-ink-muted">{roles.join(" · ")}</p>
    );
  }

  return (
    <p className="text-xl font-medium whitespace-nowrap text-ink-muted sm:text-2xl xl:text-xl">
      <span className="sr-only">{roles.join(", ")}</span>
      <span aria-hidden="true">
        {roles[index].slice(0, length)}
        <span className="ml-0.5 inline-block h-[1.1em] w-0.5 translate-y-[0.15em] animate-blink bg-current" />
      </span>
    </p>
  );
}
