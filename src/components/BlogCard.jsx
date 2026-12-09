import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function BlogCard({ post }) {
  return (
    <article className="blog-card">
      <Link to={`/blog/${post.slug}`} className="blog-thumb" aria-label={post.title}>
        <img
          src={post.image}
          alt={post.title}
          referrerPolicy="no-referrer"
          loading="lazy"
        />
      </Link>
      <div className="blog-body">
        <div className="meta-line">
          <span>{post.category}</span>
          <span aria-hidden="true">·</span>
          <span>{post.date}</span>
          <span aria-hidden="true">·</span>
          <span>{post.readTime}</span>
        </div>

        <h3 className="blog-title">
          <Link to={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>

        <p style={{ fontSize: '0.9375rem' }}>{post.excerpt}</p>

        <Link to={`/blog/${post.slug}`} className="blog-readmore">
          <span>Read Briefing</span>
          <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
}
