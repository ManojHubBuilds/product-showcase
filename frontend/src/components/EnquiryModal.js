import React, { useState } from 'react';
import { submitEnquiry } from '../api';
import '../styles/enquiry.css';

const initialFormState = {
  name: '',
  email: '',
  phone: '',
  message: '',
};

function validateForm(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Name is required';
  }

  if (!values.email.trim()) {
    errors.email = 'Email is required';
  } else if (!/\S+@\S+\.\S+/.test(values.email)) {
    errors.email = 'Please enter a valid email';
  }

  if (!values.message.trim()) {
    errors.message = 'Message is required';
  }

  return errors;
}

function EnquiryModal({ isOpen, onClose, product }) {
  const [values, setValues] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setSubmitting(true);
      setStatus({ type: '', message: '' });

      await submitEnquiry({
        productId: product.id,
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        message: values.message.trim(),
      });

      setStatus({
        type: 'success',
        message: 'Enquiry submitted successfully!',
      });
      setValues(initialFormState);
    } catch (err) {
      console.error(err);
      setStatus({
        type: 'error',
        message:
          'Failed to submit enquiry. Please try again in a moment.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target.classList.contains('modal-overlay')) {
      onClose();
    }
  };

  return (
    <div
      className="modal-overlay"
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-title"
    >
      <div className="modal">
        <header className="modal-header">
          <h2 id="enquiry-title">Enquire about {product.name}</h2>
          <button
            type="button"
            className="modal-close-button"
            onClick={onClose}
            aria-label="Close enquiry form"
          >
            ×
          </button>
        </header>

        <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="enquiry-name">Name *</label>
            <input
              id="enquiry-name"
              name="name"
              type="text"
              value={values.name}
              onChange={handleChange}
              aria-invalid={!!errors.name}
            />
            {errors.name && (
              <span className="form-error">{errors.name}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="enquiry-email">Email *</label>
            <input
              id="enquiry-email"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              aria-invalid={!!errors.email}
            />
            {errors.email && (
              <span className="form-error">{errors.email}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="enquiry-phone">Phone (optional)</label>
            <input
              id="enquiry-phone"
              name="phone"
              type="tel"
              value={values.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="enquiry-message">Message *</label>
            <textarea
              id="enquiry-message"
              name="message"
              rows={4}
              value={values.message}
              onChange={handleChange}
              aria-invalid={!!errors.message}
            />
            {errors.message && (
              <span className="form-error">{errors.message}</span>
            )}
          </div>

          {status.message && (
            <div
              className={`form-status ${
                status.type === 'success' ? 'success' : 'error'
              }`}
            >
              {status.message}
            </div>
          )}

          <div className="form-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={onClose}
              disabled={submitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="primary-button"
              disabled={submitting}
            >
              {submitting ? 'Submitting...' : 'Submit Enquiry'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EnquiryModal;
