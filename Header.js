// src/components/Header.js
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

function Header({ cartCount }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 768); // Initial check

  // Check screen size on resize
  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 768); // Adjust breakpoint as needed
      if (window.innerWidth > 768) {
        setIsMenuOpen(false); // Close menu on desktop view
      }
    };

    window.addEventListener('resize', handleResize);
    // Cleanup listener on unmount
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Toggle menu open/close
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Close menu when clicking a link (only relevant when menu is open on mobile)
  const closeMenu = () => {
    if (isMenuOpen) {
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="header">
      <div className="logo">
        <h1>ChowNow🍔</h1>
      </div>

    
      <nav className={`desktop-nav ${isDesktop ? 'show' : 'hide'}`}>
        <Link to="/" onClick={closeMenu}>Home</Link>
        <Link to="/menu" onClick={closeMenu}>Menu</Link>
        <Link to="/contact" onClick={closeMenu}>Contact</Link>
        <Link to="/review" onClick={closeMenu}>Reviews</Link>
        <Link to="/cart" className="cart-link" onClick={closeMenu}>
          Cart ({cartCount})
        </Link>
      </nav>

  
      {!isDesktop && (
        <div className="hamburger-container">
          <button
            className="hamburger-button"
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {/* Simple Hamburger Icon using CSS */}
            <div className="hamburger-line"></div>
            <div className="hamburger-line"></div>
            <div className="hamburger-line"></div>
            <div className="hamburger-line"></div>
          </button>
        </div>
      )}

      {!isDesktop && isMenuOpen && (
        <div className="mobile-menu-overlay">
          <nav className="mobile-nav">
            <Link to="/" onClick={closeMenu}>Home</Link>
            <Link to="/menu" onClick={closeMenu}>Menu</Link>
            <Link to="/contact" onClick={closeMenu}>Contact</Link>
            <Link to="/reviews" onClick={closeMenu}>Reviews</Link>
            <Link to="/cart" className="cart-link" onClick={closeMenu}>
              Cart ({cartCount})
            </Link>
          </nav>
        </div>
      )}
      
    </header>
    
  );
}

export default Header;