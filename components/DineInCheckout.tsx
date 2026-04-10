'use client';

import React, { useState } from 'react';

export default function DineInCheckout() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    guests: '2',
    date: '',
    time: '',
    tablePreference: 'any',
    specialRequests: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Dine-in booking confirmed!');
  };

  return (
    <div style={{ maxWidth: 600, margin: '40px auto', padding: '0 20px' }}>
      <h1 style={{ fontSize: '1.8rem', marginBottom: '24px' }}>🍽️ Dine-In Checkout</h1>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: 4, fontWeight: 600 }}>Full Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
            style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1px solid #ddd', fontSize: '1rem' }}
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: 4, fontWeight: 600 }}>Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Enter your phone number"
            required
            style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1px solid #ddd', fontSize: '1rem' }}
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: 4, fontWeight: 600 }}>Number of Guests</label>
          <select
            name="guests"
            value={form.guests}
            onChange={handleChange}
            style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1px solid #ddd', fontSize: '1rem' }}
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={String(n)}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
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
            style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1px solid #ddd', fontSize: '1rem' }}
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
            style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1px solid #ddd', fontSize: '1rem' }}
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: 4, fontWeight: 600 }}>Table Preference</label>
          <select
            name="tablePreference"
            value={form.tablePreference}
            onChange={handleChange}
            style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1px solid #ddd', fontSize: '1rem' }}
          >
            <option value="any">No Preference</option>
            <option value="indoor">Indoor</option>
            <option value="outdoor">Outdoor</option>
            <option value="window">Window Seat</option>
            <option value="private">Private Room</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: 4, fontWeight: 600 }}>Special Requests</label>
          <textarea
            name="specialRequests"
            value={form.specialRequests}
            onChange={handleChange}
            placeholder="Any special requests or dietary requirements?"
            rows={3}
            style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1px solid #ddd', fontSize: '1rem', resize: 'vertical' }}
          />
        </div>
        <button
          type="submit"
          style={{
            padding: '14px',
            background: 'linear-gradient(135deg, #059669, #34d399)',
            color: '#fff',
            border: 'none',
            borderRadius: 8,
            fontSize: '1rem',
            fontWeight: 700,
            cursor: 'pointer',
            marginTop: 8,
          }}
        >
          Confirm Booking →
        </button>
      </form>
    </div>
  );
}
