'use client';

import Link from 'next/link';
import Footer from '@/components/Footer';
import PerkCard from '@/components/PerkCard';
import JobItem from '@/components/JobItem';
import { useState } from 'react';

export default function Careers() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState('');

  const perks = [
    { image: '/images/icon-salary.jpg', title: 'Competitive Salary', desc: 'Market-leading compensation packages' },
    { image: '/images/icon-health.jpg', title: 'Health Benefits', desc: 'Comprehensive medical, dental, vision coverage' },
    { image: '/images/icon-learning.jpg', title: 'Learning & Growth', desc: 'Annual training budget and certification support' },
    { image: '/images/icon-balance.jpg', title: 'Flexible Time Off', desc: 'Generous vacation and wellness days' },
    { image: '/images/icon-remote.jpg', title: 'Remote Work', desc: 'Flexible work arrangements from day one' },
    { image: '/images/icon-growth.jpg', title: 'Career Path', desc: 'Clear progression and mentorship opportunities' },
  ];

  const openings = [
    { title: 'ERP Architect', location: 'Hyderabad, India', type: 'Full-time' },
    { title: 'SAP Functional Consultant', location: 'Hyderabad, India', type: 'Full-time' },
    { title: 'Oracle Functional Consultant', location: 'Hyderabad, India', type: 'Full-time' },
    { title: 'NetSuite Consultant', location: 'Hyderabad, India', type: 'Full-time' },
    { title: 'ERP Developer', location: 'Hyderabad, India', type: 'Full-time' },
    { title: 'Implementation Project Manager', location: 'Hyderabad, India', type: 'Full-time' },
  ];

  return (
    <main style={{ paddingTop: '4rem' }}>
      {/* Apply Modal */}
      <div className={`modal-ov ${modalOpen ? 'open' : ''}`}>
        <div className="modal-box">
          <button className="modal-close" onClick={() => setModalOpen(false)}>
            ✕
          </button>
          <h3>Apply to AventraInc</h3>
          <p>We'd love to hear from you. Fill in the details below and we'll be in touch within 2 business days.</p>
          <div className="mform">
            <input type="text" placeholder="Full Name *" />
            <input type="email" placeholder="Email Address *" />
            <input type="text" placeholder="LinkedIn Profile URL" />
            <select>
              <option value="">Select Role *</option>
              <option>ERP Architect</option>
              <option>SAP Functional Consultant</option>
              <option>Oracle Functional Consultant</option>
              <option>NetSuite Consultant</option>
              <option>ERP Developer</option>
              <option>Implementation Project Manager</option>
              <option>ERP Support Engineer</option>
              <option>Business Development Manager</option>
            </select>
            <textarea placeholder="Why do you want to join AventraInc?"></textarea>
            <button className="btn-navy" style={{ width: '100%', justifyContent: 'center' }} onClick={() => setModalOpen(false)}>
              Submit Application →
            </button>
          </div>
        </div>
      </div>

      <div className="phero" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center', position: 'relative' }}>
        <div className="hero-pat" style={{ position: 'absolute', inset: 0 }}></div>
        <div style={{ position: 'relative' }}>
          <div className="lbl">
            <div className="ln"></div>
            <span>Careers</span>
          </div>
          <h1 className="white">
            Build Modern ERP for <span className="gold">Global Organizations</span>
          </h1>
          <p style={{ color: 'rgba(255, 255, 255, 0.62)', fontSize: '1rem', lineHeight: '1.8', marginBottom: '2.2rem', maxWidth: '460px' }}>
            At AventraInc, we're building the next generation of ERP consulting and products. If you're passionate about enterprise software and want to make an impact on real businesses, let's talk.
          </p>
          <Link href="/" onClick={() => setModalOpen(true)} className="btn-gold">
            View Open Roles →
          </Link>
        </div>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h3 style={{ color: 'var(--white)', marginBottom: '1.5rem' }}>Why Join AventraInc</h3>
          <ul style={{ listStyle: 'none', color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.95rem', lineHeight: '1.8' }}>
            <li style={{ marginBottom: '0.9rem' }}>✓ Work on large-scale ERP transformations from day one</li>
            <li style={{ marginBottom: '0.9rem' }}>✓ Learn from experienced ERP practitioners and architects</li>
            <li style={{ marginBottom: '0.9rem' }}>✓ Career growth through hands-on client engagements</li>
            <li style={{ marginBottom: '0.9rem' }}>✓ Certification support for SAP, Oracle, NetSuite, and more</li>
          </ul>
        </div>
      </div>

      {/* Perks */}
      <div className="sec sec-white">
        <div className="lbl">
          <div className="ln"></div>
          <span>Why AventraInc</span>
        </div>
        <h2>What You'll Get</h2>
        <p className="sub">We invest in our team because great talent builds great ERP solutions.</p>
        <div className="grid3">
          {perks.map((perk, idx) => (
            <PerkCard key={idx} perk={perk} />
          ))}
        </div>
      </div>

      {/* Open Roles */}
      <div className="sec sec-bg2">
        <div className="lbl">
          <div className="ln"></div>
          <span>Opportunities</span>
        </div>
        <h2>Open Positions</h2>
        <p className="sub">We're hiring talented ERP professionals across multiple specializations. Apply to any role that excites you.</p>
        <div style={{ marginTop: '2rem' }}>
          {openings.map((job, idx) => (
            <JobItem key={idx} job={job} onApply={() => setModalOpen(true)} />
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}
