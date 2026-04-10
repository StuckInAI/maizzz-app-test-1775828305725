'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './MenuPage.module.css';
import { MenuItem, CartItem } from '@/types';

const menuData: { category: string; emoji: string; items: MenuItem[] }[] = [
  {
    category: 'Pizza',
    emoji: '🍕',
    items: [
      { id: 1, name: 'Margherita Classic', description: 'Fresh tomato sauce, mozzarella, basil', price: 950, image: '🍕', category: 'Pizza' },
      { id: 2, name: 'Pepperoni Supreme', description: 'Double pepperoni, cheese blend, oregano', price: 1200, image: '🍕', category: 'Pizza' },
      { id: 3, name: 'BBQ Chicken', description: 'Grilled chicken, BBQ sauce, red onion', price: 1350, image: '🍕', category: 'Pizza' },
    ],
  },
  {
    category: 'Cold Appetizers',
    emoji: '🥗',
    items: [
      { id: 4, name: 'Caesar Salad', description: 'Romaine, croutons, parmesan, Caesar dressing', price: 650, image: '🥗', category: 'Cold Appetizers' },
      { id: 5, name: 'Bruschetta', description: 'Toasted bread, tomatoes, garlic, basil oil', price: 450, image: '🍅', category: 'Cold Appetizers' },
      { id: 6, name: 'Caprese Platter', description: 'Fresh mozzarella, tomatoes, balsamic glaze', price: 750, image: '🧀', category: 'Cold Appetizers' },
    ],
  },
  {
    category: 'Beverages',
    emoji: '🥤',
    items: [
      { id: 7, name: 'Fresh Lemonade', description: 'Hand-squeezed lemons, mint, soda water', price: 280, image: '🍋', category: 'Beverages' },
      { id: 8, name: 'Mango Smoothie', description: 'Fresh mangoes, yogurt, honey', price: 350, image: '🥭', category: 'Beverages' },
      { id: 9, name: 'Espresso Americano', description: 'Double shot espresso, hot water', price: 220, image: '☕', category: 'Beverages' },
    ],
  },
  {
    category: 'Full Menu',
    emoji: '🍽️',
    items: [
      { id: 10, name: 'Beef Burger Deluxe', description: 'Angus beef, cheddar, lettuce, special sauce', price: 1100, image: '🍔', category: 'Full Menu' },
      { id: 11, name: 'Grilled Salmon', description: 'Atlantic salmon, lemon butter, herbs', price: 1800, image: '🐟', category: 'Full Menu' },
      { id: 12, name: 'Chicken Alfredo', description: 'Grilled chicken, creamy alfredo, fettuccine', price: 1400, image: '🍝', category: 'Full Menu' },
    ],
  },
];

