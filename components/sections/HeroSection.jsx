export default function HeroSection() {
  return (
    <section className="container hero" id="home">
      <div className="hero__content">
        <p className="eyebrow">
          <span className="status-dot" />
          WELCOME TO MY CORNER OF THE INTERNET
        </p>

        <h1>
          A little about
          <br />
          <em>me.</em>
        </h1>

        <p className="hero__intro">
          I&apos;m Miracle, a medical practitioner who has transitioned into
          technology, with a focus on software development and digital
          problem-solving. I bring a healthcare perspective and an analytical
          approach to learning, creating, and building practical digital
          solutions. This website brings together my professional background,
          selected projects, and ongoing development across healthcare and tech.
        </p>

        <div className="hero__actions">
          <a className="button button--primary" href="#about">
            Get to know me <span aria-hidden="true">↗</span>
          </a>
          <a className="text-link" href="#contact">
            Say hello <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="hero__meta">
          <span>BASED IN NIGERIA</span>
          <span>ALWAYS LEARNING</span>
        </div>
      </div>

      <div className="hero-art" aria-hidden="true">
        <div className="hero-art__orb hero-art__orb--mint" />
        <div className="hero-art__orb hero-art__orb--lavender" />

        <div className="code-card">
          <div className="code-card__dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>

          <div className="code-card__lines">
            <p><span className="line-number">01</span> <span className="code-keyword">const</span> miracle = {"{"}</p>
            <p><span className="line-number">02</span> &nbsp; background: [</p>
            <p><span className="line-number">03</span> &nbsp;&nbsp; <span className="code-string">&quot;Medical Practice&quot;</span>,</p>
            <p><span className="line-number">04</span> &nbsp;&nbsp; <span className="code-string">&quot;Technology&quot;</span></p>
            <p><span className="line-number">05</span> &nbsp; ],</p>
            <p><span className="line-number">06</span> &nbsp; mindset: <span className="code-string">&quot;Keep learning&quot;</span></p>
            <p><span className="line-number">07</span> {"}"};</p>
          </div>

          <div className="code-card__caption">
            MORE THAN ONE STORY <span aria-hidden="true">▍</span>
          </div>
        </div>

        <p className="hero-art__label">PEOPLE. IDEAS. PROGRESS.</p>
      </div>
    </section>
  );
}
