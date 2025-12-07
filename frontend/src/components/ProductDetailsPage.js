import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { fetchProductById } from '../api';
import Loader from './Loader';
import ErrorMessage from './ErrorMessage';
import EnquiryModal from './EnquiryModal';
import '../styles/product.css';

function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        setError('');
        const data = await fetchProductById(id);
        setProduct(data.data);
      } catch (err) {
        console.error(err);
        setError('Unable to load product. It may not exist.');
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  if (loading) return <Loader />;

  if (error) return <ErrorMessage message={error} />;

  if (!product) {
    return (
      <div className="product-details-page">
        <p>Product not found.</p>
        <Link to="/" className="link-button">
          Back to products
        </Link>
      </div>
    );
  }

  return (
    <div className="product-details-page">
      <button
        type="button"
        className="link-button back-button"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <div className="product-details-card">
        <div className="product-details-image-wrapper">
          <img
            src={product.image_url}
            alt={product.name}
            className="product-details-image"
          />
        </div>

        <div className="product-details-info">
          <h1 className="product-details-title">{product.name}</h1>
          <p className="product-details-category">{product.category}</p>
          <p className="product-details-price">
            ₹{Number(product.price).toFixed(2)}
          </p>

          <p className="product-details-short">{product.short_desc}</p>
          <p className="product-details-long">{product.long_desc}</p>

          <button
            type="button"
            className="primary-button"
            onClick={() => setIsEnquiryOpen(true)}
          >
            Enquire about this product
          </button>
        </div>
      </div>

      <EnquiryModal
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
        product={product}
      />
    </div>
  );
}

export default ProductDetailsPage;
