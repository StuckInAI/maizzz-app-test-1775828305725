import styles from './DealsOffers.module.css';
import { Deal } from '@/types';

const deals: Deal[] = [
  { id: 1, title: '50% OFF First Order', description: 'Use code MAIZ50 on your first order. Valid for new users only.', discount: '50%', code: 'MAIZ50', bgColor: 'linear-gradient(135deg, #e84a3e 0%, #ff6b5e 100%)' },
  { id: 2, title: 'Free Delivery Weekend', description: 'No delivery charges on orders above PKR 500. This weekend only!', discount: 'FREE', code: 'FREEDEL', bgColor: 'linear-gradient(135deg, #ff8c42 0%, #ffd700 100%)' },
  { id: 3, title: 'Buy 2 Get 1 Free', description: 'Order any 2 items from selected restaurants and get 1 free.', discount: 'B2G1', code: 'B2GET1', bgColor: 'linear-gradient(135deg, #6b46c1 0%, #e84a3e 100%)' },
  { id: 4, title: 'Weekend Brunch Deal', description: 'Enjoy 30% off all brunch items every Saturday & Sunday.', discount: '30%', code: 'BRUNCH30', bgColor: 'linear-gradient(135deg, #059669 0%, #ffd700 100%)' },
];

export default function DealsOffers() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.badge}>🎁 Exclusive Offers</div>
        <h2 className={styles.title}>Deals & Promotions</h2>
        <p className={styles.subtitle}>Limited time offers — grab them before they expire!</p>

        <div className={styles.grid}>
          {deals.map(deal => (
            <div key={deal.id} className={styles.card} style={{ background: deal.bgColor }}>
              <div className={styles.discountBadge}>{deal.discount}</div>
              <h3 className={styles.dealTitle}>{deal.title}</h3>
              <p className={styles.dealDesc}>{deal.description}</p>
              <div className={styles.codeSection}>
                <span className={styles.codeLabel}>Use code:</span>
                <span className={styles.code}>{deal.code}</span>
              </div>
              <button className={styles.claimBtn}>Claim Offer →</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
