import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MessageSquare, User } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import BlogCard from '../components/BlogCard';
import CTASection from '../components/CTASection';
import { BLOG_DATA } from '../data/corporateData';
import { initPageAnimations } from '../utils/gsapAnimations';

export default function BlogDetails() {
  const { slug } = useParams();
  const pageRef = useRef(null);

  const post = BLOG_DATA.find((b) => b.slug === slug) || BLOG_DATA[0];
  const related = BLOG_DATA.filter((b) => b.slug !== post.slug).slice(0, 2);

  const [comments, setComments] = useState(post.initialComments || []);
  const [commentForm, setCommentForm] = useState({ name: '', email: '', body: '' });
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  useEffect(() => {
    setComments(post.initialComments || []);
    setFeedback({ type: '', text: '' });
    return initPageAnimations(pageRef.current);
  }, [post.slug, post.initialComments]);

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(commentForm.email.trim());
    if (!commentForm.name.trim() || !emailOk || !commentForm.body.trim()) {
      setFeedback({
        type: 'error',
        text: 'Please provide your name, a valid email address, and a comment.',
      });
      return;
    }

    const newComment = {
      id: `comment-${Date.now()}`,
      name: commentForm.name.trim(),
      date: 'Just now',
      body: commentForm.body.trim(),
    };
    setComments((prev) => [newComment, ...prev]);
    setCommentForm({ name: '', email: '', body: '' });
    setFeedback({ type: 'success', text: 'Your comment has been published below.' });
  };

  return (
    <div ref={pageRef}>
      <Breadcrumb
        title={post.title}
        description={post.excerpt}
        crumbs={[
          { label: 'Blog', path: '/blog' },
          { label: post.category },
        ]}
      />

      <section className="section">
        <div className="container details-layout">
          <article className="prose-block" data-gsap="reveal">
            <div className="details-hero-img">
              <img src={post.image} alt={post.title} referrerPolicy="no-referrer" />
            </div>

            <div className="meta-line">
              <span>{post.category}</span>
              <span aria-hidden="true">·</span>
              <span>{post.date}</span>
              <span aria-hidden="true">·</span>
              <span>{post.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>By {post.author}</span>
            </div>

            {post.content.map((paragraph, idx) => (
              <p key={idx} style={{ fontSize: '1.05rem', color: 'var(--color-text)' }}>
                {paragraph}
              </p>
            ))}

            {/* Author Box */}
            <div
              className="sidebar-card sidebar-card--mint"
              style={{ marginTop: '24px', flexDirection: 'row', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}
            >
              <div
                style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-white)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <User size={26} />
              </div>
              <div style={{ flex: 1, minWidth: '220px' }}>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '4px' }}>{post.author}</h3>
                <div style={{ fontSize: '0.9rem', color: 'var(--color-text-subtle)' }}>
                  {post.authorRole}
                </div>
              </div>
              <Link to="/team" className="btn btn-primary">
                <span>View Advisors</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            {/* Comments Section */}
            <div style={{ marginTop: '36px', paddingTop: '32px', borderTop: '1px solid var(--border-hairline)' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                <MessageSquare size={20} />
                <span>Discussion ({comments.length})</span>
              </h3>

              {comments.length > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '28px' }}>
                  {comments.map((c) => (
                    <div
                      key={c.id}
                      style={{
                        padding: '20px 24px',
                        borderRadius: 'var(--radius-md)',
                        backgroundColor: 'var(--color-bg-soft)',
                        border: '1px solid var(--border-hairline)',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <strong style={{ fontFamily: 'var(--font-display)' }}>{c.name}</strong>
                        <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>{c.date}</span>
                      </div>
                      <p style={{ fontSize: '0.95rem' }}>{c.body}</p>
                    </div>
                  ))}
                </div>
              )}

              <div className="form-card">
                <h4 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>Leave a Response</h4>
                {feedback.text && (
                  <div
                    className="form-alert"
                    style={{
                      backgroundColor:
                        feedback.type === 'error' ? 'var(--color-primary)' : 'var(--color-secondary)',
                    }}
                  >
                    <CheckCircle2 size={17} />
                    <span>{feedback.text}</span>
                  </div>
                )}
                <form onSubmit={handleCommentSubmit} className="form-grid" noValidate>
                  <div className="form-field">
                    <label className="form-label" htmlFor="comment-name">Name</label>
                    <input
                      id="comment-name"
                      type="text"
                      className="form-input"
                      value={commentForm.name}
                      onChange={(e) => setCommentForm({ ...commentForm, name: e.target.value })}
                      placeholder="Your name"
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="comment-email">Email</label>
                    <input
                      id="comment-email"
                      type="email"
                      className="form-input"
                      value={commentForm.email}
                      onChange={(e) => setCommentForm({ ...commentForm, email: e.target.value })}
                      placeholder="name@company.com"
                    />
                  </div>
                  <div className="form-field full-span">
                    <label className="form-label" htmlFor="comment-body">Comment</label>
                    <textarea
                      id="comment-body"
                      className="form-textarea"
                      value={commentForm.body}
                      onChange={(e) => setCommentForm({ ...commentForm, body: e.target.value })}
                      placeholder="Share your perspective..."
                    />
                  </div>
                  <div className="form-field full-span">
                    <button type="submit" className="btn btn-primary" style={{ width: 'fit-content' }}>
                      <span>Post Comment</span>
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </article>

          <aside className="details-sidebar">
            <div className="sidebar-card">
              <h3 style={{ fontSize: '1.15rem' }}>Recent Briefings</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {BLOG_DATA.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/blog/${item.slug}`}
                    className={`sidebar-nav-link ${item.slug === post.slug ? 'is-active' : ''}`}
                    style={{ whiteSpace: 'normal' }}
                  >
                    <span>{item.title}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="sidebar-card sidebar-card--pink">
              <h3 style={{ fontSize: '1.15rem' }}>Advisory Briefing</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-subtle)' }}>
                Want to discuss these market trends directly with our partners?
              </p>
              <Link to="/contact" className="btn btn-dark" style={{ width: '100%' }}>
                <span>Contact Our Team</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-header">
            <div className="section-kicker">
              <span className="section-kicker-bar" />
              <span>Continue Reading</span>
            </div>
            <h2 className="section-title">Related Briefings</h2>
          </div>
          <div className="grid-2">
            {related.map((item) => (
              <BlogCard key={item.slug} post={item} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
