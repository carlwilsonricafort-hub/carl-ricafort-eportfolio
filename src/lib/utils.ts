import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function isDriveLink(url?: string | null): boolean {
  if (!url) return false;
  try {
    return new URL(url).hostname.toLowerCase() === "drive.google.com";
  } catch {
    return false;
  }
}
