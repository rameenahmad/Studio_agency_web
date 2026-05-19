import React from 'react';

const Logos = () => {
  return (
    <section className="logo-section reveal-on-scroll">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-3 col-md-6 col-sm-6 mb-4">
            <img src="assets/img/logos/microsoft.svg" className="img-fluid" alt="Logo 1" />
          </div>
          <div className="col-lg-3 col-md-6 col-sm-6 mb-4">
            <img src="assets/img/logos/google.svg" className="img-fluid" alt="Logo 2" />
          </div>
          <div className="col-lg-3 col-md-6 col-sm-6 mb-4">
            <img src="assets/img/logos/facebook.svg" className="img-fluid" alt="Logo 3" />
          </div>
          <div className="col-lg-3 col-md-6 col-sm-6 mb-4">
            <img src="assets/img/logos/ibm.svg" className="img-fluid" alt="Logo 4" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Logos;
