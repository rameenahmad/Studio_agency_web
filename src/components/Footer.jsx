import React from 'react';

const Footer = () => {
  return (
    <footer className="footer bg-white py-3 reveal-on-scroll">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-4 text-md-start text-center mb-3 mb-md-0">
            <p className="mb-0">&copy; Your Website 2023</p>
          </div>
          <div className="col-md-4 text-center" style={{ fontSize: '1.8rem' }}>
            <a href="#"><i className="bi bi-facebook"></i></a>
            <a href="#"><i className="bi bi-twitter"></i></a>
            <a href="#"><i className="bi bi-linkedin"></i></a>
          </div>
          <div className="col-md-4 text-md-end text-center">
            <a href="#" className="text-dark me-3">Privacy Policy</a>
            <a href="#" className="text-dark">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
