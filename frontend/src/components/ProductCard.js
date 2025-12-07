// import React from 'react';

// function ProductCard({ product, onClick }) {
//   return (
//     <article className="product-card" onClick={onClick} tabIndex={0}
//       onKeyDown={(e) => e.key === 'Enter' && onClick()}
//       aria-label={`View details for ${product.name}`}
//     >
//       <div className="product-image-wrapper">
//         <img
//           src={product.image_url}
//           alt={product.name}
//           className="product-image"
//         />
//       </div>
//       <div className="product-card-body">
//         <h2 className="product-name">{product.name}</h2>
//         <p className="product-category">{product.category}</p>
//         <p className="product-short-desc">{product.short_desc}</p>
//         <p className="product-price">₹{Number(product.price).toFixed(2)}</p>
//         <button
//           type="button"
//           className="product-view-button"
//           onClick={(e) => {
//             e.stopPropagation();
//             onClick();
//           }}
//         >
//           View Details
//         </button>
//       </div>
//     </article>
//   );
// }

// export default ProductCard;


import React from 'react';

function ProductCard({ product, onClick, className = '' }) {
  return (
    <article
      className={`product-card ${className}`}
      onClick={onClick}
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
      aria-label={`View details for ${product.name}`}
    >
      <div className="product-image-wrapper">
        <img
          src={product.image_url}
          alt={product.name}
          className="product-image zoom-image"
        />
      </div>

      <div className="product-card-body">
        <h2 className="product-name">{product.name}</h2>
        <p className="product-category">{product.category}</p>
        <p className="product-short-desc">{product.short_desc}</p>
        <p className="product-price">₹{Number(product.price).toFixed(2)}</p>

        <button
          type="button"
          className="product-view-button"
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
        >
          View Details
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
