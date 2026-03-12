import Link from 'next/link';

export default function Footer() {
  return (
    <footer>
      <div className="foot-top">
        <div className="foot-brand">
          <Link href="/" className="logo">
            AventraInc<span style={{ color: 'var(--gold)' }}>.</span>
          </Link>
          <p>ERP consulting and product company helping enterprises modernize and optimize operations through advanced ERP systems globally.</p>
        </div>
        <div className="foot-col">
          <h4>Company</h4>
          <ul>
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/leadership">Leadership</Link>
            </li>
            <li>
              <Link href="/careers">Careers</Link>
            </li>
            <li>
              <Link href="/insights">Insights</Link>
            </li>
          </ul>
        </div>
        <div className="foot-col">
          <h4>Services</h4>
          <ul>
            <li>
              <Link href="/solutions">ERP Implementation</Link>
            </li>
            <li>
              <Link href="/solutions">ERP Product</Link>
            </li>
            <li>
              <Link href="/solutions">ERP Managed Services</Link>
            </li>
            <li>
              <Link href="/solutions">ERP Advisory</Link>
            </li>
          </ul>
        </div>
        <div className="foot-col">
          <h4>Contact</h4>
          <ul>
            <li>Hyderabad, India</li>
            <li>
              <a href="mailto:info@aventraconsulting.com">info@aventraconsulting.com</a>
            </li>
            <li>
              <a href="tel:+91XXXXXXXXXX">+91-XXX-XXX-XXXX</a>
            </li>
            <li>
              <Link href="/contact">Get in Touch</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="foot-bot">
        <p>© 2025 AventraInc Consulting Inc. All rights reserved.</p>
        <div className="foot-legal">
          <a>Privacy Policy</a>
          <a>Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
