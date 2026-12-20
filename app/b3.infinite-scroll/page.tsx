
'use client';

import { useEffect, useState } from 'react';
import styles from './page.module.css';

interface User {
  id: number;
  name: string;
  email: string;
  username: string;
}

const PAGE_SIZE = 5;

export default function InfiniteScrollPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  // Fetch users
  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);

      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users?_page=${page}&_limit=${PAGE_SIZE}`
        );

        const data = await response.json();

        setUsers((prev) => [...prev, ...data]);

        if (data.length < PAGE_SIZE) {
          setHasMore(false);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [page]);

  // Infinite scroll logic
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      if (
        scrollTop + windowHeight >= documentHeight - 10 &&
        !loading &&
        hasMore
      ) {
        setPage((prev) => prev + 1);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [loading, hasMore]);

  return (
    <main className={styles.container}>
      <h1 className={styles.heading}>Infinite Scroll</h1>

      <div className={styles.cardGrid}>
        {users.map((user) => (
          <div className={styles.card} key={user.id}>
            <h3>{user.name}</h3>
            <p>{user.username}</p>
            <p>{user.email}</p>
          </div>
        ))}
      </div>

      {loading && <p className={styles.loading}>Loading...</p>}

      {!hasMore && <p className={styles.completed}>All users loaded.</p>}
    </main>
  );
}
