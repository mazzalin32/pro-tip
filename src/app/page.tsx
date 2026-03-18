'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from 'framer-motion';
import { ThemeSwitcher } from '@/components/ThemeSwitcher';
import { Confetti } from '@/components/Confetti';
import { CursorGlow } from '@/components/CursorGlow';
import { MusicPlayer } from '@/components/MusicPlayer';
import { ShowroomSection } from '@/components/sections/ShowroomSection';
import { LoveNotesSection } from '@/components/sections/LoveNotesSection';
import { GiftBoxSection } from '@/components/sections/GiftBoxSection';
import { BibleSection } from '@/components/sections/BibleSection';
import { RecommendationsSection } from '@/components/sections/RecommendationsSection';

import { ParallaxQuote } from '@/components/sections/ParallaxQuote';
import { TimelineSection } from '@/components/sections/TimelineSection';
import { ProfileHero } from '@/components/sections/ProfileHero';
import { ScrollReveal } from '@/components/ScrollReveal';
import { FavoritesDrawer } from '@/components/FavoritesDrawer';
import { ChevronDown, Camera, Heart, Feather, Gift, ArrowUp, BookOpen, Film, ImageIcon, ArrowLeft } from 'lucide-react';

interface Particle {
  id: number;
  width: string;
  height: string;
  top: string;
  left: string;
  delay: string;
  duration: string;
}

