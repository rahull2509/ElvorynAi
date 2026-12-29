import React from 'react';
import { MarketingFooter } from '../marketing/MarketingFooter';

interface LandingFooterProps {
  onOpenAuth: (mode: 'signin' | 'signup') => void;
  onStartBuilding: () => void;
}

export const LandingFooter: React.FC<LandingFooterProps> = ({
  onStartBuilding,
}) => {
  return <MarketingFooter onStartBuilding={onStartBuilding} />;
};
