import { services } from "@/data/portfolio";

export default function ServicesSection() {
  return (
    <section className="container section" id="about">
      <div className="section-heading">
        <div>
          <p className="eyebrow">A LITTLE ABOUT ME</p>
          <h2>
            Different interests.
            <br />
            <em>One journey.</em>
          </h2>
        </div>

        <p className="section-heading__note">
          I enjoy learning, solving problems, meeting people, and finding
          meaningful ways to grow in the things I care about.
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
