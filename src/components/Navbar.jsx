import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Active Section logic
      const sections = ['services', 'portfolio', 'about', 'team', 'contact'];
      let current = '';
      
      for (const id of sections) {
        const element = document.getElementById(id);
        if (element) {
          const sectionTop = element.offsetTop;
          if (window.scrollY >= sectionTop - 200) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar navbar-expand-lg navbar-light bg-transparent ${scrolled ? 'scrolled' : ''}`}>
      <div className="container-fluid">
        <a className="navbar-brand" href="#">
          <img src="/assets/img/logos/name.png" alt="Logo" style={{ width: '250px', height: 'auto', objectFit: 'contain' }} className="d-inline-block align-top" />
        </a>
        <button className="navbar-toggler custom-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
          <span className="navbar-toggler-text" style={{ marginLeft: '5px' }}>Menu</span>
        </button>
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item"><a className={`nav-link ${activeSection === 'services' ? 'active' : ''}`} href="#services">Services</a></li>
            <li className="nav-item"><a className={`nav-link ${activeSection === 'portfolio' ? 'active' : ''}`} href="#portfolio">Portfolio</a></li>
            <li className="nav-item"><a className={`nav-link ${activeSection === 'about' ? 'active' : ''}`} href="#about">About</a></li>
            <li className="nav-item"><a className={`nav-link ${activeSection === 'team' ? 'active' : ''}`} href="#team">Team</a></li>
            <li className="nav-item"><a className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`} href="#contact">Contact</a></li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
