import React, { useEffect, useRef, useState } from 'react';

const Stats = () => {
  const sectionRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const counters = sectionRef.current.querySelectorAll('.counter');
          counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;
            
            const updateCounter = () => {
              current += increment;
              if (current < target) {
                counter.innerText = Math.ceil(current);
                requestAnimationFrame(updateCounter);
              } else {
                counter.innerText = target;
              }
            };
            updateCounter();
          });
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [hasAnimated]);

  return (
    <section className="stats-section py-5 reveal-on-scroll bg-light" id="stats" ref={sectionRef}>
      <div className="container py-4">
        <div className="row text-center">
          <div className="col-md-4 mb-4 mb-md-0">
            <h2 className="display-4 fw-bold stats-number" style={{ color: 'var(--gold-dark)' }}>
              <span className="counter" data-target="150">0</span>+
            </h2>
            <p className="text-uppercase text-muted" style={{ letterSpacing: '0.15em', fontSize: '0.75rem', fontWeight: 600 }}>Projects Completed</p>
          </div>
          <div className="col-md-4 mb-4 mb-md-0">
            <h2 className="display-4 fw-bold stats-number" style={{ color: 'var(--gold-dark)' }}>
              <span className="counter" data-target="40">0</span>
            </h2>
            <p className="text-uppercase text-muted" style={{ letterSpacing: '0.15em', fontSize: '0.75rem', fontWeight: 600 }}>Happy Clients</p>
          </div>
          <div className="col-md-4">
            <h2 className="display-4 fw-bold stats-number" style={{ color: 'var(--gold-dark)' }}>
              <span className="counter" data-target="8">0</span>
            </h2>
            <p className="text-uppercase text-muted" style={{ letterSpacing: '0.15em', fontSize: '0.75rem', fontWeight: 600 }}>Years of Experience</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
