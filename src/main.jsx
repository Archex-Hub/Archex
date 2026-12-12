import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

function Header() {
  return <header className="site-header" id="top">
    <a className="wordmark" href="#top" aria-label="Archex, back to top">ARCHEX</a>
    <nav aria-label="Archex practices">
      <a href="#studio">Studio</a>
      <a href="#craft">Craft</a>
    </nav>
    <span className="header-note">TWO PRACTICES · ONE HOUSE</span>
  </header>;
}

function NightHero() {
  return <section className="hero night-hero" aria-labelledby="hero-title">
    <img className="scene-image" src="/images/archex-night-close.webp" alt="A quiet sea at night reflecting the lights of a close waterfront skyline beneath a starry sky." fetchPriority="high" />
    <div className="hero-shade" aria-hidden="true" />
    <p className="hero-kicker">AN INDEPENDENT CREATIVE + TECHNOLOGY HOUSE</p>
    <div className="hero-word-wrap">
      <h1 className="hero-word" id="hero-title">ARCHEX</h1>
      <p className="hero-reflection" aria-hidden="true">ARCHEX</p>
    </div>
    <p className="hero-tagline">Ideas take shape.</p>
    <div className="hero-actions" aria-label="Explore the Archex practices">
      <a href="https://studio.archexweb.in/" target="_blank" rel="noreferrer">Explore Studio <span aria-hidden="true">↗</span></a>
      <a href="https://craft.archexweb.in/" target="_blank" rel="noreferrer">Explore Craft <span aria-hidden="true">↗</span></a>
    </div>
    <a className="hero-scroll" href="#philosophy">Scroll to explore <span aria-hidden="true">↓</span></a>
  </section>;
}

function Practice({ id, number, name, title, description, href, image, tone }) {
  return <section className={`practice practice-${tone}`} id={id} aria-labelledby={`${id}-title`}>
    <div className="section-meta"><span>{number}</span><span>ARCHEX {name.toUpperCase()}</span></div>
    <div className="practice-layout">
      <div className="practice-copy">
        <p className="eyebrow">THE {name.toUpperCase()} PRACTICE</p>
        <h2 id={`${id}-title`}>{title}</h2>
        <p className="description">{description}</p>
        <a className="text-link" href={href} target="_blank" rel="noreferrer">Explore {name} <span aria-hidden="true">↗</span></a>
      </div>
      <a className="practice-image-link" href={href} target="_blank" rel="noreferrer" aria-label={`Explore Archex ${name}`}>
        <img className="practice-image" src={image} alt="" loading="lazy" decoding="async" />
        <span className="image-caption">ARCHEX / {name.toUpperCase()}</span>
      </a>
    </div>
  </section>;
}

function App() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header />
    <main id="main">
      <NightHero />
      <section className="philosophy" id="philosophy" aria-labelledby="philosophy-title">
        <div className="section-meta"><span>01</span><span>The Archex philosophy</span></div>
        <div className="section-copy">
          <p className="eyebrow">ONE POINT OF VIEW</p>
          <h2 id="philosophy-title">Two distinct disciplines.<br /><em>One shared ambition.</em></h2>
          <p>Thoughtful design and purposeful engineering, brought together under one house.</p>
        </div>
      </section>
      <Practice id="studio" number="02" name="Studio" title="The art of seeing." description="A visual practice shaped by perspective, instinct and imagination." href="https://studio.archexweb.in/" image="/images/studio-direction.webp" tone="studio" />
      <Practice id="craft" number="03" name="Craft" title="The art of making." description="A considered practice that brings ideas into the world with precision and purpose." href="https://craft.archexweb.in/" image="/images/craft-direction.webp" tone="craft" />
      <section className="closing" aria-labelledby="closing-title">
        <div className="section-meta"><span>04</span><span>Archex</span></div>
        <div className="section-copy"><p className="eyebrow">A SHARED AMBITION</p><h2 id="closing-title">Different disciplines.<br /><em>A shared ambition.</em></h2></div>
      </section>
    </main>
    <footer className="site-footer">
      <a className="wordmark" href="#top">ARCHEX</a>
      <nav aria-label="Archex practices">
        <a href="https://studio.archexweb.in/" target="_blank" rel="noreferrer">Studio ↗</a>
        <a href="https://craft.archexweb.in/" target="_blank" rel="noreferrer">Craft ↗</a>
      </nav>
      <a className="back-top" href="#top">Back to top ↑</a>
      <span className="copyright">© {new Date().getFullYear()} Archex</span>
    </footer>
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
