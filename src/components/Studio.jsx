export default function Studio() {
  return (
    <section className="sec studio" id="about">
      <div className="wrap studio-grid">
        <div className="reveal">
          <span className="label">The studio</span>
          <h2 className="h2" style={{ marginTop: "18px" }}>Small team. <span className="soft">Serious craft.</span></h2>
        </div>
        <div className="reveal">
          <p className="lead">Velora is an independent web studio. We keep our client list small on purpose, so every project gets senior attention from the first call to launch day and beyond.</p>
          <p className="lead">From plumbers and roofers to electricians, landscapers and cleaners, we build sites that look sharp, load instantly and make the phone ring.</p>
          <div className="stats" style={{ marginTop: "44px" }}>
            <div className="stat"><b data-count="40">40+</b><span>Sites launched</span></div>
            <div className="stat"><b>24h</b><span>Average edit turnaround</span></div>
            <div className="stat"><b data-count="100">100</b><span>Lighthouse score target</span></div>
            <div className="stat"><b>0</b><span>Templates used</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
