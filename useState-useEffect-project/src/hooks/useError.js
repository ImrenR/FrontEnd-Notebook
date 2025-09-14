import { useState } from "react";

export const useError = () => {
  const [error, setError] = useState(null);
  const [isError, setIsError] = useState(false);

  // Error'u ayarla
  const setErrorState = (errorMessage) => {
    setError(errorMessage);
    setIsError(true);
  };

  // Error'u temizle
  const clearError = () => {
    setError(null);
    setIsError(false);
  };

  // Try-catch wrapper
  const handleError = async (asyncFunction) => {
    try {
      clearError();
      return await asyncFunction();
    } catch (err) {
      const errorMessage = err.message || "An unexpected error occurred";
      setErrorState(errorMessage);
      throw err; // Re-throw to allow calling code to handle if needed
    }
  };

  return {
    error,
    isError,
    setError: setErrorState,
    clearError,
    handleError,
  };
};
