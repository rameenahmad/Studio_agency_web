import React, { useState } from 'react';

const BlogCard = ({ date, title, desc, img }) => {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="col-md-4 mb-4">
      <div className="card blog-card h-100 border-0 text-start">
        <div className="skeleton-img-wrapper" style={{ height: '220px', overflow: 'hidden', borderRadius: '4px' }}>
          <img 
            src={img} 
            className={`card-img-top ${!loaded ? 'skeleton-loading' : ''}`} 
            alt={title} 
            style={{ objectFit: 'cover', height: '100%', opacity: loaded ? 1 : 0.7 }}
            onLoad={() => setLoaded(true)}
          />
        </div>
        <div className="card-body px-0 py-3">
          <p className="text-muted small mb-2 text-uppercase" style={{ letterSpacing: '0.1em', fontSize: '0.7rem' }}>{date}</p>
          <h5 className="card-title mb-2" style={{ fontFamily: "'DM Serif Display', serif" }}>{title}</h5>
          <p className="card-text text-muted small">{desc}</p>
          <a href="#" className="text-decoration-none" style={{ color: 'var(--gold-dark)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600 }}>
            Read More <i className="bi bi-arrow-right"></i>
          </a>
        </div>
      </div>
    </div>
  );
};

const Blog = () => {
  return (
    <section className="blog-section py-5 reveal-on-scroll" id="blog">
      <div className="container text-center">
        <span className="section-label">Latest News</span>
        <h3>Our Blog</h3>
        <div className="section-divider mt-4 mb-5"></div>
        <div className="row">
          <BlogCard date="Design &bull; Oct 12" title="The Future of Web Design" desc="Explore the upcoming trends that will shape digital experiences in the next year." img="assets/img/portfolio/1.jpg" />
          <BlogCard date="Development &bull; Sep 28" title="Optimizing Applications" desc="Learn how to improve performance and user experience in your projects." img="assets/img/portfolio/2.jpg" />
          <BlogCard date="Business &bull; Sep 15" title="Scaling Your Digital Agency" desc="Practical tips for growing your client base and scaling operations effectively." img="assets/img/portfolio/3.jpg" />
        </div>
      </div>
    </section>
  );
};

export default Blog;
