import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '../utils/supabase';
import { useAuth } from './AuthContext';

interface AppContextType {
  selectedState: string;
  setSelectedState: (state: string) => void;
  selectedCohort: string;
  setSelectedCohort: (cohort: string) => void;
  preferences: any;
  refreshPreferences: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [selectedState, setSelectedState] = useState('Delhi');
  const [selectedCohort, setSelectedCohort] = useState('general_public');
  const [preferences, setPreferences] = useState(null);

  const refreshPreferences = async () => {
    if (!user) return;

    const { data } = await supabase
      .from('user_preferences')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle();

    if (data) {
      setPreferences(data);
      if (data.default_state) {
        setSelectedState(data.default_state);
      }
    }
  };

  useEffect(() => {
    if (user) {
      refreshPreferences();
    }
  }, [user]);

  return (
    <AppContext.Provider value={{
      selectedState,
      setSelectedState,
      selectedCohort,
      setSelectedCohort,
      preferences,
      refreshPreferences
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
