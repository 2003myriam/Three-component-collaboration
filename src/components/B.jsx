import React from 'react';
import "./B.css";

function B() {
  return (
    <nav className="navbar">
      <h2 className="logo">MyShop</h2>

      <ul className="nav-links">
        <li>Home</li>
        <li>About</li>
        <li>Shop</li>
        <li>Contact</li>
      </ul>

      <button className="buy-btn">Buy Now</button>
    </nav>
  );
}

export default B;