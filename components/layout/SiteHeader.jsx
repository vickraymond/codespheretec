import { navigationLinks } from "@/data/portfolio";

export default function SiteHeader() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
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

        <details className="mobile-navigation">
          <summary className="mobile-navigation__toggle">
            Menu <span aria-hidden="true">+</span>
          </summary>
          <div className="mobile-navigation__panel">
            {navigationLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
        </details>

        <a className="navigation__cta" href="#contact">
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </a>
      </nav>
      </header>
    </>
  );
}
