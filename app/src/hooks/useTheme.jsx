import { createContext, useContext } from 'react';

const themeTokens = {
  colors: {
    primary: '#D30000',
    secondary: '#000000',
    background: '#FFFFFF',
    accent: '#8C0000',
  },
  gradients: {
    hero: 'linear-gradient(135deg, #D30000 0%, #8C0000 100%)',
  },
};

const ThemeContext = createContext(themeTokens);

export const ThemeProvider = ({ children }) => (
  <ThemeContext.Provider value={themeTokens}>{children}</ThemeContext.Provider>
);

export const useTheme = () => useContext(ThemeContext);
