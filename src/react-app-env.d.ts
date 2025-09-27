/// <reference types="react-scripts" />

declare module 'redux-persist/lib/storage' {
  import { WebStorage } from 'redux-persist/es/types';
  const storage: WebStorage;
  export default storage;
}

declare module 'redux-persist/integration/react' {
  import { ReactNode } from 'react';
  import { Persistor } from 'redux-persist';
  
  interface PersistGateProps {
    loading?: ReactNode;
    persistor: Persistor;
    children?: ReactNode;
  }
  
  export const PersistGate: React.ComponentType<PersistGateProps>;
}