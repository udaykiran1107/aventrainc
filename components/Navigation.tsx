'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const links = [
    { href: '/', label: 'Home' },
    { href: '/solutions', label: 'Solutions' },
    { href: '/cases', label: 'Case Studies' },
    { href: '/industries', label: 'Industries' },
    { href: '/about', label: 'About' },
    { href: '/leadership', label: 'Leadership' },
    { href: '/careers', label: 'Careers' },
    { href: '/insights', label: 'Insights' },
    { href: '/contact', label: 'Contact' },
  ];

  const toggleNav = () => setIsOpen(!isOpen);

  return (
    <nav>
      <Link href="/" className="logo">
        AventraInc<span>.</span>
      </Link>
      <ul className={`nav-links ${isOpen ? 'open' : ''}`} id="navlinks">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className={pathname === link.href ? 'active' : ''}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/contact" className="nav-cta">
        Book a Demo
      </Link>
      <div className="hamburger" onClick={toggleNav}>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  );
}
