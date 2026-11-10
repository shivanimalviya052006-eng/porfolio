/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { CASE_STUDIES, SCRAPBOOK_ITEMS, CaseStudy, ScrapbookItem } from './data/portfolioData';
import { PelicanJourney } from './components/PelicanJourney';
import { UnboxStack } from './components/UnboxStack';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ResumeModal } from './components/ResumeModal';
import { ContactModal } from './components/ContactModal';
import { ScrapbookLightbox } from './components/ScrapbookLightbox';
import { TornPaperDivider } from './components/TornPaperDivider';
import { soundEngine } from './utils/audio';

export default function App() {
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [soundMuted, setSoundMuted] = useState(false);
  const [isDayMode, setIsDayMode] = useState(false);
  const [activeDock, setActiveDock] = useState('dock-hero');

  // Modals state
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedScrapbookItem, setSelectedScrapbookItem] = useState<ScrapbookItem | null>(null);

  // Parallax offsets
  const [scrollY, setScrollY] = useState(0);

  // Toggle ambient music
  const handleMusicToggle = () => {
    soundEngine.playClickSound();
    const playing = soundEngine.toggleMusic();
    setIsPlayingMusic(playing);
  };

  // Toggle audio sound FX
  const handleAudioToggle = () => {
    soundEngine.playClickSound();
    setSoundMuted((prev) => !prev);
  };

  // Toggle Day / Night mode
  const handleDayNightToggle = () => {
    soundEngine.playClickSound();
    setIsDayMode((prev) => !prev);
  };

  // Smooth scroll helper to navigate all across the website
  const scrollToSection = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    soundEngine.playClickSound();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrollY(currentY);

      const sections = [
        { id: 'scenic-hero', dock: 'dock-hero' },
        { id: 'work', dock: 'dock-work' },
        { id: 'about', dock: 'dock-about' },
        { id: 'journey-timeline', dock: 'dock-journey' },
        { id: 'contact', dock: 'dock-contact' },
      ];

      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45 && rect.bottom >= window.innerHeight * 0.2) {
            setActiveDock(section.dock);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`min-h-screen text-[#e4e1e7] transition-colors duration-700 relative font-body-md ${
        isDayMode ? 'bg-[#18171f]' : 'bg-[#0e0e12]'
      }`}
    >
      {/* Master Fixed Ambient Lighting Layers */}
      <div className="fixed inset-0 w-full h-full viewport-vignette pointer-events-none z-[1]" />
      <div
        className={`fixed top-[-10%] left-[20%] w-[55vw] h-[55vw] rounded-full bg-gradient-to-br ${
          isDayMode ? 'from-amber-400/20 via-orange-300/10' : 'from-[#ffc665]/10 via-[#e5a93c]/5'
        } to-transparent blur-[160px] pointer-events-none z-0 animate-drift-slow`}
      />
      <div
        className={`fixed bottom-[-15%] right-[10%] w-[45vw] h-[45vw] rounded-full bg-gradient-to-tr ${
          isDayMode ? 'from-amber-500/20 via-yellow-200/10' : 'from-[#f0bd8b]/10 via-[#fabc4d]/5'
        } to-transparent blur-[140px] pointer-events-none z-0 animate-drift-fast`}
      />

      {/* ============================================================== */}
      {/* 0. SECTION 0: FULL CINEMATIC SCENIC HERO                       */}
      {/* ============================================================== */}
      <section
        id="scenic-hero"
        className="relative w-full min-h-screen h-[100vh] min-h-[720px] flex flex-col justify-between overflow-hidden z-20"
      >
        {/* Sleek Atmospheric Ambient Background (Clean dark canvas without image) */}
        <div className="absolute inset-0 w-full h-full z-0 overflow-hidden select-none pointer-events-none bg-gradient-to-b from-[#121217] via-[#0e0e12] to-[#0e0e12]">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-gradient-to-b from-[#fabc4d]/10 via-[#e5a93c]/5 to-transparent rounded-full blur-[140px]" />
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:32px_32px] opacity-40" />
        </div>

        {/* Top Bar: Hey, I'm James / Shivani on left, Floating Pills on right */}
        <header className="relative z-30 pt-6 px-6 sm:px-10 md:px-14 flex items-center justify-between">
          <div className="flex items-center gap-2 text-white/90 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] font-body-md text-sm sm:text-base font-medium">
            <span>👋</span>
            <span>hey, I'm Shivani</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Play Music Web Audio Button */}
            <button
              type="button"
              onClick={handleMusicToggle}
              aria-label="Toggle music playback"
              className={`flex items-center gap-2 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full backdrop-blur-xl border shadow-xl group transition-all cursor-pointer ${
                isPlayingMusic
                  ? 'bg-rose-950/60 border-rose-400/60 text-[#fabc4d]'
                  : 'bg-black/50 border-white/15 text-white hover:border-[#fabc4d]/50 hover:bg-black/70'
              }`}
            >
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  isPlayingMusic
                    ? 'bg-emerald-400 shadow-[0_0_8px_#34d399] animate-ping'
                    : 'bg-rose-500 shadow-[0_0_8px_#f43f5e]'
                }`}
              ></span>
              <span className="font-body-md text-xs sm:text-[13px] font-medium">
                {isPlayingMusic ? 'Pause music' : 'Play music'}
              </span>
              <span className="text-xs text-stone-300 group-hover:text-[#fabc4d] transition-colors">
                {isPlayingMusic ? '❚❚' : '▶'}
              </span>
            </button>

            {/* Day / Night Mode Toggle */}
            <button
              type="button"
              onClick={handleDayNightToggle}
              aria-label="Toggle day or night theme"
              className="flex items-center gap-1.5 px-3.5 py-1.5 sm:py-2 rounded-full bg-black/50 backdrop-blur-xl border border-white/15 text-white hover:border-white/40 transition-all cursor-pointer shadow-xl"
            >
              <span className="material-symbols-outlined text-sm text-amber-300">
                {isDayMode ? 'dark_mode' : 'wb_sunny'}
              </span>
              <span className="font-body-md text-xs sm:text-[13px] font-medium">
                {isDayMode ? 'Night' : 'Day'}
              </span>
            </button>
          </div>
        </header>


        {/* Bottom Section: Sound button + Frosted pill capsule + Scroll hint */}
        <div className="relative z-30 pb-8 px-6 sm:px-10 md:px-14 flex items-center justify-between mt-auto">
          {/* Sound Audio Button */}
          <button
            type="button"
            onClick={handleAudioToggle}
            aria-label="Toggle sound"
            className="w-11 h-11 rounded-full bg-black/60 backdrop-blur-xl border border-white/20 hover:border-[#fabc4d]/60 text-stone-200 hover:text-[#fabc4d] transition-all flex items-center justify-center shadow-xl cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">
              {soundMuted ? 'volume_off' : 'volume_up'}
            </span>
          </button>

          {/* Scroll cue button */}
          <button
            type="button"
            onClick={(e) => scrollToSection(e, 'manifesto')}
            aria-label="Scroll to portfolio contents"
            className="w-11 h-11 rounded-full bg-black/60 backdrop-blur-xl border border-white/20 hover:border-[#fabc4d]/60 text-stone-200 hover:text-[#fabc4d] transition-all flex items-center justify-center shadow-xl cursor-pointer ml-auto"
          >
            <span className="material-symbols-outlined text-[18px] animate-bounce-cue">
              south
            </span>
          </button>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 1. SECTION 1: EDITORIAL MANIFESTO SECTION                      */}
      {/* ============================================================== */}
      <section
        id="manifesto"
        className="relative min-h-screen flex flex-col justify-between pt-24 pb-20 px-6 md:px-14 lg:px-20 z-10 overflow-hidden bg-gradient-to-b from-[#0e0e12] via-[#131317] to-[#0e0e12]"
      >
        {/* Parallax Depth Glow Behind Hero Typography */}
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gradient-to-r from-[#ffc665]/15 via-[#e5a93c]/10 to-transparent blur-[120px] pointer-events-none transition-transform duration-300 ease-out"
          style={{
            transform: `translate(-50%, calc(-50% + ${(scrollY - 400) * 0.1}px))`,
          }}
        />

        {/* Floating Top Telemetry Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5 pt-2">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 rounded-full bg-[#1f1f23] border border-[#ffc665]/20 font-label-mono text-[11px] text-[#ffc665] tracking-widest">
              N° 48.8566° E 2.3522°
            </span>
            <span className="font-label-mono text-[11px] text-[#d4c4b0] tracking-wider uppercase">
              ARCHIVAL PORTFOLIO // VER 4.8 (v2)
            </span>
          </div>
          <div className="flex items-center gap-4 font-label-mono text-[11px] text-[#d4c4b0]">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ffc665]/70"></span>
              SPATIAL INTERFACES & SENSORY WEB
            </span>
            <span className="hidden sm:inline text-[#ffc665]">SEC [01/04]</span>
          </div>
        </div>

        {/* Hero Editorial Typography Centerpiece */}
        <div
          className="my-auto py-12 max-w-6xl transition-transform duration-300 ease-out"
          style={{
            transform: `translateY(${(scrollY - 400) * 0.04}px)`,
          }}
        >
          <div className="flex flex-wrap items-center gap-3 mb-6 sm:mb-8">
            <div className="inline-flex items-center gap-2 text-[#ffc665] font-label-mono text-xs uppercase tracking-[0.25em]">
              <span className="material-symbols-outlined text-sm">flare</span>
              [ CREATIVE DIRECTOR & EXPERIENCE ARCHITECT ]
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-[#ffc665]/30 font-handwriting text-[#ffc665] text-sm sm:text-base font-medium rotate-[-1deg] shadow-sm">
              ✍️ Brooklyn, NY — Available for select commissions
            </span>
          </div>

          <div className="relative mb-6">
            <h2 className="font-display-xl text-5xl sm:text-7xl md:text-8xl lg:text-[96px] text-white tracking-tight uppercase font-bold leading-none select-none drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
              SHIVANI MALVIYA
            </h2>
            <div className="mt-3 sm:mt-4">
              <span className="font-editorial-italic font-normal lowercase tracking-normal text-[#ffc665] text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
                UI/UX& product designer,
              </span>
            </div>
            <span className="hidden md:inline-block absolute right-4 top-1/2 -translate-y-1/2 font-handwriting text-[#ffc665]/80 text-xl font-normal rotate-[4deg] tracking-normal lowercase pointer-events-none">
              ~ crafted with soulful restraint ✦
            </span>
          </div>

          <p className="max-w-2xl font-body-lg text-base sm:text-lg md:text-xl text-stone-300 font-light leading-relaxed mt-8">
            UI/UX & product designer Asking uncomfortable questions to build comfortable user experience.
          </p>
        </div>

        {/* Bottom Telemetry & Scroll Cue */}
        <div className="flex flex-wrap items-end justify-between gap-6 pt-6 border-t border-white/10">
          <a className="flex items-center gap-3.5 group cursor-pointer" href="#work">
            <div className="w-10 h-10 rounded-full border border-[#ffc665]/40 flex items-center justify-center group-hover:border-[#ffc665] group-hover:bg-[#ffc665]/10 transition-all duration-300">
              <span className="material-symbols-outlined text-[#ffc665] text-xl group-hover:translate-y-0.5 transition-transform animate-bounce-cue">
                arrow_downward
              </span>
            </div>
            <div>
              <span className="block font-label-mono text-xs text-[#ffc665] font-semibold tracking-wider uppercase">
                SCROLL TO DISCOVER
              </span>
              <span className="font-label-mono text-[11px] text-[#d4c4b0]">
                SELECTED ARCHIVE & GIFT PROTOCOL
              </span>
            </div>
          </a>

          <div className="hidden sm:flex items-center gap-8 font-label-mono text-xs">
            <div>
              <span className="block text-[#d4c4b0]">RENDER LATENCY</span>
              <span className="text-[#e4e1e7] font-medium">120 FPS FLUID</span>
            </div>
            <div>
              <span className="block text-[#d4c4b0]">LIGHTING MOTOR</span>
              <span className="text-[#ffc665] font-medium">AMBER CHROMA 2400K</span>
            </div>
          </div>
        </div>
      </section>

      {/* ORGANIC TORN PAPER SILHOUETTE SEPARATOR */}
      <TornPaperDivider fillColor="#0e0e12" />

      {/* ============================================================== */}
      {/* 2. SECTION 2: SELECTED WORK + INTERACTIVE GIFT                 */}
      {/* ============================================================== */}
      <section
        id="work"
        className="relative py-24 px-6 md:px-12 lg:px-20 bg-[#0e0e12] z-10"
      >
        {/* Section Header */}
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 font-label-mono text-xs text-[#ffc665] uppercase tracking-widest mb-2">
              <span className="material-symbols-outlined text-base">deployed_code</span>
              [ PART A // CURATED FOLIO ]
            </div>
            <h2 className="font-headline-lg text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-tight">
              Selected Artifacts
            </h2>
          </div>
          <p className="font-body-md text-stone-400 max-w-md text-sm md:text-base">
            A rigorous collection of interactive platforms, spatial operating systems, and branded sensory worlds built with precision.
          </p>
        </div>

        {/* Four Featured Cards Grid */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mb-28">
          {CASE_STUDIES.map((cs) => (
            <div
              key={cs.id}
              onClick={() => {
                soundEngine.playClickSound();
                setSelectedCaseStudy(cs);
              }}
              className="group bg-[#16161c] rounded-2xl border border-white/10 hover:border-[#ffc665]/50 transition-all duration-500 flex flex-col overflow-hidden shadow-2xl hover:-translate-y-1.5 relative cursor-pointer"
            >
              <div className="relative h-80 md:h-80 overflow-hidden bg-[#1f1f23]">
                <img
                  alt={cs.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                  src={cs.image}
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0e0e12]/80 backdrop-blur-md border border-white/10 font-label-mono text-[10px] text-[#ffc665] tracking-widest uppercase">
                  {cs.tag}
                </span>
                <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md font-handwriting text-[#ffdead] text-xs rotate-[2deg]">
                  {cs.handwrittenTag}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-headline-sm text-2xl font-serif text-white group-hover:text-[#ffc665] transition-colors">
                    {cs.title}
                  </h3>
                  <span className="font-handwriting text-stone-400 text-sm">
                    {cs.subtitle}
                  </span>
                </div>
                <p className="font-body-sm text-sm text-stone-400 leading-relaxed mb-6 flex-grow">
                  {cs.summary}
                </p>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between font-label-mono text-xs">
                  <span className="text-stone-400 font-medium">{cs.role}</span>
                  <span className="text-[#ffc665] flex items-center gap-1 group/link underline-offset-4 group-hover:underline">
                    <span>View Case Study</span>
                    <span className="material-symbols-outlined text-sm group-hover/link:translate-x-1 transition-transform">
                      arrow_forward
                    </span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* PART B: UNBOX STACK COFFER */}
        <UnboxStack />
      </section>

      {/* ORGANIC TORN PAPER SILHOUETTE SEPARATOR */}
      <TornPaperDivider fillColor="#121115" />

      {/* ============================================================== */}
      {/* 3. SECTION 3: ABOUT ME SCRAPBOOK DASHBOARD                     */}
      {/* ============================================================== */}
      <section
        id="about"
        className="relative py-28 px-4 sm:px-8 md:px-12 lg:px-16 bg-[#121115] z-10"
      >
        <div className="max-w-7xl mx-auto mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-white/10 pb-8">
          <div className="max-w-2xl">
            <h2 className="font-editorial-quote font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[52px] text-white font-normal tracking-tight leading-[1.12]">
              Getting to know the designer behind the work.
            </h2>
          </div>

          {/* Three Metadata Items from Reference Image 2 */}
          <div className="flex flex-wrap items-center gap-6 sm:gap-8 lg:gap-10 shrink-0">
            <div>
              <span className="font-editorial-quote font-serif text-lg sm:text-xl text-white font-semibold tracking-wider uppercase block">
                ITARSI
              </span>
              <span className="font-label-mono text-[10px] sm:text-[11px] text-stone-400 uppercase tracking-widest block mt-1">
                LOCATION
              </span>
            </div>

            <div className="hidden sm:block h-10 w-px bg-white/15" />

            <div>
              <span className="font-editorial-quote font-serif text-lg sm:text-xl text-white font-semibold tracking-wider uppercase block">
                CONVERT
              </span>
              <span className="font-label-mono text-[10px] sm:text-[11px] text-stone-400 uppercase tracking-widest block mt-1">
                COMPLEX IDEA TO SIMPLE FLOW
              </span>
            </div>

            <div className="hidden sm:block h-10 w-px bg-white/15" />

            <div>
              <span className="font-editorial-quote font-serif text-lg sm:text-xl text-white font-semibold tracking-wider uppercase block">
                DESIGN SYSTEM
              </span>
              <span className="font-label-mono text-[10px] sm:text-[11px] text-stone-400 uppercase tracking-widest block mt-1">
                METHODOLOGY
              </span>
            </div>
          </div>
        </div>

        {/* AUTHENTIC WARM CORKBOARD PINBOARD SURFACE */}
        <div className="max-w-7xl mx-auto rounded-[32px] p-6 sm:p-10 md:p-12 corkboard-warm border-[8px] sm:border-[10px] border-[#916b47] relative min-h-[820px] md:min-h-[880px] overflow-hidden select-none">
          <div className="absolute inset-0 rounded-[22px] pointer-events-none border border-white/15"></div>

          <div className="relative w-full h-full min-h-[760px] md:min-h-[800px]">
            {/* 1. Center-Left Notebook Paper: Off the Clock */}
            <div className="scrapbook-card absolute top-6 left-3 sm:left-6 md:left-8 w-[280px] sm:w-[320px] md:w-[340px] lined-notebook-sheet p-5 sm:p-6 pt-6 rounded-sm rotate-[-1deg] transition-all duration-300 hover:rotate-0 hover:scale-[1.02] hover:z-40 z-20 shadow-2xl">
              <div className="pin-3d pin-blue -top-2 left-1/2 -translate-x-1/2"></div>
              <div className="pl-5 mb-1">
                <span className="font-label-mono text-[10px] sm:text-[11px] font-bold text-red-600 tracking-[0.2em] uppercase">
                  OFF THE CLOCK
                </span>
              </div>
              <h3 className="pl-5 text-lg sm:text-xl md:text-2xl font-extrabold text-stone-900 leading-tight tracking-tight mb-2.5">
                Hi, I’m shivani. Not <br className="hidden sm:inline" />
                the work version.
              </h3>
              <div className="pl-5 mb-2.5">
                <h4 className="text-xs sm:text-sm font-semibold text-stone-900 mb-1 font-body-md">
                  Things I can’t stop doing
                </h4>
                <ul className="space-y-1 text-xs text-stone-700 font-body-md leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="text-stone-900 text-sm leading-none">•</span>
                    <span>Govt. exams preparations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-stone-900 text-sm leading-none">•</span>
                    <span>Thinking about how everyone feels</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-stone-900 text-sm leading-none">•</span>
                    <span>Comparing myself to others</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-stone-900 text-sm leading-none">•</span>
                    <span>Trying only one way to find goals</span>
                  </li>
                </ul>
              </div>
              <div className="pl-5 pb-1">
                <h4 className="text-xs sm:text-sm font-semibold text-stone-900 mb-1 font-body-md">
                  When I’m not in Figma
                </h4>
                <ul className="space-y-1 text-xs text-stone-700 font-body-md leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="text-stone-900 text-sm leading-none">•</span>
                    <span>Thinking about the friction point where users pause</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-stone-900 text-sm leading-none">•</span>
                    <span>Asking “but why?” about everything in reach</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* 2. Top-Center Polaroid: Portrait */}
            <div
              onClick={() => setSelectedScrapbookItem(SCRAPBOOK_ITEMS[0])}
              className="scrapbook-card absolute top-6 left-1/2 -translate-x-1/2 w-48 sm:w-56 md:w-60 polaroid-frame p-2.5 pb-4 rounded-sm rotate-[1deg] transition-all duration-300 hover:rotate-0 hover:scale-105 hover:z-40 cursor-pointer z-20 shadow-2xl"
            >
              <div className="pin-3d pin-red -top-2 left-1/2 -translate-x-1/2"></div>
              <div className="h-44 sm:h-52 md:h-56 w-full bg-stone-900 overflow-hidden mb-2 relative shadow-inner rounded-xs">
                <img
                  alt="Shivani mid-laugh"
                  className="w-full h-full object-cover object-center filter saturate-[0.98] contrast-[1.05]"
                  src={SCRAPBOOK_ITEMS[0].image}
                />
              </div>
              <div className="font-handwriting text-stone-800 text-sm sm:text-base font-semibold text-center tracking-normal leading-tight">
                me, probably mid-laugh
              </div>
            </div>

            {/* 3. Top-Right Polaroid: Father's Gift */}
            <div
              onClick={() => setSelectedScrapbookItem(SCRAPBOOK_ITEMS[1])}
              className="scrapbook-card absolute top-6 right-3 sm:right-6 md:right-8 w-40 sm:w-48 md:w-52 polaroid-frame p-2.5 pb-4 rounded-sm rotate-[2deg] transition-all duration-300 hover:rotate-0 hover:scale-105 hover:z-40 cursor-pointer z-20 shadow-xl"
            >
              <div className="pin-3d pin-purple -top-2 left-1/2 -translate-x-1/2"></div>
              <div className="h-40 sm:h-48 md:h-52 w-full bg-stone-100 overflow-hidden mb-2.5 relative flex items-center justify-center p-2 border border-stone-200 rounded-xs">
                <img
                  alt="Samsung Galaxy phone"
                  className="w-full h-full object-cover rounded-xs filter contrast-[1.04]"
                  src={SCRAPBOOK_ITEMS[1].image}
                />
              </div>
              <div className="font-handwriting text-stone-800 text-xs sm:text-sm font-medium text-center leading-tight">
                first gift from <br />
                my father
              </div>
            </div>

            {/* ROW 2: BOTTOM FOUR CARDS */}
            {/* 4. Bottom Col 1: Wireframe Confusion */}
            <div
              onClick={() => setSelectedScrapbookItem(SCRAPBOOK_ITEMS[2])}
              className="scrapbook-card absolute bottom-6 left-2 sm:left-4 md:left-6 polaroid-frame p-2.5 pb-4 rounded-sm rotate-[-1.5deg] transition-all duration-300 hover:rotate-0 hover:scale-105 hover:z-40 cursor-pointer z-20 shadow-xl w-44 sm:w-50 md:w-52"
            >
              <div className="pin-3d pin-yellow -top-2 left-1/2 -translate-x-1/2"></div>
              <div className="w-full bg-stone-900 overflow-hidden mb-2 relative shadow-inner rounded-xs h-36 sm:h-44 md:h-46">
                <img
                  alt="Wireframe notes"
                  className="w-full h-full object-cover"
                  src={SCRAPBOOK_ITEMS[2].image}
                />
              </div>
              <div className="font-handwriting text-stone-800 text-xs sm:text-sm text-center leading-tight">
                the point in my casestudy where i was confused
              </div>
            </div>

            {/* 5. Bottom Col 2: Late Night Prototype Doraemon */}
            <div
              onClick={() => setSelectedScrapbookItem(SCRAPBOOK_ITEMS[3])}
              className="scrapbook-card absolute bottom-6 left-[28%] md:left-[29%] -translate-x-1/4 w-44 sm:w-50 md:w-52 polaroid-frame p-2.5 pb-4 rounded-sm rotate-[1.5deg] transition-all duration-300 hover:rotate-0 hover:scale-105 hover:z-40 cursor-pointer z-20 shadow-xl"
            >
              <div className="pin-3d pin-blue -top-2 left-1/2 -translate-x-1/2"></div>
              <div className="h-36 sm:h-44 md:h-46 w-full bg-stone-900 overflow-hidden mb-2 relative shadow-inner rounded-xs">
                <img
                  alt="Late night prototype"
                  className="w-full h-full object-cover"
                  src={SCRAPBOOK_ITEMS[3].image}
                />
              </div>
              <div className="font-handwriting text-stone-800 text-xs sm:text-sm text-center leading-tight">
                late night prototype
              </div>
            </div>

            {/* 6. Bottom Col 3: Bhagavad Gita */}
            <div
              onClick={() => setSelectedScrapbookItem(SCRAPBOOK_ITEMS[4])}
              className="scrapbook-card absolute bottom-6 left-[58%] md:left-[59%] -translate-x-1/4 w-44 sm:w-50 md:w-52 polaroid-frame p-2.5 pb-4 rounded-sm rotate-[-1deg] transition-all duration-300 hover:rotate-0 hover:scale-105 hover:z-40 cursor-pointer z-20 shadow-xl"
            >
              <div className="pin-3d pin-yellow -top-2 left-1/2 -translate-x-1/2"></div>
              <div className="h-36 sm:h-44 md:h-46 w-full bg-stone-900 overflow-hidden mb-2 relative shadow-inner rounded-xs">
                <img
                  alt="Daily anchor & solace"
                  className="w-full h-full object-cover"
                  src={SCRAPBOOK_ITEMS[4].image}
                />
              </div>
              <div className="font-handwriting text-stone-800 text-xs sm:text-sm text-center leading-tight">
                daily anchor & solace
              </div>
            </div>

            {/* 7. Bottom Col 4: Drums Session */}
            <div
              onClick={() => setSelectedScrapbookItem(SCRAPBOOK_ITEMS[5])}
              className="scrapbook-card absolute bottom-6 right-2 sm:right-4 md:right-6 w-44 sm:w-50 md:w-52 polaroid-frame p-2.5 pb-4 rounded-sm rotate-[1.5deg] transition-all duration-300 hover:rotate-0 hover:scale-105 hover:z-40 cursor-pointer z-20 shadow-xl"
            >
              <div className="pin-3d pin-green -top-2 left-1/2 -translate-x-1/2"></div>
              <div className="h-36 sm:h-44 md:h-46 w-full bg-stone-900 overflow-hidden mb-2 relative shadow-inner rounded-xs">
                <img
                  alt="Drum kit in studio"
                  className="w-full h-full object-cover"
                  src={SCRAPBOOK_ITEMS[5].image}
                />
              </div>
              <div className="font-handwriting text-stone-800 text-xs sm:text-sm text-center leading-tight">
                studio rhythm session
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* KINETIC PELICAN EXPEDITION TIMELINE                            */}
        {/* ============================================================== */}
        <div className="max-w-7xl mx-auto mt-20 pt-16 border-t border-white/10 relative" id="journey-timeline">
          <PelicanJourney />
        </div>
      </section>

      {/* ORGANIC TORN PAPER SILHOUETTE SEPARATOR */}
      <TornPaperDivider fillColor="#0e0e12" />

      {/* ============================================================== */}
      {/* 4. SECTION 4: CONTACT & COMMAND BAR                           */}
      {/* ============================================================== */}
      <section
        id="contact"
        className="relative py-32 px-6 md:px-16 lg:px-24 bg-[#0e0e12] overflow-hidden flex flex-col items-center justify-center min-h-[900px] z-10"
      >
        {/* Glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[500px] bg-[#ffc665]/10 rounded-full blur-[160px] pointer-events-none"></div>

        {/* Headline */}
        <div className="relative z-10 text-center max-w-4xl mx-auto mb-10">
          <h2 className="font-display-xl text-4xl sm:text-6xl md:text-7xl lg:text-[76px] font-bold text-white tracking-tight leading-[1.05] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            let’s build <br className="sm:hidden" />
            something <br />
            nobody{' '}
            <span className="relative inline-block text-stone-950 font-black px-4 py-1 mt-1 z-10">
              <span className="relative z-10">rage quits.</span>
              <span className="absolute inset-0 bg-[#fabc4d] -rotate-[1.5deg] rounded-full -z-0 transform scale-y-95 scale-x-105 shadow-lg"></span>
            </span>
          </h2>
          <p className="font-body-lg text-base sm:text-xl text-stone-200 font-normal leading-relaxed max-w-xl mx-auto mt-6 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
            Open to projects with founders, startups and personal brands. I reply fast.
          </p>
        </div>

        {/* Blueprint Grid Container with 5 App Icons */}
        <div className="relative z-10 w-full max-w-5xl mx-auto rounded-3xl bg-[#121115]/90 border border-white/10 p-6 sm:p-10 md:p-14 shadow-[0_30px_90px_rgba(0,0,0,0.85)] overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-40"></div>

          <div className="relative z-20 flex flex-wrap sm:flex-nowrap items-center justify-center sm:justify-between gap-6 sm:gap-4 md:gap-6 pt-4 pb-6 max-w-4xl mx-auto">
            {/* 1. RESUME [R] */}
            <div className="flex flex-col items-center group relative w-28 sm:w-32">
              <a
                href="/assets/aistudio/Shivani_Malvi_reesume_final_72b52061.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.preventDefault();
                  soundEngine.playClickSound();
                  setIsResumeOpen(true);
                }}
                className="w-20 h-20 sm:w-22 sm:h-22 md:w-24 md:h-24 rounded-[22px] bg-gradient-to-b from-[#ffd54f] via-[#ffb300] to-[#ff8f00] p-1 shadow-[0_12px_24px_rgba(255,179,0,0.4),0_6px_0_#b26a00] border-t border-white/50 hover:-translate-y-1 hover:shadow-[0_16px_30px_rgba(255,179,0,0.5),0_8px_0_#b26a00] active:translate-y-1 active:shadow-[0_2px_4px_rgba(0,0,0,0.4),0_2px_0_#b26a00] transition-all duration-200 cursor-pointer flex flex-col justify-between relative"
                title="Open Shivani's Resume (PDF)"
              >
                <span className="absolute top-1.5 left-2 font-label-mono text-[10px] font-bold text-stone-900/80">
                  R
                </span>
                <div className="my-auto flex items-center justify-center">
                  <svg
                    className="w-10 h-10 text-stone-950 drop-shadow-sm"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="3.2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 4v13M5 12l7 7 7-7" />
                  </svg>
                </div>
              </a>
              <div className="mt-4 text-center flex flex-col items-center select-none">
                <svg
                  className="w-5 h-5 text-amber-300 rotate-[-15deg] mb-1"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 19V5M5 12l7-7 7 7" />
                </svg>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClickSound();
                    setIsResumeOpen(true);
                  }}
                  className="font-label-mono text-[11px] text-[#ffc665] hover:underline uppercase font-bold tracking-wider mb-0.5 cursor-pointer"
                >
                  Resume PDF ↗
                </button>
                <span className="font-handwriting text-stone-300 text-sm sm:text-base leading-tight">
                  Click to open & view
                </span>
              </div>
            </div>

            {/* 2. LINKEDIN [L] */}
            <div className="flex flex-col items-center group relative w-28 sm:w-32">
              <div className="mb-4 text-center flex flex-col items-center select-none pointer-events-none">
                <span className="font-handwriting text-stone-300 text-sm sm:text-base leading-tight">
                  The professional stuff
                </span>
                <span className="font-label-mono text-[11px] text-blue-400 uppercase font-bold tracking-wider mt-0.5">
                  LinkedIn
                </span>
                <svg
                  className="w-5 h-5 text-blue-400 rotate-[15deg] mt-1"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 5v14M19 12l-7 7-7-7" />
                </svg>
              </div>
              <a
                href="https://www.linkedin.com/in/shivani-malviya-4617a240b?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundEngine.playClickSound()}
                className="w-20 h-20 sm:w-22 sm:h-22 md:w-24 md:h-24 rounded-[22px] bg-gradient-to-b from-[#2979ff] via-[#0077b5] to-[#004182] p-1 shadow-[0_12px_24px_rgba(0,119,181,0.4),0_6px_0_#002855] border-t border-white/40 hover:-translate-y-1 hover:shadow-[0_16px_30px_rgba(0,119,181,0.5),0_8px_0_#002855] active:translate-y-1 active:shadow-[0_2px_4px_rgba(0,0,0,0.4),0_2px_0_#002855] transition-all duration-200 cursor-pointer flex flex-col justify-between relative"
                title="Shivani Malviya LinkedIn Profile"
              >
                <span className="absolute top-1.5 left-2 font-label-mono text-[10px] font-bold text-white/80">
                  L
                </span>
                <div className="my-auto flex items-center justify-center font-bold text-3xl sm:text-4xl text-white font-serif drop-shadow-md tracking-tighter">
                  in
                </div>
              </a>
            </div>

            {/* 3. WORKINDIA [W] */}
            <div className="flex flex-col items-center group relative w-28 sm:w-32">
              <a
                href="https://t.wkin.in/vW4KNbA/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundEngine.playClickSound()}
                className="w-20 h-20 sm:w-22 sm:h-22 md:w-24 md:h-24 rounded-[22px] bg-gradient-to-b from-[#ff8f00] via-[#e65100] to-[#bf360c] p-1 shadow-[0_12px_24px_rgba(244,81,30,0.4),0_6px_0_#872200] border-t border-white/40 hover:-translate-y-1 hover:shadow-[0_16px_30px_rgba(244,81,30,0.5),0_8px_0_#872200] active:translate-y-1 active:shadow-[0_2px_4px_rgba(0,0,0,0.4),0_2px_0_#872200] transition-all duration-200 cursor-pointer flex flex-col justify-between relative"
                title="Shivani's WorkIndia Profile"
              >
                <span className="absolute top-1.5 left-2 font-label-mono text-[10px] font-bold text-white/80">
                  W
                </span>
                <div className="my-auto flex items-center justify-center font-bold text-3xl sm:text-4xl text-white font-display-xl drop-shadow-md tracking-tighter">
                  W
                </div>
              </a>
              <div className="mt-4 text-center flex flex-col items-center select-none pointer-events-none">
                <svg
                  className="w-5 h-5 text-orange-400 rotate-[-15deg] mb-1"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 19V5M5 12l7-7 7 7" />
                </svg>
                <span className="font-label-mono text-[11px] text-orange-400 uppercase font-bold tracking-wider mb-0.5">
                  WorkIndia
                </span>
                <span className="font-handwriting text-stone-300 text-sm sm:text-base leading-tight">
                  Candidate ID & projects
                </span>
              </div>
            </div>

            {/* 4. NAUKRI.COM [N] */}
            <div className="flex flex-col items-center group relative w-28 sm:w-32">
              <div className="mb-4 text-center flex flex-col items-center select-none pointer-events-none">
                <span className="font-handwriting text-stone-300 text-sm sm:text-base leading-tight">
                  Verified candidate profile
                </span>
                <span className="font-label-mono text-[11px] text-blue-400 uppercase font-bold tracking-wider mt-0.5">
                  Naukri.com
                </span>
                <svg
                  className="w-5 h-5 text-blue-400 rotate-[15deg] mt-1"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 5v14M19 12l-7 7-7-7" />
                </svg>
              </div>
              <a
                href="https://www.naukri.com"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundEngine.playClickSound()}
                className="w-20 h-20 sm:w-22 sm:h-22 md:w-24 md:h-24 rounded-[22px] bg-gradient-to-b from-[#1e88e5] via-[#1565c0] to-[#0d47a1] p-1 shadow-[0_12px_24px_rgba(21,101,192,0.4),0_6px_0_#002855] border-t border-white/40 hover:-translate-y-1 hover:shadow-[0_16px_30px_rgba(21,101,192,0.5),0_8px_0_#002855] active:translate-y-1 active:shadow-[0_2px_4px_rgba(0,0,0,0.4),0_2px_0_#002855] transition-all duration-200 cursor-pointer flex flex-col justify-between relative"
                title="Naukri.com Profile"
              >
                <span className="absolute top-1.5 left-2 font-label-mono text-[10px] font-bold text-white/80">
                  N
                </span>
                <div className="my-auto flex items-center justify-center font-bold text-3xl sm:text-4xl text-white font-display-xl drop-shadow-md tracking-tighter">
                  N
                </div>
              </a>
            </div>

            {/* 5. MAIL ME [M] */}
            <div className="flex flex-col items-center group relative w-28 sm:w-32">
              <a
                href="mailto:shivanimalviya052006@gmail.com"
                onClick={() => soundEngine.playClickSound()}
                className="w-20 h-20 sm:w-22 sm:h-22 md:w-24 md:h-24 rounded-[22px] bg-gradient-to-b from-[#ff6b52] via-[#e53935] to-[#b71c1c] p-1 shadow-[0_12px_24px_rgba(229,57,53,0.4),0_6px_0_#8b0000] border-t border-white/30 hover:-translate-y-1 hover:shadow-[0_16px_30px_rgba(229,57,53,0.5),0_8px_0_#8b0000] active:translate-y-1 active:shadow-[0_2px_4px_rgba(0,0,0,0.4),0_2px_0_#8b0000] transition-all duration-200 cursor-pointer flex flex-col justify-between relative"
                title="Send email to shivanimalviya052006@gmail.com"
              >
                <span className="absolute top-1.5 left-2 font-label-mono text-[10px] font-bold text-white/80">
                  M
                </span>
                <div className="my-auto flex items-center justify-center">
                  <svg
                    className="w-10 h-10 text-white drop-shadow-md"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                </div>
              </a>
              <div className="mt-4 text-center flex flex-col items-center select-none">
                <svg
                  className="w-5 h-5 text-rose-400 rotate-[-15deg] mb-1"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 19V5M5 12l7-7 7 7" />
                </svg>
                <a
                  href="mailto:shivanimalviya052006@gmail.com"
                  className="font-label-mono text-[11px] text-rose-400 uppercase font-bold tracking-wider mb-0.5 hover:underline"
                >
                  Mail Me
                </a>
                <span className="font-handwriting text-stone-300 text-sm sm:text-base leading-tight">
                  shivanimalviya052006@gmail.com
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="w-full max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4 mt-16 pt-8 border-t border-white/10 z-10 text-xs font-label-mono text-stone-400">
          <div>
            <span>© 2026 SHIVANI MALVIYA / ITARSI, INDIA. ALL RIGHTS RESERVED.</span>
            <div className="flex items-center gap-4 text-[11px] mt-1 text-stone-500">
              <a
                href="https://www.linkedin.com/in/shivani-malviya-4617a240b?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-400 transition-colors"
              >
                LinkedIn ↗
              </a>
              <a
                href="https://t.wkin.in/vW4KNbA/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-orange-400 transition-colors"
              >
                WorkIndia ↗
              </a>
              <a
                href="mailto:shivanimalviya052006@gmail.com"
                className="hover:text-[#fabc4d] transition-colors"
              >
                shivanimalviya052006@gmail.com
              </a>
              <a
                href="/assets/aistudio/Shivani_Malvi_reesume_final_72b52061.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="Shivani_Malviya_Resume.pdf"
                className="hover:text-[#fabc4d] transition-colors"
              >
                Resume PDF ↗
              </a>
            </div>
          </div>
          <a
            className="flex items-center gap-1.5 text-[#ffc665] hover:underline group"
            href="#scenic-hero"
          >
            <span>RETURN TO TOP</span>
            <span className="material-symbols-outlined text-sm transition-transform group-hover:-translate-y-1">
              north
            </span>
          </a>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SINGLE FIXED FLOATING BOTTOM PILL DOCK                         */}
      {/* ============================================================== */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center p-2 sm:p-2.5 bg-[#18181f]/95 backdrop-blur-2xl border border-white/20 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.88),0_0_24px_rgba(243,198,104,0.18)] max-w-[95vw] overflow-x-auto min-h-[58px] sm:min-h-[64px]">
        <div className="flex items-center gap-1 sm:gap-2 text-sm sm:text-[14.5px] font-body-md font-medium">
          {/* 1. Home Pill with Avatar */}
          <button
            type="button"
            onClick={(e) => scrollToSection(e, 'scenic-hero')}
            className={`dock-item flex items-center gap-2.5 px-4 py-2 sm:py-2.5 rounded-full transition-all duration-300 cursor-pointer whitespace-nowrap ${
              activeDock === 'dock-hero'
                ? 'bg-[#2a2933] text-white border border-white/10 shadow-md font-semibold'
                : 'text-stone-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <img
              alt="Shivani avatar"
              className="w-5.5 h-5.5 sm:w-6 sm:h-6 rounded-full object-cover shadow-sm ring-1 ring-white/20"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKwAwnhexXF6lD3zaICe331wsHCO5JjMzKMoUPhr935ZTsfDzRYLTh-jzYFmiEMk93XYG9OPyIcnXTmVmoPIf-qSiZQJ0f7_diistn_nOeAtort3-lDzSEvANp4d2IoBdXUHsGsE3xi-xmzarqo7PQGch3tCAiL5i2ArZuJdlEPX9hOjlHIWcEF5a-dlYQukWl8s9AhkguZvFZSAI_vRAHIq_vyQRViXJBqvSDSn027Hwcv7zEJx5QBA"
            />
            <span>Home</span>
          </button>

          {/* 2. Selected Work */}
          <button
            type="button"
            onClick={(e) => scrollToSection(e, 'work')}
            className={`dock-item px-4 py-2 sm:py-2.5 rounded-full transition-all duration-300 cursor-pointer whitespace-nowrap ${
              activeDock === 'dock-work'
                ? 'bg-[#2a2933] text-white border border-white/10 shadow-md font-semibold'
                : 'text-stone-300 hover:text-white hover:bg-white/5'
            }`}
          >
            Selected Work
          </button>

          {/* 3. About Me */}
          <button
            type="button"
            onClick={(e) => scrollToSection(e, 'about')}
            className={`dock-item px-4 py-2 sm:py-2.5 rounded-full transition-all duration-300 cursor-pointer whitespace-nowrap ${
              activeDock === 'dock-about'
                ? 'bg-[#2a2933] text-white border border-white/10 shadow-md font-semibold'
                : 'text-stone-300 hover:text-white hover:bg-white/5'
            }`}
          >
            About Me
          </button>

          {/* 4. Journey */}
          <button
            type="button"
            onClick={(e) => scrollToSection(e, 'journey-timeline')}
            className={`dock-item px-4 py-2 sm:py-2.5 rounded-full transition-all duration-300 cursor-pointer whitespace-nowrap ${
              activeDock === 'dock-journey'
                ? 'bg-[#2a2933] text-white border border-white/10 shadow-md font-semibold'
                : 'text-stone-300 hover:text-white hover:bg-white/5'
            }`}
          >
            Journey
          </button>

          {/* 5. Connect */}
          <button
            type="button"
            onClick={(e) => scrollToSection(e, 'contact')}
            className={`dock-item px-4 py-2 sm:py-2.5 rounded-full transition-all duration-300 cursor-pointer whitespace-nowrap ${
              activeDock === 'dock-contact'
                ? 'bg-[#2a2933] text-white border border-white/10 shadow-md font-semibold'
                : 'text-stone-300 hover:text-white hover:bg-white/5'
            }`}
          >
            Connect
          </button>

          {/* 6. Resume */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playClickSound();
              setIsResumeOpen(true);
            }}
            className="ml-1 sm:ml-1.5 px-4.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-[#ffd97d] to-[#fabc4d] text-stone-950 font-bold flex items-center gap-1.5 hover:brightness-110 active:scale-95 transition-all shadow-md group cursor-pointer whitespace-nowrap"
          >
            <span>Resume</span>
            <span className="text-xs group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform font-bold">
              ↗
            </span>
          </button>
        </div>
      </nav>

      {/* Modals & Overlays */}
      <CaseStudyModal
        caseStudy={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
        onSelectCaseStudy={(study) => setSelectedCaseStudy(study)}
        allCaseStudies={CASE_STUDIES}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      <ScrapbookLightbox
        item={selectedScrapbookItem}
        onClose={() => setSelectedScrapbookItem(null)}
      />
    </div>
  );
}
