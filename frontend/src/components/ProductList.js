// import React, { useEffect, useState } from 'react';
// import { useNavigate, useSearchParams } from 'react-router-dom';
// import { fetchProducts } from '../api';
// import ProductCard from './ProductCard';
// import ProductFilters from './ProductFilters';
// import Pagination from './Pagination';
// import Loader from './Loader';
// import ErrorMessage from './ErrorMessage';
// import '../styles/product.css';

// const CATEGORIES = ['All', 'Electronics', 'Books', 'Accessories', 'Home', 'Other'];

// function ProductList() {
//   const [searchParams, setSearchParams] = useSearchParams();
//   const navigate = useNavigate();

//   const [products, setProducts] = useState([]);
//   const [search, setSearch] = useState(searchParams.get('search') || '');
//   const [category, setCategory] = useState(searchParams.get('category') || 'All');
//   const [page, setPage] = useState(Number(searchParams.get('page') || 1));

//   const [pagination, setPagination] = useState({
//     page: 1,
//     limit: 6,
//     totalPages: 1,
//     total: 0,
//   });

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   // Load products from backend
//   const loadProducts = async () => {
//     try {
//       setLoading(true);
//       setError('');

//       const effectiveCategory = category === 'All' ? '' : category;

//       const data = await fetchProducts({
//         search: search.trim(),
//         category: effectiveCategory,
//         page,
//         limit: 6,
//       });

//       // FIX #1 - Backend returns { products, pagination }
//       setProducts(data.products || []);

//       // FIX #2 - Compute totalPages manually
//       const totalPages = Math.ceil(data.pagination.total / data.pagination.limit);

//       setPagination({
//         ...data.pagination,
//         totalPages,
//       });
//     } catch (err) {
//       console.error(err);
//       setError('Something went wrong while loading products. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Sync URL params when filters change
//   useEffect(() => {
//     const params = {};
//     if (search) params.search = search;
//     if (category && category !== 'All') params.category = category;
//     if (page !== 1) params.page = String(page);

//     setSearchParams(params, { replace: true });
//   }, [search, category, page, setSearchParams]);

//   // Trigger product fetch when page or category changes
//   useEffect(() => {
//     loadProducts();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [page, category,search]);

//   // Trigger fetch on search submit
//   const handleSearchSubmit = (e) => {
//     e.preventDefault();
//     setPage(1);
//     loadProducts();
//   };

//   const handleCategoryChange = (value) => {
//     setCategory(value);
//     setPage(1);
//   };

//   const handlePageChange = (newPage) => {
//     if (newPage !== page) {
//       setPage(newPage);
//     }
//   };

//   const handleCardClick = (id) => {
//     navigate(`/products/${id}`);
//   };

//   return (
//     <div className="product-list-page">
//       <h1 className="page-title">Product Showcase</h1>
//       <p className="page-subtitle">
//         Browse products, view details, and send an enquiry.
//       </p>

//       <ProductFilters
//         search={search}
//         onSearchChange={setSearch}
//         onSearchSubmit={handleSearchSubmit}
//         category={category}
//         onCategoryChange={handleCategoryChange}
//         categories={CATEGORIES}
//       />

//       {loading && <Loader />}

//       {error && !loading && <ErrorMessage message={error} />}

//       {!loading && !error && products.length === 0 && (
//         <p className="empty-state">No products found. Try a different search or filter.</p>
//       )}

//       {!loading && !error && products.length > 0 && (
//         <>
//           <section className="product-grid" aria-label="Products">
//             {products.map((product) => (
//               <ProductCard
//                 key={product.id}
//                 product={product}
//                 onClick={() => handleCardClick(product.id)}
//               />
//             ))}
//           </section>

//           <Pagination
//             currentPage={pagination.page}
//             totalPages={pagination.totalPages}
//             onPageChange={handlePageChange}
//           />
//         </>
//       )}
//     </div>
//   );
// }

// export default ProductList;

import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { fetchProducts } from '../api';
import ProductCard from './ProductCard';
import ProductFilters from './ProductFilters';
import Pagination from './Pagination';
import Loader from './Loader';
import ErrorMessage from './ErrorMessage';
import '../styles/product.css';

const CATEGORIES = ['All', 'Electronics', 'Books', 'Accessories', 'Home', 'Other'];

function ProductList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [page, setPage] = useState(Number(searchParams.get('page') || 1));

  const [pagination, setPagination] = useState({
    page: 1,
    limit: 6,
    totalPages: 1,
    total: 0,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Load products from backend
  const loadProducts = async () => {
    try {
      setLoading(true);
      setError('');

      const effectiveCategory = category === 'All' ? '' : category;

      const data = await fetchProducts({
        search: search.trim(),
        category: effectiveCategory,
        page,
        limit: 6,
      });

      // Backend returns { products, pagination }
      setProducts(data.products || []);

      // Compute total pages
      const totalPages = Math.ceil(data.pagination.total / data.pagination.limit);

      setPagination({
        ...data.pagination,
        totalPages,
      });

    } catch (err) {
      console.error(err);
      setError('Something went wrong while loading products. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Sync URL params for bookmarking/sharing
  useEffect(() => {
    const params = {};
    if (search) params.search = search;
    if (category && category !== 'All') params.category = category;
    if (page !== 1) params.page = String(page);

    setSearchParams(params, { replace: true });
  }, [search, category, page, setSearchParams]);

  // Re-load products when filters or page changes
  useEffect(() => {
    loadProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, category, search]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    loadProducts();
  };

  const handleCategoryChange = (value) => {
    setCategory(value);
    setPage(1);
  };

  const handlePageChange = (newPage) => {
    if (newPage !== page) {
      setPage(newPage);
    }
  };

  const handleCardClick = (id) => {
    navigate(`/products/${id}`);
  };

  return (
    <div className="product-list-page page-transition">
      <h1 className="page-title">Product Showcase</h1>
      <p className="page-subtitle">
        Browse products, view details, and send an enquiry.
      </p>

      <ProductFilters
        search={search}
        onSearchChange={setSearch}
        onSearchSubmit={handleSearchSubmit}
        category={category}
        onCategoryChange={handleCategoryChange}
        categories={CATEGORIES}
      />

      {loading && <Loader />}

      {error && !loading && <ErrorMessage message={error} />}

      {!loading && !error && products.length === 0 && (
        <p className="empty-state">No products found. Try a different search or filter.</p>
      )}

      {!loading && !error && products.length > 0 && (
        <>
          <section className="product-grid" aria-label="Products">
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => handleCardClick(product.id)}
                className="fade-in"
              />
            ))}
          </section>

          <Pagination
            currentPage={pagination.page}
            totalPages={pagination.totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
}

export default ProductList;
