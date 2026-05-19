import React from 'react';

const About = () => {
  return (
    <section className="icons-section reveal-on-scroll" id="about">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-4 col-md-6">
            <div className="feature-card">
              <div className="feature-icon"><i className="bi bi-cart"></i></div>
              <h2>E-commerce</h2>
              <p>We build scalable online stores optimized for high conversion rates.</p>
              <p>Our platforms integrate seamless payment gateways and inventory management.</p>
              <p>Start selling globally today.</p>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="feature-card">
              <div className="feature-icon"><i className="bi bi-laptop"></i></div>
              <h2>Responsive Design</h2>
              <p>Our websites look stunning on any device, from massive desktops to small smartphones.</p>
              <p>We prioritize fluid layouts and fast loading times.</p>
              <p>Reach your mobile audience effortlessly.</p>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="feature-card">
              <div className="feature-icon"><i className="bi bi-lock"></i></div>
              <h2>Web Security</h2>
              <p>Protecting your user data is our highest priority.</p>
              <p>We implement industry-leading encryption and robust defense mechanisms.</p>
              <p>Keep your digital assets safe and secure.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
