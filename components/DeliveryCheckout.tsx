'use client';

import React, { useState } from 'react';

export default function DeliveryCheckout() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    instructions: '',
    paymentMethod: 'cash',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Order placed successfully!');
  };

  return (
    <div style={{ maxWidth: 600, margin: '40px auto', padding: '0 20px' }}>
      <h1 style={{ fontSize: '1.8rem', marginBottom: '24px' }}>🚚 Delivery Checkout</h1>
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
          <label style={{ display: 'block', marginBottom: 4, fontWeight: 600 }}>Delivery Address</label>
          <input
            type="text"
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Enter your delivery address"
            required
            style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1px solid #ddd', fontSize: '1rem' }}
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: 4, fontWeight: 600 }}>City</label>
          <input
            type="text"
            name="city"
            value={form.city}
            onChange={handleChange}
            placeholder="Enter your city"
            required
            style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1px solid #ddd', fontSize: '1rem' }}
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: 4, fontWeight: 600 }}>Special Instructions</label>
          <textarea
            name="instructions"
            value={form.instructions}
            onChange={handleChange}
            placeholder="Any special delivery instructions?"
            rows={3}
            style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1px solid #ddd', fontSize: '1rem', resize: 'vertical' }}
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: 4, fontWeight: 600 }}>Payment Method</label>
          <select
            name="paymentMethod"
            value={form.paymentMethod}
            onChange={handleChange}
            style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1px solid #ddd', fontSize: '1rem' }}
          >
            <option value="cash">Cash on Delivery</option>
            <option value="card">Credit / Debit Card</option>
            <option value="online">Online Payment</option>
          </select>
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
          Place Order →
        </button>
      </form>
    </div>
  );
}
