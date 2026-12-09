// Six example client sites shown in the hero marquee.
export default function PreviewSites() {
  return (
    <>
        <div className="site plumb wide">
          <div className="util"><span>Licensed, bonded &amp; insured · Serving Greater Austin</span><span>24/7 emergency line <b>(555) 214-8800</b></span></div>
          <div className="s-nav"><b style={{ fontSize: "16px", display: "flex", alignItems: "center", gap: "7px" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="#1d4ed8"><path d="M12 2.5c-3.5 4.6-6.5 8.2-6.5 11.9a6.5 6.5 0 0 0 13 0C18.5 10.7 15.5 7.1 12 2.5Z"/></svg>FlowRight</b><div className="links" style={{ color: "#5b6b82" }}><span>Services</span><span>Pricing</span><span>Reviews</span><span>Areas</span><span className="s-btn" style={{ background: "#1d4ed8", color: "#fff" }}>Book online</span></div></div>
          <div className="body">
            <div>
              <span className="tag"><i></i>Technicians available today</span>
              <h3>Leaks fixed fast. <span>Done right</span> the first time.</h3>
              <p>Same-day repairs, water heaters and drain cleaning, with upfront pricing before any work begins.</p>
              <div className="ctas"><span className="s-btn lg" style={{ background: "#1d4ed8", color: "#fff" }}>Book a plumber →</span><span className="s-btn lg" style={{ border: "1px solid #dbe3ef" }}>Call (555) 214-8800</span></div>
              <div className="proof"><div className="avs"><span style={{ background: "#f97316" }}>JM</span><span style={{ background: "#0ea5e9" }}>AK</span><span style={{ background: "#22c55e" }}>RL</span></div><span><b>4.9 ★</b> from 380+ Google reviews</span></div>
            </div>
            <div className="panel">
              <div className="mcard track-card"><div className="row"><span className="av">MR</span><div className="who2">Marco is on the way<small>Master plumber · 12 yrs</small></div><div className="eta">18 min<small>ARRIVAL</small></div></div><div className="bar"><i></i></div></div>
              <div className="mcard price-card"><h6>Upfront pricing</h6><div><span>Drain cleaning</span><b>$149</b></div><div><span>Water heater flush</span><b>$119</b></div><div><span>Leak repair</span><b>from $99</b></div><div><span>Toilet install</span><b>$189</b></div></div>
              <div className="mcard chip"><span>✓</span>Same-day guarantee</div>
            </div>
          </div>
        </div>
        <div className="site roof">
          <div className="s-nav"><b style={{ fontFamily: "'Space Grotesk'", fontSize: "16px", display: "flex", alignItems: "center", gap: "8px" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fb923c" strokeWidth="2.4" strokeLinejoin="round"><path d="M2 13 12 4l10 9"/><path d="M6 11v9h12v-9"/></svg>SUMMIT</b><div className="links" style={{ color: "#a1a1aa" }}><span>Roofing</span><span>Gutters</span><span>Projects</span><span className="s-btn" style={{ background: "#fff", color: "#0f1012" }}>Free inspection</span></div></div>
          <div className="body">
            <span className="kick"><b>New</b> Free drone roof inspections</span>
            <h3>Built to weather<br/><span>every storm.</span></h3>
            <p>Roof replacement, repairs and insurance claims, handled start to finish by our own certified crews.</p>
            <div className="ctas"><span className="s-btn lg" style={{ background: "#f97316", color: "#fff" }}>Get a free estimate</span><span className="s-btn lg" style={{ border: "1px solid rgba(255,255,255,.18)", color: "#fff" }}>See our projects</span></div>
            <div className="stats3"><div><b>2,400+</b><small>Roofs installed</small></div><div><b>25 yr</b><small>Workmanship warranty</small></div><div><b>4.9★</b><small>Average rating</small></div></div>
          </div>
        </div>
        <div className="site elec wide">
          <div className="s-nav"><b style={{ fontSize: "17px", display: "flex", alignItems: "center", gap: "7px" }}><span style={{ width: "22px", height: "22px", borderRadius: "6px", background: "#facc15", display: "grid", placeItems: "center" }}><svg width="12" height="12" viewBox="0 0 24 24" fill="#0b0b0c"><path d="M13 2 4 14h7l-1 8 9-12h-7Z"/></svg></span>Volt &amp; Co.</b><div className="links" style={{ color: "#a1a1aa" }}><span>Residential</span><span>Commercial</span><span>EV charging</span><span className="s-btn" style={{ background: "#facc15", color: "#0b0b0c" }}>Get a quote</span></div></div>
          <div className="body">
            <div>
              <span className="tag">● Master electricians on call 24/7</span>
              <h3>Power you can <span>count on.</span></h3>
              <p>Panel upgrades, EV chargers, lighting and rewiring. Clean work, on time, backed by a lifetime guarantee.</p>
              <div className="ctas"><span className="s-btn lg" style={{ background: "#facc15", color: "#0b0b0c" }}>Book an electrician →</span><small>or call (555) 330-1199</small></div>
              <div className="proof" style={{ marginTop: "24px", color: "#a1a1aa" }}><div className="avs"><span style={{ background: "#52525b", borderColor: "#0b0b0c" }}>TS</span><span style={{ background: "#3f3f46", borderColor: "#0b0b0c" }}>LP</span><span style={{ background: "#27272a", borderColor: "#0b0b0c" }}>+</span></div><span><b style={{ color: "#fff" }}>1,200+</b> homes powered up</span></div>
            </div>
            <div className="tiles">
              <div className="tile hot"><span className="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/></svg></span><div><b>Panel upgrades</b><small>from $1,450</small></div></div>
              <div className="tile"><span className="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 18V8a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v10"/><path d="M3 18h14M15 10h2a2 2 0 0 1 2 2v3a1 1 0 0 0 2 0V9l-2-2"/></svg></span><div><b>EV chargers</b><small>from $699</small></div></div>
              <div className="tile"><span className="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3Z"/></svg></span><div><b>Lighting</b><small>from $189</small></div></div>
              <div className="tile"><span className="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 22v-5M9 8V2M15 8V2M6 8h12v4a6 6 0 0 1-12 0Z"/></svg></span><div><b>Rewiring</b><small>Free assessment</small></div></div>
            </div>
          </div>
        </div>
        <div className="site hvac">
          <div className="s-nav"><b style={{ fontSize: "15px", display: "flex", alignItems: "center", gap: "7px" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0f766e" strokeWidth="2" strokeLinecap="round"><path d="M12 2v20M4.9 4.9l14.2 14.2M2 12h20M4.9 19.1 19.1 4.9"/></svg>Northwind</b><div className="links" style={{ color: "#557371" }}><span>Heating</span><span>Cooling</span><span>Plans</span><span className="s-btn" style={{ background: "#0f2f2e", color: "#fff" }}>Schedule</span></div></div>
          <div className="body">
            <div>
              <span className="offer"><b>$89</b>Spring AC tune-up special</span>
              <h3>Stay comfortable, all year long.</h3>
              <p>Installs, repairs and maintenance plans from local techs who show up when they say they will.</p>
              <span className="s-btn lg" style={{ background: "#0f766e", color: "#fff" }}>Book service →</span>
            </div>
            <div className="mcard thermo2">
              <div className="top"><span>Living room</span><b><i></i>Cooling</b></div>
              <div className="deg">72<sup>°</sup></div>
              <div className="sub2">Indoor 74° · Humidity 41%</div>
              <div className="seg"><span className="on">Cool</span><span>Heat</span><span>Auto</span></div>
              <div className="week"><i style={{ height: "40%" }}></i><i style={{ height: "55%" }}></i><i style={{ height: "48%" }}></i><i className="on" style={{ height: "90%" }}></i><i style={{ height: "62%" }}></i><i style={{ height: "35%" }}></i><i style={{ height: "50%" }}></i></div>
              <div className="mcard chip"><span>✓</span><div><b>Tune-up booked</b><small>Tue, 9:00 AM</small></div></div>
            </div>
          </div>
        </div>
        <div className="site lawn wide">
          <div className="s-nav"><b style={{ fontFamily: "'Instrument Serif'", fontSize: "22px", fontWeight: "400", letterSpacing: "0" }}>Greenline</b><div className="links" style={{ color: "#5f6f52" }}><span>Design</span><span>Maintenance</span><span>Portfolio</span><span className="s-btn" style={{ background: "#1f3320", color: "#f4efe4" }}>Free consultation</span></div></div>
          <div className="body">
            <div>
              <span className="kick">Landscape design &amp; care</span>
              <h3>Outdoor spaces, done <em>beautifully.</em></h3>
              <p>Thoughtful design, weekly lawn care and hardscaping for homes that deserve a great first impression.</p>
              <div className="tags"><span>Lawn care</span><span>Planting</span><span>Patios</span><span>Lighting</span><span>Spring cleanup</span></div>
            </div>
            <div className="mcard plan2">
              <div className="hd"><div><h6>Weekly care plan</h6><small>Mowing, edging &amp; cleanup</small></div><span className="pop">Most popular</span></div>
              <div className="amt">$45 <small>/ visit</small></div>
              <ul><li>Mow, edge &amp; blow</li><li>Seasonal fertilizing</li><li>Hedge &amp; shrub trimming</li><li>Text updates after every visit</li></ul>
              <span className="s-btn">Get a free quote</span>
            </div>
          </div>
        </div>
        <div className="site clean">
          <div className="s-nav"><b style={{ fontFamily: "'Bricolage Grotesque'", fontSize: "18px" }}>spotless<span style={{ color: "#d6456b" }}>.</span></b><div className="links" style={{ color: "#7a6068" }}><span>Services</span><span>Pricing</span><span>FAQ</span><span className="s-btn" style={{ background: "#d6456b", color: "#fff" }}>Book now</span></div></div>
          <div className="body">
            <div className="proof"><div className="avs"><span style={{ background: "#d6456b" }}>AL</span><span style={{ background: "#f59e0b" }}>BK</span><span style={{ background: "#8b5cf6" }}>SN</span></div><span><b>4.9 ★</b> from 2,100+ cleans</span></div>
            <h3>A cleaner home, <span>without lifting a finger.</span></h3>
            <p>Vetted, insured cleaners. Book in 60 seconds and get your weekends back.</p>
            <div className="mcard booker"><div><small>Bedrooms</small><b>3 beds</b></div><div><small>Bathrooms</small><b>2 baths</b></div><div style={{ border: "0" }}><small>Date</small><b>Fri, Jun 14</b></div><span className="s-btn">See price →</span></div>
            <div className="revs"><div className="mcard rev"><span className="st">★★★★★</span><q>Spotless is right. Best clean we’ve ever had.</q><small>Alicia, weekly</small></div><div className="mcard rev"><span className="st">★★★★★</span><q>Booked at midnight, cleaned by noon.</q><small>Ben, one-time</small></div><div className="mcard rev"><span className="st">★★★★★</span><q>Same cleaner every time. Love it.</q><small>Sana, bi-weekly</small></div></div>
          </div>
        </div>
    </>
  );
}
