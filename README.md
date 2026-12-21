# Oshani Wijekoon — portfolio

Next.js 16 rebuild of the Framer "Thejana.w" template, filled with content from
https://oshaniwijekoon-portfolio-ten.vercel.app/.

```bash
npm run dev     # http://localhost:3000
npm run build
```

## Editing content

- `content/site.ts`: everything on the home page and in the footer (name, hero, about, skills, education, certifications, contact details).
- `content/projects/*.mdx`: one file per project. The frontmatter holds the card and header data (title, cover, details, gallery); the body is the case study text in Markdown. Add a file to add a project; `caseStudy: false` lists it as a card without its own page.
- Images live in `public/`.

## Styling

Tokens and named layout classes are in `app/colors.css`, `app/typography.css` and `app/layout.css`.
