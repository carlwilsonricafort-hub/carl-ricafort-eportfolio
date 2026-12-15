"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const ROLES = ["Designer", "Developer", "Freelancer", "Gamer"] as const;
const TYPE_SPEED_MS = 80;
const DELETE_SPEED_MS = 45;
const PAUSE_DURATION_MS = 1600;

interface RoleTypewriterProps {
  className?: string;
}

export function RoleTypewriter({ className }: RoleTypewriterProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState<string>(ROLES[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = () => {
      const prefersReduced = mediaQuery.matches;
      setReducedMotion(prefersReduced);
      if (prefersReduced) {
        setRoleIndex(0);
        setDisplayText(ROLES[0]);
        setIsDeleting(false);
      }
    };

    handleChange();
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const currentRole = ROLES[roleIndex];

    if (!isDeleting && displayText === currentRole) {
      const pauseTimer = window.setTimeout(() => {
        setIsDeleting(true);
      }, PAUSE_DURATION_MS);
      return () => window.clearTimeout(pauseTimer);
    }

    if (isDeleting && displayText.length === 0) {
      const nextWordTimer = window.setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      }, TYPE_SPEED_MS);
      return () => window.clearTimeout(nextWordTimer);
    }

    const timer = window.setTimeout(
      () => {
        setDisplayText((prev) =>
          isDeleting
            ? currentRole.slice(0, prev.length - 1)
            : currentRole.slice(0, prev.length + 1)
        );
      },
      isDeleting ? DELETE_SPEED_MS : TYPE_SPEED_MS
    );

    return () => window.clearTimeout(timer);
  }, [displayText, isDeleting, reducedMotion, roleIndex]);

  const isPaused = !isDeleting && displayText === ROLES[roleIndex];

  return (
    <p
      className={cn(
        "mt-3 flex min-h-[1.75rem] items-center justify-center text-center text-base md:text-lg font-medium text-muted-foreground",
        className
      )}
    >
      <span className="sr-only">
        I&apos;m {ROLES.join(", ")}
      </span>
      <span aria-hidden="true" className="whitespace-nowrap">
        I&apos;m <span className="text-foreground">{displayText}</span>
        {!reducedMotion && (
          <span
            className={cn(
              "ml-0.5 inline-block font-normal text-muted-foreground motion-reduce:hidden",
              isPaused && "typewriter-cursor"
            )}
          >
            |
          </span>
        )}
      </span>
    </p>
  );
}

export default RoleTypewriter;
