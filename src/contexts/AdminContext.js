// File-path:src\constants\AdminContext.js
import { createContext } from 'react';

const initialValue = {
  // Section 1: Basic Info
  basicInfo: {
    dateOpening: '',
    dateClosing: '',
    timeOpening: '',
    timeClosing: '',
    advRefNo: '',
    groupName: '',
    postName: '',
  },
  // Section 2: Qualifying
  qualifyingReq: {
    categories: [],
    minAge: '',
    maxAge: '',
    essentialCriteria: '',
  },
  // Section 3: Education
  education: {
    qualificationType: '',
    trade: '',
    minPercentage: '',
  },
  // Methods to update state
  updateBasicInfo: () => {},
  updateQualifying: () => {},
  updateEducation: () => {},
  resetForm: () => {},
};

export const AdminContext = createContext(initialValue);