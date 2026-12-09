import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function TeamCard({ member }) {
  return (
    <article className="team-card">
      <Link to={`/team/${member.slug}`} className="team-portrait" aria-label={member.name}>
        {member.image ? (
          <img
            src={member.image}
            alt={member.name}
            referrerPolicy="no-referrer"
            loading="lazy"
          />
        ) : (
          <div className="team-monogram-card">
            <div className="team-monogram-circle">{member.initials}</div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.875rem',
                fontWeight: 600,
                color: 'var(--color-text-subtle)',
              }}
            >
              {member.department} · {member.location}
            </div>
          </div>
        )}
      </Link>

      <div className="team-info">
        <div>
          <h3 className="team-name">
            <Link to={`/team/${member.slug}`}>{member.name}</Link>
          </h3>
          <div className="team-role">{member.role}</div>
        </div>
        <Link
          to={`/team/${member.slug}`}
          className="btn-icon"
          aria-label={`View profile for ${member.name}`}
        >
          <ArrowRight size={17} />
        </Link>
      </div>
    </article>
  );
}
