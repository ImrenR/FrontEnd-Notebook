import { useState } from "react";

export const useLoading = () => {
  const [loading, setLoading] = useState(false);

  // Basit async işlem wrapper'ı
  const doAsync = async (asyncFunction) => {
    setLoading(true);
    try {
      const result = await asyncFunction();
      return result;
    } finally {
      setLoading(false);
    }
  };

  // Birden fazla async işlem için
  const doMultiple = async (...asyncFunctions) => {
    setLoading(true);
    try {
      const results = [];
      for (const func of asyncFunctions) {
        const result = await func();
        results.push(result);
      }
      return results;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    doAsync,
    doMultiple,
    setLoading,
  };
};
