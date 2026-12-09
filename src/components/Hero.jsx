import PreviewSites from './PreviewSites.jsx';

export default function Hero() {
  return (
    <section className="hero">
      <header className="rise d1">
        <a href="#" className="logo" aria-label="Velora home">velora<span className="logo-mark"></span></a>
        <nav>
          <a href="#work" className="nav-link">Our Work</a>
          <a href="#services" className="nav-link">Services</a>
          <a href="#pricing" className="nav-link">Pricing</a>
          <a href="#contact" className="btn-call">Book a Call</a>
        </nav>
      </header>

      <div className="copy">
            <h1 className="rise d3">
          <span className="line">We don’t just build websites.</span>
          <span className="line soft">We build first impressions.</span>
        </h1>
        <p className="sub rise d4">Velora designs and develops custom websites for plumbers, roofers, electricians and local service businesses. No page builders, just clean, hand-written code for speed, performance, and SEO.</p>
        <div className="cta-row rise d4">
          <a href="#work" className="btn-work">View Our Work
            <span className="arrow" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </span>
          </a>
        </div>
      </div>

      <div className="marquee rise d5" id="work" aria-label="Recent projects">
        <div className="track" id="track">
          <PreviewSites />
          <div className="clone" aria-hidden="true"><PreviewSites /></div>
        </div>
      </div>
      <p className="caption rise d5">Hover to pause. Every site here was designed and coded from scratch.</p>
    </section>
  );
}
