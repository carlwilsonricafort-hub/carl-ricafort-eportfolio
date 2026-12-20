"use client";

import { useEffect, useRef, useState } from "react";
import {
  CheckIcon,
  CopyIcon,
  EnvelopeClosedIcon,
} from "@radix-ui/react-icons";
import { cn } from "@/lib/utils";

interface EmailHoverActionProps {
  email: string;
  variant?: "hero" | "footer";
  className?: string;
}

export function EmailHoverAction({
  email,
  variant = "hero",
  className,
}: EmailHoverActionProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
      timerRef.current = null;
    }, 2000);
  };

  const isFooter = variant === "footer";

  return (
    <div className={cn("group/email relative inline-flex items-center", className)}>
      <a
        href={`mailto:${email}`}
        className={
          isFooter
            ? "rounded-sm text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-4 focus-visible:ring-offset-background dark:focus-visible:ring-zinc-500"
            : "group inline-flex items-center gap-2 rounded-sm text-base font-medium text-muted-foreground transition-colors duration-200 hover-brighten focus-visible:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-4 focus-visible:ring-offset-background dark:focus-visible:ring-zinc-500"
        }
      >
        {!isFooter && <EnvelopeClosedIcon className="link-icon-lift h-5 w-5" />}
        <span className={!isFooter ? "link-underline" : undefined}>Email</span>
      </a>

      <div
        className={cn(
          "absolute z-40 transition-all duration-150 ease-out motion-reduce:transition-none",
          isFooter
            ? "bottom-full left-1/2 -translate-x-1/2 pb-2"
            : "top-full left-0 pt-2",
          copied
            ? "pointer-events-auto translate-y-0 opacity-100"
            : cn(
                "pointer-events-none opacity-0 group-hover/email:pointer-events-auto group-hover/email:translate-y-0 group-hover/email:opacity-100 group-focus-within/email:pointer-events-auto group-focus-within/email:translate-y-0 group-focus-within/email:opacity-100",
                isFooter ? "translate-y-1" : "-translate-y-1"
              )
        )}
      >
        <div className="rounded-lg border border-zinc-200 bg-white/95 p-1 shadow-md backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/95">
          <button
            type="button"
            onClick={handleCopy}
            aria-label={
              copied ? "Email copied to clipboard" : `Copy email ${email}`
            }
            className="flex items-center gap-2 whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-zinc-100 focus-visible:bg-zinc-100 focus-visible:outline-none dark:hover:bg-zinc-800 dark:focus-visible:bg-zinc-800"
          >
            {copied ? (
              <CheckIcon className="h-3.5 w-3.5 text-emerald-500" />
            ) : (
              <CopyIcon className="h-3.5 w-3.5 text-muted-foreground" />
            )}
            <span>{copied ? "Copied!" : "Copy Email"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default EmailHoverAction;
