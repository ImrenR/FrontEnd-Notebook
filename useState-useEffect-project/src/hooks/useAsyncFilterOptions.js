import { useState, useEffect } from "react";
import { useSimpleLoading } from "./useSimpleLoading";
import { getDepartments, getRoles, getStatuses } from "../api/fakeApi";

export const useAsyncFilterOptions = () => {
  const [filterOptions, setFilterOptions] = useState({
    departments: [],
    roles: [],
    statuses: [],
  });

  const { loading, load } = useSimpleLoading();

  useEffect(() => {
    loadOptions();
  }, []);

  const loadOptions = async () => {
    try {
      // 🚀 Async Function ile Sıralı Yükleme - En Temiz Yapı!
      const departments = await load(() => getDepartments());
      const roles = await load(() => getRoles());
      const statuses = await load(() => getStatuses());

      setFilterOptions({ departments, roles, statuses });
    } catch (error) {
      console.error("Error loading filter options:", error);
      // Hata durumunda boş array'ler set et
      setFilterOptions({ departments: [], roles: [], statuses: [] });
    }
  };

  return {
    filterOptions,
    loading,
    reload: loadOptions,
  };
};
