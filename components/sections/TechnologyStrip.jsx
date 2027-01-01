import { technologies } from "@/data/portfolio";

export default function TechnologyStrip() {
  return (
    <section className="container technology-strip" aria-label="Technology interests">
      <p className="eyebrow">TECH I&apos;M EXPLORING</p>

      <ul>
        {technologies.map((technology) => (
          <li key={technology}>{technology}</li>
        ))}
      </ul>
    </section>
  );
}
