import React, { createContext, useContext, useState, useEffect } from 'react';

const MandamusContext = createContext();

const defaultState = {
  summariser_output: null,
  summariser_status: 'idle',
  precedent_results: [],
  selected_precedents: [],
  draft_output: null,
  draft_status: 'idle',
  case_id: null,
  scheduler_status: 'idle',
  scheduled_date: null,
  virtual_hearing_status: 'idle'
};

export const MandamusProvider = ({ children }) => {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem('mandamus_case_state');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error("Failed to load mandamus_case_state", e);
    }
    return defaultState;
  });

  useEffect(() => {
    localStorage.setItem('mandamus_case_state', JSON.stringify(state));
  }, [state]);

  const updateState = (updates) => {
    setState(prev => ({ ...prev, ...updates }));
  };

  const reinitialize = () => {
    setState(defaultState);
    localStorage.removeItem('mandamus_case_state');
    
    // Clear legacy local storage items to ensure clean slate
    localStorage.removeItem('mandamus_summary');
    localStorage.removeItem('mandamus_precedents');
    localStorage.removeItem('mandamus_draft_state');
    localStorage.removeItem('mandamus_saved_draft');
  };

  return (
    <MandamusContext.Provider value={{ state, updateState, reinitialize }}>
      {children}
    </MandamusContext.Provider>
  );
};

export const useMandamus = () => useContext(MandamusContext);
