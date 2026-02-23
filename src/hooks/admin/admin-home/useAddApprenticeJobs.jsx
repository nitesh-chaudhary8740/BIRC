// File-path:src/hooks/admin/admin-home/useJobPost.jsx


import { useContext } from "react";
import { AddApprenticeJobsContext } from "../../../contexts/admin/admin-home/AddApprenticeJobsContext.js";


/**
 * Custom hook to consume JobPostContext.
 * Ensures the component is wrapped within a JobPostProvider.
 */
export const useAddApprenticeJobs = () => {
  const context = useContext(AddApprenticeJobsContext);
  
  if (!context) {
    throw new Error("useJobPost must be used within a JobPostProvider");
  }
  
  return context;
};