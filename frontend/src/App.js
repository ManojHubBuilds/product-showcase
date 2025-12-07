import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import ProductList from './components/ProductList';
import ProductDetailsPage from './components/ProductDetailsPage';
import './styles/layout.css';

function App() {
  return (
    <div className="app-root">
      <header className="app-header">
        <div className="app-header-inner">
          <Link to="/" className="brand">
            GVCC Solutions
          </Link>
          <nav className="nav-links">
            <Link to="/">Products</Link>
          </nav>
        </div>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/products/:id" element={<ProductDetailsPage />} />
        </Routes>
      </main>

      <footer className="app-footer">
        <p>© {new Date().getFullYear()} Product Showcase &amp; Enquiry</p>
      </footer>
    </div>
  );
}

export default App;
