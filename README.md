# Vick_codeSphere

A responsive developer portfolio built with Next.js and React.

## Tech stack

- Next.js 15
- React 19
- JavaScript (no TypeScript)
- CSS

## Project structure

```text
app/
  globals.css
  layout.js
  page.js
components/
  layout/
    SiteFooter.jsx
    SiteHeader.jsx
  sections/
    ContactSection.jsx
    HeroSection.jsx
    ProjectsSection.jsx
    ServicesSection.jsx
    TechnologyStrip.jsx
data/
  portfolio.js
styles/
  globals.css
jsconfig.json
package.json
```

## Run locally in VS Code

1. Install Node.js (LTS).
2. Clone this repository.
3. Open the project folder in VS Code.
4. Open the integrated terminal.
5. Install dependencies:

   ```bash
   npm install
   ```

6. Start the development server:

   ```bash
   npm run dev
   ```

7. Open http://localhost:3000.

## Where to edit

- Update page content, project details, services, and links in `data/portfolio.js`.
- Edit each page section in its matching file under `components/sections/`.
- Edit the header and footer under `components/layout/`.
- Update the visual design in `styles/globals.css`.
- Update page metadata in `app/layout.js`.

The project uses JavaScript and JSX, with one component per file to keep the code readable and maintainable.
