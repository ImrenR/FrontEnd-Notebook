import { useState, useEffect } from "react";
import { fetchUsers } from "../api/fakeApi";
import { useError } from "./useError";

export const useData = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const { error, isError, setError, clearError, handleError } = useError();

  const loadUsers = async () => {
    setLoading(true);
    clearError();

    try {
      const usersData = await handleError(async () => {
        return await fetchUsers();
      });
      setUsers(usersData);
    } catch (err) {
      // Error already handled by useError hook
      console.error("Error loading users:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return {
    users,
    loading,
    error,
    isError,
    refetch: loadUsers,
    clearError,
  };
};
