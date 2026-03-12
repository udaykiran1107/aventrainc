'use client';

import { useState } from 'react';

interface Job {
  title: string;
  location: string;
  type: string;
}

export default function JobItem({ job, onApply }: { job: Job; onApply: () => void }) {
  const [hover, setHover] = useState(false);
  const [buttonHover, setButtonHover] = useState(false);

  return (
    <div
      className="role-item fi"
      style={{
        background: 'var(--white)',
        border: '1px solid var(--border)',
        padding: '1.7rem 2rem',
        borderRadius: '4px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        flexWrap: 'wrap',
        transition: 'box-shadow 0.3s, border-color 0.3s',
        marginBottom: '1rem',
        cursor: 'pointer',
        boxShadow: hover ? '0 4px 24px rgba(15,31,61,0.1)' : 'none',
        borderColor: hover ? 'var(--gold)' : 'var(--border)',
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="role-info">
        <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1rem', fontWeight: 700, marginBottom: '0.25rem', color: 'var(--navy)' }}>
          {job.title}
        </h4>
        <p style={{ color: 'var(--muted)', fontSize: '0.84rem' }}>
          {job.location} · {job.type}
        </p>
      </div>
      <button
        className="btn-gold"
        style={{
          background: buttonHover ? 'var(--gold-light)' : 'var(--gold)',
          color: 'var(--white)',
          padding: '0.45rem 1.1rem',
          borderRadius: '3px',
          fontSize: '0.8rem',
          fontWeight: 600,
          cursor: 'pointer',
          whiteSpace: 'nowrap',
          transition: 'background 0.25s',
          border: 'none',
        }}
        onMouseEnter={() => setButtonHover(true)}
        onMouseLeave={() => setButtonHover(false)}
        onClick={onApply}
      >
        Apply Now →
      </button>
    </div>
  );
}
