import { createContext, useContext } from 'react';

export const defaultBranding = {
  name: 'TaskGo',
  logoUrl: null,
  logoPath: null,
  logoUpdatedAt: null,
};

export const BrandingContext = createContext({
  branding: defaultBranding,
  loading: true,
  refresh: () => Promise.resolve(defaultBranding),
  updateName: () => Promise.resolve(defaultBranding),
  uploadLogo: () => Promise.resolve(defaultBranding),
  removeLogo: () => Promise.resolve(defaultBranding),
});

export const useBranding = () => {
  const context = useContext(BrandingContext);
  if (!context) {
    throw new Error('useBranding must be used within a BrandingProvider');
  }
  return context;
};

