import React from 'react';
import { createRoot } from 'react-dom/client';
import { NightHero } from './Hero3D.jsx';
import './styles.css';

function IntroLoader() {
  const [visible, setVisible] = React.useState(true);
  const [exiting, setExiting] = React.useState(false);

  React.useEffect(() => {
    const startedAt = performance.now();
    let exitTimer;
    let removeTimer;
    let fallbackTimer;

    const dismissAfterMinimum = () => {
      window.clearTimeout(fallbackTimer);
      const remaining = Math.max(0, 2400 - (performance.now() - startedAt));
      exitTimer = window.setTimeout(() => {
        setExiting(true);
        removeTimer = window.setTimeout(() => {
          setVisible(false);
          document.body.classList.remove('has-intro-loader');
        }, 700);
      }, remaining);
    };

    document.body.classList.add('has-intro-loader');
    if (document.readyState === 'complete') dismissAfterMinimum();
    else {
      window.addEventListener('load', dismissAfterMinimum, { once: true });
      fallbackTimer = window.setTimeout(() => {
        window.removeEventListener('load', dismissAfterMinimum);
        dismissAfterMinimum();
      }, 8000);
    }

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
      window.clearTimeout(fallbackTimer);
      window.removeEventListener('load', dismissAfterMinimum);
      document.body.classList.remove('has-intro-loader');
    };
  }, []);

  if (!visible) return null;

  return <div className={`intro-loader${exiting ? ' is-exiting' : ''}`} role="status">
    <span className="visually-hidden">Loading Archex</span>
    <div className="loader-lockup" aria-hidden="true">
      <img className="loader-mark" src="/archex-mark.svg" alt="" />
      <div className="loader-wordmark">ARCHEX<span>.</span></div>
      <div className="loader-track"><span /></div>
    </div>
  </div>;
}

function Header() {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const updateScrolledState = () => {
      const scrollY = window.scrollY;
      setScrolled((current) => current ? scrollY > 24 : scrollY > 88);
    };
    updateScrolledState();
    window.addEventListener('scroll', updateScrolledState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrolledState);
  }, []);

  return <header className={`site-header${scrolled ? ' site-header-scrolled' : ''}`} id="top">
    <a className="wordmark" href="#top" aria-label="Archex, back to top">
      <img className="brand-symbol" src="/favicon.svg" alt="" />
      <span>ARCHEX</span>
    </a>
    <nav aria-label="Archex practices">
      <a href="#studio">Studio</a>
      <a href="#craft">Craft</a>
    </nav>
  </header>;
}

const marqueeCards = [
  {
    name: 'Studio',
    note: 'Distinctive brand identities and intuitive digital experiences, from strategy through UI/UX.',
    image: '/images/studio-direction.webp',
    href: 'https://studio.archexweb.in/',
  },
  {
    name: 'Craft',
    note: 'Websites, apps, custom software, AI automation, and e-commerce built with engineers.',
    image: '/images/craft-direction.webp',
    href: 'https://craft.archexweb.in/',
  },
  {
    name: 'One house',
    note: 'Creative direction and purposeful engineering.',
    image: '/images/archex-night-close.webp',
    href: '#closing',
  },
];

function PracticeSlideshow() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % marqueeCards.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const changeSlide = (amount) => {
    setActiveIndex((index) => (index + amount + marqueeCards.length) % marqueeCards.length);
  };

  return <section className="practice-showcase" id="showcase" aria-label="Explore the Archex practices">
    <div
      className="showcase-stage"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
    >
      {marqueeCards.map((card, index) => {
        const rawPosition = (index - activeIndex + marqueeCards.length) % marqueeCards.length;
        const position = rawPosition > Math.floor(marqueeCards.length / 2)
          ? rawPosition - marqueeCards.length
          : rawPosition;

        return <a
          className="showcase-card"
          data-position={position}
          href={card.href}
          key={card.name}
          aria-label={`${card.name}: ${card.note}`}
          aria-current={position === 0 ? 'true' : undefined}
          target={card.href.startsWith('http') ? '_blank' : undefined}
          rel={card.href.startsWith('http') ? 'noreferrer' : undefined}
        >
          <img src={card.image} alt="" loading="lazy" decoding="async" />
          <span className="showcase-card-shade" aria-hidden="true" />
          <span className="showcase-card-index">0{index + 1} / ARCHEX</span>
          <span className="showcase-card-copy"><strong>{card.name}</strong><span>{card.note}</span></span>
          <span className="showcase-card-arrow" aria-hidden="true">↗</span>
        </a>;
      })}
    </div>
    <div className="showcase-controls" aria-label="Slideshow controls">
      <button type="button" aria-label="Previous slide" onClick={() => changeSlide(-1)}>←</button>
      <div className="showcase-dots" aria-label="Choose a slide">
        {marqueeCards.map((card, index) => <button
          type="button"
          key={card.name}
          className={index === activeIndex ? 'is-active' : ''}
          aria-label={`Show ${card.name}`}
          aria-current={index === activeIndex ? 'true' : undefined}
          onClick={() => setActiveIndex(index)}
        />)}
      </div>
      <button type="button" aria-label="Next slide" onClick={() => changeSlide(1)}>→</button>
    </div>
  </section>;
}

