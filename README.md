# Redline

Single-page engineering portfolio built with React, Vite, Motion and Lucide. Tested with Node 24.

From the repository root:

```sh
cd my-react-app
npm ci
npm run dev
```

Run `npm run lint` and `npm run build` in that directory. Use `npm run preview` to serve the production files from `dist/`.

## Customize before publishing

Edit `src/data.js` to replace the sample identity, bio, education, interests and project concepts. Set email to a plain email address and github and linkedin to full profile URLs. Add the résumé PDF to public and set resume to its site path, for example /resume.pdf. Empty destinations stay hidden.

Each project can include github, demo and result fields. Add only verified outcomes. The visual options are workflow, checks, bars and forecast. Update the concept labels in Work.jsx when replacing examples with completed work.

Dashboard.jsx contains illustrative metrics. Global tokens and hero styles live in index.css. Dashboard, project and responsive rules live in App.css.
