import { init } from '@instantdb/react';
import { createContext, useContext, useMemo } from 'react';

const APP_ID = import.meta.env.VITE_INSTANTDB_APP_ID;

const createPlaceholderClient = () => ({
  collection: () => ({
    subscribe: () => () => {},
    fetch: async () => [],
  }),
});

const InstantContext = createContext({
  client: createPlaceholderClient(),
  isConfigured: false,
});

export const InstantProvider = ({ children }) => {
  const contextValue = useMemo(() => {
    if (!APP_ID) {
      console.warn(
        'InstantDB is not configured. Set VITE_INSTANTDB_APP_ID in your .env file to enable realtime data.',
      );
      return {
        client: createPlaceholderClient(),
        isConfigured: false,
      };
    }

    return {
      client: init({ appId: APP_ID }),
      isConfigured: true,
    };
  }, []);

  return <InstantContext.Provider value={contextValue}>{children}</InstantContext.Provider>;
};

export const useInstantClient = () => {
  const context = useContext(InstantContext);
  if (!context) {
    throw new Error('useInstantClient must be used within InstantProvider');
  }
  return context.client;
};

export const useInstantConfig = () => {
  const context = useContext(InstantContext);
  if (!context) {
    throw new Error('useInstantConfig must be used within InstantProvider');
  }
  return context.isConfigured;
};
