import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext(null);

const RISK_KEY = 'wealth-coach-risk-profile';

export function AppProvider({ children }) {
  const [riskProfile, setRiskProfile] = useState(null);
  const [onboardingComplete, setOnboardingComplete] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(RISK_KEY);
    if (saved) {
      try {
        const { profile, complete } = JSON.parse(saved);
        setRiskProfile(profile);
        setOnboardingComplete(!!complete);
      } catch (_) {}
    }
  }, []);

  const completeOnboarding = (profile) => {
    setRiskProfile(profile);
    setOnboardingComplete(true);
    localStorage.setItem(RISK_KEY, JSON.stringify({ profile, complete: true }));
  };

  const resetOnboarding = () => {
    setRiskProfile(null);
    setOnboardingComplete(false);
    localStorage.removeItem(RISK_KEY);
  };

  return (
    <AppContext.Provider value={{ riskProfile, onboardingComplete, completeOnboarding, resetOnboarding }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
