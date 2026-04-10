'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './TopRestaurants.module.css';
import { Restaurant } from '@/types';

const restaurants: Restaurant[] = [
  { id: 1, name: 'The Grand Spice', cuisine: 'Pakistani • Mughal', rating: 4.9, reviews: 2340, priceRange: '$$$', image: '🏛️', distance: '0.8 km', category: 'Fine Dining', featured: true },
  { id: 2, name: 'Burger Republic', cuisine: 'American • Fast Food', rating: 4.7, reviews: 1850, priceRange: '$$', image: '🍔', distance: '1.2 km', category: 'Casual' },
  { id: 3, name: 'Sushi Sakura', cuisine: 'Japanese • Asian', rating: 4.8, reviews: 980, priceRange: '$$$', image: '🍱', distance: '2.1 km', category: 'Fine Dining' },
  { id: 4, name: 'Pizza Paradise', cuisine: 'Italian • Pizza', rating: 4.6, reviews: 3120, priceRange: '$$', image: '🍕', distance: '0.5 km', category: 'Casual' },
  { id: 5, name: 'Cafe Arabica', cuisine: 'Cafe • Brunch', rating: 4.5, reviews: 760, priceRange: '$', image: '☕', distance: '0.3 km', category: 'Cafe' },
  { id: 6, name: 'Tandoor House', cuisine: 'Indian • BBQ', rating: 4.7, reviews: 1540, priceRange: '$$', image: '🔥', distance: '1.8 km', category: 'Casual' },
];

export default function TopRestaurants() {
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', 'Fine Dining', 'Casual', 'Cafe'];

  const filtered = activeFilter === 'All' ? restaurants : restaurants.filter(r => r.category === activeFilter);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <div className={styles.badge}>📍 Near You</div>
            <h2 className={styles.title}>Top Restaurants Nearby</h2>
            <p className={styles.subtitle}>Handpicked based on ratings & reviews</p>
          </div>
          <div className={styles.filters}>
            {filters.map(f => (
              <button
                key={f}
                className={`${styles.filterBtn} ${activeFilter === f ? styles.active : ''}`}
                onClick={() => setActiveFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.grid}>
          {filtered.map(restaurant => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      </div>
    </section>
  );
}

function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  return (
    <div className={styles.card}>
      {restaurant.featured && <div className={styles.featuredBadge}>⭐ Featured</div>}
      <div className={styles.cardImage}>
        <div className={styles.imageEmoji}>{restaurant.image}</div>
        <div className={styles.ratingBadge}>
          ⭐ {restaurant.rating}
        </div>
      </div>
      <div className={styles.cardBody}>
        <div className={styles.cardHeader}>
          <h3 className={styles.cardName}>{restaurant.name}</h3>
          <span className={styles.priceRange}>{restaurant.priceRange}</span>
        </div>
        <p className={styles.cuisine}>{restaurant.cuisine}</p>
        <div className={styles.meta}>
          <span className={styles.reviews}>💬 {restaurant.reviews.toLocaleString()} reviews</span>
          <span className={styles.distance}>📍 {restaurant.distance}</span>
        </div>
        <div className={styles.actions}>
          <Link href="/menu">
            <button className={styles.orderBtn}>Order Now</button>
          </Link>
          <Link href="/reservation">
            <button className={styles.reserveBtn}>Reserve</button>
          </Link>
        </div>
      </div>
    </div>
  );
}
