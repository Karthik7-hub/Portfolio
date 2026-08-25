import React from 'react';
import './styles/app.css';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { Header } from './components/nav/Header';
import { IntroAboutStage } from './scenes/IntroAboutStage';
import { ProjectsStage } from './scenes/ProjectsStage';
import { ExperienceStage } from './scenes/ExperienceStage';
import { SkillsScene } from './scenes/SkillsScene';
import { LabStage } from './scenes/LabStage';
import { WritingScene } from './scenes/WritingScene';
import { ContactScene } from './scenes/ContactScene';

export function App() {
  // Activate Lenis + GSAP smooth scroll coordination
  useSmoothScroll();

  return (
    <div className="app-wrapper">
      <Header />
      <main>
        {/* Pinned Stage 1: Scene 01 (Intro) → Scene 02 (About) Transformation */}
        <IntroAboutStage />

        {/* Pinned Stage 2: Scene 03 (Project 01 → Project 02 → Project 03) */}
        <ProjectsStage />

        {/* Pinned Stage 3: Scene 04 (Experience Horizontal Chronology) */}
        <ExperienceStage />

        <SkillsScene />

        {/* Pinned Stage 4: Scene 06 (Lab Kinetic Visual Studies) */}
        <LabStage />

        <WritingScene />
        <ContactScene />
      </main>
    </div>
  );
}

export default App;
