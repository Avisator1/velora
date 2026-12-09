export default function Pricing() {
  return (
    <section className="sec" id="pricing">
      <div className="wrap">
        <div className="p-head">
          <h2 className="h2 reveal">Web design pricing <span className="soft">that actually makes sense.</span></h2>
          <p className="lead reveal">No vague “custom quotes” and no hidden fees. Our pricing is clear, upfront and fits most projects. Something out of the ordinary? We’ll talk it through, with no surprises.</p>
        </div>

        <div className="plan">
          <div className="plan-top">
            <div className="price">$200<small>full 5-page website</small></div>
            <div className="care"><b>+ $10/mo</b><br/>optional care plan</div>
          </div>
          <div className="perks">
            <div className="perk"><svg><use href="#i-server"/></svg><h4>Hosting included</h4><p>Built into your plan. No surprise charges, ever.</p></div>
            <div className="perk"><svg><use href="#i-loop"/></svg><h4>Unlimited revisions</h4><p>Edits handled within 24 hours, as often as you need.</p></div>
            <div className="perk"><svg><use href="#i-globe"/></svg><h4>Domain management</h4><p>Registration, transfers and renewals, all handled for you.</p></div>
            <div className="perk"><svg><use href="#i-chart"/></svg><h4>Analytics</h4><p>Traffic tracking set up so you can make smarter decisions.</p></div>
            <div className="perk"><svg><use href="#i-key"/></svg><h4>Cancel anytime</h4><p>Keep your site, domain, design files and every asset.</p></div>
            <div className="perk"><svg><use href="#i-spark"/></svg><h4>Designed from scratch</h4><p>No templates or drag-and-drop builders. Ever.</p></div>
          </div>
          <div className="plan-foot">
            <span>One price. Everything included.</span>
            <a href="#contact" className="btn btn-accent">Get started <svg width="16" height="16"><use href="#i-arrow"/></svg></a>
          </div>
        </div>

        <div className="extras">
          <div className="extra">
            <h4>Custom projects</h4>
            <div className="tag">Quoted by scope</div>
            <p>Only need a landing page? Or planning more than five pages? We’ll quote based on page count, features and complexity.</p>
            <a href="#contact" className="btn btn-dark">Book a call</a>
          </div>
          <div className="extra">
            <h4>Website redesigns</h4>
            <div className="tag">Flat $150 for 5 pages</div>
            <p>Already have a site that’s holding you back? We rebuild it properly, including sites made with WordPress, Wix or Squarespace.</p>
            <a href="#contact" className="btn btn-dark">Book a call</a>
          </div>
        </div>
        <p className="note reveal">Nonprofit or student-run organization? <a href="#contact">Get in touch</a> for 20% off.</p>
      </div>
    </section>
  );
}
