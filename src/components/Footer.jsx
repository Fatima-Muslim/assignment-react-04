import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Share2,
} from 'lucide-react';
import { SERVICES_DATA } from '../data/corporateData';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleSubscribe = (e) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setStatus({
        type: 'error',
        message: 'Please enter a valid corporate or personal email address.',
      });
      return;
    }
    setStatus({
      type: 'success',
      message: 'Subscribed. You will receive our monthly executive briefing.',
    });
    setEmail('');
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Company Info */}
          <div className="footer-brand-col">
            <Link to="/" className="brand-logo">
              <svg
                width="32"
                height="32"
                viewBox="0 0 36 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="32" height="32" rx="9" fill="#DDF2E9" stroke="#30343B" strokeWidth="1.5" />
                <path
                  d="M11 11H19.5C22.2614 11 24.5 13.0147 24.5 15.5C24.5 17.0752 23.6064 18.4622 22.25 19.2662C23.8965 19.992 25 21.5299 25 23.3C25 25.8957 22.6607 28 19.775 28H11V11Z"
                  fill="#F9E3ED"
                  stroke="#30343B"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <line x1="11" y1="19.3" x2="21.5" y2="19.3" stroke="#30343B" strokeWidth="1.6" />
              </svg>
              <span>BEXON</span>
            </Link>

            <p style={{ maxWidth: '34ch', fontSize: '0.9375rem' }}>
              Independent corporate strategy, capital structuring, and enterprise
              operations advisory serving growth-focused boards since 2008.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-subtle)' }}>
                <MapPin size={16} /> Bahnhofstrasse 64, 8001 Zurich
              </span>
              <a
                href="tel:+41445802490"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-subtle)' }}
              >
                <Phone size={16} /> +41 44 580 24 90
              </a>
              <a
                href="mailto:advisory@bexon-advisory.com"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-subtle)' }}
              >
                <Mail size={16} /> advisory@bexon-advisory.com
              </a>
            </div>

            <div className="footer-socials">
              <Link to="/contact" className="btn-icon" aria-label="Connect on LinkedIn">
                <Linkedin size={17} />
              </Link>
              <Link to="/blog" className="btn-icon" aria-label="Global Insights">
                <Globe size={17} />
              </Link>
              <Link to="/contact" className="btn-icon" aria-label="Share or Contact">
                <Share2 size={17} />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="footer-col-title">Company</h3>
            <ul className="footer-links">
              <li><Link to="/about" className="footer-link">About BEXON</Link></li>
              <li><Link to="/projects" className="footer-link">Case Studies</Link></li>
              <li><Link to="/team" className="footer-link">Leadership Team</Link></li>
              <li><Link to="/pricing" className="footer-link">Advisory Pricing</Link></li>
              <li><Link to="/blog" className="footer-link">Insights &amp; Articles</Link></li>
              <li><Link to="/faq" className="footer-link">Common Questions</Link></li>
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="footer-col-title">Advisory Services</h3>
            <ul className="footer-links">
              {SERVICES_DATA.map((service) => (
                <li key={service.slug}>
                  <Link to={`/services/${service.slug}`} className="footer-link">
                    {service.title.split('&')[0].trim()}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <div className="footer-newsletter-box">
              <h3 className="footer-col-title" style={{ marginBottom: 0 }}>
                Executive Briefing
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-subtle)' }}>
                Receive quarterly capital allocation benchmarks and regulatory briefs directly.
              </p>
              <form onSubmit={handleSubscribe} className="footer-newsletter-form" noValidate>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status.message) setStatus({ type: '', message: '' });
                  }}
                  placeholder="Enter work email"
                  aria-label="Work email address"
                  className="footer-newsletter-input"
                />
                <button type="submit" className="btn btn-primary" style={{ padding: '10px 18px' }}>
                  <span>Join</span>
                  <ArrowRight size={15} />
                </button>
              </form>
              {status.message && (
                <div
                  style={{
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    color: status.type === 'error' ? '#9B2C4A' : 'var(--color-text)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  {status.type === 'success' && <CheckCircle2 size={15} />}
                  <span>{status.message}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div>&copy; {new Date().getFullYear()} BEXON Corporate Advisory. All rights reserved.</div>
          <div className="footer-legal-links">
            <Link to="/faq">Terms &amp; Governance</Link>
            <Link to="/contact">Client Support</Link>
            <Link to="/pricing">Retainer Tiers</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
