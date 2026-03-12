'use client';

import { useState } from 'react';

interface Perk {
  image: string;
  title: string;
  desc: string;
}

export default function PerkCard({ perk }: { perk: Perk }) {
  const [hover, setHover] = useState(false);

  return (
    <div
      className="perk-card fi"
      style={{
        background: 'var(--white)',
        border: '1px solid var(--border)',
        padding: '1.5rem',
        borderRadius: '4px',
        transition: 'box-shadow 0.3s',
        cursor: 'pointer',
        boxShadow: hover ? '0 4px 20px rgba(15,31,61,0.08)' : 'none',
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <img src={perk.image} alt={perk.title} style={{ height: '50px', width: '50px', borderRadius: '4px', marginBottom: '0.9rem', objectFit: 'cover' }} />
      <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.5rem' }}>{perk.title}</h3>
      <p style={{ color: 'var(--muted)', fontSize: '0.85rem', lineHeight: '1.6' }}>{perk.desc}</p>
    </div>
  );
}
