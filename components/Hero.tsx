'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './Hero.module.css';

export default function Hero() {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  const handleSearch = () => {
    if (searchQuery.trim()) {
      router.push(`/menu?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <section className={styles.hero}>
      <div className={styles.overlay}></div>
      <div className={styles.content}>
        <div className={styles.badge}>🔥 100+ Restaurants Available</div>
        <h1 className={styles.title}>
          Discover & Order
          <span className={styles.highlight}> Amazing Food</span>
        </h1>
        <p className={styles.subtitle}>
          Find the best restaurants, cuisines, and dishes near you. Order online or reserve a table in seconds.
        </p>

        <div className={styles.searchBar}>
          <div className={styles.searchIcon}>🔍</div>
          <input
            type="text"
            placeholder="Search restaurants, cuisines, or dishes..."
            className={styles.searchInput}
            value={searchQuery}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <div className={styles.locationBadge}>📍 Karachi</div>
          <button className={styles.searchBtn} onClick={handleSearch}>
            Search
          </button>
        </div>

        <div className={styles.ctaButtons}>
          <button className={styles.exploreBtn} onClick={() => router.push('/menu')}>
            🍽️ Explore Menu
          </button>
          <button className={styles.reserveBtn} onClick={() => router.push('/reservation')}>
            📅 Reserve Table
          </button>
        </div>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNumber}>500+</span>
            <span className={styles.statLabel}>Restaurants</span>
          </div>
          <div className={styles.statDivider}></div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>50K+</span>
            <span className={styles.statLabel}>Happy Customers</span>
          </div>
          <div className={styles.statDivider}></div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>30 Min</span>
            <span className={styles.statLabel}>Avg Delivery</span>
          </div>
        </div>
      </div>

      <div className={styles.floatingCards}>
        <div className={styles.floatingCard1}>
          <span>⭐ 4.9</span>
          <span>Top Rated</span>
        </div>
        <div className={styles.floatingCard2}>
          <span>🚀</span>
          <span>Fast Delivery</span>
        </div>
        <div className={styles.floatingCard3}>
          <span>🎁</span>
          <span>Best Deals</span>
        </div>
      </div>
    </section>
  );
}
