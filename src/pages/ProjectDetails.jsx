import { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Building2, Calendar, MapPin } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import ProjectCard from '../components/ProjectCard';
import CTASection from '../components/CTASection';
import { PROJECTS_DATA } from '../data/corporateData';
import { initPageAnimations } from '../utils/gsapAnimations';

export default function ProjectDetails() {
  const { slug } = useParams();
  const pageRef = useRef(null);

  const currentIndex = Math.max(
    0,
    PROJECTS_DATA.findIndex((p) => p.slug === slug)
  );
  const project = PROJECTS_DATA[currentIndex] || PROJECTS_DATA[0];
  const prevProject =
    PROJECTS_DATA[(currentIndex - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length];
  const nextProject = PROJECTS_DATA[(currentIndex + 1) % PROJECTS_DATA.length];
  const related = PROJECTS_DATA.filter((p) => p.slug !== project.slug).slice(0, 3);

  useEffect(() => {
    return initPageAnimations(pageRef.current);
  }, [project.slug]);

  return (
    <div ref={pageRef}>
      <Breadcrumb
        title={project.title}
        description={project.summary}
        crumbs={[
          { label: 'Projects', path: '/projects' },
          { label: project.client },
        ]}
      />

      <section className="section">
        <div className="container details-layout">
          <div className="prose-block" data-gsap="reveal">
            <div className="details-hero-img">
              <img
                src={project.image}
                alt={project.title}
                referrerPolicy="no-referrer"
              />
            </div>

            <h2>The Executive Challenge</h2>
            <p>{project.challenge}</p>

            <h2>BEXON Advisory Architecture</h2>
            <p>{project.solution}</p>

            <h3>Verified Financial &amp; Operational Impact</h3>
            <div className="grid-3">
              {project.results.map((res, idx) => (
                <div
                  key={res.label}
                  className="stat-card"
                  style={{
                    backgroundColor:
                      idx === 0
                        ? 'var(--color-primary)'
                        : idx === 1
                        ? 'var(--color-secondary)'
                        : 'var(--color-bg-soft)',
                  }}
                >
                  <div className="hero-metric-value tabular-nums">{res.value}</div>
                  <div style={{ fontSize: '0.925rem', fontWeight: 600 }}>{res.label}</div>
                </div>
              ))}
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: '16px',
                flexWrap: 'wrap',
                paddingTop: '28px',
                marginTop: '16px',
                borderTop: '1px solid var(--border-hairline)',
              }}
            >
              <Link to={`/projects/${prevProject.slug}`} className="btn btn-outline">
                <ArrowLeft size={16} />
                <span>Previous: {prevProject.client}</span>
              </Link>
              <Link to={`/projects/${nextProject.slug}`} className="btn btn-secondary">
                <span>Next: {nextProject.client}</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <aside className="details-sidebar">
            <div className="sidebar-card sidebar-card--mint">
              <h3 style={{ fontSize: '1.15rem' }}>Engagement Overview</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Building2 size={17} />
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Client</div>
                    <div style={{ fontWeight: 600 }}>{project.client}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <MapPin size={17} />
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Region</div>
                    <div style={{ fontWeight: 600 }}>{project.location}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Calendar size={17} />
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Duration</div>
                    <div style={{ fontWeight: 600 }}>{project.timeline}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="sidebar-card sidebar-card--pink">
              <h3 style={{ fontSize: '1.15rem' }}>Headline Outcome</h3>
              <div className="hero-metric-value tabular-nums">{project.impactMetric}</div>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-subtle)' }}>
                Interested in how this methodology applies to your organization?
              </p>
              <Link to="/contact" className="btn btn-dark" style={{ width: '100%' }}>
                <span>Discuss Similar Scope</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-header" data-gsap="reveal">
            <div className="section-kicker">
              <span className="section-kicker-bar" />
              <span>More Case Studies</span>
            </div>
            <h2 className="section-title">Related Client Mandates</h2>
          </div>

          <div className="grid-3">
            {related.map((item) => (
              <ProjectCard key={item.slug} project={item} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
