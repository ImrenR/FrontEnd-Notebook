import { useState, useEffect } from "react";

export const useSort = (data) => {
  const [filters, setFilters] = useState({
    department: "all",
    status: "all",
    role: "all",
  });
  const [filteredData, setFilteredData] = useState(data);

  useEffect(() => {
    let filtered = [...data];

    if (filters.department !== "all") {
      filtered = filtered.filter(
        (user) => user.department === filters.department
      );
    }

    if (filters.status !== "all") {
      filtered = filtered.filter((user) => user.status === filters.status);
    }

    if (filters.role !== "all") {
      filtered = filtered.filter((user) => user.role === filters.role);
    }

    setFilteredData(filtered);
  }, [filters, data]);

  const updateFilter = (filterType, value) => {
    setFilters((prev) => ({ ...prev, [filterType]: value }));
  };

  const resetFilters = () => {
    setFilters({ department: "all", status: "all", role: "all" });
  };

  return {
    filters,
    updateFilter,
    resetFilters,
    filteredData,
  };
};
