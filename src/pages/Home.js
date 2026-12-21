
import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("Все");
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:3001/products")
      .then((response) => {
        setProducts(response.data);
      })
      .catch((error) => {
        console.error("Ошибка загрузки товаров:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const categories = ["Все", "iPhone 17", "iPhone 16", "iPhone 15"];

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      category === "Все" || product.category === category;

    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <span className="hero-label">НОВАЯ КОЛЛЕКЦИЯ</span>
          <h1>Мир инноваций.<br />В твоих руках.</h1>
          <p>Открой для себя новое поколение iPhone.</p>
          <a href="#catalog" className="hero-button">
            Смотреть каталог ↗
          </a>
        </div>
      </section>

      <section className="catalog-section" id="catalog">
        <div className="section-heading">
          <div>
            <span className="section-label">НАШ АССОРТИМЕНТ</span>
            <h2>Выбери свой iPhone.</h2>
          </div>
          <p>{products.length} моделей в каталоге</p>
        </div>

        <div className="catalog-controls">
          <div className="filters">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "filter active" : "filter"}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <input
            type="text"
            placeholder="Поиск iPhone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
        </div>

        {loading ? (
          <p className="loading">Загружаем каталог...</p>
        ) : filteredProducts.length === 0 ? (
          <p className="loading">Товары не найдены.</p>
        ) : (
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      <section className="about-section" id="about">
        <span className="section-label">ПОЧЕМУ ISTORE</span>
        <h2>Технологии, которые<br />вдохновляют.</h2>
        <p>
          Современные устройства, стильный дизайн и удобный выбор.
          Найди смартфон, который подходит именно тебе.
        </p>
      </section>
    </main>
  );
}

export default Home;