function Practice({ id, index, discipline, name, title, emphasis, description, bullets, href, image, tone }) {
  return <section className={`practice practice-${tone}`} id={id} aria-labelledby={`${id}-title`}>
    <div className="practice-header">
      <span className="practice-index">{index} / {name.toUpperCase()}</span>
      <span className="practice-discipline">{discipline}</span>
    </div>
    <div className="practice-layout">
      <div className="practice-copy">
        <h2 id={`${id}-title`}>{title} <em>{emphasis}</em>.</h2>
        <p className="description">{description}</p>
        <ol className="practice-services">
          {bullets.map((item, i) => <li key={item}>
            <span className="service-num">0{i + 1}</span>
            <span>{item}</span>
          </li>)}
        </ol>
        <a className="text-link" href={href} target="_blank" rel="noreferrer">Explore {name} <span aria-hidden="true">↗</span></a>
      </div>
      <a className="practice-image-link" href={href} target="_blank" rel="noreferrer" aria-label={`Explore Archex ${name}`}>
        <img className="practice-image" src={image} alt="" loading="lazy" decoding="async" />
        <span className="practice-image-shade" aria-hidden="true" />
        <span className="image-caption">ARCHEX / {name.toUpperCase()} — {index}</span>
        <span className="practice-image-arrow" aria-hidden="true">↗</span>
      </a>
    </div>
  </section>;
}

function App() {
  return <>
    <IntroLoader />
    <a className="skip-link" href="#main">Skip to content</a>
    <Header />
    <main id="main">
      <NightHero />
      <PracticeSlideshow />

      <Practice
        id="studio"
        index="01"
        discipline="IDENTITY & DIRECTION"
        name="Studio"
        title="The art of"
        emphasis="seeing"
        description="Brand strategy, visual identity, and UI/UX that make businesses easier to recognise, understand, and use."
        bullets={["Brand strategy & positioning", "Visual identity & design systems", "UI/UX for websites and apps"]}
        href="https://studio.archexweb.in/"
        image="/images/studio-direction.webp"
        tone="studio"
      />
      <Practice
        id="craft"
        index="02"
        discipline="SYSTEMS & ENGINEERING"
        name="Craft"
        title="The art of"
        emphasis="making"
        description="Websites, apps, custom software, AI automation, and e-commerce built directly with the engineers."
        bullets={["Websites & web applications", "Custom software & business systems", "AI automation, mobile apps & e-commerce"]}
        href="https://craft.archexweb.in/"
        image="/images/craft-direction.webp"
        tone="craft"
      />
      <section className="closing" id="closing" aria-labelledby="closing-title">
        <div className="closing-header">
          <span className="closing-kicker">INQUIRIES</span>
          <span className="closing-availability">Open for select partnerships</span>
        </div>
        <div className="closing-layout">
          <div className="closing-headline">
            <h2 id="closing-title">Your next idea deserves<br />to become <em>something real</em>.</h2>
          </div>
          <div className="closing-details">
            <p className="closing-note">Whether you need brand clarity from Studio or production engineering from Craft, we work as one house.</p>
            <div className="closing-actions">
              <a className="closing-action" href="mailto:hello@archexweb.in?subject=Project%20enquiry">Start a conversation <span aria-hidden="true">↗</span></a>
              <a className="closing-action closing-action-craft" href="https://craft.archexweb.in/contact" target="_blank" rel="noreferrer">Contact Craft <span aria-hidden="true">↗</span></a>
            </div>
            <div className="closing-meta">
              <span>DIRECT</span>
              <a href="mailto:hello@archexweb.in">hello@archexweb.in</a>
            </div>
          </div>
        </div>
      </section>
    </main>
    <footer className="site-footer">
      <a className="wordmark" href="#top" aria-label="Archex, back to top">
        <img className="brand-symbol" src="/favicon.svg" alt="" />
        <span>ARCHEX</span>
      </a>
      <nav aria-label="Archex practices">
        <a href="https://studio.archexweb.in/" target="_blank" rel="noreferrer">Studio</a>
        <a href="https://craft.archexweb.in/" target="_blank" rel="noreferrer">Craft</a>
      </nav>
      <div className="footer-meta">
        <span className="copyright">© {new Date().getFullYear()} Archex</span>
        <a className="back-top" href="#top">Back to top ↑</a>
      </div>
    </footer>
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
