import React from 'react';

const Testimonials = () => {
  return (
    <section className="testimonials-section py-5 reveal-on-scroll" id="testimonials">
      <div className="container text-center">
        <span className="section-label">Testimonials</span>
        <h3>What Our Clients Say</h3>
        <div className="section-divider mt-4 mb-5"></div>
        
        <div id="testimonialCarousel" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-inner">
            <div className="carousel-item active">
              <div className="d-flex justify-content-center">
                <div className="col-md-8">
                  <p className="lead fst-italic text-muted">"The team delivered beyond our expectations. Their attention to detail and creative approach made our new website a huge success."</p>
                  <h5 className="mt-4 mb-0" style={{ fontFamily: "'DM Serif Display', serif" }}>- Sarah Jenkins</h5>
                  <p className="text-muted small">CEO, TechNova</p>
                </div>
              </div>
            </div>
            <div className="carousel-item">
              <div className="d-flex justify-content-center">
                <div className="col-md-8">
                  <p className="lead fst-italic text-muted">"Working with this studio was a breeze. They understood our brand immediately and translated it into a stunning digital experience."</p>
                  <h5 className="mt-4 mb-0" style={{ fontFamily: "'DM Serif Display', serif" }}>- David Chen</h5>
                  <p className="text-muted small">Marketing Director, Bloom</p>
                </div>
              </div>
            </div>
            <div className="carousel-item">
              <div className="d-flex justify-content-center">
                <div className="col-md-8">
                  <p className="lead fst-italic text-muted">"Professional, responsive, and incredibly talented. I highly recommend them for any branding or web design needs."</p>
                  <h5 className="mt-4 mb-0" style={{ fontFamily: "'DM Serif Display', serif" }}>- Emily Stanton</h5>
                  <p className="text-muted small">Founder, Artisan Goods</p>
                </div>
              </div>
            </div>
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#testimonialCarousel" data-bs-slide="prev" style={{ filter: 'invert(1)' }}>
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#testimonialCarousel" data-bs-slide="next" style={{ filter: 'invert(1)' }}>
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
