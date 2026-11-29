'use client';
import { useEffect, useMemo, useState } from 'react';

import { fetchUsers } from '../api/userApi';

import type {
  SortKey,
  SortOrder,
  User,
} from '../types/user';

export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [sortKey, setSortKey] = useState<SortKey | null>(null);
  const [sortOrder, setSortOrder] = useState<SortOrder>(null);

  const [filter, setFilter] = useState('All');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  // Fetch users
  useEffect(() => {
    async function loadUsers() {
      try {
        setLoading(true);
        setError(null);

        const data = await fetchUsers();

        setUsers(data);
      } catch {
        setError('Failed to load users');
      } finally {
        setLoading(false);
      }
    }

    loadUsers();
  }, []);

  // Roles
  const roles = useMemo(() => {
    return [
      'All',
      ...new Set(users.map(user => user.role)),
    ];
  }, [users]);

  // Filter
  const filteredUsers = useMemo(() => {
    if (filter === 'All') {
      return users;
    }

    return users.filter(
      user => user.role === filter
    );
  }, [users, filter]);

  // Sort
  const sortedUsers = useMemo(() => {
    if (!sortKey || !sortOrder) return filteredUsers;

    return [...filteredUsers].sort((a, b) => {
      const result =
        typeof a[sortKey] === 'number' && typeof b[sortKey] === 'number'
          ? a[sortKey] - b[sortKey]
          : String(a[sortKey]).localeCompare(String(b[sortKey]));

      return sortOrder === 'asc'
        ? result
        : -result;
    });
  }, [
    filteredUsers,
    sortKey,
    sortOrder,
  ]);

  const pageCount = Math.max(1, Math.ceil(sortedUsers.length / pageSize));
  const paginatedUsers = sortedUsers.slice(
    (page - 1) * pageSize,
    page * pageSize,
  );

  // Sort
  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      if (sortOrder === 'asc') {
        setSortOrder('desc');
      } else {
        setSortKey(null);
        setSortOrder(null);
      }
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }

  };

  // Filter
  const handleFilter = (role: string) => {
    setFilter(role);
    setPage(1);
  };

  const handlePageSizeChange = (nextPageSize: number) => {
    setPageSize(nextPageSize);
    setPage((currentPage) =>
      Math.min(
        currentPage,
        Math.max(1, Math.ceil(sortedUsers.length / nextPageSize)),
      ),
    );
  };

  return {
    users: paginatedUsers,

    loading,
    error,

    roles,
    filter,

    sortKey,
    sortOrder,

    page,
    pageSize,
    pageCount,

    handleSort,
    handleFilter,
    setPage,
    handlePageSizeChange,

  };
}