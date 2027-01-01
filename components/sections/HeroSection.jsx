export default function HeroSection() {
  return (
    <section className="container hero" id="home">
      <div className="hero__content">
        <p className="eyebrow">
          <span className="status-dot" />
          AVAILABLE FOR SELECT PROJECTS
        </p>

        <h1>
          Building digital
          <br />
          <em>experiences</em> that work.
        </h1>

        <p className="hero__intro">
          I&apos;m Miracle, a frontend developer focused on creating clean,
          responsive, and user-friendly websites with React and Next.js.
        </p>

        <div className="hero__actions">
          <a className="button button--primary" href="#work">
            Explore my work <span aria-hidden="true">↗</span>
          </a>
          <a className="text-link" href="#contact">
            Get in touch <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="hero__meta">
          <span>BASED IN NIGERIA</span>
          <span>WORKING WORLDWIDE</span>
        </div>
      </div>

      <div className="hero-art" aria-label="Decorative code illustration">
        <div className="hero-art__orb hero-art__orb--mint" />
        <div className="hero-art__orb hero-art__orb--lavender" />

        <div className="code-card">
          <div className="code-card__dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>

          <div className="code-card__lines">
            <p><span className="line-number">01</span> <span className="code-keyword">const</span> developer = {"{"}</p>
            <p><span className="line-number">02</span> &nbsp; name: <span className="code-string">&quot;Miracle&quot;</span>,</p>
            <p><span className="line-number">03</span> &nbsp; focus: <span className="code-string">&quot;Frontend&quot;</span>,</p>
            <p><span className="line-number">04</span> &nbsp; stack: [</p>
            <p><span className="line-number">05</span> &nbsp;&nbsp; <span className="code-string">&quot;React&quot;</span>, <span className="code-string">&quot;Next.js&quot;</span></p>
            <p><span className="line-number">06</span> &nbsp; ]</p>
            <p><span className="line-number">07</span> {"}"};</p>
          </div>

          <div className="code-card__caption">
            TURNING IDEAS INTO INTERFACES <span aria-hidden="true">▍</span>
          </div>
        </div>

        <p className="hero-art__label">DESIGN MINDED. CODE DRIVEN.</p>
      </div>
    </section>
  );
}
