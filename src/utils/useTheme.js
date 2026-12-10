import { useState } from 'react';
import { saveToStorage } from './storage';

// The script in index.html picks the starting theme before React loads
const useTheme = () => {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    saveToStorage('theme', next);
    setTheme(next);
  };

  return [theme, toggleTheme];
};

export default useTheme;
