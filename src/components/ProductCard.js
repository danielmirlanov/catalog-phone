
import React from "react";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`} className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.title} />
        <span className="product-badge">
          {product.inStock ? "В наличии" : "Нет в наличии"}
        </span>
      </div>

      <div className="product-info">
        <span className="product-category">{product.category}</span>

        <h3>{product.title}</h3>

        <div className="product-rating">
          <span style={{ color: "#f5a623" }}>★</span>
          {product.rating}
        </div>

        <div className="product-bottom">
          <strong>{product.price.toLocaleString("ru-RU")} сом</strong>
          <span className="product-arrow">↗</span>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;
