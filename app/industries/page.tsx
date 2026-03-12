import Link from 'next/link';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Industries – AventraInc Consulting',
  description: 'ERP solutions tailored for manufacturing, logistics, healthcare, construction, retail and more.',
};

const industries = [
  {
    image: '/images/icon-manufacturing.jpg',
    name: 'Manufacturing',
    desc: 'End-to-end ERP for discrete, process, and mixed-mode manufacturing — from shop floor to executive dashboard.',
    features: [
      'Production planning and scheduling automation',
      'Real-time MES and shop floor integration',
      'Quality management and compliance tracking',
      'Inventory optimization and demand forecasting',
    ],
  },
  {
    image: '/images/icon-logistics.jpg',
    name: 'Logistics & Transportation',
    desc: 'ERP systems built for the velocity and complexity of modern logistics operations across warehousing, freight, and last-mile delivery.',
    features: [
      'Warehouse management and automation',
      'Carrier integration and shipment tracking',
      'Billing, reconciliation, and revenue management',
      'Fleet management and route optimization',
    ],
  },
  {
    image: '/images/icon-distribution.jpg',
    name: 'Distribution & Wholesale',
    desc: 'Scalable ERP for distributors managing complex product catalogs, multi-location inventory, and high-volume order processing.',
    features: [
      'Multi-location inventory and replenishment',
      'Order management and fulfillment automation',
      'Supplier and vendor portal integration',
      'Pricing, contracts, and rebate management',
    ],
  },
  {
    image: '/images/icon-healthcare.jpg',
    name: 'Healthcare',
    desc: 'HIPAA-aware ERP implementations for hospitals, clinics, and healthcare organizations managing complex operations at scale.',
    features: [
      'Revenue cycle and billing management',
      'Supply chain and medical inventory control',
      'HR and workforce management for large teams',
      'Regulatory compliance and audit readiness',
    ],
  },
];

export default function Industries() {
  return (
    <main style={{ paddingTop: '4rem' }}>
      <div className="phero">
        <div className="hero-pat"></div>
        <div className="phero-inner">
          <div className="lbl">
            <div className="ln"></div>
            <span>Industries</span>
          </div>
          <h1 className="white">
            ERP That <span className="gold">Knows Your Industry</span>
          </h1>
          <p style={{ color: 'rgba(255, 255, 255, 0.62)', fontSize: '1rem', maxWidth: '560px', lineHeight: '1.8' }}>
            AventraInc brings deep vertical expertise to every implementation. We understand the unique workflows, compliance requirements, and operational challenges of your sector.
          </p>
        </div>
      </div>

      <div className="sec sec-white">
        <div className="lbl">
          <div className="ln"></div>
          <span>Sectors We Serve</span>
        </div>
        <h2>Tailored ERP for Key Sectors</h2>
        <p className="sub">Deep domain experience in industries where ERP delivers the greatest operational leverage and competitive advantage.</p>
        <div className="grid2">
          {industries.map((industry, idx) => (
            <div key={idx} className="ind-card fi">
              <div className="ind-top">
                <img src={industry.image} alt={industry.name} style={{ height: '50px', width: '50px', borderRadius: '4px', objectFit: 'cover' }} />
                <h3>{industry.name}</h3>
              </div>
              <p>{industry.desc}</p>
              <ul className="ind-bul">
                {industry.features.map((feature, fidx) => (
                  <li key={fidx}>{feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ marginTop: '3rem', textAlign: 'center' }}>
          <Link href="/contact" className="btn-navy">
            Discuss Your Industry Requirements →
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  );
}
