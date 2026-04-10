import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <span>🍽️</span>
              <span className={styles.logoText}>Maiz</span>
            </div>
            <p className={styles.brandDesc}>
              Discover the best restaurants, order delicious food, and reserve tables — all in one place.
            </p>
            <div className={styles.socials}>
              <button className={styles.socialBtn}>📘</button>
              <button className={styles.socialBtn}>📸</button>
              <button className={styles.socialBtn}>🐦</button>
              <button className={styles.socialBtn}>▶️</button>
            </div>
          </div>

          <div className={styles.linkGroup}>
            <h4 className={styles.groupTitle}>Explore</h4>
            <ul className={styles.linkList}>
              <li><Link href="/menu" className={styles.link}>Restaurants</Link></li>
              <li><Link href="/menu" className={styles.link}>Menu</Link></li>
              <li><Link href="/reservation" className={styles.link}>Reservations</Link></li>
              <li><Link href="/checkout/delivery" className={styles.link}>Delivery</Link></li>
              <li><Link href="/checkout/dine-in" className={styles.link}>Dine-in</Link></li>
            </ul>
          </div>

          <div className={styles.linkGroup}>
            <h4 className={styles.groupTitle}>Company</h4>
            <ul className={styles.linkList}>
              <li><Link href="/" className={styles.link}>About Us</Link></li>
              <li><Link href="/" className={styles.link}>Careers</Link></li>
              <li><Link href="/" className={styles.link}>Press</Link></li>
              <li><Link href="/" className={styles.link}>Blog</Link></li>
              <li><Link href="/" className={styles.link}>Partner With Us</Link></li>
            </ul>
          </div>

          <div className={styles.linkGroup}>
            <h4 className={styles.groupTitle}>Support</h4>
            <ul className={styles.linkList}>
              <li><Link href="/" className={styles.link}>Help Center</Link></li>
              <li><Link href="/" className={styles.link}>Contact Us</Link></li>
              <li><Link href="/" className={styles.link}>Privacy Policy</Link></li>
              <li><Link href="/" className={styles.link}>Terms of Service</Link></li>
              <li><Link href="/" className={styles.link}>Cookie Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © 2024 Maiz. All rights reserved. Made with ❤️ for food lovers.
          </p>
          <div className={styles.bottomLinks}>
            <Link href="/" className={styles.bottomLink}>Privacy</Link>
            <Link href="/" className={styles.bottomLink}>Terms</Link>
            <Link href="/" className={styles.bottomLink}>Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
