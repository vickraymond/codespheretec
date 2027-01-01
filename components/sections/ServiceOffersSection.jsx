const offers = [
  { number: "01", title: "Website development", description: "Modern, responsive websites and landing pages designed to present your brand clearly across phones, tablets, and desktops." },
  { number: "02", title: "Frontend development", description: "Clean, accessible user interfaces built with React, Next.js, JavaScript, and Tailwind CSS." },
  { number: "03", title: "Backend & API development", description: "Growing capabilities in server-side development, REST APIs, and connecting frontend experiences to backend services." },
  { number: "04", title: "Website updates & support", description: "Practical improvements, content updates, bug fixes, and ongoing support to keep websites useful and up to date." },
];

export default function ServiceOffersSection() {
  return (
    <section className="container section" id="services">
      <div className="section-heading">
        <div>
          <p className="eyebrow">WHAT WE CAN WORK ON</p>
          <h2>Services &amp; <em>collaboration.</em></h2>
        </div>
        <p className="section-heading__note">
          Vick_codeSphere is open to client projects, creative partnerships, and collaborations with people and teams building useful digital products.
        </p>
      </div>
      <div className="services-grid">
        {offers.map((offer) => (
          <article className="service-card" key={offer.number}>
            <span className="service-card__number">{offer.number}</span>
            <h3>{offer.title}</h3>
            <p>{offer.description}</p>
            <span className="service-card__arrow" aria-hidden="true">↗</span>
          </article>
        ))}
      </div>
      <p className="section-heading__note">
        Have a project or collaboration in mind? <a href="#contact">Let&apos;s talk.</a>
      </p>
    </section>
  );
}
