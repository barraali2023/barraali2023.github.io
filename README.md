# Bara’a Ali Baker | Portfolio

React + TypeScript + Vite. Arabic (RTL) by default, English (LTR), system-following light/dark theme, responsive desktop/mobile, case study pages, interactive gallery and illustrative price cart. No backend or database is required.

## Run locally
Install Node.js 22+ (a supported Node version), extract the archive, open its `baraa-portfolio` folder in VS Code, and use PowerShell in that folder:

```powershell
npm ci
npm run dev
```

Open the Local address printed by Vite. To produce the production build:

```powershell
npm run build
npm run preview
```

The `dist` folder is the static deployment output. Hash navigation and relative assets allow deployment beneath a repository subpath (e.g. GitHub Pages). It must be served by HTTP/HTTPS; do not double-click dist/index.html. The separately supplied Baraa-Portfolio-Preview-v4.html is a self-contained offline preview you can double-click.

## Edit content and media
- `src/content.ts` contains all bilingual profile, project details and skills.
- `src/main.tsx` contains React components and interactions.
- `src/style.css` controls colors, typography, mobile breakpoints and light/dark themes.
- `public/assets/` contains project screenshots, videos, portrait, CV and fonts.
- Case study imagery includes genuine project recordings and the original design documentation; the manual training-note excerpts omit identifying names and dates.
- Contact uses `@formspree/react` and the public form ID in `src/contact-settings.ts`. The recipient is controlled by your Formspree dashboard. Set the two social URLs when ready. Never include secrets.
- Run `npm run dev` and test from localhost with an internet connection. Use an email address you control, check the Formspree inbox, then verify the notification and Reply-To in Gmail. Rebuild after editing settings.
- The S3ERHA simulator uses sample single-currency prices and is separate from the original application APIs.

## Before publishing
The CV download follows the selected language (AR or EN). Both PDFs contain personal contact details. Review media for third-party asset permissions (particularly the original Blender project and its derivative), consent, personal information, and any visible demo account details before public hosting. The repository code and original assets remain separate from CoachLink and S3ERHA.
