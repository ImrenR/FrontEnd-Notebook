import { useState } from "react";

export const useSimpleLoading = () => {
  const [loading, setLoading] = useState(false);

  // En basit async wrapper
  const load = async (asyncFunction) => {
    setLoading(true);
    try {
      const result = await asyncFunction();
      return result;
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    load,
  };
};
