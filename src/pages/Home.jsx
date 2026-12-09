import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  Compass,
  Globe,
  Layers,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import {
  BLOG_DATA,
  IMAGES,
  PARTNER_BRANDS,
  PRICING_DATA,
  PROJECTS_DATA,
  SERVICES_DATA,
  STATS_DATA,
  TEAM_DATA,
} from '../data/corporateData';
import ServiceCard from '../components/ServiceCard';
import ProjectCard from '../components/ProjectCard';
import TeamCard from '../components/TeamCard';
import BlogCard from '../components/BlogCard';
import TestimonialSlider from '../components/TestimonialSlider';
import CTASection from '../components/CTASection';
import { initPageAnimations } from '../utils/gsapAnimations';

const STAT_ICONS = {
  Briefcase,
  Award,
  TrendingUp,
  Globe,
};

export default function Home() {
  const pageRef = useRef(null);
  const [projectFilter, setProjectFilter] = useState('All');
  const [billingCycle, setBillingCycle] = useState('annual');

  useEffect(() => {
    const cleanup = initPageAnimations(pageRef.current);
    return cleanup;
  }, []);

  const projectCategories = useMemo(
    () => ['All', ...new Set(PROJECTS_DATA.map((p) => p.category))],
    []
  );

  const visibleProjects = useMemo(() => {
    if (projectFilter === 'All') return PROJECTS_DATA.slice(0, 3);
    return PROJECTS_DATA.filter((p) => p.category === projectFilter).slice(0, 3);
  }, [projectFilter]);

  return (
    <div ref={pageRef}>
      {/* 1. Hero Section */}
      <section className="hero-section">
        <div className="hero-decor-shape hero-decor-pink" data-gsap="parallax" aria-hidden="true" />
        <div className="hero-decor-shape hero-decor-mint" data-gsap="parallax" aria-hidden="true" />

        <div className="container hero-grid">
          <div className="hero-content">
            <div className="section-kicker" data-gsap="hero-stagger">
              <span className="section-kicker-bar" />
              <span>Corporate Strategy &amp; Capital Advisory</span>
            </div>

            <h1 className="hero-title" data-gsap="hero-stagger">
              Architecting <span className="hero-title-highlight">Resilient</span> Growth for Modern Enterprises
            </h1>

            <p className="hero-description" data-gsap="hero-stagger">
              BEXON partners with executive boards, private equity sponsors, and global
              operators to structure capital, modernize supply chains, and execute
              cross-border market expansion.
            </p>

            <div className="hero-cta-row" data-gsap="hero-stagger">
              <Link to="/contact" className="btn btn-primary">
                <span>Schedule Discovery Call</span>
                <ArrowRight size={17} />
              </Link>
              <Link to="/services" className="btn btn-outline">
                <span>Explore Services</span>
              </Link>
            </div>

            <div className="hero-metrics-strip" data-gsap="hero-stagger">
              <div>
                <div className="hero-metric-value tabular-nums">18+ Yrs</div>
                <div className="hero-metric-label">Advisory Heritage</div>
              </div>
              <div>
                <div className="hero-metric-value tabular-nums">$4.2B</div>
                <div className="hero-metric-label">Capital Advised</div>
              </div>
              <div>
                <div className="hero-metric-value tabular-nums">98%</div>
                <div className="hero-metric-label">Client Retention</div>
              </div>
            </div>
          </div>

          <div className="hero-media" data-gsap="hero-stagger">
            <div className="hero-image-frame">
              <img
                src={IMAGES.heroStudio}
                alt="BEXON corporate advisory headquarters atrium"
                referrerPolicy="no-referrer"
              />
              <div className="hero-caption-card">
                <div>
                  <div className="hero-caption-title">Zurich · London · New York</div>
                  <div className="hero-caption-sub">Embedded partner teams across 34 markets</div>
                </div>
                <Link to="/about" className="btn btn-secondary" style={{ padding: '10px 16px' }}>
                  <span>Our Firm</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trusted Companies Strip */}
      <section className="partners-strip" aria-label="Trusted enterprise clients">
        <div className="container partners-inner">
          <div className="partners-label">Trusted by leadership teams at</div>
          <div className="partners-logos">
            {PARTNER_BRANDS.map((brand) => (
              <div key={brand.name} className="partner-logo-item">
                <Building2 size={18} strokeWidth={1.7} />
                <span>{brand.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. About Section */}
      <section className="section">
        <div className="container about-grid">
          <div className="about-media-wrap" data-gsap="reveal">
            <img
              src={IMAGES.aboutMeeting}
              alt="BEXON strategy partners collaborating with client executives"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            <div className="about-experience-box">
              <div className="about-experience-num tabular-nums">18+</div>
              <div className="about-experience-text">Years of Board Advisory</div>
            </div>
          </div>

          <div className="about-content" data-gsap="reveal">
            <div className="section-kicker">
              <span className="section-kicker-bar section-kicker-bar--mint" />
              <span>About BEXON</span>
            </div>
            <h2 className="section-title">
              Precision Advisory Built for Measurable Balance-Sheet Impact
            </h2>
            <p>
              Founded in 2008, BEXON bridges the gap between boardroom financial strategy
              and frontline operational execution. Rather than issuing static theoretical
              decks, our partners embed directly alongside your executive team until
              margin and throughput targets are verified.
            </p>

            <div className="about-pillars">
              <div className="about-pillar">
                <h3 className="about-pillar-title">Partner-Led Delivery</h3>
                <p className="about-pillar-desc">
                  Senior directors remain hands-on from initial diagnostic through final cutover.
                </p>
              </div>
              <div className="about-pillar about-pillar--mint">
                <h3 className="about-pillar-title">Cross-Border Depth</h3>
                <p className="about-pillar-desc">
                  Unified financial, legal, and CSRD governance across European and US hubs.
                </p>
              </div>
            </div>

            <div>
              <Link to="/about" className="btn btn-secondary">
                <span>Read Our Story</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Services Section */}
      <section className="section section-soft">
        <div className="container">
          <div className="section-header-split" data-gsap="reveal">
            <div className="section-header">
              <div className="section-kicker">
                <span className="section-kicker-bar" />
                <span>Core Capabilities</span>
              </div>
              <h2 className="section-title">Comprehensive Corporate Advisory Practices</h2>
              <p className="section-subtitle">
                Six integrated advisory disciplines engineered to protect margins, optimize
                capital structures, and accelerate operational velocity.
              </p>
            </div>
            <Link to="/services" className="btn btn-outline">
              <span>All Services</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-3" data-gsap="stagger-grid">
            {SERVICES_DATA.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Statistics / Counter Section */}
      <section className="stats-band" aria-label="Firm track record">
        <div className="container">
          <div className="stats-grid" data-gsap="stagger-grid">
            {STATS_DATA.map((stat) => {
              const IconComp = STAT_ICONS[stat.icon] || Briefcase;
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

      {/* 6. Featured Projects Section */}
      <section className="section">
        <div className="container">
          <div className="section-header-split" data-gsap="reveal">
            <div className="section-header">
              <div className="section-kicker">
                <span className="section-kicker-bar section-kicker-bar--mint" />
                <span>Selected Case Studies</span>
              </div>
              <h2 className="section-title">Verified Outcomes Across Core Industries</h2>
              <p className="section-subtitle">
                Filter representative client mandates across FinTech, supply chain
                modernization, sustainability transitions, and post-merger integration.
              </p>
            </div>

            <div className="filter-tabs" role="tablist" aria-label="Filter projects by category">
              {projectCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={projectFilter === cat}
                  onClick={() => setProjectFilter(cat)}
                  className={`filter-tab ${projectFilter === cat ? 'is-active' : ''}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid-3">
            {visibleProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>

          <div style={{ marginTop: '40px', display: 'flex', justifyContent: 'center' }}>
            <Link to="/projects" className="btn btn-secondary">
              <span>Explore Full Portfolio</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Why Choose Us Section */}
      <section className="section section-soft">
        <div className="container why-grid">
          <div data-gsap="reveal">
            <div className="section-header" style={{ marginBottom: '32px' }}>
              <div className="section-kicker">
                <span className="section-kicker-bar" />
                <span>Why Choose BEXON</span>
              </div>
              <h2 className="section-title">Rigorous Analysis Paired With Embedded Accountability</h2>
              <p className="section-subtitle">
                Our operating methodology eliminates handoff friction between strategy
                formulation and operational delivery.
              </p>
            </div>

            <div className="why-list">
              <div className="why-item">
                <div className="why-item-icon" aria-hidden="true">
                  <Compass size={22} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>
                    Unit-Economics First Diagnostics
                  </h3>
                  <p style={{ fontSize: '0.9375rem' }}>
                    Every strategic recommendation is stress-tested against real plant,
                    cohort, and treasury unit economics before rollout.
                  </p>
                </div>
              </div>

              <div className="why-item">
                <div className="why-item-icon" aria-hidden="true">
                  <Layers size={22} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>
                    Vendor-Neutral Architecture
                  </h3>
                  <p style={{ fontSize: '0.9375rem' }}>
                    Zero software commissions or referral kickbacks—our ERP and treasury
                    recommendations serve your balance sheet alone.
                  </p>
                </div>
              </div>

              <div className="why-item">
                <div className="why-item-icon" aria-hidden="true">
                  <ShieldCheck size={22} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>
                    Audit-Ready Governance
                  </h3>
                  <p style={{ fontSize: '0.9375rem' }}>
                    Deliverables meet European CSRD, Swiss FINMA, and institutional board
                    assurance standards from day one.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="why-visual-stack" data-gsap="reveal">
            <div className="why-visual-card tall">
              <img
                src={IMAGES.serviceWorkspace}
                alt="BEXON advisory workspace"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </div>
            <div className="why-visual-card why-stat-tile">
              <CheckCircle2 size={24} />
              <div>
                <div className="hero-metric-value tabular-nums">100 Days</div>
                <div style={{ fontSize: '0.9rem', color: 'var(--color-text-subtle)', marginTop: '4px' }}>
                  Standard post-merger commercial &amp; ledger alignment horizon
                </div>
              </div>
            </div>
            <div className="why-visual-card why-stat-tile why-stat-tile--pink">
              <TrendingUp size={24} />
              <div>
                <div className="hero-metric-value tabular-nums">+34%</div>
                <div style={{ fontSize: '0.9rem', color: 'var(--color-text-subtle)', marginTop: '4px' }}>
                  Median client EBITDA margin lift across 18-month cohorts
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Team Members Section */}
      <section className="section">
        <div className="container">
          <div className="section-header-split" data-gsap="reveal">
            <div className="section-header">
              <div className="section-kicker">
                <span className="section-kicker-bar section-kicker-bar--mint" />
                <span>Leadership &amp; Partners</span>
              </div>
              <h2 className="section-title">Senior Advisors Leading Every Mandate</h2>
              <p className="section-subtitle">
                Meet the managing partners and functional directors guiding client boards
                across strategy, capital markets, and operations.
              </p>
            </div>
            <Link to="/team" className="btn btn-outline">
              <span>View Full Team</span>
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

      {/* 9. Testimonials Slider */}
      <section className="section section-mint">
        <div className="container">
          <div className="section-header" data-gsap="reveal">
            <div className="section-kicker">
              <span className="section-kicker-bar" />
              <span>Client Endorsements</span>
            </div>
            <h2 className="section-title">What Chief Executives Say About Working With BEXON</h2>
          </div>

          <TestimonialSlider />
        </div>
      </section>

      {/* 10. Pricing Plans Section */}
      <section className="section">
        <div className="container">
          <div className="section-header section-header-center" data-gsap="reveal">
            <div className="section-kicker">
              <span className="section-kicker-bar" />
              <span>Transparent Retainers</span>
            </div>
            <h2 className="section-title">Structured Advisory Packages</h2>
            <p className="section-subtitle">
              Predictable monthly or annual executive retainers with clear SLAs, or custom
              milestone scopes for M&amp;A transactions.
            </p>
          </div>

          <div className="pricing-toggle-row">
            <div className="filter-tabs" role="group" aria-label="Billing frequency">
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`filter-tab ${billingCycle === 'monthly' ? 'is-active' : ''}`}
              >
                Monthly Billing
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('annual')}
                className={`filter-tab ${billingCycle === 'annual' ? 'is-active' : ''}`}
              >
                Annual Retainer (Save 18%)
              </button>
            </div>
          </div>

          <div className="grid-3" data-gsap="stagger-grid">
            {PRICING_DATA.map((plan) => {
              const price = billingCycle === 'annual' ? plan.annualPrice : plan.monthlyPrice;
              return (
                <article
                  key={plan.id}
                  className={`pricing-card ${plan.highlighted ? 'is-selected' : ''}`}
                >
                  <div>
                    <div className="pricing-card-header">
                      <h3 className="pricing-tier-name">{plan.name}</h3>
                      <p style={{ fontSize: '0.925rem', color: 'var(--color-text-subtle)' }}>
                        {plan.tagline}
                      </p>
                      <div className="pricing-price tabular-nums">
                        <span>${price.toLocaleString()}</span>
                        <span className="pricing-period">/ month</span>
                      </div>
                    </div>

                    <ul className="pricing-features" style={{ marginTop: '24px' }}>
                      {plan.features.map((feat) => (
                        <li key={feat} className="pricing-feature-item">
                          <span className="pricing-check" aria-hidden="true">
                            <Check size={13} strokeWidth={2.5} />
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to="/contact"
                    className={`btn ${plan.highlighted ? 'btn-dark' : 'btn-primary'}`}
                    style={{ width: '100%' }}
                  >
                    <span>{plan.ctaLabel}</span>
                    <ArrowRight size={16} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. Latest Blog Posts Section */}
      <section className="section section-soft">
        <div className="container">
          <div className="section-header-split" data-gsap="reveal">
            <div className="section-header">
              <div className="section-kicker">
                <span className="section-kicker-bar section-kicker-bar--mint" />
                <span>Insights &amp; Research</span>
              </div>
              <h2 className="section-title">Latest Briefings From Our Partners</h2>
              <p className="section-subtitle">
                Practical analysis on European capital markets, CSRD transition economics,
                and post-merger operational execution.
              </p>
            </div>
            <Link to="/blog" className="btn btn-outline">
              <span>All Articles</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-3" data-gsap="stagger-grid">
            {BLOG_DATA.slice(0, 3).map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* 12. Call-To-Action Banner */}
      <CTASection />
    </div>
  );
}
