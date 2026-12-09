import { useEffect, useMemo, useRef, useState } from 'react';
import Breadcrumb from '../components/Breadcrumb';
import ProjectCard from '../components/ProjectCard';
import CTASection from '../components/CTASection';
import { PROJECTS_DATA } from '../data/corporateData';
import { initPageAnimations } from '../utils/gsapAnimations';

export default function Projects() {
  const pageRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    return initPageAnimations(pageRef.current);
  }, []);

  const categories = useMemo(
    () => ['All', ...new Set(PROJECTS_DATA.map((p) => p.category))],
    []
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS_DATA;
    return PROJECTS_DATA.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div ref={pageRef}>
      <Breadcrumb
        title="Portfolio & Case Studies"
        description="Selected client engagements demonstrating verified margin improvement, cross-border expansion, and capital optimization."
        crumbs={[{ label: 'Projects' }]}
      />

      <section className="section">
        <div className="container">
          <div className="section-header-split" data-gsap="reveal">
            <div className="section-header">
              <div className="section-kicker">
                <span className="section-kicker-bar section-kicker-bar--mint" />
                <span>Client Mandates</span>
              </div>
              <h2 className="section-title">Filter Case Studies by Sector</h2>
            </div>

            <div className="filter-tabs" role="tablist" aria-label="Filter projects">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`filter-tab ${activeCategory === cat ? 'is-active' : ''}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid-3">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
