import { technologies } from "@/data/portfolio";

export default function TechnologyStrip() {
  return (
    <section className="container technology-strip" aria-label="Technologies">
      <p className="eyebrow">TOOLS I WORK WITH</p>

      <ul>
        {technologies.map((technology) => (
          <li key={technology}>{technology}</li>
        ))}
      </ul>
    </section>
  );
}
