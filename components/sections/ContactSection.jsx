export default function ContactSection() {
  const email = "codespheretech9@gmail.com";

  return (
    <section className="container contact-section" id="contact">
      <p className="eyebrow">HAVE A PROJECT IN MIND?</p>

      <h2>
        Let&apos;s build something
        <br />
        <em>meaningful.</em>
      </h2>

      <p className="contact-section__copy">
        Have an idea, a business website to improve, or a project to discuss?
        Send me an email and let&apos;s talk.
      </p>

      <a className="button button--primary" href={`mailto:${email}`}>
        Email me <span aria-hidden="true">↗</span>
      </a>
      <p className="contact-section__copy">
        <a href={`mailto:${email}`}>{email}</a>
      </p>
    </section>
  );
}
