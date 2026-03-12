import Link from 'next/link';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'About AventraInc Consulting',
  description: 'Learn about AventraInc Consulting, our mission, and the team behind successful ERP transformations.',
};

export default function About() {
  return (
    <main style={{ paddingTop: '4rem' }}>
      <div className="phero" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
        <div className="hero-pat" style={{ position: 'absolute', inset: 0 }}></div>
        <div style={{ position: 'relative' }}>
          <div className="lbl">
            <div className="ln"></div>
            <span>About Us</span>
          </div>
          <h1 className="white">
            We Make ERP Work <span className="gold">For Your Business</span>
          </h1>
          <p style={{ color: 'rgba(255, 255, 255, 0.62)', fontSize: '1rem', lineHeight: '1.8', marginBottom: '2rem' }}>
            AventraInc Consulting helps businesses implement and optimize ERP systems to improve efficiency, visibility, and profitability. We bridge the gap between ERP capability and real operational value.
          </p>
          <Link href="/contact" className="btn-gold">
            Start a Conversation →
          </Link>
        </div>
        <div style={{ background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(200, 150, 62, 0.2)', padding: '2.3rem', borderRadius: '4px', borderLeft: '3px solid var(--gold)', position: 'relative' }}>
          <div className="lbl" style={{ marginBottom: '0.8rem' }}>
            <div className="ln"></div>
            <span>Our Mission</span>
          </div>
          <p style={{ color: 'rgba(255, 255, 255, 0.6)', lineHeight: '1.9', fontSize: '0.96rem' }}>
            AventraInc Consulting Inc exists to make ERP implementations genuinely transformative — not just technically complete. We believe the gap between a functional ERP and a transformative one is execution quality, domain expertise, and relentless focus on adoption.
          </p>
          <br />
          <p style={{ color: 'rgba(255, 255, 255, 0.6)', lineHeight: '1.9', fontSize: '0.96rem' }}>
            Our solutions help organizations manage finance, HR, operations, and supply chain from a single integrated platform — giving leaders the visibility to make better decisions, faster.
          </p>
        </div>
      </div>

      {/* Why Choose */}
      <div className="sec sec-bg2">
        <div className="lbl">
          <div className="ln"></div>
          <span>Why Choose AventraInc</span>
        </div>
        <h2>What Sets Us Apart</h2>
        <p className="sub">Four differentiators that define every engagement — from initial assessment through go-live and beyond.</p>
        <div className="grid2">
          <div className="vcard fi">
            <img src="/images/icon-certified.jpg" alt="ERP Certified Consultants" style={{ height: '60px', marginBottom: '1rem', borderRadius: '4px' }} />
            <h3>ERP-Certified Consultants</h3>
            <p>Certified specialists across SAP, Oracle, NetSuite, and Dynamics with hands-on track records in enterprise deployments. We don't learn on your project.</p>
          </div>
          <div className="vcard fi">
            <img src="/images/icon-deployment.jpg" alt="Faster Deployment" style={{ height: '60px', marginBottom: '1rem', borderRadius: '4px' }} />
            <h3>Faster Deployment</h3>
            <p>Proven methodology and reusable accelerators dramatically reduce go-live timelines — so you see value months earlier than traditional consulting approaches.</p>
          </div>
          <div className="vcard fi">
            <img src="/images/icon-costs.jpg" alt="Lower Operational Costs" style={{ height: '60px', marginBottom: '1rem', borderRadius: '4px' }} />
            <h3>Lower Operational Costs</h3>
            <p>We consistently deliver measurable cost reductions through process consolidation, workflow automation, and elimination of manual workarounds that plague legacy systems.</p>
          </div>
          <div className="vcard fi">
            <img src="/images/icon-scalable.jpg" alt="Scalable Architecture" style={{ height: '60px', marginBottom: '1rem', borderRadius: '4px' }} />
            <h3>Scalable Architecture</h3>
            <p>Every implementation is designed to scale with your business — adding new modules, entities, or users without costly re-implementation projects down the line.</p>
          </div>
        </div>
      </div>

      {/* Team */}
      <div className="sec sec-white">
        <div className="lbl">
          <div className="ln"></div>
          <span>Our Team</span>
        </div>
        <h2>The People Behind Your ERP</h2>
        <p className="sub">A specialized bench of ERP professionals covering every phase of your project — from architecture to adoption and ongoing support.</p>
        <div className="grid4">
          <div className="team-card fi">
            <span className="team-ico">🏗️</span>
            <h3>ERP Architects</h3>
            <p>Design the system blueprint — integration patterns, data model, security, and scalability before configuration begins.</p>
          </div>
          <div className="team-card fi">
            <span className="team-ico">📋</span>
            <h3>Functional Consultants</h3>
            <p>Map your business processes to ERP capabilities and configure the system to match how you actually work.</p>
          </div>
          <div className="team-card fi">
            <span className="team-ico">💻</span>
            <h3>ERP Developers</h3>
            <p>Build custom extensions, integrations, reports, and workflows that fill the gap between standard ERP and your needs.</p>
          </div>
          <div className="team-card fi">
            <span className="team-ico">🛠️</span>
            <h3>Support Engineers</h3>
            <p>Dedicated helpdesk, monitoring, and ongoing enhancement support keeping your system at peak performance.</p>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
