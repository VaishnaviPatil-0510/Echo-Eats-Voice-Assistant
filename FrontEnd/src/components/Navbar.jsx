import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { GlobalStateContext } from '../context/GlobalStateContext';
import './CSS/Navbar.css';

const Navbar = () => {
  const { Quantity, isLoggedIn, user, logout } = useContext(GlobalStateContext);
  const [showDropdown, setShowDropdown] = useState(false);

  const getInitials = () => {
    if (!user?.name) return '?';
    const parts = user.name.split(' ');
    return parts.length > 1
      ? (parts[0][0] + parts[1][0]).toUpperCase()
      : user.name.slice(0, 2).toUpperCase();
  };

  const handleLogout = () => { setShowDropdown(false); logout(); };

  return (
    <header className="navbar">
      <nav className="navbar-inner">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <span className="navbar-logo-icon">🍽️</span>
          <span className="navbar-logo-text">
            Echo<span>Eats</span>
          </span>
        </Link>

        {/* Links */}
        <ul className="navbar-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          {isLoggedIn && <li><Link to="/orders">Orders</Link></li>}
          <li>
            <Link to="/cart">
              Cart 🛒 {Quantity > 0 && <span style={{ background: 'var(--brand)', color: 'var(--brand-fg)', padding: '2px 6px', borderRadius: '10px', fontSize: '12px', marginLeft: '4px' }}>{Quantity}</span>}
            </Link>
          </li>
        </ul>

        {/* Auth */}
        {isLoggedIn ? (
          <div className="nav-user">
            <div
              className="nav-avatar"
              onClick={() => setShowDropdown(!showDropdown)}
              title={user?.name}
            >
              {getInitials()}
            </div>
            {showDropdown && (
              <div className="nav-dropdown">
                <Link to="/profile" onClick={() => setShowDropdown(false)}>
                  <div className="nav-dropdown-item">👤 Profile</div>
                </Link>
                <Link to="/orders" onClick={() => setShowDropdown(false)}>
                  <div className="nav-dropdown-item">📦 My Orders</div>
                </Link>
                <hr className="nav-dropdown-divider" />
                <div className="nav-dropdown-item logout" onClick={handleLogout}>
                  🚪 Logout
                </div>
              </div>
            )}
          </div>
        ) : (
          <Link to="/login">
            <button className="navbar-login">Login / Sign Up</button>
          </Link>
        )}
      </nav>
    </header>
  );
};

export default Navbar;