//File-path:src\contexts\CommonProvider.jsx
import React, { useState, useEffect } from 'react';
import { CommonContext } from './CommonContext';
import { CommonValues } from '../data/commanConstValues.js';

const CommonProvider = ({ children }) => {
  const [timeLeft, setTimeLeft] = useState(CommonValues.TIMER); //20 min 
  const [isSessionExpired, setIsSessionExpired] = useState(false);

  useEffect(() => {
    // 1. Only start the interval if time is remaining
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer); // 2. Clean up internally when reaching zero
          setIsSessionExpired(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // 3. Clean up if the component unmounts
    return () => clearInterval(timer);
  }, []); // Empty array: This effect runs ONLY once on mount

  const resetTimer = () => {
    setTimeLeft(CommonValues.TIMER);
    setIsSessionExpired(false);
  };

  return (
    <CommonContext.Provider value={{ timeLeft, isSessionExpired, resetTimer }}>
      {children}
    </CommonContext.Provider>
  );
};

export default CommonProvider;