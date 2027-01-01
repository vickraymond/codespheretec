const projects = [
  { name: "Vick Calculator", type: "Web application", description: "A practical calculator interface built with a focus on clarity and usability.", href: "https://vick-calculator.netlify.app/" },
  { name: "Web experiences", type: "Frontend development", description: "Responsive interfaces designed to help businesses present their services online.", href: "mailto:hello@vickcodesphere.dev" },
];

const services = [
  ["01", "Frontend development", "Responsive websites and interfaces built with modern web technologies."],
  ["02", "React & Next.js", "Component-driven experiences with clean structure and maintainable code."],
  ["03", "Website improvements", "Refining existing pages for usability, consistency and mobile responsiveness."],
];

export default function Home() {
  return (
    <main>
      <nav className="nav wrap">
        <a className="brand" href="#home">Vick<span>_codeSphere</span></a>
        <div className="navlinks"><a href="#services">Services</a><a href="#work">Projects</a><a href="#contact">Contact</a></div>
        <a className="nav-cta" href="#contact">Let&apos;s talk <span>↗</span></a>
      </nav>

      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> AVAILABLE FOR SELECT PROJECTS</p>
          <h1>Building digital<br /><em>experiences</em> that work.</h1>
          <p className="intro">I&apos;m Miracle, a frontend developer focused on creating clean, responsive and user-friendly websites with React and Next.js.</p>
          <div className="hero-actions"><a className="button primary" href="#work">Explore my work <span>↗</span></a><a className="text-link" href="#contact">Get in touch <span>→</span></a></div>
          <div className="hero-meta"><span>BASED IN NIGERIA</span><span>WORKING WORLDWIDE</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract code illustration">
          <div className="orb orb-one" /><div className="orb orb-two" />
          <div className="code-card"><div className="window-dots"><i /><i /><i /></div><p><b>01</b> <span>const</span> developer = {"{"}</p><p><b>02</b> &nbsp; name: <strong>&quot;Miracle&quot;</strong>,</p><p><b>03</b> &nbsp; focus: <strong>&quot;Frontend&quot;</strong>,</p><p><b>04</b> &nbsp; stack: [</p><p><b>05</b> &nbsp;&nbsp; <strong>&quot;React&quot;</strong>, <strong>&quot;Next.js&quot;</strong></p><p><b>06</b> &nbsp; ]</p><p><b>07</b> {"}"};</p><div className="code-caption">TURNING IDEAS INTO INTERFACES<span>▍</span></div></div>
          <div className="art-label">DESIGN MINDED. CODE DRIVEN.</div>
        </div>
      </section>

      <section className="trust wrap"><span>TOOLS I WORK WITH</span><div>HTML5</div><div>CSS3</div><div>JavaScript</div><div>React</div><div>Next.js</div><div>Tailwind CSS</div></section>

      <section className="section wrap" id="services">
        <div className="section-head"><div><p className="eyebrow">WHAT I DO</p><h2>Thoughtful development.<br /><em>Practical results.</em></h2></div><p className="section-note">I help turn ideas into polished web experiences that look good and feel intuitive on every screen.</p></div>
        <div className="service-grid">{services.map(([number,title,description]) => <article className="service" key={number}><span className="number">{number}</span><h3>{title}</h3><p>{description}</p><span className="service-arrow">↗</span></article>)}</div>
      </section>

      <section className="section work-section" id="work"><div className="wrap"><div className="section-head"><div><p className="eyebrow">SELECTED WORK</p><h2>Projects with a<br /><em>purpose.</em></h2></div><p className="section-note">A growing collection of experiments and digital products.</p></div><div className="project-grid">{projects.map((project,index) => <a className="project" href={project.href} key={project.name} target={project.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"><div className={"project-visual visual-" + index}><span>{index === 0 ? "01 / PRODUCT" : "02 / WEB"}</span><div className="project-symbol">{index === 0 ? "÷" : "{"}<i>{index === 0 ? "+" : "}"}</i></div></div><div className="project-info"><div><p>{project.type}</p><h3>{project.name}</h3></div><span className="round-arrow">↗</span></div><p className="project-description">{project.description}</p></a>)}</div></div></section>

      <section className="contact wrap" id="contact"><p className="eyebrow">HAVE A PROJECT IN MIND?</p><h2>Let&apos;s build something<br /><em>meaningful.</em></h2><p className="contact-copy">Have an idea, a business website to improve, or a project to discuss? I&apos;d like to hear about it.</p><a className="button primary" href="mailto:hello@vickcodesphere.dev">Start a conversation <span>↗</span></a><div className="contact-bottom"><span>Vick_codeSphere</span><a href="https://github.com/vickraymond" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://vick-calculator.netlify.app/" target="_blank" rel="noreferrer">Vick Calculator ↗</a></div></section>
      <footer className="footer wrap"><span>© {new Date().getFullYear()} Vick_codeSphere</span><span>BUILT WITH CARE.</span></footer>
    </main>
  );
}
