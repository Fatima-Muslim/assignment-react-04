import { useEffect, useMemo, useRef, useState } from 'react';
import Breadcrumb from '../components/Breadcrumb';
import TeamCard from '../components/TeamCard';
import CTASection from '../components/CTASection';
import { TEAM_DATA } from '../data/corporateData';
import { initPageAnimations } from '../utils/gsapAnimations';

export default function Team() {
  const pageRef = useRef(null);
  const [department, setDepartment] = useState('All');

  useEffect(() => {
    return initPageAnimations(pageRef.current);
  }, []);

  const departments = useMemo(
    () => ['All', ...new Set(TEAM_DATA.map((m) => m.department))],
    []
  );

  const visibleMembers = useMemo(() => {
    if (department === 'All') return TEAM_DATA;
    return TEAM_DATA.filter((m) => m.department === department);
  }, [department]);

  return (
    <div ref={pageRef}>
      <Breadcrumb
        title="Leadership & Advisors"
        description="Every BEXON mandate is led directly by managing partners and senior functional directors with deep operating experience."
        crumbs={[{ label: 'Our Team' }]}
      />

      <section className="section">
        <div className="container">
          <div className="section-header-split" data-gsap="reveal">
            <div className="section-header">
              <div className="section-kicker">
                <span className="section-kicker-bar" />
                <span>Advisory Partners</span>
              </div>
              <h2 className="section-title">Filter Partners by Practice</h2>
            </div>

            <div className="filter-tabs" role="tablist" aria-label="Filter team by department">
              {departments.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  role="tab"
                  aria-selected={department === dept}
                  onClick={() => setDepartment(dept)}
                  className={`filter-tab ${department === dept ? 'is-active' : ''}`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          <div className="grid-3">
            {visibleMembers.map((member) => (
              <TeamCard key={member.slug} member={member} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Seeking Executive Advisory Support?"
        subtitle="Connect with a managing partner directly aligned to your sector and strategic priorities."
      />
    </div>
  );
}
