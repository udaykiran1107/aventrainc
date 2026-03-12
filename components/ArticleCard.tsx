'use client';

import { useState } from 'react';

interface Article {
  image: string;
  title: string;
  date: string;
  excerpt: string;
  category: string;
}

export default function ArticleCard({ article }: { article: Article }) {
  const [cardHover, setCardHover] = useState(false);
  const [buttonHover, setButtonHover] = useState(false);

  return (
    <div
      className="blog-card fi"
      style={{
        background: 'var(--white)',
        border: '1px solid var(--border)',
        borderRadius: '6px',
        overflow: 'hidden',
        transition: 'box-shadow 0.3s, transform 0.3s',
        cursor: 'pointer',
        boxShadow: cardHover ? '0 12px 40px rgba(15,31,61,0.1)' : 'none',
        transform: cardHover ? 'translateY(-4px)' : 'none',
      }}
      onMouseEnter={() => setCardHover(true)}
      onMouseLeave={() => setCardHover(false)}
    >
      <div
        className="blog-thumb"
        style={{
          height: '185px',
          background: `url(${article.image}) center/cover`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '2.8rem',
          borderBottom: '1px solid var(--border)',
          position: 'relative',
        }}
      >
        <div
          className="blog-cat"
          style={{
            position: 'absolute',
            top: '1rem',
            left: '1rem',
            background: 'var(--gold)',
            color: 'var(--white)',
            padding: '0.22rem 0.65rem',
            borderRadius: '3px',
            fontFamily: "'Playfair Display', serif",
            fontSize: '0.68rem',
            fontWeight: 700,
          }}
        >
          {article.category}
        </div>
      </div>
      <div className="blog-body" style={{ padding: '1.8rem' }}>
        <div className="blog-meta" style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: '0.7rem', letterSpacing: '0.03em' }}>
          {article.date}
        </div>
        <h3 style={{ fontSize: '1rem', marginBottom: '0.6rem', lineHeight: '1.4' }}>{article.title}</h3>
        <p style={{ color: 'var(--muted)', fontSize: '0.86rem', lineHeight: '1.7', marginBottom: '1.1rem' }}>
          {article.excerpt}
        </p>
        <button
          className="blog-read"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '0.82rem',
            fontWeight: 700,
            color: 'var(--gold)',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: buttonHover ? '0.6rem' : '0.35rem',
            transition: 'gap 0.2s',
            padding: 0,
          }}
          onMouseEnter={() => setButtonHover(true)}
          onMouseLeave={() => setButtonHover(false)}
        >
          Read More →
        </button>
      </div>
    </div>
  );
}
