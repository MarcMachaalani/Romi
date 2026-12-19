# Romi Machaalani — Architecture Portfolio

Minimal editorial architecture portfolio built with **Astro** and **Tailwind CSS**, showcasing selected professional works, BIM LOD 400 coordination, interior design, and academic architectural studies.

## Project Structure

```text
src/
├── assets/
│   ├── portrait/             # Portrait photograph
│   └── projects/<slug>/      # High-resolution renders, drawings, and plans per project
├── components/
│   ├── GalleryBlock.astro    # Modular full, diptych, triptych, and drawing plate layouts
│   └── Lightbox.astro        # Keyboard-accessible zoom & pan viewer for plans and plates
├── content/
│   └── projects/*.md         # One Markdown file per project (metadata, narrative, gallery)
├── data/
│   └── site.ts               # Bio, CV experience, education, capabilities, and contact info
├── layouts/
│   └── BaseLayout.astro      # Shared gallery header, typography, and colophon footer
└── pages/
    ├── index.astro           # Selected Works (filterable Grid & Index views)
    ├── info.astro            # Practice bio, portrait, and chronological CV
    ├── contact.astro         # Direct correspondence
    └── projects/[slug].astro # Generated project detail pages
```

## Adding a New Project

1. Create an image folder under `src/assets/projects/<nn-project-slug>/` and place your renders and plans inside it.
2. Add a Markdown file at `src/content/projects/<nn-project-slug>.md` matching the schema in `src/content.config.ts` (`number`, `title`, `category`, `typology`, `filterGroup`, `year`, `location`, `role`, `firmOrContext`, `status`, `summary`, `heroImage`, `gallery`).
3. Run `npm run build` — Astro automatically optimizes all images to WebP, assigns responsive dimensions, and generates `/projects/<nn-project-slug>`.

## Development & Build

```bash
npm install
npm run dev      # Local dev server at http://localhost:4321
npm run build    # Production static build in dist/
npm run preview  # Preview production build locally
```
