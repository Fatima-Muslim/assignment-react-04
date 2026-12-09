import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function Breadcrumb({ title, description, crumbs = [] }) {
  return (
    <section className="page-banner">
      <div className="container">
        <div className="page-banner-inner">
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            {crumbs.map((crumb, index) => (
              <span
                key={`${crumb.label}-${index}`}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
              >
                <ChevronRight size={15} />
                {crumb.path ? (
                  <Link to={crumb.path}>{crumb.label}</Link>
                ) : (
                  <span className="breadcrumb-current">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>

          <h1 className="page-banner-title">{title}</h1>
          {description && <p className="page-banner-desc">{description}</p>}
        </div>
      </div>
    </section>
  );
}
