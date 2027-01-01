import { services } from "@/data/portfolio";

export default function ServicesSection() {
  return (
    <section className="container section" id="services">
      <div className="section-heading">
        <div>
          <p className="eyebrow">WHAT I DO</p>
          <h2>
            Thoughtful development.
            <br />
            <em>Practical results.</em>
          </h2>
        </div>

        <p className="section-heading__note">
          I help turn ideas into polished web experiences that look good and
          feel intuitive on every screen.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <article className="service-card" key={service.number}>
            <span className="service-card__number">{service.number}</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <span className="service-card__arrow" aria-hidden="true">↗</span>
          </article>
        ))}
      </div>
    </section>
  );
}
