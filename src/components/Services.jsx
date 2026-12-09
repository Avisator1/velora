export default function Services() {
  return (
    <section className="sec dark" id="services">
      <div className="wrap">
        <div className="svc-head center reveal">
          <h2 className="h2">We take care <span className="soft">of everything.</span></h2>
          <p className="lead">From design and development to hosting, updates and ongoing support, everything you need to launch and grow online.</p>
        </div>

        <div className="stack">
          <article className="feature" style={{ '--i': "0" }}>
            <div className="f-copy">
              <span className="icon"><svg><use href="#i-pen"/></svg></span>
              <h3 className="h3">Your site. <span className="soft">Exactly how you want it.</span></h3>
              <p className="lead">Send us sites you love, colors, fonts, anything for inspiration. Or hand us the keys and let us lead.</p>
              <ul className="checks">
                <li><svg><use href="#i-check"/></svg>Unlimited revisions</li>
                <li><svg><use href="#i-check"/></svg>Design check-ins</li>
                <li><svg><use href="#i-check"/></svg>Lifetime support</li>
                <li><svg><use href="#i-check"/></svg>Full code ownership</li>
              </ul>
            </div>
            <div className="f-visual" aria-hidden="true">
              <div className="v-form">
                <div className="q">Any sites you especially like?</div>
                <div className="hint">Share links, colors, fonts, anything goes.</div>
                <div className="v-box">
                  <div className="v-tools"><span>B</span><span><i>I</i></span><span><u>U</u></span><span>🔗</span><span>≡</span></div>
                  <div className="v-lines"><i style={{ width: "92%" }}></i><i style={{ width: "80%" }}></i><i style={{ width: "64%" }}></i><i style={{ width: "40%" }}></i></div>
                </div>
              </div>
              <div className="v-swatch">
                <small>Moodboard</small>
                <div className="aa">Aa</div>
                <div className="row"><span style={{ background: "#0f1b2d" }}></span><span style={{ background: "#7b879a" }}></span><span style={{ background: "#d6d3cd" }}></span><span style={{ background: "#f5f2ec", border: "1px solid #e5e5e5" }}></span></div>
              </div>
            </div>
          </article>

          <article className="feature flip" style={{ '--i': "1" }}>
            <div className="f-copy">
              <span className="icon"><svg><use href="#i-loop"/></svg></span>
              <h3 className="h3">As many changes <span className="soft">as you need.</span></h3>
              <p className="lead">Need an update? Just send a message. Most changes go live within 24 hours.</p>
              <ul className="checks">
                <li><svg><use href="#i-check"/></svg>Unlimited revisions</li>
                <li><svg><use href="#i-check"/></svg>Quick response time</li>
                <li><svg><use href="#i-check"/></svg>Page &amp; section edits</li>
                <li><svg><use href="#i-check"/></svg>Full revision history</li>
              </ul>
            </div>
            <div className="f-visual" aria-hidden="true">
              <div className="v-page"><div className="bar"><i></i><i></i><i></i></div><div className="blk"></div><div className="cols"><i></i><i></i><i></i></div></div>
              <div className="bubble you"><small>You</small>Could the services section feel a bit more spacious?</div>
              <div className="bubble us"><small>Velora</small>On it. Live in your preview within the hour.</div>
              <div className="bubble us2">Anything else? 🙂</div>
            </div>
          </article>

          <article className="feature" style={{ '--i': "2" }}>
            <div className="f-copy">
              <span className="icon"><svg><use href="#i-dev"/></svg></span>
              <h3 className="h3">A beautiful website <span className="soft">on every screen.</span></h3>
              <p className="lead">Phone, tablet, laptop or a giant monitor, your site loads fast and looks right everywhere.</p>
              <ul className="checks">
                <li><svg><use href="#i-check"/></svg>Fully responsive</li>
                <li><svg><use href="#i-check"/></svg>Tested on real devices</li>
                <li><svg><use href="#i-check"/></svg>Your color palette</li>
                <li><svg><use href="#i-check"/></svg>Fonts &amp; design files</li>
              </ul>
            </div>
            <div className="f-visual" aria-hidden="true">
              <div className="v-dev">
                <div className="scr mon"><div className="hero-skel"><b></b></div><i style={{ width: "70%" }}></i><i style={{ width: "50%" }}></i><i style={{ width: "60%" }}></i></div>
                <div className="scr tab"><div className="hero-skel"><b></b></div><i style={{ width: "80%" }}></i><i style={{ width: "60%" }}></i></div>
                <div className="scr ph"><div className="hero-skel"><b></b></div><i></i><i style={{ width: "70%" }}></i></div>
              </div>
            </div>
          </article>

          <article className="feature flip" style={{ '--i': "3" }}>
            <div className="f-copy">
              <span className="icon"><svg><use href="#i-bolt"/></svg></span>
              <h3 className="h3">When we say fast, <span className="soft">we mean fast.</span></h3>
              <p className="lead">Speed and accessibility aren’t extras. They’re built into every site for better SEO and a better experience.</p>
              <ul className="checks">
                <li><svg><use href="#i-check"/></svg>Secure by default</li>
                <li><svg><use href="#i-check"/></svg>SSL certificate</li>
                <li><svg><use href="#i-check"/></svg>Accessible to everyone</li>
                <li><svg><use href="#i-check"/></svg>Search-engine optimized</li>
              </ul>
            </div>
            <div className="f-visual" aria-hidden="true">
              <div className="v-scores">
                <div className="score"><div className="ring100"><span>100</span></div><small>Performance</small></div>
                <div className="score"><div className="ring100"><span>100</span></div><small>Accessibility</small></div>
                <div className="score"><div className="ring100"><span>100</span></div><small>Best practices</small></div>
                <div className="score"><div className="ring100"><span>100</span></div><small>SEO</small></div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
