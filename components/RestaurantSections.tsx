import Link from 'next/link';
import styles from './RestaurantSections.module.css';

const dinnerSpots = [
  { id: 1, name: 'Rooftop Grill', cuisine: 'BBQ • Steaks', rating: 4.8, image: '🥩', tags: ['Date Night', 'Rooftop'] },
  { id: 2, name: 'Casa Italiana', cuisine: 'Italian • Fine Dining', rating: 4.7, image: '🍝', tags: ['Romantic', 'Wine Bar'] },
  { id: 3, name: 'The Seafood Co.', cuisine: 'Seafood • Fresh', rating: 4.9, image: '🦞', tags: ['Fresh Catch', 'Luxury'] },
  { id: 4, name: 'Spice Route', cuisine: 'Asian Fusion', rating: 4.6, image: '🍜', tags: ['Trendy', 'Fusion'] },
];

const brunchSpots = [
  { id: 5, name: 'The Egg Station', cuisine: 'Brunch • Breakfast', rating: 4.7, image: '🍳', tags: ['Weekend', 'All-Day'] },
  { id: 6, name: 'Green Garden Cafe', cuisine: 'Vegan • Healthy', rating: 4.5, image: '🥑', tags: ['Healthy', 'Vegan'] },
  { id: 7, name: 'Waffle House', cuisine: 'Waffles • Pancakes', rating: 4.6, image: '🧇', tags: ['Sweet', 'Cozy'] },
  { id: 8, name: 'Morning Brew', cuisine: 'Cafe • Coffee', rating: 4.8, image: '☕', tags: ['Coffee', 'Pastries'] },
];

const spotlightRestaurants = [
  { id: 9, name: 'Maiz Original', cuisine: 'Pakistani Street Food', rating: 4.9, image: '🌽', desc: 'Authentic flavors from the streets of Lahore, reimagined for modern palates.' },
  { id: 10, name: 'The Golden Fork', cuisine: 'Continental • Fusion', rating: 4.8, image: '🍴', desc: 'Where tradition meets innovation. Award-winning chef curating seasonal menus.' },
];

interface SpotItem {
  id: number;
  name: string;
  cuisine: string;
  rating: number;
  image: string;
  tags: string[];
}

interface SpotlightItem {
  id: number;
  name: string;
  cuisine: string;
  rating: number;
  image: string;
  desc: string;
}

function SpotCard({ item }: { item: SpotItem }) {
  return (
    <div className={styles.spotCard}>
      <div className={styles.spotImage}>
        <span className={styles.spotEmoji}>{item.image}</span>
        <div className={styles.spotRating}>⭐ {item.rating}</div>
      </div>
      <div className={styles.spotBody}>
        <h4 className={styles.spotName}>{item.name}</h4>
        <p className={styles.spotCuisine}>{item.cuisine}</p>
        <div className={styles.tags}>
          {item.tags.map((tag, i) => (
            <span key={i} className={styles.tag}>{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function RestaurantSections() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* Dinner Spots */}
        <div className={styles.sectionBlock}>
          <div className={styles.sectionHeader}>
            <div>
              <div className={styles.badge}>🌙 Evening</div>
              <h2 className={styles.title}>Dinner Spots</h2>
            </div>
            <Link href="/menu" className={styles.viewAll}>View All →</Link>
          </div>
          <div className={styles.horizontalScroll}>
            {dinnerSpots.map(item => (
              <Link href="/menu" key={item.id} className={styles.cardLink}>
                <SpotCard item={item} />
              </Link>
            ))}
          </div>
        </div>

        {/* Brunch Spots */}
        <div className={styles.sectionBlock}>
          <div className={styles.sectionHeader}>
            <div>
              <div className={styles.badge}>☀️ Morning</div>
              <h2 className={styles.title}>Brunch Spots</h2>
            </div>
            <Link href="/menu" className={styles.viewAll}>View All →</Link>
          </div>
          <div className={styles.horizontalScroll}>
            {brunchSpots.map(item => (
              <Link href="/menu" key={item.id} className={styles.cardLink}>
                <SpotCard item={item} />
              </Link>
            ))}
          </div>
        </div>

        {/* Maiz Spotlight */}
        <div className={styles.sectionBlock}>
          <div className={styles.sectionHeader}>
            <div>
              <div className={styles.badge}>🌽 Maiz Spotlight</div>
              <h2 className={styles.title}>Featured by Maiz</h2>
            </div>
          </div>
          <div className={styles.spotlightGrid}>
            {spotlightRestaurants.map((item: SpotlightItem) => (
              <div key={item.id} className={styles.spotlightCard}>
                <div className={styles.spotlightEmoji}>{item.image}</div>
                <div className={styles.spotlightContent}>
                  <div className={styles.spotlightRating}>⭐ {item.rating} • Featured</div>
                  <h3 className={styles.spotlightName}>{item.name}</h3>
                  <p className={styles.spotlightCuisine}>{item.cuisine}</p>
                  <p className={styles.spotlightDesc}>{item.desc}</p>
                  <Link href="/menu">
                    <button className={styles.exploreBtn}>Explore Menu →</button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
