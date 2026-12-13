# Khas-Erdene Tsogtsaikhan — Portfolio

Personal portfolio built with Next.js and React. A centered introduction, real GitHub contribution calendar, selected work, research, and concise project pages.

## Development

Use Node.js 20 or a compatible newer version.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. No environment variables or database are required.
The initial build downloads the Google font configured in `src/pages/_app.js`.

```bash
npm run lint
npm run build
```

## Deployment

Vercel builds each push to `main` in the `khas-erdene-portfolio` project.
When the production build succeeds, Vercel serves it at [khaserdene.com](https://khaserdene.com).

## Content

The replacement resume supplied on December 12, 2026 is the source of truth.
The NVIDIA role title is “AI Infrastructure Researcher”; its former subtitle
was removed at the owner's request. The original supplied PDF is unchanged.

- `src/data/resumePortfolio.js`: current resume-derived content.
- `src/components/PersonalPortfolio.js`: homepage.
- `src/components/GitHubCalendar.js`: contribution calendar.
- `src/pages/projects/[slug].js`: project and research pages.
- `src/styles/Personal.module.css`: homepage styles.
- `src/styles/ProjectDetail.module.css`: project page styles.
- `public/khas-resume.pdf`: edited downloadable resume.
- `output/pdf/`: standalone edited resume.
- `branding/github-profile/`: matching GitHub README and profile metadata.

Earlier portfolio components remain in the repository but are not rendered by
the current routes. Their claims are not sources for the current portfolio.

## GitHub calendar

`src/data/github-activity.json` is a dated snapshot. Refresh it with:

```bash
npm run sync:github
```

This requires an authenticated GitHub CLI. The script stores daily counts and
intensity levels, without repository names, commit messages, or credentials.
The page displays the snapshot's year and last updated date. Enable private
contributions on your GitHub profile to include anonymized private activity.
No GitHub token is included in the browser bundle.

Website: https://khaserdene.com
