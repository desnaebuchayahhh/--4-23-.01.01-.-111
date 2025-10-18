import React, { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => setIsDark(prev => !prev);

  const theme = {
    isDark,
    toggleTheme,
    colors: {
      background: isDark ? '#000000' : '#ffffff',
      text: isDark ? '#ffffff' : '#000000',
      primary: isDark ? '#ffffff' : '#000000',
      secondary: isDark ? '#cccccc' : '#333333',
      border: isDark ? '#333333' : '#e0e0e0',
      card: isDark ? '#1a1a1a' : '#f8f8f8',
      hover: isDark ? '#2a2a2a' : '#f0f0f0'
    }
  };

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};