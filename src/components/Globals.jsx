import React, { useEffect, useState } from 'react';

export const Loader = () => {
  const [loading, setLoading] = useState(true);
  const [display, setDisplay] = useState('flex');

  useEffect(() => {
    if (!sessionStorage.getItem('visited')) {
      const timer = setTimeout(() => {
        setLoading(false);
        sessionStorage.setItem('visited', 'true');
        setTimeout(() => setDisplay('none'), 600); // Wait for fade out
      }, 800);
      return () => clearTimeout(timer);
    } else {
      setDisplay('none');
      setLoading(false);
    }
  }, []);

  return (
    <div id="loader" className={`loader-container ${!loading ? 'fade-out' : ''}`} style={{ display }}>
      <div className="spinner-border" style={{ color: 'var(--gold)', width: '3rem', height: '3rem' }} role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );
};

export const Cursor = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="cursor-spotlight" style={{ left: position.x + 'px', top: position.y + 'px' }}></div>
  );
};

export const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button 
      id="backToTopBtn" 
      className="btn btn-primary rounded-circle shadow" 
      style={{ position: 'fixed', bottom: '30px', right: '30px', display: visible ? 'block' : 'none', zIndex: 100000, width: '50px', height: '50px' }}
      onClick={scrollToTop}
    >
      <i className="bi bi-arrow-up"></i>
    </button>
  );
};

export const Lightbox = () => {
  const [active, setActive] = useState(false);
  const [imgSrc, setImgSrc] = useState('');

  useEffect(() => {
    const handleClick = (e) => {
      const trigger = e.target.closest('.lightbox-trigger');
      if (trigger) {
        const src = trigger.getAttribute('data-img');
        if (src) {
          setImgSrc(src);
          setActive(true);
        }
      }
    };
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return (
    <div className={`lightbox-overlay ${active ? 'active' : ''}`} onClick={(e) => { if(e.target.classList.contains('lightbox-overlay')) setActive(false) }}>
      <span className="lightbox-close" onClick={() => setActive(false)}>&times;</span>
      <img className="lightbox-img" src={imgSrc} alt="Full Screen" />
    </div>
  );
};
