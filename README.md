# Shruti Gupta — Developer Portfolio

**A portfolio of AI, backend and full-stack engineering projects, alongside my work at IIT Bhubaneswar.**

[Visit the portfolio](https://portfolio-shrutigupta.vercel.app) · [GitHub profile](https://github.com/shruti920) · [LinkedIn](https://www.linkedin.com/in/shrutigupta2005)

![Next.js](https://img.shields.io/badge/Next.js-18181B?style=flat-square&logo=nextdotjs&logoColor=white) ![React](https://img.shields.io/badge/React-087EA4?style=flat-square&logo=react&logoColor=white) ![Three.js](https://img.shields.io/badge/Three.js-475569?style=flat-square&logo=threedotjs&logoColor=white) ![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=flat-square&logo=gsap&logoColor=black)

## About

The site brings together selected projects, technical skills, leadership experience and a professional timeline. It is built with Next.js and React, with GSAP, Framer Motion and Three.js available for interactive presentation.

## Structure

| Path | Purpose |
| --- | --- |
| [src/app](src/app) | App Router pages and layout |
| [src/app/projects](src/app/projects) | Individual project pages |
| [src/components](src/components) | Reusable interface components |
| [src/data/site.js](src/data/site.js) | Site metadata and links |
| [src/data/projects.js](src/data/projects.js) | Project content |
| [src/data/journey.js](src/data/journey.js) | Professional journey |
| [src/data/toolkit.js](src/data/toolkit.js) | Technical skills |
| [public](public) | Static assets |

Keeping content separate from UI components makes the portfolio easier to update as projects evolve.

## Local development

```bash
git clone https://github.com/shruti920/portfolio.git
cd portfolio
npm ci
npm run dev
```

Open http://localhost:3000.

```bash
npm run lint
npm run build
```

The project includes an EmailJS dependency; configure any contact-form integration separately for your own deployment, without committing credentials.

## Selected engineering work

See [Sieve](https://github.com/shruti920/sieve), [Finova](https://github.com/shruti920/Finova) and the [Hostel Grievance Portal](https://github.com/shruti920/Hostel-Grievance) for the underlying public project repositories.
