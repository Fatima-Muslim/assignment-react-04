import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import CTASection from '../components/CTASection';
import { FAQ_DATA, PRICING_COMPARISON, PRICING_DATA } from '../data/corporateData';
import { initPageAnimations } from '../utils/gsapAnimations';

export default function Pricing() {
  const pageRef = useRef(null);
  const [billingCycle, setBillingCycle] = useState('annual');
  const [openFaq, setOpenFaq] = useState(FAQ_DATA[2].id);

  useEffect(() => {
    return initPageAnimations(pageRef.current);
  }, []);

  return (
    <div ref={pageRef}>
      <Breadcrumb
        title="Advisory Pricing Plans"
        description="Predictable executive retainer packages built around clear partner capacity, governance cadences, and response SLAs."
        crumbs={[{ label: 'Pricing' }]}
      />

      {/* Pricing Tier Cards */}
      <section className="section">
        <div className="container">
          <div className="pricing-toggle-row">
            <div className="filter-tabs" role="group" aria-label="Billing interval">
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
                      <h2 className="pricing-tier-name">{plan.name}</h2>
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

      {/* Feature Comparison Table */}
      <section className="section section-soft">
        <div className="container">
          <div className="section-header" data-gsap="reveal">
            <div className="section-kicker">
              <span className="section-kicker-bar section-kicker-bar--mint" />
              <span>Scope Matrix</span>
            </div>
            <h2 className="section-title">Detailed Retainer Comparison</h2>
          </div>

          <div className="comparison-table-wrap" data-gsap="reveal">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>Advisory Capability</th>
                  <th>Advisory Core</th>
                  <th style={{ backgroundColor: 'var(--color-primary)' }}>Growth Partner</th>
                  <th>Enterprise Transformation</th>
                </tr>
              </thead>
              <tbody>
                {PRICING_COMPARISON.map((row) => (
                  <tr key={row.feature}>
                    <td style={{ fontWeight: 600 }}>{row.feature}</td>
                    <td>{row.core}</td>
                    <td style={{ backgroundColor: 'rgba(249, 227, 237, 0.35)', fontWeight: 600 }}>
                      {row.growth}
                    </td>
                    <td>{row.enterprise}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pricing FAQ */}
      <section className="section">
        <div className="container">
          <div className="section-header" data-gsap="reveal">
            <div className="section-kicker">
              <span className="section-kicker-bar" />
              <span>Commercial Questions</span>
            </div>
            <h2 className="section-title">Retainer &amp; Billing FAQ</h2>
          </div>

          <div className="accordion-list">
            {FAQ_DATA.slice(2, 5).map((item) => {
              const isOpen = openFaq === item.id;
              return (
                <div key={item.id} className={`accordion-item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? '' : item.id)}
                    className="accordion-trigger"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 180ms ease',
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
