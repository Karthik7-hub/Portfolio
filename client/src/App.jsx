import React from 'react';
import './styles/app.css';
import './styles/responsive.css';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { Header } from './components/nav/Header';
import { NavigationTransition } from './components/nav/NavHookLayer';
import { PaperLoaderScreen } from './components/loader/PaperLoaderScreen';
import { PortfolioProvider } from './context/PortfolioContext';
import { IntroAboutStage } from './scenes/IntroAboutStage';
import { ProjectsStage } from './scenes/ProjectsStage';
import { ExperienceStage } from './scenes/ExperienceStage';
import { SkillsScene } from './scenes/SkillsScene';
import { LabStage } from './scenes/LabStage';
import { WritingScene } from './scenes/WritingScene';
import { ContactScene } from './scenes/ContactScene';

export function App() {
  useSmoothScroll();

  return (
    <PortfolioProvider>
      <div className="app-wrapper">
        {/* Full-viewport Archival Paper Loading & Offline Mini-Game Screen */}
        <PaperLoaderScreen />

        {/* Physical page transition — self-contained, exposes window.__navTransition */}
        <NavigationTransition />

        <Header />

        <main>
          <IntroAboutStage />
          <ProjectsStage />
          <ExperienceStage />
          <SkillsScene />
          <LabStage />
          <WritingScene />
          <ContactScene />
        </main>
      </div>
    </PortfolioProvider>
  );
}

export default App;
