import { githubUrl } from "@/data/portfolio";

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
        Connect with me on GitHub and let&apos;s talk.
      </p>

      <a className="button button--primary" href={githubUrl} target="_blank" rel="noopener noreferrer">
        Connect on GitHub <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}
