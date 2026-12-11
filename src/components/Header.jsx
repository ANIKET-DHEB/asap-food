
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  FiMenu,
  FiX,
  FiUser,
  FiArrowRight
} from "react-icons/fi";

import logo from "../assets/logo.jpeg";
import "./Header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-container">

        {/* BRAND LOGO */}
        <Link to="/" className="brand-logo" onClick={closeMenu}>
          <div className="logo-image">
            <img src={logo} alt="ASAP Food Delights" />
          </div>

          <div className="brand-name">
            <strong>ASAP FOOD</strong>
            <span>DELIGHTS</span>
          </div>
        </Link>

        {/* RIGHT SIDE */}
        <div className={`header-right ${menuOpen ? "active" : ""}`}>

          {/* NAVIGATION */}
          <nav className="nav-menu">
            <Link to="/" onClick={closeMenu}>
              Home
            </Link>

            <Link to="/my-orders" onClick={closeMenu}>
  My Order
</Link>

            <Link to="/about" onClick={closeMenu}>
              About Us
            </Link>

            <Link to="/contact" onClick={closeMenu}>
              Contact
            </Link>
          </nav>

          {/* LOGIN / SIGNUP */}
          <Link
            to="/login"
            className="auth-btn"
            onClick={closeMenu}
          >
            <span className="auth-icon">
              <FiUser />
            </span>

            <span>Login</span>

            <FiArrowRight className="auth-arrow" />
          </Link>

        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

      </div>
    </header>
  );
};

export default Header;
