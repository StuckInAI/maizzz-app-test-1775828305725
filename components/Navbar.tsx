'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>🍽️</span>
          <span className={styles.logoText}>Maiz</span>
        </Link>

        <div className={styles.navLinks}>
          <Link href="/" className={styles.navLink}>Home</Link>
          <Link href="/menu" className={styles.navLink}>Menu</Link>
          <Link href="/reservation" className={styles.navLink}>Reservations</Link>
          <Link href="/checkout/dine-in" className={styles.navLink}>Dine-in</Link>
          <Link href="/checkout/delivery" className={styles.navLink}>Delivery</Link>
        </div>

        <div className={styles.navActions}>
          <button className={styles.cartBtn}>
            🛒 <span className={styles.cartCount}>3</span>
          </button>
          <button className={styles.loginBtn}>Sign In</button>
          <button
            className={styles.menuToggle}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className={styles.mobileMenu}>
          <Link href="/" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>Home</Link>
          <Link href="/menu" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>Menu</Link>
          <Link href="/reservation" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>Reservations</Link>
          <Link href="/checkout/dine-in" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>Dine-in</Link>
          <Link href="/checkout/delivery" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>Delivery</Link>
        </div>
      )}
    </nav>
  );
}
