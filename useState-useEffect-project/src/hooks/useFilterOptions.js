import { useState, useEffect } from "react";
import { useLoading } from "./useLoading";
import { useError } from "./useError";
import { getDepartments, getRoles, getStatuses } from "../api/fakeApi";

export const useFilterOptions = () => {
  const [filterOptions, setFilterOptions] = useState({
    departments: [],
    roles: [],
    statuses: [],
  });

  const { loading, doMultiple } = useLoading();
  const { error, handleError } = useError();

  // Basit yükleme metodu
  const loadOptions = async () => {
    try {
      // Sırayla yükle - daha basit
      const departments = await handleError(() => getDepartments());
      const roles = await handleError(() => getRoles());
      const statuses = await handleError(() => getStatuses());

      setFilterOptions({ departments, roles, statuses });
    } catch (err) {
      console.error("Error loading filter options:", err);
    }
  };

  // Component mount olduğunda yükle
  useEffect(() => {
    loadOptions();
  }, []);

  return {
    filterOptions,
    loading,
    error,
    reload: loadOptions,
  };
};
