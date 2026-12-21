
import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="brand">
          <span className="brand-icon">●</span>
          iStore
        </Link>

        <div className="nav-links">
          <Link to="/">Магазин</Link>
          <a href="#catalog">Каталог</a>
          <a href="#about">О магазине</a>
        </div>

        <div className="nav-label">Premium Apple Store</div>
      </div>
    </nav>
  );
}

export default Navbar;
