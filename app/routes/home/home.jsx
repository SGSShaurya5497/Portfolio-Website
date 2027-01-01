import { useEffect, useState } from 'react';
import { useLoaderData } from '@remix-run/react';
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

const ISSUES = ['sunburst', 'noir', 'night'];

export const Home = () => {
  const loaderData = useLoaderData();
  const liveStats = loaderData?.liveStats || null;

  const [resumeOpen, setResumeOpen] = useState(false);
  const [issue, setIssue] = useState('sunburst');

  useEffect(() => {
    const saved = window.localStorage.getItem('sc-comic-issue');
    if (saved && ISSUES.includes(saved)) {
      setIssue(saved);
      document.body.dataset.issue = saved;
    } else {
      document.body.dataset.issue = 'sunburst';
    }
  }, []);

  const cycleIssue = () => {
    const next = ISSUES[(ISSUES.indexOf(issue) + 1) % ISSUES.length];
    setIssue(next);
    document.body.dataset.issue = next;
    try {
      window.localStorage.setItem('sc-comic-issue', next);
    } catch {
      // ignore storage errors
    }

    const tearMeta =
      next === 'noir'
        ? { word: 'NOIR!', color: '#F5F5F5', accent: '#111111' }
        : next === 'night'
        ? { word: 'NIGHT!', color: '#110D24', accent: '#00F0FF' }
        : { word: 'ISSUE #1!', color: '#FFF3D6', accent: '#FFDE00' };

    window.dispatchEvent(new CustomEvent('comic:tear', { detail: tearMeta }));
  };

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
      <SiteHeader
        onOpenResume={() => setResumeOpen(true)}
        issue={issue}
        onCycleIssue={cycleIssue}
      />
      <HeroSection onOpenResume={() => setResumeOpen(true)} liveStats={liveStats} />
      <ComicStory />
      <SignalSection liveStats={liveStats} />
      <ProjectsSection />
      <JourneySection />
      <StackSection />
      <ContactSection onOpenResume={() => setResumeOpen(true)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </MotionConfig>
  );
};
