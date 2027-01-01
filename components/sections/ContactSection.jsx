import { contactEmail } from "@/data/portfolio";

export default function ContactSection() {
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
        I&apos;d like to hear about it.
      </p>

      <a className="button button--primary" href={`mailto:${contactEmail}`}>
        Start a conversation <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}
