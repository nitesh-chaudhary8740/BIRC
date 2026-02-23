// File-path:src\hooks\UseCommon.jsx
import { useContext } from "react";
import { CommonContext } from "../contexts/CommonContext.js";


// Custom hook for easier access
export const useCommon = () => {
  const context = useContext(CommonContext);
  if (!context) {
    throw new Error("useCommon must be used within a CommonProvider");
  }
  return context;
};