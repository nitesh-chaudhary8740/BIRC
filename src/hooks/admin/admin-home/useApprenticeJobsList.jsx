 // File-path:src/hooks/admin/admin-home//useApprenticeJobsList.jsx
import { useContext } from "react";
import { ApprenticeJobsListContext } from "../../../contexts/admin/admin-home/ApprenticeJobsListContext";


/**
 * Custom hook to consume ApprenticeJobsListContext.
 */
export const useApprenticeJobsList = () => {
  const context = useContext(ApprenticeJobsListContext);
  
  if (!context) {
    throw new Error("useApprenticeJobsList must be used within an ApprenticeJobsListProvider");
  }
  
  return context;
};