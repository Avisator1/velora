import { useState } from 'react';

const NEEDS = [
  ['new', 'New website'],
  ['redesign', 'Redesign'],
  ['landing', 'Landing page'],
  ['other', 'Something else'],
];

const EMAIL_RE = /^\S+@\S+\.\S+$/;

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});

  // Front-end only for now: validates, then shows the "sent" state.
  // Hook this up to a form service or API route to actually deliver messages.
  function handleSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const next = {};
    if (!String(data.get('name')).trim()) next.name = true;
    if (!EMAIL_RE.test(String(data.get('email')).trim())) next.email = true;
    setErrors(next);
    if (Object.keys(next).length) {
      e.currentTarget.querySelector(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }
    setSent(true);
  }

  const clear = (field) => () => errors[field] && setErrors((x) => ({ ...x, [field]: false }));
  const errStyle = (field) => (errors[field] ? { borderColor: '#d92d20' } : undefined);

  return (
    <section className="sec" id="contact">
      <div className="wrap contact-grid">
        <div className="reveal">
          <span className="label">Contact</span>
          <h2 className="h2" style={{ marginTop: '18px' }}>Ready to create? <span className="soft">Let’s talk.</span></h2>
          <p className="lead">Tell us a little about your business and what you need. We reply within one business day.</p>
          <div className="direct" id="call">
            <a href="#contact"><span><svg><use href="#i-cal" /></svg></span><span>Book a 20-minute call instead</span></a>
            <a href="mailto:hello@velora.studio"><span><svg><use href="#i-mail" /></svg></span><span>hello@velora.studio</span></a>
          </div>
        </div>

        <form id="contact-form" noValidate onSubmit={handleSubmit} className={sent ? 'done' : undefined}>
          <div className="two">
            <div className="field">
              <label htmlFor="f-name">Name</label>
              <input id="f-name" name="name" autoComplete="name" required placeholder="Jane Smith" style={errStyle('name')} onInput={clear('name')} />
            </div>
            <div className="field">
              <label htmlFor="f-email">Email</label>
              <input id="f-email" name="email" type="email" autoComplete="email" required placeholder="jane@company.com" style={errStyle('email')} onInput={clear('email')} />
            </div>
          </div>
          <div className="field">
            <label htmlFor="f-site">Current website <em>(optional)</em></label>
            <input id="f-site" name="site" placeholder="yourbusiness.com" />
          </div>
          <div className="field">
            <label>What do you need?</label>
            <div className="chips">
              {NEEDS.map(([value, label], i) => (
                <label key={value}>
                  <input type="radio" name="need" value={value} defaultChecked={i === 0} />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="field">
            <label htmlFor="f-msg">Tell us about your project</label>
            <textarea id="f-msg" name="message" placeholder="What you do, who it’s for, and any sites you love." />
          </div>
          <button className="btn btn-accent" type="submit">Send message <svg width="16" height="16"><use href="#i-arrow" /></svg></button>
          <div className="sent" role="status">
            <span className="icon"><svg><use href="#i-check" /></svg></span>
            <h3 className="h3" style={{ fontSize: '28px' }}>Message sent.</h3>
            <p className="lead" style={{ marginTop: '10px' }}>Thanks! We’ll be in touch within one business day.</p>
          </div>
        </form>
      </div>
    </section>
  );
}
