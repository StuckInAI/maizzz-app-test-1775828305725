import styles from './Categories.module.css';

const highlights = [
  { icon: '🔥', label: 'Going on Top', desc: 'Most popular right now', color: '#e84a3e', count: '24 places' },
  { icon: '🌽', label: 'Hot on Maiz', desc: 'Trending on our platform', color: '#ff8c42', count: '18 places' },
  { icon: '⭐', label: 'Most Reviewed', desc: 'Loved by thousands', color: '#ffd700', count: '36 places' },
  { icon: '🆕', label: 'Newly Opened', desc: 'Fresh & exciting spots', color: '#059669', count: '12 places' },
  { icon: '💎', label: 'Premium Picks', desc: 'Curated fine dining', color: '#6b46c1', count: '8 places' },
  { icon: '🌙', label: 'Late Night', desc: 'Open after midnight', color: '#1e3a8a', count: '15 places' },
];

const cuisineCategories = [
  { emoji: '🍕', name: 'Pizza' },
  { emoji: '🍔', name: 'Burgers' },
  { emoji: '🍱', name: 'Sushi' },
  { emoji: '🍛', name: 'Biryani' },
  { emoji: '🥗', name: 'Salads' },
  { emoji: '🍝', name: 'Pasta' },
  { emoji: '🌮', name: 'Tacos' },
  { emoji: '🧁', name: 'Desserts' },
  { emoji: '☕', name: 'Cafe' },
  { emoji: '🍜', name: 'Ramen' },
];

export default function Categories() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.badge}>✨ Discover</div>
        <h2 className={styles.title}>Categories & Highlights</h2>
        <p className={styles.subtitle}>Explore by category or mood</p>

        <div className={styles.highlightGrid}>
          {highlights.map((h, idx) => (
            <div key={idx} className={styles.highlightCard} style={{ '--accent-color': h.color } as React.CSSProperties}>
              <div className={styles.iconWrap} style={{ background: `${h.color}18` }}>
                <span className={styles.icon}>{h.icon}</span>
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.cardLabel}>{h.label}</h3>
                <p className={styles.cardDesc}>{h.desc}</p>
              </div>
              <span className={styles.count}>{h.count}</span>
            </div>
          ))}
        </div>

        <div className={styles.cuisineSection}>
          <h3 className={styles.cuisineTitle}>Browse by Cuisine</h3>
          <div className={styles.cuisineGrid}>
            {cuisineCategories.map((c, idx) => (
              <button key={idx} className={styles.cuisineBtn}>
                <span className={styles.cuisineEmoji}>{c.emoji}</span>
                <span className={styles.cuisineName}>{c.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
