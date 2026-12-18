'use client';

import { MouseEvent, useEffect, useState } from "react";
import { SunIcon, MoonIcon } from "@radix-ui/react-icons";

type ThemeViewTransition = {
  ready: Promise<void>;
  finished: Promise<void>;
};

type ThemeTransitionDocument = Document & {
  startViewTransition?: (
    updateCallback: () => void
  ) => ThemeViewTransition;
};

export default function ThemeToggler() {
  const [globalTheme, setGlobalTheme] = useState<string>('');

  useEffect(() => {
    const syncTheme = () => {
      setGlobalTheme(localStorage.getItem('globalTheme') || 'light');
    };
    syncTheme();
    window.addEventListener('theme-change', syncTheme);
    window.addEventListener('storage', syncTheme);
    return () => {
      window.removeEventListener('theme-change', syncTheme);
      window.removeEventListener('storage', syncTheme);
    };
  }, []);

  const toggleDarkTheme = (event: MouseEvent<HTMLButtonElement>) => {
    const newTheme = globalTheme === 'dark' ? 'light' : 'dark';
    const applyTheme = () => {
      localStorage.setItem('globalTheme', newTheme);
      document.body.classList.toggle('dark', newTheme === 'dark');
      setGlobalTheme(newTheme);
      window.dispatchEvent(new Event('theme-change'));
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      applyTheme();
      return;
    }

    const root = document.documentElement;
    const x = event.clientX;
    const y = event.clientY;
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    root.style.setProperty('--theme-transition-x', `${x}px`);
    root.style.setProperty('--theme-transition-y', `${y}px`);
    root.style.setProperty('--theme-transition-radius', `${maxRadius}px`);

    const transitionDocument = document as ThemeTransitionDocument;
    if (transitionDocument.startViewTransition) {
      const transition = transitionDocument.startViewTransition(applyTheme);
      transition.finished.finally(() => {
        root.style.removeProperty('--theme-transition-x');
        root.style.removeProperty('--theme-transition-y');
        root.style.removeProperty('--theme-transition-radius');
      });
      return;
    }

    document.body.classList.add('theme-switching');
    applyTheme();
    window.setTimeout(() => {
      document.body.classList.remove('theme-switching');
      root.style.removeProperty('--theme-transition-x');
      root.style.removeProperty('--theme-transition-y');
      root.style.removeProperty('--theme-transition-radius');
    }, 220);
  };

  useEffect(() => {
    if (!globalTheme) {
      return;
    }
    if (globalTheme === 'light') {
      document?.body?.classList?.remove('dark');
    } else {
      document?.body?.classList?.add('dark');
    }
  }, [globalTheme]);

  return (
    <button
      type="button"
      onClick={toggleDarkTheme}
      aria-label={globalTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:focus-visible:ring-zinc-500"
    >
      {globalTheme === 'dark' ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}
