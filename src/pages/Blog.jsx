import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import BlogCard from '../components/BlogCard';
import CTASection from '../components/CTASection';
import { BLOG_DATA } from '../data/corporateData';
import { initPageAnimations } from '../utils/gsapAnimations';

export default function Blog() {
  const pageRef = useRef(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    return initPageAnimations(pageRef.current);
  }, []);

  const categories = useMemo(
    () => ['All', ...new Set(BLOG_DATA.map((p) => p.category))],
    []
  );

  const filteredPosts = useMemo(() => {
    return BLOG_DATA.filter((post) => {
      const matchesCat = selectedCategory === 'All' || post.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, query]);

  return (
    <div ref={pageRef}>
      <Breadcrumb
        title="Insights & Briefings"
        description="Research, executive essays, and operational guides authored by BEXON partners across capital markets and operations."
        crumbs={[{ label: 'Blog' }]}
      />

      <section className="section">
        <div className="container details-layout">
          <div>
            {filteredPosts.length === 0 ? (
              <div
                className="sidebar-card"
                style={{ textAlign: 'center', padding: '48px 24px' }}
              >
                <h3>No matching briefings found</h3>
                <p>Try clearing your search filter or switching categories.</p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setSelectedCategory('All');
                  }}
                  className="btn btn-primary"
                  style={{ width: 'fit-content', margin: '0 auto' }}
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid-2">
                {filteredPosts.map((post) => (
                  <BlogCard key={post.slug} post={post} />
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="details-sidebar">
            <div className="sidebar-card">
              <h3 style={{ fontSize: '1.1rem' }}>Search Briefings</h3>
              <div style={{ position: 'relative' }}>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Keyword or author..."
                  aria-label="Search articles"
                  className="form-input"
                  style={{ paddingRight: '42px' }}
                />
                <Search
                  size={17}
                  style={{
                    position: 'absolute',
                    right: '14px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--color-text-muted)',
                  }}
                />
              </div>
            </div>

            <div className="sidebar-card sidebar-card--mint">
              <h3 style={{ fontSize: '1.1rem' }}>Topics</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`sidebar-nav-link ${selectedCategory === cat ? 'is-active' : ''}`}
                  >
                    <span>{cat}</span>
                    <ArrowRight size={15} />
                  </button>
                ))}
              </div>
            </div>

            <div className="sidebar-card sidebar-card--pink">
              <h3 style={{ fontSize: '1.1rem' }}>Featured Research</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-subtle)' }}>
                {BLOG_DATA[0].title}
              </p>
              <Link to={`/blog/${BLOG_DATA[0].slug}`} className="btn btn-dark" style={{ width: '100%' }}>
                <span>Read Report</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
