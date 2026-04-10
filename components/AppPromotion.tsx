import styles from './AppPromotion.module.css';

export default function AppPromotion() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.textSide}>
            <div className={styles.badge}>📱 Mobile App</div>
            <h2 className={styles.title}>
              Order Faster with
              <span className={styles.highlight}> the Maiz App</span>
            </h2>
            <p className={styles.desc}>
              Download our app for exclusive deals, real-time tracking, and a seamless ordering experience. Available on iOS and Android.
            </p>

            <div className={styles.features}>
              <div className={styles.feature}>
                <span className={styles.featureIcon}>🔔</span>
                <span className={styles.featureText}>Real-time order notifications</span>
              </div>
              <div className={styles.feature}>
                <span className={styles.featureIcon}>🎁</span>
                <span className={styles.featureText}>App-exclusive deals & rewards</span>
              </div>
              <div className={styles.feature}>
                <span className={styles.featureIcon}>📍</span>
                <span className={styles.featureText}>Live delivery tracking</span>
              </div>
              <div className={styles.feature}>
                <span className={styles.featureIcon}>💳</span>
                <span className={styles.featureText}>Quick reorder & saved payments</span>
              </div>
            </div>

            <div className={styles.storeButtons}>
              <button className={styles.storeBtn}>
                <span className={styles.storeLogo}>🍎</span>
                <div className={styles.storeText}>
                  <span className={styles.storeLabel}>Download on the</span>
                  <span className={styles.storeName}>App Store</span>
                </div>
              </button>
              <button className={styles.storeBtn}>
                <span className={styles.storeLogo}>▶️</span>
                <div className={styles.storeText}>
                  <span className={styles.storeLabel}>Get it on</span>
                  <span className={styles.storeName}>Google Play</span>
                </div>
              </button>
            </div>
          </div>

          <div className={styles.visualSide}>
            <div className={styles.phoneMockup}>
              <div className={styles.phoneScreen}>
                <div className={styles.phoneHeader}>
                  <span>🍽️ Maiz</span>
                  <span>🛒</span>
                </div>
                <div className={styles.phoneSearch}>🔍 Search food...</div>
                <div className={styles.phoneCards}>
                  <div className={styles.phoneCard}>
                    <span>🍕</span>
                    <div>
                      <div className={styles.pcName}>Pizza Paradise</div>
                      <div className={styles.pcRating}>⭐ 4.6</div>
                    </div>
                  </div>
                  <div className={styles.phoneCard}>
                    <span>🍔</span>
                    <div>
                      <div className={styles.pcName}>Burger Republic</div>
                      <div className={styles.pcRating}>⭐ 4.7</div>
                    </div>
                  </div>
                  <div className={styles.phoneCard}>
                    <span>🍱</span>
                    <div>
                      <div className={styles.pcName}>Sushi Sakura</div>
                      <div className={styles.pcRating}>⭐ 4.8</div>
                    </div>
                  </div>
                </div>
                <div className={styles.phoneOrder}>
                  <span>🛵 On the way...</span>
                  <span className={styles.eta}>15 min</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
