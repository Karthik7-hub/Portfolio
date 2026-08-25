# Vana Karthik — Personal Monograph & Portfolio Studio

A full-stack, physical material-inspired developer portfolio and archival monograph featuring interactive 3D physics, real-time MongoDB CMS synchronization, dynamic GSAP motion choreography, and an ImageKit media CDN vault.

---

## Architecture Overview

```
├── client/                     # Vite + React 18 Frontend
│   ├── src/
│   │   ├── components/         # Canvas, Monograph, Wheel, Paper Loader, Dino Runner
│   │   ├── context/            # Portfolio State Context with auto-fallback
│   │   ├── data/               # Local static backup schema
│   │   ├── scenes/             # HeroStage, AboutStage, ProjectsStage, ExperienceStage, etc.
│   │   └── styles/             # Curated design tokens & CSS material stylesheets
│   └── public/                 # Static assets & circular VK SVG monogram
│
├── server/                     # Node.js + Express + MongoDB Atlas Backend
│   ├── config/                 # DB connection & ImageKit SDK setup
│   ├── controllers/            # Portfolio & Admin authenticated controllers
│   ├── models/                 # Mongoose schemas (Profile, Project, Experience, Skill, Lab, Article, Asset)
│   ├── public/admin/           # Archival Biscuit & Obsidian Admin CMS Control Panel
│   ├── routes/                 # Public API and protected Admin API routes
│   └── seed.js                 # Standalone seeding script
│
├── package.json                # Root concurrent dev runner
└── .gitignore
```

---

## Quick Start

### 1. Installation
Install dependencies across both client and server:
```bash
npm run install:all
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` inside `server/`:
```bash
cp server/.env.example server/.env
```
Populate your MongoDB Atlas URI and ImageKit credentials in `server/.env`.

### 3. Run Development Server
Start both Frontend (`http://localhost:5180`) and Backend (`http://localhost:5000`) concurrently:
```bash
npm run dev
```

### 4. Admin CMS Control Panel
Access the Admin CMS at `http://localhost:5000/admin` to manage:
- Developer Profile, Hero Typography statements, and Guiding Principles
- Selected Works & Projects (live ImageKit previews, demo links, tech tags, metrics)
- Career & Academic Chronology milestones
- Skill specimens, Lab volumes, and Monograph articles
- Direct ImageKit cloud media uploads

---

## Tech Stack

- **Frontend**: React 18, Vite, Three.js, React Three Fiber, GSAP (ScrollTrigger), Lucide Icons, Canvas API
- **Backend**: Node.js, Express.js, MongoDB Atlas, Mongoose, ImageKit Media CDN, Multer
- **Styling**: CSS Custom Properties, Responsive Flex/Grid, Physical Material Shaders, Syne & Newsreader typography

---

## Author

**Vana Karthik**
- GitHub: [@Karthik7-hub](https://github.com/Karthik7-hub)
- LinkedIn: [vana-karthik](https://www.linkedin.com/in/vana-karthik-36aa25290/)
- Email: vkarthik4321@gmail.com
