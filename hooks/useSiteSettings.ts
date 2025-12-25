import { useState, useEffect } from 'react';

const STORAGE_KEY = 'jigawa_pilgrims_settings';

interface SiteSettings {
  updatesText: string;
  registrationOpen: boolean;
}

const DEFAULT_SETTINGS: SiteSettings = {
  updatesText: "LATEST: 2024 Hajj Fare announced. Payment deadline extended to Friday, 24th May. Please verify your status on the portal immediately.  \u00A0\u00A0•\u00A0\u00A0  FLIGHT ALERT: First batch of pilgrims departs Dutse International Airport on June 1st.",
  registrationOpen: true,
};

export const useSiteSettings = () => {
  const [settings, setSettings] = useState<SiteSettings>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : DEFAULT_SETTINGS;
  });

  const updateSettings = (newSettings: Partial<SiteSettings>) => {
    const updated = { ...settings, ...newSettings };
    setSettings(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    // Dispatch event for other components to pick up changes
    window.dispatchEvent(new Event('site-settings-changed'));
  };

  useEffect(() => {
    const handleStorageChange = () => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            setSettings(JSON.parse(stored));
        }
    };

    window.addEventListener('site-settings-changed', handleStorageChange);
    window.addEventListener('storage', handleStorageChange); // Sync across tabs

    return () => {
        window.removeEventListener('site-settings-changed', handleStorageChange);
        window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  return { settings, updateSettings };
};
