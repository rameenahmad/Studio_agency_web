import React from 'react';

const Process = () => {
  return (
    <section className="process-section reveal-on-scroll py-5" id="process">
      <div className="container text-center">
        <span className="section-label">Our Process</span>
        <h3>How We Work</h3>
        <p className="section-sub">A streamlined approach to deliver excellence.</p>
        <div className="section-divider mt-4 mb-5"></div>
        <div className="row process-timeline">
          <div className="col-md-4 mb-4">
            <div className="process-step">
              <div className="step-number" style={{ fontFamily: "'DM Serif Display', serif", fontSize: '3rem', color: 'var(--gold)', opacity: 0.5 }}>01</div>
              <h4 style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.3rem' }}>Discovery</h4>
              <p className="text-muted small">We start by understanding your goals, target audience, and project requirements.</p>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="process-step">
              <div className="step-number" style={{ fontFamily: "'DM Serif Display', serif", fontSize: '3rem', color: 'var(--gold)', opacity: 0.5 }}>02</div>
              <h4 style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.3rem' }}>Design & Build</h4>
              <p className="text-muted small">Our team crafts pixel-perfect designs and robust code to bring your vision to life.</p>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="process-step">
              <div className="step-number" style={{ fontFamily: "'DM Serif Display', serif", fontSize: '3rem', color: 'var(--gold)', opacity: 0.5 }}>03</div>
              <h4 style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.3rem' }}>Launch</h4>
              <p className="text-muted small">After rigorous testing, we launch your product and provide ongoing support.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