type OrderType = 'delivery' | 'dine-in' | 'pickup';

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('Pizza');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orderType, setOrderType] = useState<OrderType>('delivery');
  const [activeTab, setActiveTab] = useState('menu');

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(c => c.id === item.id);
      if (existing) {
        return prev.map(c => c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: number) => {
    setCart(prev => {
      const existing = prev.find(c => c.id === itemId);
      if (existing && existing.quantity > 1) {
        return prev.map(c => c.id === itemId ? { ...c, quantity: c.quantity - 1 } : c);
      }
      return prev.filter(c => c.id !== itemId);
    });
  };

  const getQuantity = (itemId: number): number => {
    const item = cart.find(c => c.id === itemId);
    return item ? item.quantity : 0;
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const vat = Math.round(subtotal * 0.16);
  const serviceFee = 150;
  const total = subtotal + vat + serviceFee;

  const currentCategory = menuData.find(c => c.category === activeCategory);

  return (
    <div className={styles.page}>
      {/* Restaurant Header */}
      <div className={styles.restaurantHeader}>
        <div className={styles.restaurantInfo}>
          <div className={styles.restaurantEmoji}>🍕</div>
          <div className={styles.restaurantDetails}>
            <div className={styles.restaurantMeta}>
              <span className={styles.ratingBadge}>⭐ 4.8</span>
              <span className={styles.tag}>Italian</span>
              <span className={styles.tag}>Pizza</span>
            </div>
            <h1 className={styles.restaurantName}>Pizza Paradise</h1>
            <p className={styles.restaurantAddress}>📍 Block 5, Clifton, Karachi • 0.5 km away</p>
          </div>
        </div>
        <div className={styles.restaurantActions}>
          <button className={styles.actionBtn}>🔗 Share</button>
          <button className={styles.actionBtn}>❤️ Save</button>
        </div>
      </div>

      {/* Tabs */}
      <div className={styles.tabsBar}>
        <div className={styles.tabs}>
          {['menu', 'reserve', 'info'].map(tab => (
            <button
              key={tab}
              className={`${styles.tab} ${activeTab === tab ? styles.activeTab : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === 'menu' ? '🍽️ Menu' : tab === 'reserve' ? '📅 Reserve Table' : 'ℹ️ Info'}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.mainLayout}>
        {activeTab === 'menu' && (
          <div className={styles.menuLayout}>
            {/* Left: Categories + Items */}
            <div className={styles.menuLeft}>
              {/* Order Type */}
              <div className={styles.orderTypeSection}>
                <h3 className={styles.sectionLabel}>Order Type</h3>
                <div className={styles.orderTypes}>
                  {(['delivery', 'dine-in', 'pickup'] as OrderType[]).map(type => (
                    <button
                      key={type}
                      className={`${styles.orderTypeBtn} ${orderType === type ? styles.activeOrderType : ''}`}
                      onClick={() => setOrderType(type)}
                    >
                      {type === 'delivery' ? '🚚' : type === 'dine-in' ? '🍴' : '🏃'}
                      {' '}{type.charAt(0).toUpperCase() + type.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Categories */}
              <div className={styles.categories}>
                {menuData.map(cat => (
                  <button
                    key={cat.category}
                    className={`${styles.catBtn} ${activeCategory === cat.category ? styles.activeCat : ''}`}
                    onClick={() => setActiveCategory(cat.category)}
                  >
                    <span>{cat.emoji}</span>
                    <span>{cat.category}</span>
                  </button>
                ))}
              </div>

              {/* Menu Items */}
              <div className={styles.menuItems}>
                <h2 className={styles.categoryTitle}>
                  {currentCategory?.emoji} {currentCategory?.category}
                </h2>
                {currentCategory?.items.map(item => (
                  <div key={item.id} className={styles.menuItem}>
                    <div className={styles.itemImage}>{item.image}</div>
                    <div className={styles.itemDetails}>
                      <h3 className={styles.itemName}>{item.name}</h3>
                      <p className={styles.itemDesc}>{item.description}</p>
                      <span className={styles.itemPrice}>PKR {item.price.toLocaleString()}</span>
                    </div>
                    <div className={styles.itemQtyControl}>
                      {getQuantity(item.id) > 0 ? (
                        <div className={styles.qtyControls}>
                          <button className={styles.qtyBtn} onClick={() => removeFromCart(item.id)}>−</button>
                          <span className={styles.qtyNum}>{getQuantity(item.id)}</span>
                          <button className={styles.qtyBtn} onClick={() => addToCart(item)}>+</button>
                        </div>
                      ) : (
                        <button className={styles.addBtn} onClick={() => addToCart(item)}>Add +</button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Cart */}
            <div className={styles.cartPanel}>
              <h3 className={styles.cartTitle}>🛒 Your Order</h3>
              {cart.length === 0 ? (
                <div className={styles.emptyCart}>
                  <span className={styles.emptyIcon}>🍽️</span>
                  <p>Your cart is empty</p>
                  <span>Add items to get started</span>
                </div>
              ) : (
                <>
                  <div className={styles.cartItems}>
                    {cart.map(item => (
                      <div key={item.id} className={styles.cartItem}>
                        <span className={styles.cartEmoji}>{item.image}</span>
                        <div className={styles.cartItemDetails}>
                          <span className={styles.cartItemName}>{item.name}</span>
                          <span className={styles.cartItemPrice}>PKR {(item.price * item.quantity).toLocaleString()}</span>
                        </div>
                        <div className={styles.cartQtyControls}>
                          <button className={styles.cartQtyBtn} onClick={() => removeFromCart(item.id)}>−</button>
                          <span className={styles.cartQtyNum}>{item.quantity}</span>
                          <button className={styles.cartQtyBtn} onClick={() => addToCart(item)}>+</button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className={styles.priceSummary}>
                    <div className={styles.priceRow}>
                      <span>Subtotal</span>
                      <span>PKR {subtotal.toLocaleString()}</span>
                    </div>
                    <div className={styles.priceRow}>
                      <span>VAT (16%)</span>
                      <span>PKR {vat.toLocaleString()}</span>
                    </div>
                    <div className={styles.priceRow}>
                      <span>Service Fee</span>
                      <span>PKR {serviceFee.toLocaleString()}</span>
                    </div>
                    <div className={`${styles.priceRow} ${styles.totalRow}`}>
                      <span>Total</span>
                      <span>PKR {total.toLocaleString()}</span>
                    </div>
                  </div>

                  <Link href={orderType === 'delivery' ? '/checkout/delivery' : '/checkout/dine-in'}>
                    <button className={styles.checkoutBtn}>
                      Confirm & Checkout →
                    </button>
                  </Link>
                </>
              )}
            </div>
          </div>
        )}

        {activeTab === 'reserve' && (
          <div className={styles.reserveTab}>
            <p className={styles.reserveText}>Make a reservation at Pizza Paradise</p>
            <Link href="/reservation">
              <button className={styles.reservePageBtn}>Go to Reservation Page →</button>
            </Link>
          </div>
        )}

        {activeTab === 'info' && (
          <div className={styles.infoTab}>
            <h3 className={styles.infoTitle}>Restaurant Information</h3>
            <div className={styles.infoGrid}>
              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>📍</span>
                <div>
                  <strong>Address</strong>
                  <p>Block 5, Clifton, Karachi, Pakistan</p>
                </div>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>🕐</span>
                <div>
                  <strong>Hours</strong>
                  <p>Mon–Sun: 11:00 AM – 11:00 PM</p>
                </div>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>📞</span>
                <div>
                  <strong>Phone</strong>
                  <p>+92 21 3456 7890</p>
                </div>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>💳</span>
                <div>
                  <strong>Payment</strong>
                  <p>Cash, Card, Online</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
