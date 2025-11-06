import React from 'react';
import { FaSun, FaMoon } from 'react-icons/fa';
import { useTheme } from '../../hooks/useTheme';
import './ThemeToggler.css';

const ThemeToggler = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      className="theme-toggler"
      onClick={toggleTheme}
      aria-label="Toggle theme"
      title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      <div className={`toggle-track ${theme}`}>
        <div className="toggle-thumb">
          {theme === 'light' ? (
            <FaSun className="toggle-icon sun" />
          ) : (
            <FaMoon className="toggle-icon moon" />
          )}
        </div>
      </div>
    </button>
  );
};

export default ThemeToggler;
