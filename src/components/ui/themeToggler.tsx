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
    setGlobalTheme(() => localStorage.getItem('globalTheme') || 'light');
  }, []);

  const toggleDarkTheme = (event: MouseEvent<HTMLButtonElement>) => {
    const newTheme = globalTheme === 'dark' ? 'light' : 'dark';
    const applyTheme = () => {
      localStorage.setItem('globalTheme', newTheme);
      document.body.classList.toggle('dark', newTheme === 'dark');
      setGlobalTheme(newTheme);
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
    <button onClick={toggleDarkTheme} className="mb text-gray-350">
      {globalTheme === 'dark' ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}
