export default function Impact() {
  return (
    <section className="sec" id="impact">
      <div className="wrap">
        <div className="ba-head center reveal">
          <h2 className="h2">Imagine reaching thousands of new customers. <span className="soft">Worldwide.</span></h2>
          <small>(That’s exactly what we do.)</small>
        </div>
        <div className="ba">
          <div className="ba-card before">
            <span className="label">Your business without a website</span>
            <h3 className="h3">Limited reach. <span className="soft">Missed opportunities.</span></h3>
            <ul>
              <li><svg style={{ color: "var(--muted)" }}><use href="#i-x"/></svg><span><b>Invisible online.</b> Customers can’t find you through search.</span></li>
              <li><svg style={{ color: "var(--muted)" }}><use href="#i-x"/></svg><span><b>Stuck offline.</b> Word of mouth is your only pipeline.</span></li>
              <li><svg style={{ color: "var(--muted)" }}><use href="#i-x"/></svg><span><b>Closed after hours.</b> You miss people browsing at night.</span></li>
              <li><svg style={{ color: "var(--muted)" }}><use href="#i-x"/></svg><span><b>Low credibility.</b> Competitors simply look more professional.</span></li>
            </ul>
          </div>
          <div className="ba-card after">
            <span className="label">Your business with Velora</span>
            <h3 className="h3">More customers. <span style={{ color: "#5c6a80" }}>More trust. More growth.</span></h3>
            <ul>
              <li><svg><use href="#i-ok"/></svg><span><b>Found in search.</b> Show up when people look for what you offer.</span></li>
              <li><svg><use href="#i-ok"/></svg><span><b>Reach beyond borders.</b> Win clients from anywhere.</span></li>
              <li><svg><use href="#i-ok"/></svg><span><b>Converting 24/7.</b> Your site works even when you don’t.</span></li>
              <li><svg><use href="#i-ok"/></svg><span><b>Instant credibility.</b> A presence that earns trust on first look.</span></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
