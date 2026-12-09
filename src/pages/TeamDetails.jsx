import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, CheckCircle2, Mail, MapPin } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import TeamCard from '../components/TeamCard';
import CTASection from '../components/CTASection';
import { TEAM_DATA } from '../data/corporateData';
import { initPageAnimations } from '../utils/gsapAnimations';

export default function TeamDetails() {
  const { slug } = useParams();
  const pageRef = useRef(null);
  const [formState, setFormState] = useState({ name: '', email: '', note: '' });
  const [formFeedback, setFormFeedback] = useState({ type: '', text: '' });

  const member = TEAM_DATA.find((m) => m.slug === slug) || TEAM_DATA[0];
  const otherMembers = TEAM_DATA.filter((m) => m.slug !== member.slug).slice(0, 3);

  useEffect(() => {
    setFormFeedback({ type: '', text: '' });
    return initPageAnimations(pageRef.current);
  }, [member.slug]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim());
    if (!formState.name.trim() || !emailValid || !formState.note.trim()) {
      setFormFeedback({
        type: 'error',
        text: 'Please complete your name, a valid email address, and your inquiry topic.',
      });
      return;
    }
    setFormFeedback({
      type: 'success',
      text: `Your direct briefing request has been routed to ${member.name}’s office.`,
    });
    setFormState({ name: '', email: '', note: '' });
  };

  return (
    <div ref={pageRef}>
      <Breadcrumb
        title={member.name}
        description={member.role}
        crumbs={[
          { label: 'Team', path: '/team' },
          { label: member.name },
        ]}
      />

      <section className="section">
        <div className="container about-grid">
          <div data-gsap="reveal">
            <div
              className="team-portrait"
              style={{
                borderRadius: 'var(--radius-xl)',
                border: '1px solid var(--border-hairline)',
                boxShadow: 'var(--shadow-md)',
              }}
            >
              {member.image ? (
                <img
                  src={member.image}
                  alt={member.name}
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="team-monogram-card">
                  <div className="team-monogram-circle" style={{ width: '132px', height: '132px', fontSize: '2.5rem' }}>
                    {member.initials}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>{member.name}</div>
                  <div style={{ color: 'var(--color-text-muted)' }}>{member.role}</div>
                </div>
              )}
            </div>
          </div>

          <div className="prose-block" data-gsap="reveal">
            <div className="meta-line">
              <span>{member.department} Practice</span>
              <span aria-hidden="true">·</span>
              <span>{member.location} Office</span>
              <span aria-hidden="true">·</span>
              <span>{member.experience} Experience</span>
            </div>

            <h2>Executive Biography</h2>
            <p>{member.bio}</p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', padding: '12px 0' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
                <MapPin size={17} /> {member.location}
              </span>
              <a
                href={`mailto:${member.email}`}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}
              >
                <Mail size={17} /> {member.email}
              </a>
            </div>

            <h3>Academic &amp; Board Credentials</h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {member.credentials.map((cred) => (
                <li key={cred} className="pricing-feature-item">
                  <span className="pricing-check" aria-hidden="true">
                    <Check size={13} strokeWidth={2.5} />
                  </span>
                  <span>{cred}</span>
                </li>
              ))}
            </ul>

            <h3 style={{ marginTop: '12px' }}>Core Advisory Competencies</h3>
            <div className="skill-bar-list">
              {member.skills.map((skill) => (
                <div key={skill.name}>
                  <div className="skill-bar-head">
                    <span>{skill.name}</span>
                    <span className="tabular-nums">{skill.level}%</span>
                  </div>
                  <div className="skill-bar-track">
                    <div
                      className="skill-bar-fill"
                      data-gsap="skill-bar"
                      data-level={skill.level}
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Direct Advisor Contact Form */}
      <section className="section section-soft">
        <div className="container">
          <div className="form-card" style={{ maxWidth: '820px', margin: '0 auto' }} data-gsap="reveal">
            <h2 style={{ fontSize: '1.65rem', marginBottom: '8px' }}>
              Request a Briefing With {member.name.split(' ')[0]}
            </h2>
            <p style={{ marginBottom: '24px' }}>
              Share your organization&rsquo;s strategic priority for a confidential partner reply.
            </p>

            {formFeedback.text && (
              <div
                className="form-alert"
                style={{
                  backgroundColor:
                    formFeedback.type === 'error' ? 'var(--color-primary)' : 'var(--color-secondary)',
                }}
              >
                <CheckCircle2 size={18} />
                <span>{formFeedback.text}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="form-grid" noValidate>
              <div className="form-field">
                <label className="form-label" htmlFor="td-name">Your Name</label>
                <input
                  id="td-name"
                  type="text"
                  className="form-input"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="Full name"
                />
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="td-email">Work Email</label>
                <input
                  id="td-email"
                  type="email"
                  className="form-input"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="name@company.com"
                />
              </div>
              <div className="form-field full-span">
                <label className="form-label" htmlFor="td-note">Briefing Topic</label>
                <textarea
                  id="td-note"
                  className="form-textarea"
                  value={formState.note}
                  onChange={(e) => setFormState({ ...formState, note: e.target.value })}
                  placeholder="Outline your timeline, transaction, or strategic goal..."
                />
              </div>
              <div className="form-field full-span">
                <button type="submit" className="btn btn-primary" style={{ width: 'fit-content' }}>
                  <span>Send Direct Inquiry</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Other Partners */}
      <section className="section">
        <div className="container">
          <div className="section-header-split">
            <div className="section-header">
              <div className="section-kicker">
                <span className="section-kicker-bar section-kicker-bar--mint" />
                <span>Leadership Bench</span>
              </div>
              <h2 className="section-title">Colleagues Across BEXON</h2>
            </div>
            <Link to="/team" className="btn btn-outline">
              <span>Full Directory</span>
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid-3">
            {otherMembers.map((m) => (
              <TeamCard key={m.slug} member={m} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
