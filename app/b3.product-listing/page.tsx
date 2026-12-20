
'use client';

import { useEffect, useState } from 'react';
import './page.css';

// Product type
interface Product {
  id: number;
  name: string;
  category: string;
  brand: string;
  price: number;
  description: string;
}

export default function ProductListingPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  const [search, setSearch] = useState<string>('');
  const [debouncedSearch, setDebouncedSearch] = useState<string>('');
  const [category, setCategory] = useState<string>('All');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // Fetch products from public/products.json
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await fetch('/products.json');

        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }

        const data: Product[] = await response.json();

        setProducts(data);
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('Something went wrong');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  // Filter and sort products
  const visibleProducts = products
    .filter((product) => {
      const query = debouncedSearch.toLowerCase();

      return (
        product.name.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
      );
    })
    .filter((product) => {
      return category === 'All' || product.category === category;
    })
    .sort((a, b) => {
      return sortOrder === 'asc'
        ? a.price - b.price
        : b.price - a.price;
    });

  // Get unique categories dynamically
  const categories = [
    'All',
    ...new Set(products.map((product) => product.category)),
  ];

  if (loading) {
    return <p className="status">Loading products...</p>;
  }

  if (error) {
    return <p className="status">Error: {error}</p>;
  }

  return (
    <main>
      <h1>Products ({visibleProducts.length})</h1>

      <div className="filters">
        {/* Search */}
        <label>
          Search products
          <input
            type="search"
            placeholder="Search by name, brand or description..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>

        {/* Category filter */}
        <label>
          Category
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        {/* Price sorting */}
        <label>
          Sort by price
          <select
            value={sortOrder}
            onChange={(event) =>
              setSortOrder(event.target.value as 'asc' | 'desc')
            }
          >
            <option value="asc">Lowest first</option>
            <option value="desc">Highest first</option>
          </select>
        </label>
      </div>

      {/* Product listing */}
      {visibleProducts.length > 0 ? (
        <ul className="product-list">
          {visibleProducts.map((product) => (
            <li key={product.id}>
              <h3>{product.name}</h3>
              <p>Brand: {product.brand}</p>
              <p>Category: {product.category}</p>
              <p className="price">${product.price}</p>
              <p>{product.description}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="status">No products found.</p>
      )}
    </main>
  );
}
