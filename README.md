# JobHunter (hunter-studio)

Next.js App Router port of the JobHunter VacancyBox / AI CV Studio / Recruiter Portal demo.

## Stack

- **Next.js 16** (App Router, Turbopack)
- **React 19** + TypeScript
- **Tailwind CSS 4**
- Client-mounted JobHunter engine (`public/hunter-engine.js`)

> Vite and Next.js are separate bundlers — this project uses Next.js with Turbopack for the Vite-like fast dev experience.

## Scripts

```bash
npm run dev    # http://localhost:3000
npm run build
npm start
npm run lint
```

## Notes

- Original single-file prototype is kept as `HunterStudio.html`.
- UI markup lives in `src/lib/hunter-markup.ts`; behavior in `public/hunter-engine.js`.
