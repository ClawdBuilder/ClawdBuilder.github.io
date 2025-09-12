import HeroSection from '@/components/hero-section';
import { AboutSection } from '@/components/about-section';
import MovingOrb from '@/components/moving-orb';
import { EducationSection } from '@/components/education-section';
import { ExperienceSection } from '@/components/experience-section';
import { AchievementsSection } from '@/components/achievements-section';
import { ProjectsSection } from '@/components/projects-section';
import { TestimonialsSection } from '@/components/testimonials-section';
import { ContactSection } from '@/components/contact-section';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <HeroSection />
      <MovingOrb />
      <AboutSection />
      <MovingOrb />
      <EducationSection />
      <MovingOrb />
      <ExperienceSection />
      <MovingOrb />
      <AchievementsSection />
      <MovingOrb />
      <ProjectsSection />
      <MovingOrb />
      <TestimonialsSection />
      <MovingOrb />
      <ContactSection />
      <Footer />
    </main>
  );
}
