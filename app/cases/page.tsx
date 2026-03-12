import Link from 'next/link';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Case Studies – AventraInc Consulting',
  description: 'Real ERP deployments with measurable outcomes across manufacturing, logistics, and enterprise sectors.',
};

export default function Cases() {
  return (
    <main style={{ paddingTop: '4rem' }}>
      <div className="phero">
        <div className="hero-pat"></div>
        <div className="phero-inner">
          <div className="lbl">
            <div className="ln"></div>
            <span>Case Studies</span>
          </div>
          <h1 className="white">
            Results That <span className="gold">Speak for Themselves</span>
          </h1>
          <p style={{ color: 'rgba(255, 255, 255, 0.62)', fontSize: '1rem', maxWidth: '560px', lineHeight: '1.8' }}>
            Measurable impact delivered for manufacturers, distributors, logistics companies, and global enterprises. Real projects, real outcomes.
          </p>
        </div>
      </div>

      <div className="sec sec-navy">
        <div className="lbl">
          <div className="ln"></div>
          <span>Our Work</span>
        </div>
        <h2 style={{ color: 'var(--white)' }}>Enterprise ERP in Action</h2>

        {/* Case 1 */}
        <div className="case-full fi">
          <div className="case-head">
            <div className="case-big-n">35%</div>
            <div>
              <h3>Manufacturing ERP Implementation</h3>
              <p>Operational efficiency improvement · Mid-Market Manufacturing · SAP S/4HANA</p>
            </div>
          </div>
          <div className="case-body">
            <div className="case-sec">
              <span className="case-lbl">The Challenge</span>
              <p>
                A mid-market manufacturing firm was operating on a 15-year-old ERP system that couldn't integrate with new production lines, required extensive manual data entry, and produced reports 48 hours after close of shift — too late to act on.
              </p>
            </div>
            <div className="case-sec">
              <span className="case-lbl">Our Solution</span>
              <p>
                We implemented SAP S/4HANA with a custom manufacturing execution module — integrating shop floor sensors, automated scheduling, inventory optimization, and real-time operational dashboards for plant managers and C-suite.
              </p>
            </div>
            <div className="case-sec">
              <span className="case-lbl">Results</span>
              <ul className="res-list">
                <li>35% operational efficiency improvement</li>
                <li>Real-time production visibility across all lines</li>
                <li>Inventory carrying costs reduced by 22%</li>
                <li>Reporting lag eliminated — live dashboards</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Case 2 */}
        <div className="case-full fi">
          <div className="case-head">
            <div className="case-big-n">$2M</div>
            <div>
              <h3>ERP Modernization & Cost Reduction</h3>
              <p>Annual savings · Large Enterprise · Oracle Cloud ERP</p>
            </div>
          </div>
          <div className="case-body">
            <div className="case-sec">
              <span className="case-lbl">The Challenge</span>
              <p>
                A large enterprise was running three disconnected ERP systems across divisions — SAP, a legacy Oracle system, and a custom-built platform — resulting in duplicated data, reconciliation errors, and $3M+ in annual IT overhead.
              </p>
            </div>
            <div className="case-sec">
              <span className="case-lbl">Our Solution</span>
              <p>
                We led a complete ERP consolidation onto Oracle Cloud ERP — migrating all three systems, decommissioning legacy infrastructure, and implementing unified finance, HR, and supply chain modules with a single source of truth.
              </p>
            </div>
            <div className="case-sec">
              <span className="case-lbl">Results</span>
              <ul className="res-list">
                <li>$2M annual operational cost reduction</li>
                <li>3 systems consolidated into 1 platform</li>
                <li>Month-end close time cut from 12 to 4 days</li>
                <li>IT headcount redeployed to strategic work</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Case 3 */}
        <div className="case-full fi">
          <div className="case-head">
            <div className="case-big-n">60%</div>
            <div>
              <h3>Logistics ERP Transformation</h3>
              <p>Reduction in manual processing time · Regional Logistics Company · NetSuite + Custom WMS</p>
            </div>
          </div>
          <div className="case-body">
            <div className="case-sec">
              <span className="case-lbl">The Challenge</span>
              <p>
                A regional logistics company was processing warehouse receipts, shipment orders, and billing through spreadsheets and a disconnected accounting system. Errors were frequent, and scaling was impossible without proportional headcount growth.
              </p>
            </div>
            <div className="case-sec">
              <span className="case-lbl">Our Solution</span>
              <p>
                We implemented NetSuite with a custom warehouse management module and carrier integration layer — automating receipt, pick-pack-ship, billing, and reconciliation workflows end-to-end across all warehouse locations.
              </p>
            </div>
            <div className="case-sec">
              <span className="case-lbl">Results</span>
              <ul className="res-list">
                <li>60% reduction in manual processing time</li>
                <li>Order accuracy improved from 91% to 99.4%</li>
                <li>Billing cycle reduced from 5 days to same-day</li>
                <li>Scaled operations 40% without new headcount</li>
              </ul>
            </div>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Link href="/contact" className="btn-gold">
            Get Your Custom Demo →
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  );
}
