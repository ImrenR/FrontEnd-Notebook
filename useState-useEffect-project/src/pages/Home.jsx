import React from "react";
import { useData } from "../hooks/useUsers";
import { useFind } from "../hooks/useSearch";
import { useSort } from "../hooks/useFilters";
import { useAsyncFilterOptions } from "../hooks/useAsyncFilterOptions";
import Header from "../components/Header";
import Stats from "../components/Stats";
import Controls from "../components/Controls";
import UserList from "../components/UserList";
import ErrorDisplay from "../components/ErrorDisplay";

const Home = () => {
  // Custom hooks for state management
  const { users, loading, error, refetch, clearError } = useData();
  const { searchQuery, setSearchQuery, searchResults } = useFind(users);
  const { filters, updateFilter, resetFilters, filteredData } =
    useSort(searchResults);
  const { filterOptions, loading: filterLoading } = useAsyncFilterOptions();

  // Event handlers
  const handleSearchChange = (e) => setSearchQuery(e.target.value);

  const handleFilterChange = (filterType, value) => {
    updateFilter(filterType, value);
  };

  const handleHomeReset = () => {
    setSearchQuery("");
    resetFilters();
  };

  const handleClearFilters = () => {
    resetFilters();
  };

  // Calculate stats
  const totalUsers = users.length;
  const activeUsers = users.filter((user) => user.status === "Active").length;
  const inactiveUsers = users.filter(
    (user) => user.status === "Inactive"
  ).length;

  // Show error display if there's a data loading error
  if (error) {
    return (
      <div className="container">
        <Header />
        <ErrorDisplay error={error} onRetry={refetch} onClose={clearError} />
      </div>
    );
  }

  return (
    <div className="container">
      <Header />

      {/* Filter loading indicator */}
      {filterLoading && (
        <div className="loading">Loading filter options...</div>
      )}

      <Stats
        totalUsers={totalUsers}
        activeUsers={activeUsers}
        inactiveUsers={inactiveUsers}
        filteredCount={filteredData.length}
      />

      <Controls
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        filters={filters}
        onFilterChange={handleFilterChange}
        filterOptions={filterOptions}
        onHomeReset={handleHomeReset}
        onClearFilters={handleClearFilters}
      />

      <UserList users={filteredData} loading={loading} />
    </div>
  );
};

export default Home;
