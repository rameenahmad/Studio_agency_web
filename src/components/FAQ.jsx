import React from 'react';

const FAQ = () => {
  return (
    <section className="faq-section py-5 reveal-on-scroll bg-light" id="faq">
      <div className="container">
        <div className="text-center">
          <span className="section-label">Questions?</span>
          <h3>Frequently Asked Questions</h3>
          <div className="section-divider mt-4 mb-5"></div>
        </div>
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="accordion" id="faqAccordion">
              <div className="accordion-item border-0 mb-3 shadow-sm rounded">
                <h2 className="accordion-header" id="headingOne">
                  <button className="accordion-button collapsed fw-bold bg-white text-dark" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="false" aria-controls="collapseOne" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    How long does a typical project take?
                  </button>
                </h2>
                <div id="collapseOne" className="accordion-collapse collapse" aria-labelledby="headingOne" data-bs-parent="#faqAccordion">
                  <div className="accordion-body text-muted small bg-white">
                    Depending on the scope, most web design and development projects take between 4 to 8 weeks from initial discovery to final launch.
                  </div>
                </div>
              </div>
              <div className="accordion-item border-0 mb-3 shadow-sm rounded">
                <h2 className="accordion-header" id="headingTwo">
                  <button className="accordion-button collapsed fw-bold bg-white text-dark" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    Do you provide ongoing support?
                  </button>
                </h2>
                <div id="collapseTwo" className="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#faqAccordion">
                  <div className="accordion-body text-muted small bg-white">
                    Yes, we offer monthly maintenance packages to keep your website secure, up-to-date, and performing optimally.
                  </div>
                </div>
              </div>
              <div className="accordion-item border-0 mb-3 shadow-sm rounded">
                <h2 className="accordion-header" id="headingThree">
                  <button className="accordion-button collapsed fw-bold bg-white text-dark" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    What is your payment structure?
                  </button>
                </h2>
                <div id="collapseThree" className="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#faqAccordion">
                  <div className="accordion-body text-muted small bg-white">
                    We typically require a 50% deposit to begin work, 25% upon design approval, and the final 25% before the site goes live.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
