import { init } from '@instantdb/react';

const APP_ID = import.meta.env.VITE_INSTANTDB_APP_ID ?? '';

export const instantClient = init({ appId: APP_ID });

export const getCollection = (name) => instantClient.collection(name);
