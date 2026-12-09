import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Menu,
  Search,
  X,
} from 'lucide-react';
import {
  BLOG_DATA,
  FAQ_DATA,
  PROJECTS_DATA,
  SERVICES_DATA,
  TEAM_DATA,
} from '../data/corporateData';

export default function Header() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const searchIndex = useMemo(() => {
    const items = [];
    SERVICES_DATA.forEach((s) =>
      items.push({
        type: 'Service',
        title: s.title,
        subtitle: s.category,
        path: `/services/${s.slug}`,
      })
    );
    PROJECTS_DATA.forEach((p) =>
      items.push({
        type: 'Case Study',
        title: p.title,
        subtitle: `${p.client} · ${p.category}`,
        path: `/projects/${p.slug}`,
      })
    );
    TEAM_DATA.forEach((t) =>
      items.push({
        type: 'Advisor',
        title: t.name,
        subtitle: t.role,
        path: `/team/${t.slug}`,
      })
    );
    BLOG_DATA.forEach((b) =>
      items.push({
        type: 'Article',
        title: b.title,
        subtitle: `${b.category} · ${b.date}`,
        path: `/blog/${b.slug}`,
      })
    );
    FAQ_DATA.forEach((f) =>
      items.push({
        type: 'FAQ',
        title: f.question,
        subtitle: f.category,
        path: '/faq',
      })
    );
    return items;
  }, []);

  const filteredResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return searchIndex.slice(0, 6);
    return searchIndex.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q)
    );
  }, [searchQuery, searchIndex]);

  const handleSelectResult = (path) => {
    setSearchOpen(false);
    setSearchQuery('');
    navigate(path);
  };

  return (
    <>
      <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}>
        <div className="container header-inner">
          {/* Brand Logo */}
          <Link to="/" className="brand-logo" aria-label="BEXON Home">
            <svg
              width="34"
              height="34"
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="32" height="32" rx="9" fill="#DDF2E9" stroke="#30343B" strokeWidth="1.5" />
              <path
                d="M11 11H19.5C22.2614 11 24.5 13.0147 24.5 15.5C24.5 17.0752 23.6064 18.4622 22.25 19.2662C23.8965 19.992 25 21.5299 25 23.3C25 25.8957 22.6607 28 19.775 28H11V11Z"
                fill="#F9E3ED"
                stroke="#30343B"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <line x1="11" y1="19.3" x2="21.5" y2="19.3" stroke="#30343B" strokeWidth="1.6" />
            </svg>
            <span>BEXON</span>
          </Link>

          {/* Desktop Navigation with Dropdowns & Multi-Level Submenus */}
          <nav className="main-nav" aria-label="Main navigation">
            <div className="nav-item">
              <NavLink
                to="/"
                end
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              >
                Home
              </NavLink>
            </div>

            <div className="nav-item">
              <NavLink
                to="/about"
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              >
                <span>Company</span>
                <ChevronDown size={15} className="nav-chevron" />
              </NavLink>
              <div className="dropdown-menu">
                <NavLink to="/about" className="dropdown-link">
                  <span>About Us</span>
                </NavLink>
                <NavLink to="/team" className="dropdown-link">
                  <span>Leadership Team</span>
                </NavLink>
                <NavLink to="/pricing" className="dropdown-link">
                  <span>Pricing Plans</span>
                </NavLink>
                <NavLink to="/faq" className="dropdown-link">
                  <span>FAQ</span>
                </NavLink>
              </div>
            </div>

            <div className="nav-item">
              <NavLink
                to="/services"
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              >
                <span>Services</span>
                <ChevronDown size={15} className="nav-chevron" />
              </NavLink>
              <div className="dropdown-menu">
                <NavLink to="/services" end className="dropdown-link">
                  <span>All Services</span>
                </NavLink>
                <div className="dropdown-item">
                  <Link to={`/services/${SERVICES_DATA[0].slug}`} className="dropdown-link">
                    <span>Service Details</span>
                    <ChevronRight size={15} />
                  </Link>
                  <div className="dropdown-submenu">
                    {SERVICES_DATA.map((service) => (
                      <NavLink
                        key={service.slug}
                        to={`/services/${service.slug}`}
                        className="dropdown-link"
                      >
                        <span>{service.title.split('&')[0].trim()}</span>
                      </NavLink>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="nav-item">
              <NavLink
                to="/projects"
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              >
                <span>Projects</span>
                <ChevronDown size={15} className="nav-chevron" />
              </NavLink>
              <div className="dropdown-menu">
                <NavLink to="/projects" end className="dropdown-link">
                  <span>All Case Studies</span>
                </NavLink>
                <div className="dropdown-item">
                  <Link to={`/projects/${PROJECTS_DATA[0].slug}`} className="dropdown-link">
                    <span>Project Details</span>
                    <ChevronRight size={15} />
                  </Link>
                  <div className="dropdown-submenu">
                    {PROJECTS_DATA.slice(0, 4).map((project) => (
                      <NavLink
                        key={project.slug}
                        to={`/projects/${project.slug}`}
                        className="dropdown-link"
                      >
                        <span>{project.client}</span>
                      </NavLink>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="nav-item">
              <NavLink
                to="/blog"
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              >
                <span>Insights</span>
                <ChevronDown size={15} className="nav-chevron" />
              </NavLink>
              <div className="dropdown-menu">
                <NavLink to="/blog" end className="dropdown-link">
                  <span>Blog &amp; Briefings</span>
                </NavLink>
                <NavLink to={`/blog/${BLOG_DATA[0].slug}`} className="dropdown-link">
                  <span>Featured Article</span>
                </NavLink>
                <NavLink to="/contact" className="dropdown-link">
                  <span>Contact Us</span>
                </NavLink>
              </div>
            </div>
          </nav>

          {/* Header Actions */}
          <div className="header-actions">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="btn-icon"
              aria-label="Search site"
            >
              <Search size={18} />
            </button>

            <Link to="/contact" className="btn btn-primary header-contact-btn">
              <span>Contact Us</span>
              <ArrowRight size={16} />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="btn-icon mobile-menu-toggle"
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Search Overlay */}
      {searchOpen && (
        <div
          className="search-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Search BEXON"
          onClick={() => setSearchOpen(false)}
        >
          <div className="search-modal" onClick={(e) => e.stopPropagation()}>
            <div className="search-input-bar">
              <Search size={20} />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search services, case studies, advisors, or articles..."
                className="search-input"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="btn-icon"
                aria-label="Close search"
              >
                <X size={18} />
              </button>
            </div>
            <div className="search-results">
              {filteredResults.length === 0 ? (
                <div style={{ padding: '24px', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                  No matching pages found for &ldquo;{searchQuery}&rdquo;.
                </div>
              ) : (
                filteredResults.map((item, idx) => (
                  <button
                    key={`${item.path}-${idx}`}
                    type="button"
                    onClick={() => handleSelectResult(item.path)}
                    className="search-result-item"
                  >
                    <div>
                      <div style={{ fontWeight: 600, color: 'var(--color-text)' }}>
                        {item.title}
                      </div>
                      <div className="search-result-meta">
                        {item.type} · {item.subtitle}
                      </div>
                    </div>
                    <ArrowRight size={16} />
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="mobile-drawer" onClick={() => setMobileOpen(false)}>
          <div className="mobile-drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-drawer-header">
              <Link to="/" className="brand-logo" onClick={() => setMobileOpen(false)}>
                <span>BEXON</span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="btn-icon"
                aria-label="Close menu"
              >
                <X size={18} />
              </button>
            </div>

            <nav className="mobile-nav-list" aria-label="Mobile navigation">
              <Link to="/" className="mobile-nav-group-btn" onClick={() => setMobileOpen(false)}>
                <span>Home</span>
              </Link>

              <div>
                <button
                  type="button"
                  className="mobile-nav-group-btn"
                  onClick={() => setMobileGroup(mobileGroup === 'company' ? '' : 'company')}
                >
                  <span>Company</span>
                  <ChevronDown size={16} />
                </button>
                {mobileGroup === 'company' && (
                  <div className="mobile-sublinks">
                    <Link to="/about" className="mobile-sublink">About Us</Link>
                    <Link to="/team" className="mobile-sublink">Our Team</Link>
                    <Link to="/pricing" className="mobile-sublink">Pricing Plans</Link>
                    <Link to="/faq" className="mobile-sublink">FAQ</Link>
                  </div>
                )}
              </div>

              <div>
                <button
                  type="button"
                  className="mobile-nav-group-btn"
                  onClick={() => setMobileGroup(mobileGroup === 'services' ? '' : 'services')}
                >
                  <span>Services</span>
                  <ChevronDown size={16} />
                </button>
                {mobileGroup === 'services' && (
                  <div className="mobile-sublinks">
                    <Link to="/services" className="mobile-sublink">All Services</Link>
                    {SERVICES_DATA.slice(0, 4).map((s) => (
                      <Link key={s.slug} to={`/services/${s.slug}`} className="mobile-sublink">
                        {s.title.split('&')[0].trim()}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <button
                  type="button"
                  className="mobile-nav-group-btn"
                  onClick={() => setMobileGroup(mobileGroup === 'projects' ? '' : 'projects')}
                >
                  <span>Projects</span>
                  <ChevronDown size={16} />
                </button>
                {mobileGroup === 'projects' && (
                  <div className="mobile-sublinks">
                    <Link to="/projects" className="mobile-sublink">All Case Studies</Link>
                    {PROJECTS_DATA.slice(0, 3).map((p) => (
                      <Link key={p.slug} to={`/projects/${p.slug}`} className="mobile-sublink">
                        {p.client}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link to="/blog" className="mobile-nav-group-btn">
                <span>Blog &amp; Articles</span>
              </Link>
              <Link to="/contact" className="mobile-nav-group-btn">
                <span>Contact Us</span>
              </Link>
            </nav>

            <Link to="/contact" className="btn btn-primary" style={{ marginTop: 'auto' }}>
              <span>Schedule Consultation</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
