import { useEffect, useState } from 'react';
import Cafe from './Cafe.jsx';
import { places } from './data.js';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fromHash = () => Math.max(0, places.findIndex((p) => p.id === window.location.hash.slice(1)));

export default function App() {
  const [at, setAt] = useState(() => fromHash());
  const [evening, setEvening] = useState(false);
  const [still, setStill] = useState(reducedMotion);
  const [seed, setSeed] = useState(2);

  // Redraws the wobble a few times a second, like a hand-drawn animation.
  useEffect(() => {
    if (still) return undefined;
    const timer = setInterval(() => setSeed((s) => (s >= 4 ? 2 : s + 1)), 260);
    return () => clearInterval(timer);
  }, [still]);

  useEffect(() => {
    const onHash = () => setAt(fromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.body.style.background = evening ? '#ead9c2' : '#fbf5e9';
  }, [evening]);

  const pick = (n) => {
    setAt(n);
    try { window.history.replaceState(null, '', `#${places[n].id}`); } catch { /* preview frames */ }
  };
  const place = places[at];

  return (
    <div className={still ? 'page still' : 'page'}>
      <header>
        <div>
          <h1><button type="button" className="name" onClick={() => pick(0)}>Riya Piryani</button></h1>
          <svg aria-hidden="true" width="220" height="12" viewBox="0 0 220 12">
            <path d="M3 8c20-10 30 6 50-1s30-6 48 0 34 5 52-1 40-3 63 1" fill="none" stroke="#c96f4a" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>
        <div className="tagline">software engineer · cs + ppe at Northeastern</div>
        <div className="controls">
          <a className="btn" href="./riya-piryani-resume.pdf" target="_blank" rel="noopener">resume</a>
          <button type="button" className="btn lamp" onClick={() => setEvening(!evening)}>{evening ? 'lights off' : 'lights on'}</button>
          <button type="button" className="btn" aria-pressed={still} onClick={() => setStill(!still)}>{still ? 'wiggle' : 'hold still'}</button>
        </div>
      </header>

      <div className="scene">
        <Cafe at={at} seed={seed} evening={evening} />
        {places.map((p, n) => {
          const [x, y, w, h] = p.box;
          return (
            <button key={p.id} type="button" className="spot" aria-pressed={n === at} onClick={() => pick(n)}
              style={{ left: `${x / 11.2}%`, top: `${y / 5.6}%`, width: `${w / 11.2}%`, height: `${h / 5.6}%` }}>
              <span>{p.label}</span>
            </button>
          );
        })}
      </div>

      <nav className="phone-nav" aria-label="Sections">
        {places.map((p, n) => (
          <button key={p.id} type="button" className="btn" aria-pressed={n === at} onClick={() => pick(n)}>{p.label}</button>
        ))}
      </nav>

      <main aria-live="polite">
        <h2>{place.title} ✎</h2>
        <div className="cards">
          {place.items.map((item) => (
            <article key={`${place.id}-${item.name}`}>
              <h3>{item.name}</h3>
              {item.tags && <div className="tags">{item.tags}</div>}
              <p>{item.body}</p>
              {item.links && (
                <div className="links">
                  {item.links.map(([text, href]) => (
                    <a key={href} href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener">{text} →</a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
