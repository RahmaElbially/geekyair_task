# PostPilot Landing Page

A modern, pixel-perfect, and fully responsive landing page inspired by the PostPilot website.  
Built with **React**, **TypeScript**, and **TailwindCSS**, focusing on clean UI, reusable components, smooth animations, and scalable code structure.

---

## 🚀 Live Demo

(Insert your deployed link here)

---

## ✨ Features

- 🔥 Fully responsive layout across mobile, tablet and desktop
- 🎨 Clean UI with reusable design components (Buttons, Container, Section, Cards...)
- 🔢 Animated counters via a custom `useCountUp` hook (triggers when in viewport)
- 📑 Accordion with smooth open/close animation
- 🔀 Tabs component for interactive case-study previews
- 🖼 Images optimized with `loading="lazy"`
- ⚡ Utility-first styling with TailwindCSS for fast iteration
- 🧩 Modular, component-driven architecture for easy maintenance and scaling

---

## 🛠 Tech Stack

- **React** (functional components + hooks)
- **TypeScript** for type safety
- **TailwindCSS** for styling
- **React Router** for internal links/routing
- **Vite**

---

## 📁 Folder Structure

postpilot-landing/
│
├── public/
│ ├── logo.svg
│ ├── footerLogo.svg
│ └── landing/
│ ├── hero/
│ ├── socialProf/
│ ├── metrics/
│ ├── valuePropositions/
│ ├── brands/
│ ├── fastLaunch/
│ ├── reviews/
│ ├── caseStudy/
│ ├── cta/
│ └── latestTrends/
│
├── src/
│ ├── components/
│ │ ├── common/
│ │ │ ├── Container.tsx
│ │ │ ├── SectionWrapper.tsx
│ │ │ └── buttons/
│ │ │ ├── MainButton.tsx
│ │ │ └── TryItButton.tsx
│ │ ├── layout/
│ │ │ ├── navbar/
│ │ │ │ ├── Navbar.tsx
│ │ │ │ └── components/
│ │ │ │ └── NavbarLinks.tsx
│ │ │ └── footer/
│ │ │ ├── Footer.tsx
│ │ │ └── components/
│ │ │ └── CopyRights.tsx
│ │
│ ├── data/
│ │ ├── AccordionData.ts
│ │ ├── BrandsData.ts
│ │ ├── ReviewsData.ts
│ │ └── ValuePropositionsData.ts
│ │
│ ├── features/
│ │ ├── hero/
│ │ ├── socialProf/
│ │ ├── metrics/
│ │ ├── valuePropositions/
│ │ ├── brands/
│ │ ├── fastLaunch/
│ │ ├── reviews/
│ │ ├── caseStudy/
│ │ ├── cta/
│ │ └── latestTrends/
│ │
│ ├── hooks/
│ │ └── useCountUp.tsx
│ │
│ ├── pages/
│ │ └── LandingPage.tsx
│ │
│ ├── App.tsx
│ ├── index.css
│ └── main.tsx

---

## 🧩 Components Overview

common/ → Buttons, Container, SectionWrapper (reusable layout elements)

layout/ → Navbar and Footer with their subcomponents

features/ → Each landing page section (Hero, Metrics, CTA…)

hooks/useCountUp → Custom hook to animate numbers when visible

---

## 📦 Installation

Clone the repo:

```bash
git clone https://github.com/your-username/postpilot-landing.git
cd postpilot-landing
```

Install dependencies:

```bash
npm install
# or
yarn
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```
