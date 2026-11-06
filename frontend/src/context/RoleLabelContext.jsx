import { createContext, useContext } from 'react';
import { buildRoleOptions, defaultRoleLabels } from '../constants/roles.js';

export const RoleLabelContext = createContext({
  labels: defaultRoleLabels,
  overrides: {},
  options: buildRoleOptions(),
  loading: false,
  refresh: () => Promise.resolve(),
  updateRoleLabel: () => Promise.resolve(),
  resetRoleLabel: () => Promise.resolve(),
});

export const useRoleLabels = () => {
  const context = useContext(RoleLabelContext);
  if (!context) {
    throw new Error('useRoleLabels must be used within a RoleLabelProvider');
  }
  return context;
};
