import { useState, useEffect } from "react";
import { useWait } from "./useDebounce";

export const useFind = (data) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState(data);

  // Wait before searching to avoid excessive filtering
  const debouncedSearchQuery = useWait(searchQuery, 300);

  useEffect(() => {
    if (!debouncedSearchQuery.trim()) {
      setSearchResults(data);
      return;
    }

    const results = data.filter(
      (user) =>
        user.name.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) ||
        user.role.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) ||
        user.department
          .toLowerCase()
          .includes(debouncedSearchQuery.toLowerCase())
    );

    setSearchResults(results);
  }, [debouncedSearchQuery, data]);

  return {
    searchQuery,
    setSearchQuery,
    searchResults,
  };
};
