import Link from 'next/link';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Leadership – AventraInc Consulting',
  description: 'Meet the leadership team of ERP practitioners driving successful transformations.',
};

const leaders = [
  {
    image: '/images/leader-ceo.jpg',
    name: '[Name] — CEO',
    title: 'Chief Executive Officer',
    bio: '20+ years in enterprise software and ERP consulting. Former practice head at a Big 4 firm with a track record of delivering complex multi-country ERP programs on time and on budget. Believes ERP is a business transformation, not an IT project.',
    creds: ['20+ Years', 'Big 4 Alumni', 'SAP Certified'],
  },
  {
    image: '/images/leader-cto.jpg',
    name: '[Name] — CTO',
    title: 'Chief Technology Officer',
    bio: '15+ years as an ERP architect across SAP, Oracle, and NetSuite implementations. Built AventraInc\'s proprietary ERP platform from the ground up. Deep expertise in cloud ERP architecture, integrations, and scalable system design.',
    creds: ['Oracle Certified', 'NetSuite Partner', 'Cloud Arch'],
  },
  {
    image: '/images/leader-vp.jpg',
    name: '[Name] — VP Delivery',
    title: 'VP of Delivery',
    bio: '12+ years running ERP delivery programs for Fortune 500 manufacturers and distributors. Obsessive about go-live quality and post-implementation adoption — the two areas where most ERP projects fall short.',
    creds: ['12+ Years', 'Manufacturing', 'PMP Certified'],
  },
  {
    image: '/images/leader-consultant.jpg',
    name: '[Name] — Head of Consulting',
    title: 'Head of Consulting',
    bio: 'Former SAP functional lead with 10+ years configuring and customizing ERP for complex enterprise environments. Leads AventraInc\'s bench of functional consultants across all supported platforms and industry verticals.',
    creds: ['SAP Certified', 'Functional Lead', '10+ Years'],
  },
];

export default function Leadership() {
  return (
    <main style={{ paddingTop: '4rem' }}>
      <div className="phero">
        <div className="hero-pat"></div>
        <div className="phero-inner">
          <div className="lbl">
            <div className="ln"></div>
            <span>Leadership</span>
          </div>
          <h1 className="white">
            Led by <span className="gold">ERP Practitioners</span>
          </h1>
          <p style={{ color: 'rgba(255, 255, 255, 0.62)', fontSize: '1rem', maxWidth: '560px', lineHeight: '1.8' }}>
            Our leadership team has delivered ERP transformations for global enterprises. Every leader has shipped production ERP systems into real business environments — and carries the lessons from those deployments into every new engagement.
          </p>
        </div>
      </div>

      <div className="sec sec-white">
        <div className="lbl">
          <div className="ln"></div>
          <span>Our Leaders</span>
        </div>
        <h2>Meet the Team</h2>
        <div className="grid3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
          {leaders.map((leader, idx) => (
            <div key={idx} className="leader-card fi">
              <div className="leader-photo" style={{ backgroundImage: `url(${leader.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
              <div className="leader-body">
                <h3>{leader.name}</h3>
                <span className="leader-title">{leader.title}</span>
                <p className="leader-bio">{leader.bio}</p>
                <div className="cred-wrap">
                  {leader.creds.map((cred, cidx) => (
                    <span key={cidx} className="cred">
                      {cred}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Link href="/careers" className="btn-navy">
            Join Our Team →
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  );
}
