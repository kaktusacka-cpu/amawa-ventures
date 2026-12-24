# Amawa Ventures

The website of Amawa Ventures, in English and Spanish. Next.js 16 (App Router), TypeScript and plain CSS. Every page is static; only the two forms run on the server.

## Start

```bash
npm install
npm run dev        # http://localhost:3000
```

Before opening a pull request:

```bash
npm run lint
npm run typecheck
npm run build
```

## Where things are

| Folder | What it holds |
| --- | --- |
| `src/app/[locale]` | One folder per address. Each file only connects a page with its metadata. |
| `src/components/home` | The blocks of the home page, one file each. The order is in `index.tsx`. |
| `src/components/pages` | The other pages. |
| `src/components/layout` | Header, footer, closing block and language switch. |
| `src/components/ui`, `cases`, `lab`, `forms` | Shared pieces. |
| `src/content` | **All the texts**, with Spanish and English in the same file. |
| `src/content/lab` | The Amawa Lab, one file per piece. |
| `src/config/site.ts` | Email, booking link and the "legal texts are drafts" switch. |
| `src/lib/routes.ts` | Every address of the site. Links are always made from here. |
| `src/styles` | The styles, in the order of `index.css`. |
| `src/assets` | Photos and logos. Next.js resizes them and serves them in modern formats. |

## Common changes

- **Change a text:** find the page in `src/content/pages`, and change `es` and `en`. If one language is missing something, `npm run typecheck` says where.
- **Add a Lab piece:** copy a file of `src/content/lab`, change its content and add it to `src/content/lab/index.ts`. Its page, its card, the search and the sitemap update on their own.
- **Add a page:** add its address to `src/lib/routes.ts`, its title (as search engines will show it, up to about 60 characters) and description to `src/content/metadata.ts`, and its folder to `src/app/[locale]`.
- **Bring Slovak back:** see the comment in `src/lib/i18n.ts`. Until then, `/sk` addresses go to English with a temporary redirect.

## Settings in Vercel

The site works without any variable. These turn on the parts that need an account (see `.env.example`):

| Variable | What it does |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public address, for the sitemap and shared links. Default: `https://amawaventures.com`. |
| `RESEND_API_KEY`, `FORMS_FROM_EMAIL`, `FORMS_TO_EMAIL` | Send the contact form and the newsletter requests with [Resend](https://resend.com). Without them, the forms offer to open the visitor's email app. |

Newsletter requests arrive as an email. Nobody is added to a list automatically: ask for confirmation first.

## Before launch

1. The legal notice, privacy and cookies pages are drafts. When a lawyer has reviewed them, set `legalTextsAreDrafts` to `false` in `src/config/site.ts`. That removes the notice and lets search engines index them.
2. Check that the providers named in the privacy policy are the ones in use.
3. The site stores no cookies. If a tool that does is added, it needs a consent banner and a change in the cookies page and in the security policy of `next.config.ts`.