export default function Home() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isOpened, setIsOpened] = useState(false);
  const [isCelebrating, setIsCelebrating] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const router = useRouter();
  const [settings, setSettings] = useState<any>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setShowScrollTop(latest > 600);
  });

  // Auto-open after loader animation completes
  useEffect(() => {
    const t = setTimeout(() => setIsOpened(true), 4000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const newParticles = [...Array(8)].map((_, i) => ({
      id: i,
      width: `${Math.random() * 200 + 80}px`,
      height: `${Math.random() * 200 + 80}px`,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      delay: `${i * 1.5}s`,
      duration: `${Math.random() * 12 + 10}s`,
    }));
    setParticles(newParticles);

    fetch('/api/settings')
      .then(res => { if (!res.ok) throw new Error(`HTTP ${res.status}`); return res.json(); })
      .then(data => {
        setSettings(data);
        if (data.siteTitle) {
          document.title = data.siteTitle;
        }
        // Auto-celebrate on birthday mode
        if (data.isBirthdayMode) {
          setTimeout(() => {
            setIsCelebrating(true);
            setTimeout(() => setIsCelebrating(false), 8000);
          }, 2000);
        }
      })
      .catch(err => console.error('Failed to load settings:', err));
  }, []);

  const navItems = [
    { id: 'memories', label: 'Memories', icon: <Camera size={16} /> },
    { id: 'notes', label: 'Notes', icon: <Feather size={16} /> },
    { id: 'bible', label: 'Verse', icon: <BookOpen size={16} /> },
    { id: 'recommendations', label: 'Discover', icon: <Film size={16} /> },
    { id: 'gift', label: 'Gift', icon: <Gift size={16} /> },
  ];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <CursorGlow />
      {settings?.isBirthdayMode && <Confetti active={isCelebrating} />}
      <MusicPlayer />
      <FavoritesDrawer />

      <main className="min-h-screen relative overflow-hidden">
        {/* Floating Particles (global) */}
        <div className="fixed inset-0 pointer-events-none -z-20">
          {particles.map((p) => (
            <div
              key={p.id}
              className="absolute rounded-full blur-xl animate-float"
              style={{
                width: p.width,
                height: p.height,
                top: p.top,
                left: p.left,
                animationDelay: p.delay,
                animationDuration: p.duration,
                backgroundColor: 'var(--particle-color)',
              }}
            />
          ))}
        </div>

        {/* Background Glow */}
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] rounded-full blur-[120px] -z-10 animate-pulse" style={{ backgroundColor: 'var(--particle-color)' }} />

        <AnimatePresence mode="wait">
          {!isOpened ? (
            /* ━━━━━━━━━━━━ HERO SECTION ━━━━━━━━━━━━ */
            <motion.section
              key="hero"
              exit={{ opacity: 0, scale: 1.05, filter: 'blur(20px)' }}
              transition={{ duration: 1.2, ease: [0.7, 0, 0.3, 1] }}
              className="min-h-screen flex flex-col items-center justify-center p-8 text-center relative"
            >
              {/* Soft aura behind name */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[100px] opacity-30" style={{ background: 'radial-gradient(circle, var(--glow), transparent)' }} />

              <div className="relative z-10 flex flex-col items-center gap-10">
                {/* Portrait with animated rings */}
                <motion.div
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1.4, delay: 0.2, type: 'spring', damping: 14 }}
                  className="relative flex items-center justify-center"
                >
                  {/* Outer pulse glow */}
                  <motion.div
                    animate={{ scale: [1, 1.14, 1], opacity: [0.15, 0.03, 0.15] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute w-80 h-80 md:w-96 md:h-96 rounded-full bg-primary/20"
                  />
                  {/* Slow-spinning solid ring */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                    className="absolute w-64 h-64 md:w-80 md:h-80 rounded-full border border-primary/30"
                  />
                  {/* Counter-spinning dashed ring */}
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 11, repeat: Infinity, ease: 'linear' }}
                    className="absolute w-56 h-56 md:w-64 md:h-64 rounded-full border border-dashed border-accent/35"
                  />
                  {/* Portrait */}
                  <div className="relative w-44 h-44 md:w-60 md:h-60 rounded-full p-2 glass-strong z-10">
                    <div className="w-full h-full rounded-full overflow-hidden relative">
                      <Image
                        src="/images/2.jpeg"
                        alt="Agasaro"
                        fill
                        sizes="(min-width: 768px) 240px, 176px"
                        className="object-cover"
                        priority
                      />
                    </div>
                  </div>
                  {/* Floating emojis */}
                  <div className="absolute -top-5 -right-3 text-3xl animate-float z-20" style={{ animationDelay: '0s' }}>🦋</div>
                  <div className="absolute -bottom-3 -left-5 text-3xl animate-float z-20" style={{ animationDelay: '1s' }}>🌸</div>
                  <div className="absolute top-5 -right-9 text-2xl animate-float z-20" style={{ animationDelay: '2.2s' }}>✨</div>
                </motion.div>

                {/* Birthday badge */}
                {settings?.isBirthdayMode && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.9 }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass animate-glow"
                  >
                    <span className="text-2xl">🎉</span>
                    <span className="text-sm font-medium text-foreground">
                      {settings?.herName || 'Agasaro'} — Happy Birthday! 🎂
                    </span>
                    <span className="text-2xl">🎉</span>
                  </motion.div>
                )}

                {/* Auto-loading bar */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="flex flex-col items-center gap-3"
                >
                  <div className="relative w-52 h-[2px] bg-foreground/10 rounded-full overflow-hidden">
                    <motion.div
                      className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary via-accent to-primary rounded-full"
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 3, delay: 0.5, ease: [0.2, 0.6, 0.4, 1] }}
                    />
                  </div>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 0.55, 0] }}
                    transition={{ duration: 3, delay: 0.5, times: [0, 0.5, 1] }}
                    className="text-[10px] text-muted-foreground tracking-[0.3em] uppercase"
                  >
                    Opening your world ✨
                  </motion.p>
                </motion.div>
              </div>
            </motion.section>
          ) : (
            /* ━━━━━━━━━━━━ MAIN EXPERIENCE ━━━━━━━━━━━━ */
            <motion.div
              key="experience"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              className="w-full"
            >
              {/* Floating Nav */}
              <motion.nav
                initial={{ y: -60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="fixed top-4 left-1/2 -translate-x-1/2 z-40 glass rounded-full px-2 py-2 flex items-center gap-1"
              >
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollTo(item.id)}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-foreground/5 transition-all"
                  >
                    {item.icon}
                    <span className="hidden sm:inline">{item.label}</span>
                  </button>
                ))}
                <Link
                  href="/gallery"
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-foreground/5 transition-all"
                >
                  <ImageIcon size={16} />
                  <span className="hidden sm:inline">Gallery</span>
                </Link>
                <button
                  onClick={() => router.back()}
                  className="ml-2 p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-foreground/5 transition-all"
                  aria-label="Go back"
                >
                  <ArrowLeft size={16} />
                </button>
              </motion.nav>

              {/* Profile hero — shown right below navbar */}
              <ProfileHero />

              <div className="section-divider my-4" />

              {/* Showroom — curated 8 local images; all other media lives in /gallery */}
              <ShowroomSection />
              <div className="section-divider my-4" />
              {/* Parallax quote */}
              <ParallaxQuote />

              {settings?.showNotes !== false && (
                <>
                  <LoveNotesSection />
                  <div className="section-divider my-4" />
                </>
              )}

              {/* Timeline */}
              <TimelineSection />
              <div className="section-divider my-4" />

              {/* Bible Verse (always show) */}
              <BibleSection />
              <div className="section-divider my-4" />

              {/* Recommendations (below notes, less prominent) */}
              <RecommendationsSection />
              <div className="section-divider my-4" />

              {settings?.showGift !== false && (
                <GiftBoxSection giftMessage={settings?.giftMessage} />
              )}

              {/* Footer */}
              <footer className="py-20 text-center">
                <ScrollReveal>
                  <p className="text-muted-foreground font-light text-sm">
                    Made with 💕 just for you
                  </p>
                  <p className="text-muted-foreground/50 font-light text-xs mt-2 tracking-widest uppercase">
                    Agasaro — A Birthday Masterpiece
                  </p>
                </ScrollReveal>
              </footer>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Theme Switcher */}
        <ThemeSwitcher />

        {/* Scroll to Top */}
        <AnimatePresence>
          {showScrollTop && isOpened && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="fixed bottom-24 right-6 z-40 p-3 rounded-full glass hover:scale-110 transition-transform"
            >
              <ArrowUp size={18} className="text-foreground" />
            </motion.button>
          )}
        </AnimatePresence>
      </main>
    </>
  );
}
