import React, { createContext, useContext, useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SetContext = createContext();

export function SetProvider({ children }) {
  const [questionStatuses, setQuestionStatuses] = useState({});
  const location = useLocation();

  // Reset statuses when changing routes (e.g., from set1 to set2)
  useEffect(() => {
    setQuestionStatuses({});
  }, [location.pathname]);

  const updateStatus = (id, status) => {
    setQuestionStatuses(prev => {
      if (prev[id] === status) return prev; // prevent unnecessary re-renders
      return { ...prev, [id]: status };
    });
  };

  return (
    <SetContext.Provider value={{ questionStatuses, updateStatus }}>
      {children}
    </SetContext.Provider>
  );
}

export function useSetContext() {
  return useContext(SetContext);
}
