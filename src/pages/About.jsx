import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Briefcase, Globe, ShieldCheck, Target, TrendingUp } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import TeamCard from '../components/TeamCard';
import TestimonialSlider from '../components/TestimonialSlider';
import CTASection from '../components/CTASection';
import { IMAGES, STATS_DATA, TEAM_DATA } from '../data/corporateData';
import { initPageAnimations } from '../utils/gsapAnimations';

const MILESTONES = [
  { year: '2008', title: 'Zurich Founding', desc: 'Established as an independent boutique corporate finance and restructuring practice.' },
  { year: '2014', title: 'London Capital Hub', desc: 'Opened Bishopsgate financial advisory desk supporting cross-border European M&A.' },
  { year: '2019', title: 'Operations & ERP Wing', desc: 'Expanded into supply chain telemetry and industrial ERP modernization.' },
  { year: '2024', title: 'CSRD & New York Practice', desc: 'Launched dedicated sustainability assurance and North American cross-border coverage.' },
];

export default function About() {
  const pageRef = useRef(null);

  useEffect(() => {
    return initPageAnimations(pageRef.current);
  }, []);

  return (
    <div ref={pageRef}>
      <Breadcrumb
        title="About BEXON"
        description="An independent corporate strategy and capital advisory partnership committed to measurable operational resilience."
        crumbs={[{ label: 'About Us' }]}
      />

      {/* Firm Overview */}
      <section className="section">
        <div className="container about-grid">
          <div className="about-media-wrap" data-gsap="reveal">
            <img
              src={IMAGES.aboutMeeting}
              alt="BEXON leadership strategy session"
              referrerPolicy="no-referrer"
            />
            <div className="about-experience-box">
              <div className="about-experience-num tabular-nums">34</div>
              <div className="about-experience-text">Global Markets Active</div>
            </div>
          </div>

          <div className="about-content" data-gsap="reveal">
            <div className="section-kicker">
              <span className="section-kicker-bar" />
              <span>Who We Are</span>
            </div>
            <h2 className="section-title">Independent Judgment Without Institutional Conflicts</h2>
            <p>
              Unlike global conglomerates that bundle advisory with software licensing or
              audit mandates, BEXON remains 100% partner-owned. Every recommendation is
              anchored exclusively to our client&rsquo;s long-term return on invested capital.
            </p>
            <div className="about-pillars">
              <div className="about-pillar">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  <Target size={18} />
                  <h3 className="about-pillar-title" style={{ marginBottom: 0 }}>Our Mission</h3>
                </div>
                <p className="about-pillar-desc">
                  Equip executive boards with transparent financial models and executable
                  operating systems that thrive across market cycles.
                </p>
              </div>
              <div className="about-pillar about-pillar--mint">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  <ShieldCheck size={18} />
                  <h3 className="about-pillar-title" style={{ marginBottom: 0 }}>Our Standard</h3>
                </div>
                <p className="about-pillar-desc">
                  Zero handoffs to junior analysts—senior partners co-own every deliverable
                  from scoping through board sign-off.
                </p>
              </div>
            </div>
            <div>
              <Link to="/services" className="btn btn-primary">
                <span>Explore Practice Areas</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Counters */}
      <section className="stats-band">
        <div className="container">
          <div className="stats-grid" data-gsap="stagger-grid">
            {STATS_DATA.map((stat, idx) => {
              const IconComp = [Briefcase, Award, TrendingUp, Globe][idx] || Briefcase;
              return (
                <div key={stat.id} className="stat-card">
                  <div className="stat-icon" aria-hidden="true">
                    <IconComp size={20} />
                  </div>
                  <div
                    className="stat-value tabular-nums"
                    data-gsap="counter"
                    data-target={stat.numericValue}
                    data-decimals={stat.decimals || 0}
                    data-prefix={stat.prefix || ''}
                    data-suffix={stat.suffix || ''}
                  >
                    {stat.prefix || ''}{stat.numericValue}{stat.suffix || ''}
                  </div>
                  <div className="stat-label">{stat.label}</div>
                  <div className="stat-sub">{stat.sub}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Heritage Timeline */}
      <section id="why-us" className="section section-soft">
        <div className="container">
          <div className="section-header" data-gsap="reveal">
            <div className="section-kicker">
              <span className="section-kicker-bar section-kicker-bar--mint" />
              <span>Firm Milestones</span>
            </div>
            <h2 className="section-title">Eighteen Years of Steady Expansion</h2>
          </div>

          <div className="grid-4" data-gsap="stagger-grid">
            {MILESTONES.map((item, idx) => (
              <article
                key={item.year}
                className="service-card"
                style={{
                  backgroundColor: idx % 2 === 1 ? 'var(--color-secondary)' : 'var(--color-white)',
                }}
              >
                <div>
                  <div
                    className="hero-metric-value tabular-nums"
                    style={{
                      display: 'inline-block',
                      padding: '6px 14px',
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: idx % 2 === 1 ? 'var(--color-white)' : 'var(--color-primary)',
                      marginBottom: '18px',
                    }}
                  >
                    {item.year}
                  </div>
                  <h3 className="service-title">{item.title}</h3>
                  <p className="service-desc">{item.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team Preview */}
      <section className="section">
        <div className="container">
          <div className="section-header-split" data-gsap="reveal">
            <div className="section-header">
              <div className="section-kicker">
                <span className="section-kicker-bar" />
                <span>Executive Partners</span>
              </div>
              <h2 className="section-title">Led by Experienced Operators</h2>
            </div>
            <Link to="/team" className="btn btn-outline">
              <span>All Advisors</span>
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid-3" data-gsap="stagger-grid">
            {TEAM_DATA.slice(0, 3).map((member) => (
              <TeamCard key={member.slug} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* Client Endorsements */}
      <section className="section section-mint">
        <div className="container">
          <div className="section-header" data-gsap="reveal">
            <div className="section-kicker">
              <span className="section-kicker-bar" />
              <span>Client Feedback</span>
            </div>
            <h2 className="section-title">Trusted by Institutional Leaders</h2>
          </div>
          <TestimonialSlider />
        </div>
      </section>

      <CTASection />
    </div>
  );
}
