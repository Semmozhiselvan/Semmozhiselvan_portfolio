import { useEffect, useState, useCallback } from 'react';

const STORAGE_KEY = 'color-scheme';

function getSystemScheme() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getStoredScheme() {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
}

function syncMetaColorScheme(value) {
  if (typeof document === 'undefined') return;
  let meta = document.querySelector('meta[name="color-scheme"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'color-scheme';
    document.head.appendChild(meta);
  }
  meta.content = value ?? 'light dark';
}

export function useTheme() {
  const [systemScheme, setSystemScheme] = useState(getSystemScheme);
  const [override, setOverride] = useState(getStoredScheme);

  const resolvedTheme = override ?? systemScheme;

  useEffect(() => {
    syncMetaColorScheme(override);
  }, [override]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleMediaChange = (event) => {
      setSystemScheme(event.matches ? 'dark' : 'light');
    };
    const handleStorage = (event) => {
      if (event.key === STORAGE_KEY) {
        setOverride(event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : null);
      }
    };

    media.addEventListener('change', handleMediaChange);
    window.addEventListener('storage', handleStorage);
    return () => {
      media.removeEventListener('change', handleMediaChange);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    const currentResolved = override ?? systemScheme;
    const target = currentResolved === 'dark' ? 'light' : 'dark';

    if (target === systemScheme) {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors when persistence is blocked
      }
      setOverride(null);
      syncMetaColorScheme(null);
    } else {
      try {
        localStorage.setItem(STORAGE_KEY, target);
      } catch {
        // Ignore storage errors when persistence is blocked
      }
      setOverride(target);
      syncMetaColorScheme(target);
    }
  }, [override, systemScheme]);

  return {
    theme: resolvedTheme,
    isDark: resolvedTheme === 'dark',
    isSystemDefault: override === null,
    toggleTheme,
  };
}
