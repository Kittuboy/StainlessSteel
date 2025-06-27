// src/Pages/SearchPage.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './SearchPage.css';
import { FaSearch } from 'react-icons/fa';
import ProductCard from './Shop/ProductCard';
import { Helmet } from 'react-helmet-async';

const SearchPage = () => {
  const [query, setQuery] = useState('');
  const [allProducts, setAllProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/products`);
      setAllProducts(res.data);
      setFiltered(res.data);
    } catch (err) {
      console.error('Product fetch failed:', err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (query.length > 0) {
      const result = allProducts.filter(product =>
        product.title.toLowerCase().includes(query.toLowerCase())
      );
      setFiltered(result);
    } else {
      setFiltered(allProducts);
    }
  }, [query, allProducts]);

  return (
    <>
      <Helmet>
        <title>Search Products | Shinde Stainless Steel</title>
        <meta
          name="description"
          content="Search through a wide range of stainless steel products including chairs, tables, railings, and kitchen counters at Shinde Stainless Steel."
        />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Vikas Ranjave" />
        <meta name="owner" content="Shivraj Shinde" />
        <meta name="keywords" content="Stainless Steel Furniture, Chairs, Tables, Railing, Kitchen Counter, Shinde Steel" />
        <link rel="canonical" href="https://www.yourdomain.com/search" />

        {/* Open Graph / Facebook */}
        <meta property="og:title" content="Search Stainless Steel Products | Shinde Stainless Steel" />
        <meta property="og:description" content="Find the best stainless steel products at Shinde Stainless Steel." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.yourdomain.com/search" />
        <meta property="og:image" content="https://www.yourdomain.com/logo.jpg" />
        <meta property="og:site_name" content="Shinde Stainless Steel" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Search Stainless Steel Products" />
        <meta name="twitter:description" content="Explore high-quality stainless steel products including chairs, counters, railings, and more." />
        <meta name="twitter:image" content="https://www.yourdomain.com/logo.jpg" />
      </Helmet>

      <div className="search-page-container">
        <div className="search-input-wrapper animated-fade">
          <input
            type="text"
            placeholder="Search for products..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          <FaSearch className="search-icon" />
        </div>

        <div className="search-results animated-slide">
          {filtered.length > 0 ? (
            filtered.map(product => (
              <ProductCard key={product._id} product={product} />
            ))
          ) : (
            <p className="no-results">No matching products found.</p>
          )}
        </div>
      </div>
      </>
      );
};

      export default SearchPage;
