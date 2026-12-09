import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Layers,
  LineChart,
  Lock,
  ShieldCheck,
  Users,
} from 'lucide-react';

const ICON_MAP = {
  Compass,
  LineChart,
  Layers,
  ShieldCheck,
  Lock,
  Users,
};

export default function ServiceCard({ service }) {
  const IconComponent = ICON_MAP[service.icon] || Compass;

  return (
    <article className={`service-card ${service.featured ? 'is-featured' : ''}`}>
      <div>
        <div className="service-card-top">
          <div className="service-icon-box" aria-hidden="true">
            <IconComponent size={24} strokeWidth={1.8} />
          </div>
          <span className="service-number tabular-nums">{service.number}</span>
        </div>

        <div style={{ marginTop: '22px' }}>
          <h3 className="service-title">{service.title}</h3>
          <p className="service-desc">{service.shortDesc}</p>
        </div>
      </div>

      <Link to={`/services/${service.slug}`} className="service-link">
        <span>Explore Service</span>
        <ArrowRight size={16} />
      </Link>
    </article>
  );
}
