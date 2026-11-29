'use client';
import { useUsers } from './hooks/useUsers';

import { UserFilter } from './components/UserFilter';
import { UserTable } from './components/UserTable';

export default function DataTable() {
  const {
    users,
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

  } = useUsers();

  if (loading) {
    return <p>Loading users...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <UserFilter
        roles={roles}
        value={filter}
        onChange={handleFilter}
      />

      <UserTable
        users={users}
        sortKey={sortKey}
        sortOrder={sortOrder}
        onSort={handleSort}
      />

      <label>
        Rows per page
        <select
          value={pageSize}
          onChange={(event) => handlePageSizeChange(Number(event.target.value))}
        >
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={20}>20</option>
        </select>
      </label>

      <button
        type="button"
        disabled={page <= 1}
        onClick={() => setPage((currentPage) => currentPage - 1)}
      >
        Previous
      </button>
      <span>
        {' '}
        Page {page} of {pageCount}{' '}
      </span>
      <button
        type="button"
        disabled={page >= pageCount}
        onClick={() => setPage((currentPage) => currentPage + 1)}
      >
        Next
      </button>
    </div>
  );
}