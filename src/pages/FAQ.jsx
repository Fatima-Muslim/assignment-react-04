import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import CTASection from '../components/CTASection';
import { FAQ_DATA } from '../data/corporateData';
import { initPageAnimations } from '../utils/gsapAnimations';

export default function FAQ() {
  const pageRef = useRef(null);
  const [category, setCategory] = useState('All');
  const [openId, setOpenId] = useState(FAQ_DATA[0].id);

  useEffect(() => {
    return initPageAnimations(pageRef.current);
  }, []);

  const categories = useMemo(
    () => ['All', ...new Set(FAQ_DATA.map((f) => f.category))],
    []
  );

  const visibleFaqs = useMemo(() => {
    if (category === 'All') return FAQ_DATA;
    return FAQ_DATA.filter((f) => f.category === category);
  }, [category]);

  return (
    <div ref={pageRef}>
      <Breadcrumb
        title="Frequently Asked Questions"
        description="Answers to common questions regarding BEXON engagement models, pricing tiers, data confidentiality, and industry coverage."
        crumbs={[{ label: 'FAQ' }]}
      />

      <section className="section">
        <div className="container" style={{ maxWidth: '940px' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '36px' }}>
            <div className="filter-tabs" role="tablist" aria-label="Filter FAQs">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={category === cat}
                  onClick={() => setCategory(cat)}
                  className={`filter-tab ${category === cat ? 'is-active' : ''}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="accordion-list">
            {visibleFaqs.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className={`accordion-item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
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

      <CTASection
        title="Have a Specific Mandate Question?"
        subtitle="Speak directly with an engagement partner to clarify scope, timelines, or NDA requirements."
      />
    </div>
  );
}
