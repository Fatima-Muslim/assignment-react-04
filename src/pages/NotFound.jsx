import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';

export default function NotFound() {
  return (
    <div>
      <Breadcrumb
        title="Page Not Found"
        description="The requested briefing, service, or case study URL could not be located."
        crumbs={[{ label: 'Error 404' }]}
      />

      <section className="section">
        <div className="container">
          <div
            className="cta-box"
            style={{
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              maxWidth: '760px',
              margin: '0 auto',
            }}
          >
            <div
              className="tabular-nums"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(4rem, 10vw, 6.5rem)',
                fontWeight: 700,
                lineHeight: 1,
                color: 'var(--color-text)',
                backgroundColor: 'var(--color-white)',
                padding: '18px 34px',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border-hairline)',
              }}
            >
              404
            </div>
            <h2 className="section-title">We Couldn&rsquo;t Find That Page</h2>
            <p className="section-subtitle" style={{ textAlign: 'center' }}>
              It may have been archived or moved. Return to our homepage or explore our
              core corporate advisory services below.
            </p>
            <div className="cta-actions">
              <Link to="/" className="btn btn-primary">
                <ArrowLeft size={16} />
                <span>Back to Home</span>
              </Link>
              <Link to="/services" className="btn btn-outline">
                <span>Explore Services</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
