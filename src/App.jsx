import React, { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Process from './components/Process'
import About from './components/About'
import Stats from './components/Stats'
import Portfolio from './components/Portfolio'
import Testimonials from './components/Testimonials'
import Team from './components/Team'
import Pricing from './components/Pricing'
import Blog from './components/Blog'
import Logos from './components/Logos'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { Loader, Cursor, BackToTop, Lightbox } from './components/Globals'

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    }, { threshold: 0.1 });

    const elements = document.querySelectorAll('.reveal-on-scroll');
    elements.forEach(el => observer.observe(el));

    return () => {
      elements.forEach(el => observer.unobserve(el));
    };
  }, []);

  return (
    <>
      <Loader />
      <Cursor />
      
      <Navbar />
      <Hero />
      <Services />
      <Process />
      <About />
      <Stats />
      <Portfolio />
      <Testimonials />
      <Team />
      <Pricing />
      <Blog />
      <Logos />
      <FAQ />
      <Contact />
      <Footer />
      
      <BackToTop />
      <Lightbox />
    </>
  )
}

export default App
