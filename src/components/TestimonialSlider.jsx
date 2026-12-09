import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/corporateData';

export default function TestimonialSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef(0);

  const totalSlides = TESTIMONIALS_DATA.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta > 45) handlePrev();
    if (delta < -45) handleNext();
  };

  const visibleItems = [
    TESTIMONIALS_DATA[activeIndex],
    TESTIMONIALS_DATA[(activeIndex + 1) % totalSlides],
  ];

  return (
    <div
      className="testimonial-slider-wrap"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="testimonial-track">
        {visibleItems.map((item) => (
          <article key={item.id} className="testimonial-card">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                <div className="testimonial-quote-icon" aria-hidden="true">
                  <Quote size={20} />
                </div>
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.875rem',
                    fontWeight: 700,
                    padding: '6px 12px',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--color-secondary)',
                    color: 'var(--color-text)',
                  }}
                >
                  {item.outcome}
                </span>
              </div>
              <p className="testimonial-quote">&ldquo;{item.quote}&rdquo;</p>
            </div>

            <div className="testimonial-author">
              <div>
                <div className="testimonial-author-name">{item.name}</div>
                <div className="testimonial-author-role">
                  {item.role} · {item.company}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="slider-controls">
        <div className="slider-dots" role="tablist" aria-label="Testimonial slides">
          {TESTIMONIALS_DATA.map((item, index) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={`View testimonial ${index + 1}`}
              onClick={() => setActiveIndex(index)}
              className={`slider-dot ${index === activeIndex ? 'is-active' : ''}`}
            />
          ))}
        </div>

        <div className="slider-arrows">
          <button
            type="button"
            onClick={handlePrev}
            className="btn-icon"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={19} />
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="btn-icon"
            aria-label="Next testimonial"
          >
            <ChevronRight size={19} />
          </button>
        </div>
      </div>
    </div>
  );
}
