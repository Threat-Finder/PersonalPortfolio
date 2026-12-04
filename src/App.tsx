import { lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';

// Lazy-load below-the-fold sections for fast initial viewport paint
const CommandCenterSlider = lazy(() => import('./components/CommandCenterSlider'));
const AwarenessTimeline = lazy(() => import('./components/AwarenessTimeline'));
const SkillsRadial = lazy(() => import('./components/SkillsRadial'));
const ContactFooter = lazy(() => import('./components/ContactFooter'));

function SectionFallback({ label }: { label: string }) {
  return (
    <div className="mx-auto max-w-[1280px] px-6 py-20 text-sm text-slate-400">
      Loading {label}...
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#050511] text-white">
      <Navbar />
      <main>
        <HeroSection />
        <Suspense fallback={<SectionFallback label="Command Center" />}>
          <CommandCenterSlider />
        </Suspense>
        <Suspense fallback={<SectionFallback label="Awareness Timeline" />}>
          <AwarenessTimeline />
        </Suspense>
        <Suspense fallback={<SectionFallback label="Skills & Toolkit" />}>
          <SkillsRadial />
        </Suspense>
      </main>
      <Suspense fallback={<SectionFallback label="Contact" />}>
        <ContactFooter />
      </Suspense>
    </div>
  );
}
