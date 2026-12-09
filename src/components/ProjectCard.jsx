import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <Link to={`/projects/${project.slug}`} className="project-thumb" aria-label={project.title}>
        <img
          src={project.image}
          alt={project.title}
          referrerPolicy="no-referrer"
          loading="lazy"
        />
      </Link>
      <div className="project-body">
        <div className="meta-line">
          <span>{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.client}</span>
          <span aria-hidden="true">·</span>
          <span>{project.timeline}</span>
        </div>

        <h3 className="project-title">
          <Link to={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>

        <p style={{ fontSize: '0.9375rem' }}>{project.summary}</p>

        <Link to={`/projects/${project.slug}`} className="project-outcome">
          <span className="tabular-nums">{project.impactMetric}</span>
          <ArrowUpRight size={18} />
        </Link>
      </div>
    </article>
  );
}
