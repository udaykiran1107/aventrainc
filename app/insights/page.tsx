'use client';

import Link from 'next/link';
import Footer from '@/components/Footer';
import ArticleCard from '@/components/ArticleCard';
import { useState } from 'react';

const articles = [
  {
    image: '/images/blog-implementation.jpg',
    title: '5 Reasons Your ERP Implementation Might Fail',
    date: 'Mar 2025',
    excerpt: 'Learn the most common pitfalls in ERP projects and how to avoid them from the start.',
    category: 'Implementation',
  },
  {
    image: '/images/blog-strategy.jpg',
    title: 'The Real Cost of Legacy ERP Systems',
    date: 'Feb 2025',
    excerpt: 'Beyond the sticker price: understanding the hidden costs of outdated enterprise software.',
    category: 'Strategy',
  },
  {
    image: '/images/blog-technology.jpg',
    title: 'Cloud ERP vs. On-Premise: Making the Right Choice',
    date: 'Jan 2025',
    excerpt: 'A practical comparison to help you decide which deployment model suits your business.',
    category: 'Technology',
  },
  {
    image: '/images/blog-analysis.jpg',
    title: 'ERP ROI Benchmarks Across Industries',
    date: 'Dec 2024',
    excerpt: 'Real data on what successful ERP implementations deliver in manufacturing, logistics, and healthcare.',
    category: 'Analysis',
  },
  {
    image: '/images/blog-practices.jpg',
    title: 'Change Management: The Missing Piece in ERP Projects',
    date: 'Nov 2024',
    excerpt: 'Why user adoption and organizational change are as critical as technology selection.',
    category: 'Best Practices',
  },
  {
    image: '/images/blog-global.jpg',
    title: 'Global ERP Implementations: Key Considerations',
    date: 'Oct 2024',
    excerpt: 'Multi-country rollouts, localization, and managing complexity across regions.',
    category: 'Global',
  },
];

export default function Insights() {
  return (
    <main style={{ paddingTop: '4rem' }}>
      <div className="phero">
        <div className="hero-pat"></div>
        <div className="phero-inner">
          <div className="lbl">
            <div className="ln"></div>
            <span>Insights</span>
          </div>
          <h1 className="white">
            ERP Insights & <span className="gold">Best Practices</span>
          </h1>
          <p style={{ color: 'rgba(255, 255, 255, 0.62)', fontSize: '1rem', maxWidth: '560px', lineHeight: '1.8' }}>
            Articles, guides, and insights from our ERP practitioners on everything from implementation strategy to post-go-live optimization.
          </p>
        </div>
      </div>

      <div className="sec sec-white">
        <div className="lbl">
          <div className="ln"></div>
          <span>Latest Articles</span>
        </div>
        <h2>Learn from Our Experience</h2>
        <p className="sub">Practical guidance and insights from our team of ERP specialists who've delivered transformations across industries.</p>

        <div className="grid2">
          {articles.map((article, idx) => (
            <ArticleCard key={idx} article={article} />
          ))}
        </div>
      </div>

      {/* Newsletter */}
      <div className="sec sec-bg">
        <div
          className="nl-box"
          style={{
            background: 'var(--navy)',
            borderRadius: '6px',
            padding: '3.2rem',
            textAlign: 'center',
            marginTop: '3rem',
          }}
        >
          <h3 style={{ fontSize: '1.5rem', color: 'var(--white)', marginBottom: '0.7rem' }}>Stay Updated</h3>
          <p style={{ color: 'rgba(255, 255, 255, 0.55)', marginBottom: '1.8rem' }}>Get the latest ERP insights and best practices delivered to your inbox.</p>
          <div
            className="nl-form"
            style={{
              display: 'flex',
              gap: '1rem',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            <input
              type="email"
              placeholder="Enter your email"
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(200, 150, 62, 0.25)',
                color: 'var(--white)',
                padding: '0.82rem 1.3rem',
                borderRadius: '3px',
                fontFamily: "'IBM Plex Sans', sans-serif",
                fontSize: '0.93rem',
                outline: 'none',
                width: '300px',
                transition: 'border-color 0.25s',
                boxSizing: 'border-box',
              }}
            />
            <button
              className="btn-gold"
              style={{
                background: 'var(--gold)',
                color: 'var(--white)',
                padding: '0.85rem 1.9rem',
                borderRadius: '3px',
                fontWeight: 600,
                fontSize: '0.9rem',
                border: 'none',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                transition: 'background 0.25s',
              }}
            >
              Subscribe →
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
