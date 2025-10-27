import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.scss';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Function to close the menu when a link is clicked
  const closeMenu = () => setIsMenuOpen(false);

  return (
    // Add 'open' class when the mobile menu is active
    <div className={isMenuOpen ? "navbar open" : "navbar"}>
      
      {/* 1. Logo / Home Link */}
      <NavLink className="logo" to="/" onClick={closeMenu}>
        RecipeApp 🥗
      </NavLink>

      {/* 2. Main Menu Container */}
      <div className="nav-menu">
        <nav className="nav-links">
          <NavLink to="/recipes" onClick={closeMenu}>Recipes</NavLink>
          <NavLink to="/favourite" onClick={closeMenu}>Favourites</NavLink>
          <NavLink to="/about" onClick={closeMenu}>About</NavLink>
        </nav>

        {/* 3. Call to Action Button */}
        <NavLink className="nav-cta" to="/create" onClick={closeMenu}>
          Create Recipe
        </NavLink>
      </div>

      {/* 4. Mobile Hamburger Toggle Button */}
      <button 
        className="mobile-toggle" 
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
      >
        <span>
          
        </span>
        <span></span>
        <span></span>
      </button>

    </div>
  );
}

export default Navbar;