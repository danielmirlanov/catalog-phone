
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`http://localhost:3001/products/${id}`)
      .then((response) => setProduct(response.data))
      .catch((error) => console.error("Ошибка:", error))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <p className="loading">Загружаем товар...</p>;
  }

  if (!product) {
    return (
      <div className="not-found">
        <h2>Товар не найден</h2>
        <button onClick={() => navigate("/")}>На главную</button>
      </div>
    );
  }

  return (
    <main className="details-page">
      <button className="back-button" onClick={() => navigate("/")}>
        ← Вернуться в каталог
      </button>

      <div className="details-container">
        <div className="details-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="details-info">
          <span className="section-label">{product.category}</span>

          <h1>{product.title}</h1>

          <div className="details-rating">
            <span style={{ color: "#f5a623" }}>★</span>
            {product.rating} / 5.0
          </div>

          <h2 className="details-price">
            {product.price.toLocaleString("ru-RU")} сом
          </h2>

          <p className="details-description">
            {product.description}
          </p>

          <p className={product.inStock ? "stock available" : "stock unavailable"}>
            {product.inStock ? "● В наличии" : "● Нет в наличии"}
          </p>

          <button
            className="buy-button"
            disabled={!product.inStock}
          >
            {product.inStock ? "Добавить в корзину" : "Нет в наличии"}
          </button>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
