import React from 'react';

const Pricing = () => {
  return (
    <section className="pricing-section py-5 reveal-on-scroll bg-light" id="pricing">
      <div className="container text-center">
        <span className="section-label">Plans</span>
        <h3>Pricing</h3>
        <div className="section-divider mt-4 mb-5"></div>
        <div className="row justify-content-center">
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="card pricing-card h-100 border-0 shadow-sm text-center p-4">
              <div className="card-body">
                <h5 className="card-title text-uppercase mb-3" style={{ fontSize: '0.8rem', letterSpacing: '0.15em', color: 'var(--gold-dark)', fontWeight: 600 }}>Basic</h5>
                <h2 className="card-price mb-4 font-weight-bold" style={{ fontFamily: "'DM Serif Display', serif", fontSize: '3rem' }}>$99<span className="text-muted small fs-6">/mo</span></h2>
                <ul className="list-unstyled mb-4 text-start d-inline-block">
                  <li className="mb-2"><i className="bi bi-check text-success me-2"></i>1 Project</li>
                  <li className="mb-2"><i className="bi bi-check text-success me-2"></i>Basic Support</li>
                  <li className="mb-2 text-muted"><i className="bi bi-x me-2"></i>Analytics</li>
                  <li className="mb-2 text-muted"><i className="bi bi-x me-2"></i>Custom Domain</li>
                </ul>
                <button className="btn w-100" style={{ border: '1px solid var(--border)', transition: 'all 0.3s' }} onMouseOver={(e) => e.target.style.background='var(--gold)'} onMouseOut={(e) => e.target.style.background='transparent'}>Choose Basic</button>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="card pricing-card h-100 border-0 shadow text-center p-4" style={{ borderTop: '4px solid var(--gold)', transform: 'scale(1.05)', zIndex: 1 }}>
              <div className="card-body">
                <span className="badge position-absolute top-0 start-50 translate-middle rounded-pill px-3 py-2" style={{ background: 'var(--gold)', color: 'var(--ink)' }}>Most Popular</span>
                <h5 className="card-title text-uppercase mb-3" style={{ fontSize: '0.8rem', letterSpacing: '0.15em', color: 'var(--gold-dark)', fontWeight: 600 }}>Pro</h5>
                <h2 className="card-price mb-4 font-weight-bold" style={{ fontFamily: "'DM Serif Display', serif", fontSize: '3rem' }}>$199<span className="text-muted small fs-6">/mo</span></h2>
                <ul className="list-unstyled mb-4 text-start d-inline-block">
                  <li className="mb-2"><i className="bi bi-check text-success me-2"></i>5 Projects</li>
                  <li className="mb-2"><i className="bi bi-check text-success me-2"></i>Priority Support</li>
                  <li className="mb-2"><i className="bi bi-check text-success me-2"></i>Analytics</li>
                  <li className="mb-2 text-muted"><i className="bi bi-x me-2"></i>Custom Domain</li>
                </ul>
                <button className="btn btn-primary w-100">Choose Pro</button>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="card pricing-card h-100 border-0 shadow-sm text-center p-4">
              <div className="card-body">
                <h5 className="card-title text-uppercase mb-3" style={{ fontSize: '0.8rem', letterSpacing: '0.15em', color: 'var(--gold-dark)', fontWeight: 600 }}>Enterprise</h5>
                <h2 className="card-price mb-4 font-weight-bold" style={{ fontFamily: "'DM Serif Display', serif", fontSize: '3rem' }}>$399<span className="text-muted small fs-6">/mo</span></h2>
                <ul className="list-unstyled mb-4 text-start d-inline-block">
                  <li className="mb-2"><i className="bi bi-check text-success me-2"></i>Unlimited Projects</li>
                  <li className="mb-2"><i className="bi bi-check text-success me-2"></i>24/7 Support</li>
                  <li className="mb-2"><i className="bi bi-check text-success me-2"></i>Advanced Analytics</li>
                  <li className="mb-2"><i className="bi bi-check text-success me-2"></i>Custom Domain</li>
                </ul>
                <button className="btn w-100" style={{ border: '1px solid var(--border)', transition: 'all 0.3s' }} onMouseOver={(e) => e.target.style.background='var(--gold)'} onMouseOut={(e) => e.target.style.background='transparent'}>Choose Enterprise</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
