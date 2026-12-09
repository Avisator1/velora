import { useEffect } from 'react';
import Icons from './components/Icons.jsx';
import Hero from './components/Hero.jsx';
import Impact from './components/Impact.jsx';
import Services from './components/Services.jsx';
import Pricing from './components/Pricing.jsx';
import Studio from './components/Studio.jsx';
import Testimonials from './components/Testimonials.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

// Fade in headings and text blocks (.reveal) as they scroll into view.
function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export default function App() {
  useReveal();
  return (
    <>
      <Hero />
      <Icons />
      <Impact />
      <Services />
      <Pricing />
      <Studio />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}
