import Link from 'next/link';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Contact – AventraInc Consulting',
  description: 'Get in touch with AventraInc Consulting. Book a demo or discuss your ERP needs with our team.',
};

export default function Contact() {
  return (
    <main style={{ paddingTop: '4rem' }}>
      <div className="phero">
        <div className="hero-pat"></div>
        <div className="phero-inner">
          <div className="lbl">
            <div className="ln"></div>
            <span>Get in Touch</span>
          </div>
          <h1 className="white">
            Let's Build Your <span className="gold">ERP Success Story</span>
          </h1>
          <p style={{ color: 'rgba(255, 255, 255, 0.62)', fontSize: '1rem', maxWidth: '560px', lineHeight: '1.8' }}>
            Whether you're planning your first ERP implementation or optimizing an existing system, our team is ready to help. Get in touch today.
          </p>
        </div>
      </div>

      <div className="sec sec-white">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '4.5rem' }} className="contact-grid">
          <div className="contact-info">
            <h3>Contact Information</h3>
            <p>We're based in Hyderabad, India, but we serve clients globally. Reach out through any of these channels — we'll respond within one business day.</p>

            <div className="ci-item">
              <div className="ci-box">📍</div>
              <div>
                <div className="ci-lbl">Address</div>
                <div className="ci-val">Hyderabad, India</div>
              </div>
            </div>

            <div className="ci-item">
              <div className="ci-box">📧</div>
              <div>
                <div className="ci-lbl">Email</div>
                <div className="ci-val">
                  <a href="mailto:info@aventraconsulting.com">info@aventraconsulting.com</a>
                </div>
              </div>
            </div>

            <div className="ci-item">
              <div className="ci-box">📞</div>
              <div>
                <div className="ci-lbl">Phone</div>
                <div className="ci-val">
                  <a href="tel:+91XXXXXXXXXX">+91-XXX-XXX-XXXX</a>
                </div>
              </div>
            </div>

            <div className="ci-item">
              <div className="ci-box">🕐</div>
              <div>
                <div className="ci-lbl">Response Time</div>
                <div className="ci-val">Within 1 business day</div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="cf-box">
            <h3>Send us a Message</h3>
            <p>Tell us about your ERP needs. Our team will review your request and get back to you within 24 hours.</p>
            <form
              className="mform"
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem',
              }}
            >
              <input type="text" placeholder="First Name *" style={{ gridColumn: 'span 1' }} />
              <input type="text" placeholder="Last Name *" style={{ gridColumn: 'span 1' }} />
              <input type="email" placeholder="Email Address *" style={{ gridColumn: 'span 2' }} />
              <input type="text" placeholder="Company Name *" style={{ gridColumn: 'span 2' }} />
              <select style={{ gridColumn: 'span 2' }}>
                <option value="">What are you interested in?</option>
                <option>ERP Implementation</option>
                <option>ERP Optimization</option>
                <option>Managed Services</option>
                <option>ERP Advisory</option>
                <option>Other</option>
              </select>
              <textarea
                placeholder="Tell us more about your needs..."
                style={{
                  gridColumn: 'span 2',
                  height: '145px',
                  resize: 'vertical',
                  background: 'var(--bg)',
                  border: '1px solid var(--border)',
                  color: 'var(--text)',
                  padding: '0.82rem 1.15rem',
                  borderRadius: '3px',
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  fontSize: '0.93rem',
                  outline: 'none',
                  transition: 'border-color 0.25s',
                  width: '100%',
                  boxSizing: 'border-box',
                }}
              ></textarea>
              <button
                type="submit"
                className="btn-navy"
                style={{
                  gridColumn: 'span 2',
                  background: 'var(--navy)',
                  color: 'var(--white)',
                  padding: '0.85rem 1.9rem',
                  borderRadius: '3px',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.4rem',
                  transition: 'background 0.25s',
                }}
              >
                Send Message →
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="sec sec-bg2">
        <div className="map-ph">
          <div className="map-inner">
            <span>🌍</span>
            <p>Interactive map placeholder — we serve clients globally from our Hyderabad headquarters</p>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="cta-band">
        <h2>Not Sure Where to Start?</h2>
        <p>Our consultants can help clarify your ERP needs and outline a path forward. Schedule a 30-minute discovery call with our team.</p>
        <div className="cta-btns">
          <Link href="/" className="btn-gold">
            Schedule a Call →
          </Link>
          <Link href="/solutions" className="btn-outline-w">
            Learn More About Our Services
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  );
}
