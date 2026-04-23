import React from "react";

const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="product-card">
      <div className="product-img">
        <img src={product.img} alt={product.name} />
        <button className="quick-add" onClick={() => addToCart(product)}>
          Quick Add
        </button>
      </div>
      <div className="product-info">
        <div className="product-name">{product.name}</div>
        <div className="product-meta">
          <div className="product-price">${product.price}</div>
          <div className="product-tag">{product.category}</div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;