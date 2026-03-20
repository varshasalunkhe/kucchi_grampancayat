import React, { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    // Check login status on component mount
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    setIsLoggedIn(loggedIn);
    setRole(localStorage.getItem('role'));
  }, []);

  const handleLogout = (e) => {
    e.preventDefault();
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('role');
    localStorage.removeItem('userEmail');
    setIsLoggedIn(false);
    setRole(null);
    setIsMenuOpen(false);
    window.location.href = '/';
  };

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.logoContainer}>
        <div className={styles.logoImageContainer}>
          <img src="/images/nav_logo.png" alt="Kuchi Gram Panchayat Logo" className={styles.logoImage} />
        </div>
        <div className={styles.logoText}>
          <h2>Kuchi Village</h2>
          <p>Gram Panchayat</p>
        </div>
      </div>

      <button
        className={styles.menuToggle}
        onClick={toggleMenu}
        aria-expanded={isMenuOpen}
        aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
      >
        <span className={styles.burger} />
      </button>

      <div className={`${styles.links} ${isMenuOpen ? styles.open : ''}`}>
        <a href="/" onClick={closeMenu}>Home</a>
        <a href="/#panchayat" onClick={closeMenu}>Panchayat</a>
        <a href="/#history" onClick={closeMenu}>History & Culture</a>
        <a href="/#news" onClick={closeMenu}>News & Notices</a>
        <a href="/#events" onClick={closeMenu}>Events</a>
        <a href="/#business-directory" onClick={closeMenu}>Business Directory</a>
        <a href="/documents" onClick={closeMenu}>Documents</a>
        <a href="/complaint" onClick={closeMenu}>Complaint</a>
        {isLoggedIn && role === 'admin' && (
          <a href="/admin" onClick={closeMenu}>Admin Panel</a>
        )}
        {isLoggedIn && role === 'user' && (
          <a href="/my-requests" onClick={closeMenu}>My Requests</a>
        )}
        <a href="/visitors" onClick={closeMenu}>Visitors & Contact</a>
        {isLoggedIn ? (
          <a href="#" onClick={handleLogout} className={styles.logoutBtn}>
            Logout
          </a>
        ) : (
          <a href="/login" className={styles.loginBtn} onClick={closeMenu}>
            Login
          </a>
        )}
      </div>

      {/* Overlay behind mobile menu */}
      {isMenuOpen && <div className={styles.overlay} onClick={closeMenu} />}
    </nav>
  );
}
