import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useParams } from 'react-router-dom';
import { ArrowRight, Check, CheckCircle2, Clock, FileText } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import ServiceCard from '../components/ServiceCard';
import CTASection from '../components/CTASection';
import { SERVICES_DATA } from '../data/corporateData';
import { initPageAnimations } from '../utils/gsapAnimations';

export default function ServiceDetails() {
  const { slug } = useParams();
  const pageRef = useRef(null);
  const [briefRequested, setBriefRequested] = useState(false);

  const service =
    SERVICES_DATA.find((item) => item.slug === slug) || SERVICES_DATA[0];

  const relatedServices = SERVICES_DATA.filter((s) => s.slug !== service.slug).slice(0, 3);

  useEffect(() => {
    setBriefRequested(false);
    return initPageAnimations(pageRef.current);
  }, [service.slug]);

  return (
    <div ref={pageRef}>
      <Breadcrumb
        title={service.title}
        description={service.shortDesc}
        crumbs={[
          { label: 'Services', path: '/services' },
          { label: service.title },
        ]}
      />

      <section className="section">
        <div className="container details-layout">
          {/* Main Content */}
          <div className="prose-block" data-gsap="reveal">
            <div className="details-hero-img">
              <img
                src={service.image}
                alt={service.title}
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="meta-line">
              <span>Practice {service.number}</span>
              <span aria-hidden="true">·</span>
              <span>{service.category}</span>
              <span aria-hidden="true">·</span>
              <span>Typical Engagement: {service.leadTime}</span>
            </div>

            <h2>Strategic Scope &amp; Business Impact</h2>
            <p>{service.overview}</p>

            {/* Quantified Outcomes */}
            <div className="grid-2" style={{ margin: '12px 0' }}>
              {service.outcomes.map((item, index) => (
                <div
                  key={item.label}
                  className="stat-card"
                  style={{
                    backgroundColor: index === 0 ? 'var(--color-primary)' : 'var(--color-secondary)',
                  }}
                >
                  <div className="hero-metric-value tabular-nums">{item.metric}</div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--color-text)' }}>
                    {item.label}
                  </div>
                </div>
              ))}
            </div>

            <h3>Core Deliverables</h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {service.deliverables.map((deliv) => (
                <li
                  key={deliv}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '12px',
                    padding: '16px 20px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--color-bg-soft)',
                    border: '1px solid var(--border-hairline)',
                    fontWeight: 500,
                  }}
                >
                  <span className="pricing-check" aria-hidden="true">
                    <Check size={13} strokeWidth={2.5} />
                  </span>
                  <span>{deliv}</span>
                </li>
              ))}
            </ul>

            <h3>Execution Methodology</h3>
            <div className="grid-3">
              {service.process.map((step) => (
                <div key={step.step} className="about-pillar">
                  <h4 style={{ fontSize: '1.05rem', marginBottom: '8px' }}>{step.step}</h4>
                  <p style={{ fontSize: '0.9rem' }}>{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="details-sidebar">
            <div className="sidebar-card">
              <h3 style={{ fontSize: '1.15rem' }}>All Advisory Services</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {SERVICES_DATA.map((item) => (
                  <NavLink
                    key={item.slug}
                    to={`/services/${item.slug}`}
                    className={`sidebar-nav-link ${item.slug === service.slug ? 'is-active' : ''}`}
                  >
                    <span>{item.title.split('&')[0].trim()}</span>
                    <ArrowRight size={15} />
                  </NavLink>
                ))}
              </div>
            </div>

            <div className="sidebar-card sidebar-card--mint">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Clock size={18} />
                <span style={{ fontWeight: 700 }}>Typical Timeline: {service.leadTime}</span>
              </div>
              <p style={{ fontSize: '0.925rem', color: 'var(--color-text-subtle)' }}>
                Request our practice capability deck including anonymized scope structures
                and deliverable templates.
              </p>
              <button
                type="button"
                onClick={() => setBriefRequested(true)}
                className="btn btn-primary"
                style={{ width: '100%' }}
              >
                <FileText size={16} />
                <span>{briefRequested ? 'Capability Brief Ready' : 'Request Practice Brief'}</span>
              </button>
              {briefRequested && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                  }}
                >
                  <CheckCircle2 size={16} />
                  <span>Brief prepared — schedule a call to review with a Partner.</span>
                </div>
              )}
            </div>

            <div className="sidebar-card sidebar-card--pink">
              <h3 style={{ fontSize: '1.15rem' }}>Speak With Practice Lead</h3>
              <p style={{ fontSize: '0.925rem', color: 'var(--color-text-subtle)' }}>
                Discuss your timeline, board objectives, and scoping options directly.
              </p>
              <Link to="/contact" className="btn btn-dark" style={{ width: '100%' }}>
                <span>Schedule Consultation</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Services */}
      <section className="section section-soft">
        <div className="container">
          <div className="section-header" data-gsap="reveal">
            <div className="section-kicker">
              <span className="section-kicker-bar" />
              <span>Complementary Practices</span>
            </div>
            <h2 className="section-title">Related Advisory Capabilities</h2>
          </div>

          <div className="grid-3">
            {relatedServices.map((rel) => (
              <ServiceCard key={rel.slug} service={rel} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
