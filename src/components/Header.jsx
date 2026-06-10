import { useState } from "react";
import "../styles/Header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <>
      <div className="container">
        <header className="header">
          <div className="logo">Fashion</div>

          <nav className="nav">
            <a href="#">Home</a>
            <a href="#">Collection</a>
            <a href="#">Shop</a>
            <a href="#">About</a>
            <a href="#">Blog</a>
          </nav>

          <div className="icons">
            <span>♡</span>
            <span>🛒</span>
            <span>👤</span>
          </div>

          <div className="hamburger" onClick={toggleMenu}>
            ☰
          </div>
        </header>
      </div>

      <div className={`mobile-menu ${menuOpen ? "active" : ""}`}>
        <div className="close-btn" onClick={toggleMenu}>
          ✕
        </div>

        <a href="#">Home</a>
        <a href="#">Collection</a>
        <a href="#">Shop</a>
        <a href="#">About</a>
        <a href="#">Blog</a>
      </div>

      <div
        className={`overlay ${menuOpen ? "active" : ""}`}
        onClick={toggleMenu}
      ></div>
    </>
  );
}

export default Header;