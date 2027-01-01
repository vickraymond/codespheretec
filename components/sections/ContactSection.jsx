export default function ContactSection() {
  const email = "codespheretech9@gmail.com";

  return (
    <section className="container contact-section" id="contact">
      <p className="eyebrow">LET&apos;S CONNECT</p>

      <h2>
        Have a thought?
        <br />
        <em>Say hello.</em>
      </h2>

      <p className="contact-section__copy">
        Whether you want to talk about technology, share an idea, collaborate,
        or simply connect, I&apos;d be glad to hear from you.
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
