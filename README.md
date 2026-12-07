# Mohamed Aziz Tabakh Netflix portfolio

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-E50914?style=for-the-badge&logo=github&logoColor=white)](https://mrtbk.github.io/portfolio-netflix/)

Netflix-inspired developer portfolio for Mohamed Aziz Tabakh, deployed at [mrtbk.github.io/portfolio-netflix](https://mrtbk.github.io/portfolio-netflix/).

## What is inside

- Intro animation, profile switcher (`recruiter`, `developer`, `stalker`, `adventurer`), and per-profile dashboard carousels (`Today's Top Picks` and `Continue Watching`).
- Dedicated pages for `Education`, `Work Experience`, `Projects`, `Skills`, `Honors`, `Recommendations`, and `Hire Me` (`contact-me`).
- Project catalog covering BI and data engineering (`Customer360`, `COFICAB BI Integration`, `DataForge`, `SupplyChainIQ`, `SalesPulse`, `tunisPack`), systems and security (`DOMjudge` contest cluster, `VAmPI` API security audit), AI and 3D vision (`MaintIQ`, `Shadow-Code`, `ChurnLab`, `Smart Restaurant Digital Twin`), mobile and web (`Masroufi`, `BookCycle Tunisia`, `Peer Finder`, `SalleFit`), and Arduino robotics.

## Tech stack

- Next.js 16 (App Router with static export)
- React 19 and TypeScript
- Tailwind CSS v4 and Lucide React
- GitHub Pages deployment via `.github/workflows/deploy.yml`

## Getting started

Requires Node.js 24 or newer (see `.nvmrc` / `package.json`).

```bash
git clone https://github.com/MrTBK/portfolio-netflix.git
cd portfolio-netflix
npm install
npm run dev
```

Open `http://localhost:3000` in a browser.

## Quality checks

```bash
npm run check
```

Runs `npm run lint`, `npm run typecheck`, and `npm run build` (static export to `out/`).

## Author

Mohamed Aziz Tabakh: [GitHub (@MrTBK)](https://github.com/MrTBK), [LinkedIn](https://www.linkedin.com/in/aziz-tabakh), [Classic Portfolio](https://mrtbk.github.io/portfolio/).
