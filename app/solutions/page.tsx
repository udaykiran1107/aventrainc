import Link from 'next/link';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Solutions – AventraInc Consulting',
  description: 'Complete ERP solutions including implementation, customization, managed services, and advisory for your enterprise.',
};

export default function Solutions() {
  return (
    <main style={{ paddingTop: '4rem' }}>
      <div className="phero">
        <div className="hero-pat"></div>
        <div className="phero-inner">
          <div className="lbl">
            <div className="ln"></div>
            <span>Solutions</span>
          </div>
          <h1 className="white">
            Complete ERP Solutions to <span className="gold">Run Your Entire Business</span>
          </h1>
          <p style={{ color: 'rgba(255, 255, 255, 0.62)', fontSize: '1rem', maxWidth: '560px', marginBottom: '2.3rem', lineHeight: '1.8' }}>
            Our enterprise-grade ERP services integrate seamlessly with your existing environment — designed around speed, compliance, and measurable ROI from the first day of implementation.
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn-gold">
              Book a Strategy Call →
            </Link>
            <Link href="/cases" className="btn-outline-w">
              View Case Studies
            </Link>
          </div>
        </div>
      </div>

      {/* Services */}
      <div className="sec sec-white">
        <div className="lbl">
          <div className="ln"></div>
          <span>Key Offerings</span>
        </div>
        <h2>What We Build For You</h2>
        <p className="sub">Four core ERP capabilities that cover every phase of your digital operations transformation.</p>
        <div className="svc-grid">
          <div className="svc fi">
            <span className="svc-n">01</span>
            <h3>ERP Implementation</h3>
            <p>Expert deployment of SAP, Oracle, NetSuite, and Microsoft Dynamics — configured precisely for your operations. We manage the full project lifecycle from scoping and data migration to go-live and hypercare.</p>
          </div>
          <div className="svc fi">
            <span className="svc-n">02</span>
            <h3>AventraInc ERP Platform</h3>
            <p>Our cloud-native ERP platform built for modern businesses. Modular, scalable, and faster to deploy than legacy systems — with purpose-built modules for finance, HR, supply chain, and operations.</p>
          </div>
          <div className="svc fi">
            <span className="svc-n">03</span>
            <h3>ERP Customization</h3>
            <p>Tailor your ERP with custom workflows, reporting dashboards, and third-party integrations that match your unique business processes — without compromising upgrade paths or system integrity.</p>
          </div>
          <div className="svc fi">
            <span className="svc-n">04</span>
            <h3>ERP Support & Maintenance</h3>
            <p>Ongoing enhancements, scheduled upgrades, performance monitoring, and dedicated helpdesk support to keep your systems running at peak efficiency long after go-live.</p>
          </div>
        </div>
      </div>

      {/* Engagement Models */}
      <div className="sec sec-bg2">
        <div className="lbl">
          <div className="ln"></div>
          <span>How We Work</span>
        </div>
        <h2>Engagement Models</h2>
        <p className="sub">Flexible structures designed to fit your organization's size, timeline, and operational goals.</p>
        <div className="grid4">
          <div className="eng-panel fi">
            <span className="gold-num">I</span>
            <h3>ERP Implementation</h3>
            <p>Full-cycle project delivery from business process analysis and platform selection through data migration, configuration, training, and go-live support.</p>
          </div>
          <div className="eng-panel fi">
            <span className="gold-num">II</span>
            <h3>ERP Managed Services</h3>
            <p>Ongoing system management, scheduled updates, user support, and continuous improvement — so your team can focus on the business, not the system.</p>
          </div>
          <div className="eng-panel fi">
            <span className="gold-num">III</span>
            <h3>ERP Advisory</h3>
            <p>Strategic guidance on platform selection, total cost of ownership, implementation roadmap, and ERP optimization — before you commit to a project.</p>
          </div>
          <div className="eng-panel fi">
            <span className="gold-num">IV</span>
            <h3>ERP Product Licensing</h3>
            <p>License AventraInc's proprietary cloud ERP platform for your organization with full implementation support, training, and ongoing product updates.</p>
          </div>
        </div>
        <div style={{ marginTop: '2.2rem' }}>
          <Link href="/contact" className="btn-navy">
            Book a Strategy Call →
          </Link>
        </div>
      </div>

      {/* Why Aventra */}
      <div className="sec sec-navy">
        <div className="lbl">
          <div className="ln"></div>
          <span>Why AventraInc</span>
        </div>
        <h2 style={{ color: 'var(--white)' }}>Why Clients Choose Us</h2>
        <p className="sub" style={{ color: 'rgba(255, 255, 255, 0.5)' }}>
          Four commitments that define every ERP engagement we take on — from selection to steady state.
        </p>
        <div className="grid2">
          <div className="why-point fi">
            <span className="wp-ico">✅</span>
            <div>
              <h3>ERP-Certified Consultants</h3>
              <p>Certified specialists across SAP, Oracle, NetSuite, and Dynamics with hands-on experience in enterprise deployments across industries.</p>
            </div>
          </div>
          <div className="why-point fi">
            <span className="wp-ico">⚡</span>
            <div>
              <h3>Faster Deployment</h3>
              <p>Proven methodology and reusable accelerators dramatically reduce go-live timelines compared to traditional consulting approaches.</p>
            </div>
          </div>
          <div className="why-point fi">
            <span className="wp-ico">💰</span>
            <div>
              <h3>Lower Operational Costs</h3>
              <p>We consistently deliver measurable cost reductions through process consolidation, automation, and elimination of manual workarounds.</p>
            </div>
          </div>
          <div className="why-point fi">
            <span className="wp-ico">📈</span>
            <div>
              <h3>Scalable Solutions</h3>
              <p>Architecture designed to grow with your business — so you never face a costly re-implementation just because you've grown or added new business units.</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
