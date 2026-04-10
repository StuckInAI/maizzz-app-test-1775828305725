'use client';

import React, { useState } from 'react';

const restaurants = [
  { id: 1, name: 'Pizza Paradise', cuisine: 'Italian • Pizza', image: '🍕' },
  { id: 2, name: 'The Grand Spice', cuisine: 'Pakistani • Mughal', image: '🏛️' },
  { id: 3, name: 'Sushi Sakura', cuisine: 'Japanese • Asian', image: '🍱' },
  { id: 4, name: 'Burger Republic', cuisine: 'American • Fast Food', image: '🍔' },
  { id: 5, name: 'Cafe Arabica', cuisine: 'Cafe • Brunch', image: '☕' },
  { id: 6, name: 'Tandoor House', cuisine: 'Indian • BBQ', image: '🔥' },
];

export default function ReservationPage() {
  const [selectedRestaurant, setSelectedRestaurant] = useState<number | null>(null);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    guests: '2',
    date: '',
    time: '',
    occasion: '',
    requests: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRestaurant) {
      alert('Please select a restaurant first.');
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    const restaurant = restaurants.find((r) => r.id === selectedRestaurant);
    return (
      <div style={{ maxWidth: 600, margin: '60px auto', padding: '0 20px', textAlign: 'center' }}>
        <div style={{ fontSize: '4rem', marginBottom: 16 }}>✅</div>
        <h1 style={{ fontSize: '2rem', marginBottom: 12 }}>Reservation Confirmed!</h1>
        <p style={{ color: '#666', marginBottom: 8 }}>
          Your table at <strong>{restaurant?.name}</strong> has been reserved.
        </p>
        <p style={{ color: '#666', marginBottom: 24 }}>
          {form.date} at {form.time} for {form.guests} guests
        </p>
        <button
          onClick={() => { setSubmitted(false); setSelectedRestaurant(null); }}
          style={{
            padding: '12px 32px',
            background: 'linear-gradient(135deg, #e84a3e, #ff6b5e)',
            color: '#fff',
            border: 'none',
            borderRadius: 8,
            fontSize: '1rem',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Make Another Reservation
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 800, margin: '40px auto', padding: '0 20px' }}>
      <h1 style={{ fontSize: '1.8rem', marginBottom: 8 }}>📅 Reserve a Table</h1>
      <p style={{ color: '#666', marginBottom: 32 }}>Select a restaurant and fill in your details to reserve a table.</p>

      <h2 style={{ fontSize: '1.2rem', marginBottom: 16, fontWeight: 700 }}>Choose a Restaurant</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16, marginBottom: 40 }}>
        {restaurants.map((r) => (
          <div
            key={r.id}
            onClick={() => setSelectedRestaurant(r.id)}
            style={{
              padding: 16,
              borderRadius: 12,
              border: selectedRestaurant === r.id ? '2px solid #e84a3e' : '2px solid #eee',
              cursor: 'pointer',
              background: selectedRestaurant === r.id ? '#fff5f5' : '#fff',
              transition: 'all 0.2s',
            }}
          >
            <div style={{ fontSize: '2.5rem', marginBottom: 8 }}>{r.image}</div>
            <div style={{ fontWeight: 700, marginBottom: 4 }}>{r.name}</div>
            <div style={{ color: '#888', fontSize: '0.875rem' }}>{r.cuisine}</div>
          </div>
        ))}
      </div>

      <h2 style={{ fontSize: '1.2rem', marginBottom: 16, fontWeight: 700 }}>Your Details</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div>
            <label style={{ display: 'block', marginBottom: 4, fontWeight: 600 }}>Full Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              required
              style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1px solid #ddd', fontSize: '1rem', boxSizing: 'border-box' }}
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: 4, fontWeight: 600 }}>Phone</label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Phone number"
              required
              style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1px solid #ddd', fontSize: '1rem', boxSizing: 'border-box' }}
            />
          </div>
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: 4, fontWeight: 600 }}>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Your email address"
            style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1px solid #ddd', fontSize: '1rem', boxSizing: 'border-box' }}
          />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
          <div>
            <label style={{ display: 'block', marginBottom: 4, fontWeight: 600 }}>Guests</label>
            <select
              name="guests"
              value={form.guests}
              onChange={handleChange}
              style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1px solid #ddd', fontSize: '1rem' }}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                <option key={n} value={String(n)}>{n}</option>
              ))}
            </select>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: 4, fontWeight: 600 }}>Date</label>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
              style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1px solid #ddd', fontSize: '1rem', boxSizing: 'border-box' }}
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: 4, fontWeight: 600 }}>Time</label>
            <input
              type="time"
              name="time"
              value={form.time}
              onChange={handleChange}
              required
              style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1px solid #ddd', fontSize: '1rem', boxSizing: 'border-box' }}
            />
          </div>
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: 4, fontWeight: 600 }}>Occasion (optional)</label>
          <select
            name="occasion"
            value={form.occasion}
            onChange={handleChange}
            style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1px solid #ddd', fontSize: '1rem' }}
          >
            <option value="">None</option>
            <option value="birthday">Birthday</option>
            <option value="anniversary">Anniversary</option>
            <option value="business">Business Dinner</option>
            <option value="date">Date Night</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: 4, fontWeight: 600 }}>Special Requests</label>
          <textarea
            name="requests"
            value={form.requests}
            onChange={handleChange}
            placeholder="Dietary requirements, seating preferences, etc."
            rows={3}
            style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1px solid #ddd', fontSize: '1rem', resize: 'vertical', boxSizing: 'border-box' }}
          />
        </div>
        <button
          type="submit"
          style={{
            padding: '14px',
            background: 'linear-gradient(135deg, #e84a3e, #ff6b5e)',
            color: '#fff',
            border: 'none',
            borderRadius: 8,
            fontSize: '1rem',
            fontWeight: 700,
            cursor: 'pointer',
            marginTop: 8,
          }}
        >
          Reserve Table →
        </button>
      </form>
    </div>
  );
}
