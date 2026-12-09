export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="f-top">
          <div>
            <a href="#" className="logo">velora<span className="logo-mark"></span></a>
            <p>Custom websites, hand-written for speed, performance and SEO.</p>
          </div>
          <div className="f-col"><h5>Navigation</h5><a href="#">Home</a><a href="#work">Work</a><a href="#pricing">Pricing</a><a href="#contact">Contact</a></div>
          <div className="f-col"><h5>Services</h5><a href="#services">Web design</a><a href="#pricing">Care plans</a><a href="#pricing">Redesigns</a></div>
          <div className="f-col"><h5>Contact</h5><a href="mailto:hello@velora.studio">hello@velora.studio</a><a href="#call">Book a call</a></div>
        </div>
        <div className="f-mark" aria-hidden="true">velora.</div>
        <div className="f-bottom"><span>© 2026 Velora Studio</span><span>Designed &amp; built in-house</span></div>
      </div>
    </footer>
  );
}
