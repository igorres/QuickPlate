import React, { createContext, useContext, useState } from 'react';

// Create context for shared state
const SharedStateContext = createContext();

// Custom hook to use shared state
export const useSharedState = () => useContext(SharedStateContext);

// Provider component to share both states
export const SharedStateProvider = ({ children }) => {
  const [filterOption, setFilterOption] = useState({
    tagsFilter: [],
    allergensFilter: [],
    difficultyLevel: "",
    timeFilter: "",
    ratingsFilter: "",
  });
  const [searchValue, setsearchValue] = useState('');

  return (
    <SharedStateContext.Provider value={{ filterOption, setFilterOption, searchValue, setsearchValue }}>
      {children}
    </SharedStateContext.Provider>
  );
};