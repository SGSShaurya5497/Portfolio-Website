import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { baseMeta } from '~/utils/meta';
import config from '~/config.json';
import { Preloader } from '~/components/preloader/preloader';
import { PageTearOverlay } from '~/components/page-tear/page-tear';
import { CustomCursor } from '~/components/custom-cursor/custom-cursor';
import { SiteHeader } from '~/components/site-header/site-header';
import { ResumeModal } from '~/components/resume-modal/resume-modal';
import { HeroSection } from '~/sections/hero/hero-section';
import { ComicStory } from '~/sections/comic-story/comic-story';
import { SignalSection } from '~/sections/signal/signal-section';
import { ProjectsSection } from '~/sections/projects/projects-section';
import { JourneySection } from '~/sections/journey/journey-section';
import { StackSection } from '~/sections/stack/stack-section';
import { ContactSection } from '~/sections/contact/contact-section';

export const links = () => [];

export const meta = () => {
  return baseMeta({
    title: 'Shaurya Chaudhary — Full-Stack, ML & Systems',
    description: `Portfolio of ${config.name} — Mathematics & Computing @ DTU. Founder @ Gymward. Building full-stack products, computer vision pipelines, and systems software.`,
  });
};

export const Home = () => {
  const [resumeOpen, setResumeOpen] = useState(false);

  // Escape key closes modals cleanly
  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') {
        setResumeOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Preloader />
      <PageTearOverlay />
      <CustomCursor />
      <SiteHeader onOpenResume={() => setResumeOpen(true)} />
      <HeroSection onOpenResume={() => setResumeOpen(true)} />
      <ComicStory />
      <SignalSection />
      <ProjectsSection />
      <JourneySection />
      <StackSection />
      <ContactSection onOpenResume={() => setResumeOpen(true)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </MotionConfig>
  );
};
