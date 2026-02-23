// File-path:src\contexts\admin\admin-home\JobPostContext.js
import { createContext } from 'react';

const initialValue = {
  formData: {
    basicInfo: { 
      dateOpening: '', 
      dateClosing: '', 
      timeOpening: '', 
      timeClosing: '',
      advRefNo: '', 
      groupName: '', 
      postName: '', 
      postNameHindi: '', 
      jobRequirement: '' 
    },
    
    // Qualifying requirements section
    qualifyingRequirements: {
      totalPosts: '',
      categories: {
        'General': { posts: 0, ageRelax: 0, minMarks: 0, fees: 0, selected: false },
        'OBC(CL)': { posts: 0, ageRelax: 0, minMarks: 0, fees: 0, selected: false },
        'OBC(NCL)': { posts: 0, ageRelax: 0, minMarks: 0, fees: 0, selected: false },
        'SC': { posts: 0, ageRelax: 0, minMarks: 0, fees: 0, selected: false },
        'ST': { posts: 0, ageRelax: 0, minMarks: 0, fees: 0, selected: false },
        'EWS': { posts: 0, ageRelax: 0, minMarks: 0, fees: 0, selected: false },
        'SEBC': { posts: 0, ageRelax: 0, minMarks: 0, fees: 0, selected: false },
        'VH': { posts: 0, ageRelax: 0, minMarks: 0, fees: 0, selected: false },
        'HH': { posts: 0, ageRelax: 0, minMarks: 0, fees: 0, selected: false },
        'OH': { posts: 0, ageRelax: 0, minMarks: 0, fees: 0, selected: false },
        'Physical Disability': { posts: 0, ageRelax: 0, minMarks: 0, fees: 0, selected: false },
      },
      ageLimit: { 
        reckonedAsOn: '', 
        lowerLimit: '18', 
        upperLimitBefore: '', 
        upperLimitAfter: '' 
      },
      // Dynamic divisions array (Safe initial state with static ID)
      divisions: [
        { id: 1, divName: '', noOfPosts: '' }
      ],
      otherInfo: '',
    },

    // Education section with level-specific mandatory toggles, trades, and modes
    education: {
      selectedLevels: {
        'SSC': { 
          isMandatory: false, 
          trades: [
            { isSelected: false, tradeName: "Fitter" },
            { isSelected: false, tradeName: "Electrician" },
            { isSelected: false, tradeName: "Pipe Fitter" },
            { isSelected: false, tradeName: "Structural Fitter" },
            { isSelected: false, tradeName: "Draftsman (Mechanical)" }
          ], 
          modes: [
            { isSelected: false, modeName: "Full Time" },
            { isSelected: false, modeName: "Part Time" },
            { isSelected: false, modeName: "Correspondence" }
          ]
        },
        'I.T.I': { 
          isMandatory: false, 
          trades: [
            { isSelected: false, tradeName: "Electronic Mechanic" },
            { isSelected: false, tradeName: "Carpenter" },
            { isSelected: false, tradeName: "Fitter Structural (Ex. ITI Fitter)" },
            { isSelected: false, tradeName: "ICTSM" },
            { isSelected: false, tradeName: "ITI Electrician" },
            { isSelected: false, tradeName: "ITI Pipe Fitter (Plumber)" },
            { isSelected: false, tradeName: "ITI Welder" },
            { isSelected: false, tradeName: "ITI Computer Operator & Programming Assistant" },
            { isSelected: false, tradeName: "Refrigeration and Air-conditioning" }
          ], 
          modes: [
            { isSelected: false, modeName: "Full Time" },
            { isSelected: false, modeName: "Part Time" },
            { isSelected: false, modeName: "Correspondence" }
          ]
        },
        'Diploma': { 
          isMandatory: false, 
          trades: [], 
          modes: [
            { isSelected: false, modeName: "Full Time" },
            { isSelected: false, modeName: "Part Time" },
            { isSelected: false, modeName: "Correspondence" }
          ] 
        },
        'Degree': { 
          isMandatory: false, 
          trades: [], 
          modes: [
            { isSelected: false, modeName: "Full Time" },
            { isSelected: false, modeName: "Part Time" },
            { isSelected: false, modeName: "Correspondence" }
          ] 
        },
      },
      otherInfo: '' 
    },

    // Test Centers section
    testCenters: {
      selectedCities: [], 
    },

    // Job Description section
    jobDescription: {
      stipend: '',
      description: '', 
      instructions: '', 
      howToApply: '',
      selectedDocuments: [],
      documentCount: '',
      advertisementFile: null
    }
  },
  updateField: (section, field, value) => {section,field,value},
};

export const AddApprenticeJobsContext = createContext(initialValue);