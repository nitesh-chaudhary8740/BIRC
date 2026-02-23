import { createContext } from 'react';
import { CommonValues } from '../data/commanConstValues';

/**
 * Initial state to provide IDE intellisense/suggestions.
 * Add global properties here as the project grows.
 */
const initialValue = {
  timeLeft: CommonValues.TIMER,
  isSessionExpired: false,
  resetTimer: () => {},
  // Future global states can go here:
  // appLoading: false,
  // globalNotification: null,
};

export const CommonContext = createContext(initialValue);