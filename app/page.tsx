import Link from 'next/link';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'AventraInc Consulting – Modern ERP Solutions',
  description: 'ERP consulting and product company helping enterprises modernize and optimize operations through advanced ERP systems globally.',
};

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <div className="hero">
        <div className="hero-pat"></div>
        <div className="hero-left">
          <div className="eyebrow">
            <div className="eyebrow-ln"></div>
            <span className="eyebrow-tx">ERP Consulting & Products</span>
          </div>
          <h1 className="white">
            Modern ERP Solutions to <span className="gold">Power Enterprise Operations</span>
          </h1>
          <p className="hero-sub">
            AventraInc Consulting provides comprehensive ERP services including implementation, customization, and managed support. We also offer our own cloud-native ERP platform built for modern businesses.
          </p>
          <div className="hero-btns">
            <Link href="/contact" className="btn-gold">
              Schedule Consultation →
            </Link>
            <Link href="/solutions" className="btn-outline-w">
              Explore Services
            </Link>
          </div>
        </div>
        <div className="hero-right">
          <div className="stats-box">
            <h4>Proven Business Impact</h4>
            <div className="stat-row">
              <div className="stat-big">
                <span>35</span>%
              </div>
              <div className="stat-desc">Manufacturing efficiency improvement through ERP modernization and automation</div>
            </div>
            <div className="stat-row">
              <div className="stat-big">
                <span>$2</span>M
              </div>
              <div className="stat-desc">Annual operational cost reduction delivered for an enterprise manufacturing client</div>
            </div>
            <div className="stat-row">
              <div className="stat-big">4</div>
              <div className="stat-desc">Flexible engagement models designed to match your organization's goals</div>
            </div>
            <div className="stat-row">
              <div className="stat-big">
                <span>4</span>+
              </div>
              <div className="stat-desc">Major ERP platforms: SAP, Oracle, NetSuite, Microsoft Dynamics</div>
            </div>
          </div>
        </div>
      </div>

      {/* Value Props */}
      <div className="sec sec-bg2">
        <div className="lbl">
          <div className="ln"></div>
          <span>What We Deliver</span>
        </div>
        <h2>Complete ERP Services for the Modern Enterprise</h2>
        <p className="sub">From initial strategy and platform selection to go-live and ongoing support — AventraInc owns the entire ERP journey.</p>
        <div className="grid3">
          <div className="vcard fi">
            <span className="vcard-num">01</span>
            <h3>ERP Implementation</h3>
            <p>Expert deployment of SAP, Oracle, NetSuite, and Microsoft Dynamics — configured precisely for your operational requirements and industry needs.</p>
          </div>
          <div className="vcard fi">
            <span className="vcard-num">02</span>
            <h3>Our ERP Platform</h3>
            <p>AventraInc's own cloud-native ERP platform — built for modern businesses that need flexibility, speed, and enterprise-grade reliability without the legacy overhead.</p>
          </div>
          <div className="vcard fi">
            <span className="vcard-num">03</span>
            <h3>ERP Support & Growth</h3>
            <p>Ongoing enhancements, managed services, and advisory support to ensure your ERP evolves with your business and consistently delivers ROI.</p>
          </div>
        </div>
      </div>

      {/* Case Teaser */}
      <div className="sec sec-white">
        <div className="lbl">
          <div className="ln"></div>
          <span>Proven Results</span>
        </div>
        <h2>Real ERP Deployments. Measurable Outcomes.</h2>
        <p className="sub">
          We don't sell presentations — we deliver implementations. Here's what AventraInc has built in real enterprise environments.
        </p>
        <div className="fi">
          <Link href="/cases">
            <div className="ct-item">
              <div className="ct-stat">35%</div>
              <div>
                <div className="ct-title">Manufacturing ERP Implementation</div>
                <div className="ct-desc">Operational efficiency improvement — automated scheduling and real-time reporting</div>
              </div>
              <span className="ct-arrow">→</span>
            </div>
            <div className="ct-item">
              <div className="ct-stat">$2M</div>
              <div>
                <div className="ct-title">ERP Modernization & Cost Reduction</div>
                <div className="ct-desc">Annual savings — process consolidation, automation, legacy elimination</div>
              </div>
              <span className="ct-arrow">→</span>
            </div>
            <div className="ct-item">
              <div className="ct-stat">60%</div>
              <div>
                <div className="ct-title">Logistics ERP Transformation</div>
                <div className="ct-desc">Reduction in manual processing time — warehouse and supply chain automation</div>
              </div>
              <span className="ct-arrow">→</span>
            </div>
          </Link>
        </div>
        <div style={{ marginTop: '2rem' }}>
          <Link href="/cases" className="btn-navy">
            View All Case Studies →
          </Link>
        </div>
      </div>

      {/* CTA Band */}
      <div className="cta-band">
        <h2>Ready to Transform Your Operations?</h2>
        <p>Whether you're selecting your first ERP or modernizing a legacy system — start with a conversation. Our team responds within one business day.</p>
        <div className="cta-btns">
          <Link href="/contact" className="btn-gold">
            Book a Consultation →
          </Link>
          <Link href="/solutions" className="btn-outline-w">
            Explore Engagement Models
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  );
}
