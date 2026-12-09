import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function CTASection({
  title = 'Ready to Align Strategy With Measurable Capital Returns?',
  subtitle = 'Schedule an exploratory scoping conversation with a BEXON Managing Partner in Zurich, London, or New York.',
}) {
  return (
    <section className="cta-section" data-gsap="reveal">
      <div className="container">
        <div className="cta-box">
          <div className="cta-copy">
            <div className="section-kicker">
              <span className="section-kicker-bar" />
              <span>Advisory Consultation</span>
            </div>
            <h2 className="section-title">{title}</h2>
            <p className="section-subtitle">{subtitle}</p>
          </div>
          <div className="cta-actions">
            <Link to="/contact" className="btn btn-primary">
              <span>Schedule Consultation</span>
              <ArrowRight size={16} />
            </Link>
            <Link to="/pricing" className="btn btn-outline">
              <span>View Retainer Tiers</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
