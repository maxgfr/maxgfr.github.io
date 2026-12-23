# maxgfr.github.io

Maxime's personal site and CV, built with Zola (own templates and CSS, no theme) by `.github/actions/build`, which also
renders the CV PDFs with `.github/scripts/render-cv-pdf.mjs`. See `README.md` for the layout and local
commands.

The site is served at https://maxgfr.fr/ by the Pages site of `maxgfr/maxgfr`, whose
`.github/workflows/site.yml` looks for a new commit here every hour (to publish at once:
`gh workflow run site.yml -R maxgfr/maxgfr`). **Never give this repository a custom domain**: GitHub
would move every `maxgfr.github.io/<project>/` page to it, and Cursus keeps its users' data under
`https://maxgfr.github.io/cursus/`. `static/move/` must stay served here for the same reason: it reads
what the apps stored at their old address, and `static/move/passkey.html` asks for the passkeys made
there (they answer this host only). The other pages only lead to maxgfr.fr
(`.github/scripts/old-address.mjs`).

## Skills

- `skills/cv/SKILL.md` — generate, preview, and refine Maxime's CV PDFs and layout on the site.
  Use it only when the user asks for it (read the file and follow it).

Install it for your agent with `npx skills add .` (pick the agent, or `-a <agent>`).
