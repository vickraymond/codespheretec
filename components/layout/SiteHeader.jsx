import { navigationLinks } from "@/data/portfolio";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <nav className="container navigation" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="Vick codeSphere home">
          Vick<span>_codeSphere</span>
        </a>

        <div className="navigation__links">
          {navigationLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>

        <a className="navigation__cta" href="#contact">
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  );
}
