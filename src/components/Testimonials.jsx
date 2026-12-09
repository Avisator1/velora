import { useEffect, useState } from 'react';

const QUOTES = [
  {
    text: (
      <>“We had a tight budget, but Velora <mark>exceeded every expectation</mark>. Within a week we had a site we’re proud of, and <mark>calls from Google doubled</mark> the first month.”</>
    ),
    initials: 'MC',
    name: 'Mike C.',
    role: 'Owner, FlowRight Plumbing',
  },
  {
    text: (
      <>“They took a few rough notes and turned them into something that <mark>feels exactly like our company</mark>. Inspection requests from the site are up, and <mark>homeowners mention it on calls</mark>.”</>
    ),
    initials: 'DR',
    name: 'Dana R.',
    role: 'Owner, Summit Roofing',
  },
  {
    text: (
      <>“Fast, responsive and genuinely easy to work with. Every change I asked for was <mark>live the same day</mark>. Best money we’ve spent on the business, <mark>full stop</mark>.”</>
    ),
    initials: 'JT',
    name: 'Jordan T.',
    role: 'Founder, Greenline Landscapes',
  },
];

const ROTATE_MS = 7000;

export default function Testimonials() {
  const [active, setActive] = useState(0);

  // Auto-rotate; restarts whenever the active quote changes (including clicks).
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setTimeout(() => setActive((i) => (i + 1) % QUOTES.length), ROTATE_MS);
    return () => clearTimeout(id);
  }, [active]);

  return (
    <section className="sec dark" id="reviews" aria-label="Client testimonials">
      <div className="wrap">
        <div className="quotes">
          {QUOTES.map((q, i) => (
            <figure key={q.name} className={`quote${i === active ? ' on' : ''}`} aria-hidden={i !== active}>
              <blockquote>{q.text}</blockquote>
              <figcaption className="who">
                <span className="avatar">{q.initials}</span>
                <div><b>{q.name}</b><span>{q.role}</span></div>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="q-nav" role="tablist" aria-label="Choose testimonial">
          {QUOTES.map((q, i) => (
            <button
              key={q.name}
              className={`q-dot${i === active ? ' on' : ''}`}
              role="tab"
              aria-selected={i === active}
              aria-label={`Testimonial ${i + 1}`}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
