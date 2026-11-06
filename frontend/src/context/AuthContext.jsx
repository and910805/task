import { createContext, useContext } from 'react';

export const WORKSPACE_CHANGED_EVENT = 'taskgo:workspace-changed';

export const SESSION_NOTICE_KEY = 'taskgo_session_notice';

export const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
