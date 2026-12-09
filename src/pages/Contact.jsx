import { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import { OFFICES_DATA, SERVICES_DATA } from '../data/corporateData';
import { initPageAnimations } from '../utils/gsapAnimations';

export default function Contact() {
  const pageRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: SERVICES_DATA[0].title,
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    return initPageAnimations(pageRef.current);
  }, []);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!formData.company.trim()) nextErrors.company = 'Organization name is required.';
    if (formData.message.trim().length < 12) {
      nextErrors.message = 'Please share a brief summary of at least 12 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      company: '',
      service: SERVICES_DATA[0].title,
      message: '',
    });
  };

  return (
    <div ref={pageRef}>
      <Breadcrumb
        title="Contact BEXON"
        description="Connect with our regional partners in Zurich, London, or New York to discuss corporate strategy, capital structuring, or operational transformation."
        crumbs={[{ label: 'Contact Us' }]}
      />

      {/* Office Locations */}
      <section className="section section-soft" style={{ paddingBottom: '52px' }}>
        <div className="container">
          <div className="grid-3" data-gsap="stagger-grid">
            {OFFICES_DATA.map((office, idx) => (
              <article
                key={office.city}
                className="service-card"
                style={{
                  backgroundColor:
                    idx === 1 ? 'var(--color-primary)' : idx === 2 ? 'var(--color-secondary)' : 'var(--color-white)',
                }}
              >
                <div>
                  <div className="meta-line" style={{ marginBottom: '10px' }}>
                    <span>{office.label}</span>
                  </div>
                  <h2 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>{office.city}</h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9375rem' }}>
                    <span style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                      <MapPin size={17} style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span>{office.address}</span>
                    </span>
                    <a href={`tel:${office.phone}`} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Phone size={17} />
                      <span>{office.phone}</span>
                    </a>
                    <a href={`mailto:${office.email}`} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Mail size={17} />
                      <span>{office.email}</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section className="section">
        <div className="container details-layout">
          <div className="form-card" data-gsap="reveal">
            <div className="section-kicker" style={{ marginBottom: '10px' }}>
              <span className="section-kicker-bar" />
              <span>Direct Consultation</span>
            </div>
            <h2 style={{ fontSize: '1.85rem', marginBottom: '10px' }}>
              Schedule an Exploratory Scoping Call
            </h2>
            <p style={{ marginBottom: '28px' }}>
              All inquiries are reviewed directly by a Managing Partner within one business day.
            </p>

            {submitted && (
              <div className="form-alert">
                <CheckCircle2 size={20} />
                <span>
                  Thank you. Your consultation request has been logged and assigned to a
                  regional partner.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="form-grid" noValidate>
              <div className="form-field">
                <label className="form-label" htmlFor="contact-name">Full Name</label>
                <input
                  id="contact-name"
                  type="text"
                  className="form-input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Alex Mercer"
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="contact-email">Corporate Email</label>
                <input
                  id="contact-email"
                  type="email"
                  className="form-input"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@enterprise.com"
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="contact-company">Organization</label>
                <input
                  id="contact-company"
                  type="text"
                  className="form-input"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder="Company or Fund Name"
                />
                {errors.company && <span className="form-error">{errors.company}</span>}
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="contact-service">Practice Area</label>
                <select
                  id="contact-service"
                  className="form-select"
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                >
                  {SERVICES_DATA.map((s) => (
                    <option key={s.slug} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field full-span">
                <label className="form-label" htmlFor="contact-message">Project Context &amp; Timeline</label>
                <textarea
                  id="contact-message"
                  className="form-textarea"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your objectives, target timeline, and key deliverables..."
                />
                {errors.message && <span className="form-error">{errors.message}</span>}
              </div>

              <div className="form-field full-span">
                <button type="submit" className="btn btn-primary" style={{ width: 'fit-content' }}>
                  <span>Submit Consultation Request</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </form>
          </div>

          <aside className="details-sidebar">
            <div className="sidebar-card sidebar-card--mint">
              <h3 style={{ fontSize: '1.15rem' }}>Confidentiality Standard</h3>
              <p style={{ fontSize: '0.925rem', color: 'var(--color-text-subtle)' }}>
                We execute mutual NDAs prior to reviewing board materials, financial models,
                or acquisition data rooms.
              </p>
            </div>
            <div className="sidebar-card sidebar-card--pink">
              <h3 style={{ fontSize: '1.15rem' }}>Executive Hours</h3>
              <p style={{ fontSize: '0.925rem', color: 'var(--color-text-subtle)' }}>
                Monday – Friday: 08:00 – 19:00 CET / GMT / EST across regional offices.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
