import React from 'react';

const Team = () => {
  return (
    <section className="team-section reveal-on-scroll" id="team">
      <div className="container text-center">
        <span className="section-label">The People</span>
        <h3>Our Amazing Team</h3>
        <p style={{ fontStyle: 'italic' }}>Meet the talented individuals behind our success.</p>
        <div className="section-divider mt-4 mb-5"></div>
        <div className="row">
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="team-member">
              <div className="team-img">
                <img src="assets/img/team/1.jpg" alt="John Doe" />
              </div>
              <div className="team-info">
                <h5 className="card-title">Parveen Anand</h5>
                <p className="card-text">Lead Designer</p>
                <div className="social-icons">
                  <a href="#"><i className="bi bi-facebook"></i></a>
                  <a href="#"><i className="bi bi-twitter"></i></a>
                  <a href="#"><i className="bi bi-linkedin"></i></a>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="team-member">
              <div className="team-img">
                <img src="assets/img/team/2.jpg" alt="Jane Smith" />
              </div>
              <div className="team-info">
                <h5 className="card-title">Diana Peterson</h5>
                <p className="card-text">Lead Marketer</p>
                <div className="social-icons">
                  <a href="#"><i className="bi bi-facebook"></i></a>
                  <a href="#"><i className="bi bi-twitter"></i></a>
                  <a href="#"><i className="bi bi-linkedin"></i></a>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="team-member">
              <div className="team-img">
                <img src="assets/img/team/3.jpg" alt="Mike Johnson" />
              </div>
              <div className="team-info">
                <h5 className="card-title">Larry Parker</h5>
                <p className="card-text">Lead Developer</p>
                <div className="social-icons">
                  <a href="#"><i className="bi bi-facebook"></i></a>
                  <a href="#"><i className="bi bi-twitter"></i></a>
                  <a href="#"><i className="bi bi-linkedin"></i></a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="text">
          <p>Our team is composed of passionate creators, strategic thinkers, and technical experts. We collaborate closely with our clients to ensure every project not only meets but exceeds expectations.</p>
          <p>Together, we transform complex challenges into elegant digital solutions.</p>
        </div>
      </div>
    </section>
  );
};

export default Team;
