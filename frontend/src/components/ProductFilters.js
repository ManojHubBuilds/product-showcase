import React from 'react';

function ProductFilters({
  search,
  onSearchChange,
  onSearchSubmit,
  category,
  onCategoryChange,
  categories,
}) {
  return (
    <form className="filters-bar" onSubmit={onSearchSubmit} aria-label="Product filters">
      <div className="filter-group">
        <label htmlFor="search-input" className="filter-label">
          Search by name
        </label>
        <input
          id="search-input"
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search products..."
          className="filter-input"
        />
      </div>

      <div className="filter-group">
        <label htmlFor="category-select" className="filter-label">
          Category
        </label>
        <select
          id="category-select"
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="filter-input"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-actions">
        <button type="submit" className="primary-button">
          Apply
        </button>
      </div>
    </form>
  );
}

export default ProductFilters;
