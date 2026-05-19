import React, { useState } from 'react';

const Contact = () => {
  const [validated, setValidated] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (form.checkValidity() === false) {
      e.stopPropagation();
      setValidated(true);
    } else {
      setValidated(false);
      form.reset();
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
  };

  return (
    <>
      <section className="contact-section reveal-on-scroll" id="contact">
        <div className="container-fluid contact-bg">
          <h3 className="text-center text-white">Contact Us</h3>
          <p className="text-center text-white" style={{ fontStyle: 'italic' }}>We'd love to hear from you. Drop us a message below.</p>
          <div className="row justify-content-center align-items-center">
            <div className="col-md-8">
              <form id="contactForm" className={`needs-validation ${validated ? 'was-validated' : ''}`} noValidate onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6">
                    <div className="mb-4 position-relative">
                      <input type="text" className="form-control" id="name" placeholder="Your name*" required style={{ height: '70px' }} />
                      <div className="invalid-feedback text-start position-absolute w-100" style={{ bottom: '-22px', fontSize: '0.75rem' }}>Please provide your name.</div>
                    </div>
                    <div className="mb-4 position-relative">
                      <input type="tel" className="form-control" id="phone" placeholder="Your phone number*" required style={{ height: '70px' }} />
                      <div className="invalid-feedback text-start position-absolute w-100" style={{ bottom: '-22px', fontSize: '0.75rem' }}>Please provide a valid phone number.</div>
                    </div>
                    <div className="mb-4 position-relative">
                      <input type="email" className="form-control" id="email" placeholder="Your email*" required style={{ height: '70px' }} />
                      <div className="invalid-feedback text-start position-absolute w-100" style={{ bottom: '-22px', fontSize: '0.75rem' }}>Please provide a valid email.</div>
                    </div>
                  </div>
                  <div className="col-md-6 mb-4 position-relative">
                    <textarea className="form-control" id="message" rows="9" placeholder="Your message*" required></textarea>
                    <div className="invalid-feedback text-start position-absolute w-100" style={{ bottom: '-22px', fontSize: '0.75rem' }}>Please enter a message.</div>
                  </div>
                </div>
                <div className="text-center mt-2">
                  <button type="submit" className="btn btn-primary">Send Message</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Toast Notification */}
      <div className="toast-container position-fixed bottom-0 end-0 p-3" style={{ zIndex: 10050 }}>
        <div className={`toast align-items-center text-white bg-success border-0 ${showToast ? 'show' : 'hide'}`} role="alert" aria-live="assertive" aria-atomic="true">
          <div className="d-flex">
            <div className="toast-body">
              Message sent successfully! We'll get back to you soon.
            </div>
            <button type="button" className="btn-close btn-close-white me-2 m-auto" onClick={() => setShowToast(false)} aria-label="Close"></button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
