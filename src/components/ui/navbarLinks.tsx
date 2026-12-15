"use client";

import Link from "next/link";
import { JSX, SVGProps, useEffect, useMemo, useState } from "react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { NavbarLink } from "@/types/data";
import ThemeToggler from "./themeToggler";

const HEADER_TRIGGER_OFFSET = 120;

interface NavbarLinksProps {
  links: NavbarLink[];
}

export function NavbarLinks({ links }: NavbarLinksProps) {
  const [activeId, setActiveId] = useState<string>("");

  const sectionIds = useMemo(
    () =>
      links
        .map((item) => item.path)
        .filter((path) => path.startsWith("#") && path.length > 1)
        .map((path) => path.slice(1)),
    [links]
  );

  useEffect(() => {
    if (sectionIds.length === 0) return;

    let rafId: number | null = null;

    const computeActiveSection = () => {
      rafId = null;

      if (window.scrollY < 60) {
        setActiveId("");
        return;
      }

      const elements = sectionIds
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null);

      if (elements.length === 0) {
        setActiveId("");
        return;
      }

      const homeEl = document.getElementById("home");
      if (homeEl) {
        const homeRect = homeEl.getBoundingClientRect();
        const firstRect = elements[0].getBoundingClientRect();
        if (homeRect.bottom > HEADER_TRIGGER_OFFSET && firstRect.top > HEADER_TRIGGER_OFFSET) {
          setActiveId("");
          return;
        }
      }

      let current = "";
      let currentTop = -Infinity;

      for (const el of elements) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= HEADER_TRIGGER_OFFSET) {
          current = el.id;
          currentTop = rect.top;
        } else {
          break;
        }
      }

      const atPageBottom =
        window.innerHeight + Math.ceil(window.scrollY) >=
        document.documentElement.scrollHeight - 24;

      if (atPageBottom && currentTop < 40) {
        const lastEl = elements[elements.length - 1];
        const lastRect = lastEl.getBoundingClientRect();
        if (lastRect.top < window.innerHeight && lastRect.bottom > 80) {
          current = lastEl.id;
        }
      }

      setActiveId(current);
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(computeActiveSection);
    };

    computeActiveSection();

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    window.addEventListener("hashchange", scheduleUpdate);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
    };
  }, [sectionIds]);

  const isLinkActive = (path: string) =>
    path.startsWith("#") && path.slice(1) === activeId;

  return (
    <>
      <nav className="hidden items-center space-x-4 lg:flex">
        {links.map((item) => {
          const isActive = isLinkActive(item.path);
          return (
            <Link
              href={item.path}
              key={item.path}
              aria-current={isActive ? "location" : undefined}
              className={cn(
                "link-underline hover-brighten rounded-sm text-sm transition-colors duration-200 focus-visible:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-4 focus-visible:ring-offset-background dark:focus-visible:ring-zinc-500",
                isActive
                  ? "text-foreground link-underline-active"
                  : "text-muted-foreground"
              )}
            >
              {item.label}
            </Link>
          );
        })}
        <ThemeToggler />
      </nav>
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="lg:hidden">
            <MenuIcon className="h-6 w-6" />
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="right">
          <div className="grid gap-6 p-6">
            {links.map((item) => {
              const isActive = isLinkActive(item.path);
              return (
                <SheetClose asChild key={item.path}>
                  <Link
                    href={item.path}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "link-underline hover-brighten w-fit rounded-sm text-sm transition-colors duration-200 focus-visible:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-4 focus-visible:ring-offset-background dark:focus-visible:ring-zinc-500",
                      isActive
                        ? "text-foreground link-underline-active"
                        : "text-muted-foreground"
                    )}
                  >
                    {item.label}
                  </Link>
                </SheetClose>
              );
            })}
            <div className="w-fit">
              <ThemeToggler />
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}

function MenuIcon(props: JSX.IntrinsicAttributes & SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  );
}

export default NavbarLinks;
