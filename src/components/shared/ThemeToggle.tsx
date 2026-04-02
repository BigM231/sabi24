'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { Moon, Sun, Monitor } from 'lucide-react';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    Promise.resolve().then(() => setMounted(true));
  }, []);
  if (!mounted) return null;

  return (
    <div className="flex items-center gap-1 p-1 rounded-full bg-bg-secondary border border-border-primary">
      <button
        onClick={() => setTheme('light')}
        className={`p-1.5 md:p-2 rounded-full transition-colors ${
          theme === 'light' 
            ? 'bg-bg-primary text-sabi-green shadow-sm' 
            : 'text-text-muted hover:text-text-primary'
        }`}
        aria-label="Light mode"
      >
        <Sun size={16} />
      </button>
      <button
        onClick={() => setTheme('dark')}
        className={`p-1.5 md:p-2 rounded-full transition-colors ${
          theme === 'dark' 
            ? 'bg-bg-primary text-sabi-green shadow-sm' 
            : 'text-text-muted hover:text-text-primary'
        }`}
        aria-label="Dark mode"
      >
        <Moon size={16} />
      </button>
      <button
        onClick={() => setTheme('system')}
        className={`p-1.5 md:p-2 rounded-full transition-colors ${
          theme === 'system' 
            ? 'bg-bg-primary dark:bg-bg-primary text-sabi-green shadow-sm' 
            : 'text-text-muted hover:text-text-primary'
        }`}
        aria-label="System theme"
      >
        <Monitor size={16} />
      </button>
    </div>
  );
}
