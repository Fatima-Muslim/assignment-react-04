import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import ServiceCard from '../components/ServiceCard';
import CTASection from '../components/CTASection';
import { FAQ_DATA, SERVICES_DATA } from '../data/corporateData';
import { initPageAnimations } from '../utils/gsapAnimations';

export default function Services() {
  const pageRef = useRef(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [openFaqId, setOpenFaqId] = useState(FAQ_DATA[0].id);

  useEffect(() => {
    return initPageAnimations(pageRef.current);
  }, []);

  const categories = useMemo(
    () => ['All', ...new Set(SERVICES_DATA.map((s) => s.category))],
    []
  );

  const filteredServices = useMemo(() => {
    if (selectedCategory === 'All') return SERVICES_DATA;
    return SERVICES_DATA.filter((s) => s.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div ref={pageRef}>
      <Breadcrumb
        title="Advisory Services"
        description="Structured strategy, capital structuring, operational architecture, and regulatory resilience tailored to enterprise boards."
        crumbs={[{ label: 'Services' }]}
      />

      {/* Services Archive Grid */}
      <section className="section">
        <div className="container">
          <div className="section-header-split" data-gsap="reveal">
            <div className="section-header">
              <div className="section-kicker">
                <span className="section-kicker-bar" />
                <span>Practice Areas</span>
              </div>
              <h2 className="section-title">Explore Capabilities by Discipline</h2>
            </div>

            <div className="filter-tabs" role="tablist" aria-label="Filter services">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`filter-tab ${selectedCategory === cat ? 'is-active' : ''}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid-3">
            {filteredServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Methodology Strip */}
      <section className="section section-mint">
        <div className="container">
          <div className="section-header" data-gsap="reveal">
            <div className="section-kicker">
              <span className="section-kicker-bar" />
              <span>How We Deliver</span>
            </div>
            <h2 className="section-title">Four-Phase Execution Cadence</h2>
          </div>

          <div className="grid-4" data-gsap="stagger-grid">
            {[
              { step: '01', title: 'Scoping & Baseline', desc: 'Rapid financial, systems, and stakeholder audit within the first 10 business days.' },
              { step: '02', title: 'Target Architecture', desc: 'Scenario-tested commercial, capital, and operational models signed off by leadership.' },
              { step: '03', title: 'Embedded Delivery', desc: 'Joint execution sprints alongside internal department heads with weekly KPI telemetry.' },
              { step: '04', title: 'Knowledge Transfer', desc: 'Full documentation, governance playbooks, and capability handover to internal owners.' },
            ].map((item) => (
              <div key={item.step} className="stat-card">
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '1.125rem',
                    padding: '6px 12px',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--color-primary)',
                    width: 'fit-content',
                    marginBottom: '8px',
                  }}
                >
                  {item.step}
                </div>
                <h3 style={{ fontSize: '1.15rem' }}>{item.title}</h3>
                <p style={{ fontSize: '0.925rem' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service FAQ */}
      <section className="section section-soft">
        <div className="container">
          <div className="section-header-split" data-gsap="reveal">
            <div className="section-header">
              <div className="section-kicker">
                <span className="section-kicker-bar section-kicker-bar--mint" />
                <span>Advisory Questions</span>
              </div>
              <h2 className="section-title">Engagement &amp; Governance FAQ</h2>
            </div>
            <Link to="/faq" className="btn btn-outline">
              <span>All FAQs</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="accordion-list">
            {FAQ_DATA.slice(0, 4).map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className={`accordion-item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    className="accordion-trigger"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 180ms ease',
                        flexShrink: 0,
                      }}
                    />
                  </button>
                  {isOpen && <div className="accordion-body">{item.answer}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
