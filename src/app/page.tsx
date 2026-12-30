import { BackgroundEffects } from '@/components/effects/BackgroundEffects';
import { CustomCursor } from '@/components/effects/CustomCursor';
import { ScrollProgress } from '@/components/effects/ScrollProgress';
import { SmoothScroll } from '@/components/effects/SmoothScroll';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/hero/Hero';
import { About } from '@/components/about/About';
import { Skills } from '@/components/skills/Skills';
import { Experience } from '@/components/experience/Experience';
import { Projects } from '@/components/projects/Projects';
import { CodingProfiles } from '@/components/coding/CodingProfiles';
import { Achievements } from '@/components/achievements/Achievements';
import { Leadership } from '@/components/leadership/Leadership';
import { Resume } from '@/components/resume/Resume';
import { Contact } from '@/components/contact/Contact';

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-obsidian text-slate-100">
      {/* Global ambient & interaction layers */}
      <BackgroundEffects />
      <ScrollProgress />
      <CustomCursor />
      <SmoothScroll />

      {/* Persistent navigation */}
      <Navbar />

      {/* Main modular sections */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <CodingProfiles />
        <Achievements />
        <Leadership />
        <Resume />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
