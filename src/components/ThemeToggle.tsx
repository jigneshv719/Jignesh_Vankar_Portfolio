import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from './ThemeProvider';

type ThemeToggleProps = {
  inline?: boolean;
};

const ThemeToggle: React.FC<ThemeToggleProps> = ({ inline = false }) => {
  const { setTheme, isDark } = useTheme();

  const toggleTheme = () => {
    setTheme(isDark ? 'light' : 'dark');
  };

  return (
    <Button
      onClick={toggleTheme}
      variant="ghost"
      size="icon"
      className={
        inline
          ? 'h-10 w-10 rounded-full border border-border/50 bg-background/80'
          : 'fixed top-4 right-4 z-50 h-11 w-11 rounded-full border border-border/50 bg-background/80 shadow-lg'
      }
      aria-label="Toggle theme"
    >
      {isDark ? (
        <Sun className="h-5 w-5 text-yellow-500" />
      ) : (
        <Moon className="h-5 w-5 text-slate-700" />
      )}
    </Button>
  );
};

export default ThemeToggle;
