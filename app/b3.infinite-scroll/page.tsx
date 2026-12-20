'use client';

import { useEffect, useState } from 'react';
import styles from './page.module.css';

type User = {
  id: number,
  name: string,
  username: string,
  email: string,
  phone: number
}
export default function InfiniteScrollpage() {

  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<null | string>(null);
  const [page, setPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(true);

  const limit = 5;


  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(`https://jsonplaceholder.typicode.com/users?_page=${page}&_limit=${limit}`);

        if (!response.ok) {
          throw new Error('Failed to fetch users');
        }

        const data = await response.json();
        setUsers(prev => [...prev, ...data])
        if (data.length < limit) {
          setHasMore(false)
        }

      } catch (error) {
        setError(error instanceof Error ? error.message : 'Failed to fetch users')
      } finally {
        setLoading(false)
      }
    };

    fetchUsers();

  }, [page]);


  useEffect(() => {

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      const isNearBottom = scrollTop + clientHeight >= scrollHeight - 10;


      console.log('isNearBottom', isNearBottom);
      console.log('currPage', page)

      if (isNearBottom && !loading && hasMore) {
        setPage(prev => prev + 1)
      }
    }

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);

  }, [loading, hasMore])

  console.log('users', users);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Infinite Scrolling</h1>

      <ul className={styles.userList}>
        {users.map(user => (
          <li key={user.id} className={styles.listItem}>
            <span style={{ fontWeight: 'bold' }}>{user.name}</span>
            <span>{user.username}</span>
            <span>{user.email}</span>
            <span>{user.phone}</span>
          </li>
        ))}
      </ul>

      {/* Keep existing users visible while fetching */}
      {loading && <p>Loading more users...</p>}

      {error && <p>{error}</p>}

      {!hasMore && <p>No more users available.</p>}

    </div>
  );
}


