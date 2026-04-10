'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import MenuPage from '@/components/MenuPage';

export default function Menu() {
  return (
    <main>
      <Navbar />
      <MenuPage />
    </main>
  );
}
