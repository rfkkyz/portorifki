import { useCallback, useEffect, useState } from 'react';
import About from '../components/About';
import AmbientBackground from '../components/AmbientBackground';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import IntroSplash from '../components/IntroSplash';
import Navbar from '../components/Navbar';
import Projects from '../components/Projects';
import { PortfolioError, PortfolioSkeleton } from '../components/StatusStates';
import { ToastProvider } from '../components/ToastContext';
import SilkSpiderCursor from '@/components/ui/silk-spider-cursor';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { useTheme } from '../hooks/useTheme';

export default function HomePage() {
  const { theme, toggleTheme } = useTheme();
  const { data, loading, error, refetch } = usePortfolioData();
  const [introDone, setIntroDone] = useState(false);
  const [spiderEnabled, setSpiderEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem('app_spider_enabled');
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('app_spider_enabled', String(spiderEnabled));
    } catch {
      // ignore storage errors
    }
  }, [spiderEnabled]);

  const handleToggleSpider = useCallback(() => {
    setSpiderEnabled((prev) => !prev);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  return (
    <ToastProvider>
      <div className="cobalt-stage-bg relative min-h-screen text-white overflow-x-clip selection:bg-pink-400 selection:text-slate-950 transition-colors duration-300">
        <IntroSplash onComplete={handleIntroComplete} />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[90] focus:px-4 focus:py-2.5 focus:rounded-full focus:clay-btn-primary focus:text-xs"
        >
          Langsung ke konten utama
        </a>

        <AmbientBackground theme={theme} />
        {spiderEnabled && (
          <SilkSpiderCursor
            anchorSelector="[data-silk-anchor], .clay-card, .crt-tv-shell, .lined-note-paper"
            silkColor={theme === 'dark' ? '#60a5fa' : '#ffffff'}
            bounceColor={theme === 'dark' ? '#05070e' : '#183ec2'}
            shadowColor="#02082e"
            seedWebs={4}
            zIndex={45}
          />
        )}
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          spiderEnabled={spiderEnabled}
          onToggleSpider={handleToggleSpider}
          introDone={introDone}
        />

        <main id="main-content" className="relative z-10">
          {loading ? (
            <PortfolioSkeleton />
          ) : error ? (
            <PortfolioError message={error} onRetry={refetch} />
          ) : (
            <>
              <Hero
                profile={data.profile}
                timeline={data.timeline}
                certifications={data.certifications}
                introDone={introDone}
              />
              <About
                profile={data.profile}
                timeline={data.timeline}
                activities={data.activities}
              />
              <Projects
                projects={data.projects}
                designs={data.designs}
                certifications={data.certifications}
              />
              <Contact profile={data.profile} />
            </>
          )}
        </main>

        <Footer theme={theme} />
      </div>
    </ToastProvider>
  );
}
