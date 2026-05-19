import React, { useState } from 'react';

const portfolioData = [
  { id: 1, title: 'Threads', category: 'illustration', categoryLabel: 'Illustration', img: 'assets/img/portfolio/1.jpg' },
  { id: 2, title: 'Explore', category: 'design', categoryLabel: 'Graphic Design', img: 'assets/img/portfolio/2.jpg' },
  { id: 3, title: 'Finish', category: 'branding', categoryLabel: 'Identity', img: 'assets/img/portfolio/3.jpg' },
  { id: 4, title: 'Lines', category: 'branding', categoryLabel: 'Branding', img: 'assets/img/portfolio/4.jpg' },
  { id: 5, title: 'Southwest', category: 'design', categoryLabel: 'Website Design', img: 'assets/img/portfolio/5.jpg' },
  { id: 6, title: 'Window', category: 'photography', categoryLabel: 'Photography', img: 'assets/img/portfolio/6.jpg' }
];

const Portfolio = () => {
  const [filter, setFilter] = useState('all');
  const [itemsToShow, setItemsToShow] = useState(3);

  const filteredItems = portfolioData.filter(item => filter === 'all' || item.category === filter);
  const visibleItems = filteredItems.slice(0, itemsToShow);

  const handleFilter = (newFilter) => {
    setFilter(newFilter);
    setItemsToShow(3); // Reset to 3 items when filter changes
  };

  const handleLoadMore = () => {
    setItemsToShow(prev => prev + 3);
  };

  return (
    <div className="portfolio-wrapper">
      <section className="portfolio-section reveal-on-scroll" id="portfolio">
        <div className="container text-center">
          <span className="section-label">Our Work</span>
          <h3>Portfolio</h3>
          <p style={{ fontStyle: 'italic', marginBottom: '30px' }}>A selection of our finest recent projects.</p>
          
          <div className="portfolio-filters mb-5">
            <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => handleFilter('all')}>All</button>
            <button className={`filter-btn ${filter === 'illustration' ? 'active' : ''}`} onClick={() => handleFilter('illustration')}>Illustration</button>
            <button className={`filter-btn ${filter === 'branding' ? 'active' : ''}`} onClick={() => handleFilter('branding')}>Branding</button>
            <button className={`filter-btn ${filter === 'photography' ? 'active' : ''}`} onClick={() => handleFilter('photography')}>Photography</button>
            <button className={`filter-btn ${filter === 'design' ? 'active' : ''}`} onClick={() => handleFilter('design')}>Design</button>
          </div>

          <div className="row portfolio-container">
            {visibleItems.map(item => (
              <div key={item.id} className="col-lg-4 col-md-6 portfolio-item show">
                <div className="card lightbox-trigger" data-img={item.img}>
                  <img src={item.img} className="card-img-top" alt={item.title} />
                  <div className="card-body">
                    <h5 className="card-title">{item.title}</h5>
                    <p className="card-text">{item.categoryLabel}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {itemsToShow < filteredItems.length && (
            <div className="mt-4">
              <button id="load-more-btn" className="btn btn-primary mt-3" onClick={handleLoadMore}>
                Load More
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
