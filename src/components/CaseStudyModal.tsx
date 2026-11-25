import React, { useState, useEffect, useRef } from 'react';
import { CaseStudy, CASE_STUDIES } from '../data/portfolioData';
import { soundEngine } from '../utils/audio';

interface CaseStudyModalProps {
  caseStudy: CaseStudy | null;
  onClose: () => void;
  onSelectCaseStudy?: (study: CaseStudy) => void;
  allCaseStudies?: CaseStudy[];
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  caseStudy,
  onClose,
  onSelectCaseStudy,
  allCaseStudies = CASE_STUDIES,
}) => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [activeScreenIndex, setActiveScreenIndex] = useState(0);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Lock body scroll when modal is active
  useEffect(() => {
    if (caseStudy) {
      document.body.style.overflow = 'hidden';
      // Reset active tabs when opening or switching case studies
      setActiveStepIndex(0);
      setActiveScreenIndex(0);
    } else {
      document.body.style.overflow = '';
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const handleMessage = (e: MessageEvent) => {
      if (e.data?.type === 'CLOSE_CASE_STUDY') {
        soundEngine.playClickSound();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('message', handleMessage);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('message', handleMessage);
    };
  }, [caseStudy, onClose]);

  if (!caseStudy) return null;

  // Calculate currentIndex, prev, next
  const currentIndex = allCaseStudies.findIndex((item) => item.id === caseStudy.id);
  const prevStudy = currentIndex > 0 ? allCaseStudies[currentIndex - 1] : allCaseStudies[allCaseStudies.length - 1];
  const nextStudy = currentIndex < allCaseStudies.length - 1 ? allCaseStudies[currentIndex + 1] : allCaseStudies[0];

  const handlePrev = () => {
    soundEngine.playClickSound();
    if (onSelectCaseStudy) {
      onSelectCaseStudy(prevStudy);
    }
  };

  const handleNext = () => {
    soundEngine.playClickSound();
    if (onSelectCaseStudy) {
      onSelectCaseStudy(nextStudy);
    }
  };

  const isInShorts =
    caseStudy.id === 'mobile-web-redesign' ||
    caseStudy.title.toLowerCase().includes('inshorts') ||
    caseStudy.title.toLowerCase().includes('redesign');
  const isPanchayat = caseStudy.id === 'panchayat';
  const isEcoConnect = caseStudy.id === 'ecoconnect';

  if (caseStudy.caseStudyHtml) {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${caseStudy.title} case study`}
        className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-[#0c0c0c] text-[#e4e1e7] animate-fadeIn"
      >
        <header className="z-40 flex shrink-0 items-center justify-between gap-4 border-b border-white/10 bg-[#0e0e12]/95 px-4 py-2.5 backdrop-blur-md sm:px-8">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClickSound();
              onClose();
            }}
            className="group flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-stone-200 transition-all hover:bg-white/10 hover:text-white sm:text-sm"
          >
            <span className="material-symbols-outlined text-base transition-transform group-hover:-translate-x-1">arrow_back</span>
            <span>Back to Portfolio</span>
          </button>
          <span className="hidden items-center gap-3 text-xs uppercase tracking-widest text-[#c99a5a] md:flex">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#c99a5a]" />
            UX/UI Case Study
          </span>
          <div className="flex items-center gap-2">
            <div className="flex items-center rounded-full border border-white/10 bg-white/5 p-0.5">
              <button
                type="button"
                onClick={handlePrev}
                title={`Previous: ${prevStudy.title}`}
                aria-label="Previous case study"
                className="flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1.5 text-xs text-stone-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <span className="material-symbols-outlined text-sm">arrow_back_ios_new</span>
                <span className="hidden font-label-mono text-[11px] sm:inline">Prev</span>
              </button>
              <span className="h-3 w-px bg-white/15" />
              <button
                type="button"
                onClick={handleNext}
                title={`Next: ${nextStudy.title}`}
                aria-label="Next case study"
                className="flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1.5 text-xs text-stone-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <span className="hidden font-label-mono text-[11px] sm:inline">Next</span>
                <span className="material-symbols-outlined text-sm">arrow_forward_ios</span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClickSound();
                onClose();
              }}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all hover:border-rose-400/40 hover:bg-rose-500/20 hover:text-rose-300"
              aria-label="Close case study"
            >
              <span className="material-symbols-outlined text-lg">close</span>
            </button>
          </div>
        </header>
        <main className="min-h-0 w-full flex-1">
          <iframe
            src={caseStudy.caseStudyHtml}
            title={`${caseStudy.title} UX/UI case study`}
            className="block h-full w-full border-0 bg-[#090909]"
          />
        </main>
      </div>
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${caseStudy.title} Case Study Dossier`}
      className="fixed inset-0 z-50 bg-[#0c0c0c] text-[#e4e1e7] overflow-y-auto flex flex-col font-body-md animate-fadeIn"
    >
      {isInShorts || isPanchayat || isEcoConnect ? (
        <div className="relative w-full h-full flex-grow flex flex-col bg-[#0c0c0c] min-h-screen">
          {/* Floating Next / Prev / Close Controls on the top-right of InShorts case study */}
          <div className="fixed top-2.5 right-4 sm:right-8 z-[100] flex items-center gap-2 pointer-events-auto">
            <div className="flex items-center bg-[#1a1a1a]/95 backdrop-blur-md border border-white/10 rounded-full p-0.5 shadow-2xl">
              <button
                type="button"
                onClick={handlePrev}
                title={`Previous: ${prevStudy.title}`}
                aria-label="Previous case study"
                className="p-1 px-2.5 rounded-full hover:bg-white/10 text-stone-300 hover:text-white transition-colors cursor-pointer flex items-center gap-1 text-xs"
              >
                <span className="material-symbols-outlined text-sm">arrow_back_ios_new</span>
                <span className="hidden sm:inline font-label-mono text-[11px]">Prev</span>
              </button>
              <span className="h-3 w-px bg-white/15"></span>
              <button
                type="button"
                onClick={handleNext}
                title={`Next: ${nextStudy.title}`}
                aria-label="Next case study"
                className="p-1 px-2.5 rounded-full hover:bg-white/10 text-stone-300 hover:text-white transition-colors cursor-pointer flex items-center gap-1 text-xs"
              >
                <span className="hidden sm:inline font-label-mono text-[11px]">Next</span>
                <span className="material-symbols-outlined text-sm">arrow_forward_ios</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClickSound();
                onClose();
              }}
              className="w-8 h-8 rounded-full bg-[#1a1a1a]/95 backdrop-blur-md hover:bg-rose-500/20 hover:border-rose-400/40 border border-white/15 text-white flex items-center justify-center transition-all cursor-pointer shadow-2xl"
              aria-label="Close case study"
            >
              <span className="material-symbols-outlined text-base">close</span>
            </button>
          </div>

          <iframe
            ref={iframeRef}
            src={
              isPanchayat
                ? '/assets/aistudio/meri_panchayat_editorial_dark_case_study.html'
                : isEcoConnect
                  ? '/assets/aistudio/ecoconnect_case_study.html'
                  : '/assets/aistudio/InShorts___UX_Case_Study__1__f0778976.html'
            }
            title={
              isPanchayat
                ? 'Meri Panchayat — Product Design Case Study'
                : isEcoConnect
                  ? 'EcoConnect — UX/UI Case Study'
                  : 'InShorts — Web Redesign Case Study'
            }
            className="w-full h-full border-0 flex-grow"
            style={{ width: '100%', height: '100vh', minHeight: '100vh' }}
            onLoad={() => {
              try {
                const doc = iframeRef.current?.contentDocument;
                if (doc) {
                  const backBtn = doc.querySelector('.nav-back');
                  if (backBtn) {
                    backBtn.addEventListener('click', (e) => {
                      e.preventDefault();
                      soundEngine.playClickSound();
                      onClose();
                    });
                  }
                }
              } catch (e) {
                // Ignore cross-origin fallback
              }
            }}
          />
        </div>
      ) : (
        <>
          {/* ============================================================== */}
          {/* 1. STICKY TOP NAVIGATION BAR                                   */}
          {/* ============================================================== */}
          <header className="sticky top-0 z-40 bg-[#0e0e12]/95 backdrop-blur-md border-b border-white/10 px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Left: Back to Portfolio Button */}
        <button
          type="button"
          onClick={() => {
            soundEngine.playClickSound();
            onClose();
          }}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-stone-200 hover:text-white transition-all text-xs sm:text-sm font-medium cursor-pointer group"
        >
          <span className="material-symbols-outlined text-base group-hover:-translate-x-1 transition-transform">
            arrow_back
          </span>
          <span>Back to Portfolio</span>
        </button>

        {/* Center: Case Study Index & Title */}
        <div className="hidden md:flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#fabc4d] animate-pulse"></span>
          <span className="font-label-mono text-xs uppercase tracking-widest text-[#fabc4d]">
            Dossier {currentIndex + 1} of {allCaseStudies.length}
          </span>
          <span className="text-white/30 text-xs">//</span>
          <span className="text-white text-xs font-semibold uppercase tracking-wider truncate max-w-xs">
            {caseStudy.title}
          </span>
        </div>

        {/* Right: Prev / Next Switcher & Close Button */}
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-white/5 border border-white/10 rounded-full p-0.5">
            <button
              type="button"
              onClick={handlePrev}
              title={`Previous: ${prevStudy.title}`}
              aria-label="Previous case study"
              className="p-1.5 px-2.5 rounded-full hover:bg-white/10 text-stone-300 hover:text-white transition-colors cursor-pointer flex items-center gap-1 text-xs"
            >
              <span className="material-symbols-outlined text-sm">arrow_back_ios_new</span>
              <span className="hidden sm:inline font-label-mono text-[11px]">Prev</span>
            </button>
            <span className="h-3 w-px bg-white/15"></span>
            <button
              type="button"
              onClick={handleNext}
              title={`Next: ${nextStudy.title}`}
              aria-label="Next case study"
              className="p-1.5 px-2.5 rounded-full hover:bg-white/10 text-stone-300 hover:text-white transition-colors cursor-pointer flex items-center gap-1 text-xs"
            >
              <span className="hidden sm:inline font-label-mono text-[11px]">Next</span>
              <span className="material-symbols-outlined text-sm">arrow_forward_ios</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClickSound();
              onClose();
            }}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-rose-500/20 hover:border-rose-400/40 border border-white/20 text-white hover:text-rose-300 flex items-center justify-center transition-all cursor-pointer"
            aria-label="Close case study"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>
      </header>

      {/* ============================================================== */}
      {/* 2. CASE STUDY MAIN CONTENT WRAPPER                             */}
      {/* ============================================================== */}
      <main className="flex-grow max-w-5xl mx-auto w-full px-4 sm:px-8 py-8 sm:py-12 space-y-12 sm:space-y-16">
        
        {/* HERO HEADER SECTION */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-[#fabc4d]/10 border border-[#fabc4d]/30 font-label-mono text-xs text-[#fabc4d] tracking-wider uppercase">
              {caseStudy.tag}
            </span>
            <span className="font-handwriting text-[#fabc4d] text-base">
              {caseStudy.handwrittenTag}
            </span>
            <span className="text-stone-500 text-xs font-label-mono ml-auto">
              {caseStudy.subtitle}
            </span>
          </div>

          <div>
            <h1 className="font-headline-lg text-3xl sm:text-5xl md:text-6xl text-white font-serif tracking-tight leading-tight">
              {caseStudy.title}
            </h1>
            <p className="mt-4 font-body-lg text-base sm:text-xl text-stone-300 leading-relaxed font-light">
              {caseStudy.summary}
            </p>
          </div>

          {/* Banner Hero Image */}
          <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-[#14141a] aspect-[16/9] max-h-[500px]">
            <img
              src={caseStudy.image}
              alt={caseStudy.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0d] via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 p-4 bg-black/60 backdrop-blur-md rounded-2xl border border-white/10">
              <div>
                <span className="text-[11px] font-label-mono uppercase text-[#fabc4d] block">Project Deliverables</span>
                <span className="text-white text-xs sm:text-sm font-medium">{caseStudy.deliverables}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 font-label-mono text-xs">
                  ✦ {caseStudy.impact}
                </span>
              </div>
            </div>
          </div>

          {/* Executive Metadata Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-[#16161d] border border-white/10">
              <span className="font-label-mono text-[10px] text-[#fabc4d] uppercase block mb-1">Role & Responsibility</span>
              <span className="text-white text-xs sm:text-sm font-medium block">{caseStudy.role}</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#16161d] border border-white/10">
              <span className="font-label-mono text-[10px] text-[#fabc4d] uppercase block mb-1">Timeline & Scope</span>
              <span className="text-white text-xs sm:text-sm font-medium block">{caseStudy.timeline}</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#16161d] border border-white/10">
              <span className="font-label-mono text-[10px] text-[#fabc4d] uppercase block mb-1">Primary Impact</span>
              <span className="text-emerald-400 text-xs sm:text-sm font-semibold block">{caseStudy.impact}</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#16161d] border border-white/10">
              <span className="font-label-mono text-[10px] text-[#fabc4d] uppercase block mb-1">Core Toolkit</span>
              <div className="flex flex-wrap gap-1 mt-1">
                {caseStudy.toolsUsed.slice(0, 3).map((tool) => (
                  <span key={tool} className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-label-mono text-stone-300">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3. SHIVANI'S TRADEMARK: THE UNCOMFORTABLE QUESTION */}
        <section className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#20180a] via-[#161418] to-[#121217] border border-[#fabc4d]/40 shadow-xl">
          <div className="flex items-center gap-2 mb-3">
            <span className="material-symbols-outlined text-[#fabc4d] text-lg">psychology_alt</span>
            <span className="font-label-mono text-xs uppercase tracking-widest text-[#fabc4d]">
              THE UNCOMFORTABLE QUESTION ASKED
            </span>
          </div>
          <blockquote className="font-serif italic text-lg sm:text-2xl text-white leading-relaxed">
            "{caseStudy.uncomfortableQuestion}"
          </blockquote>
          <p className="mt-4 font-body-sm text-xs sm:text-sm text-stone-300 leading-relaxed">
            By challenging standard product assumptions before opening Figma, we stripped away legacy bloat and focused solely on what reduces anxiety and empowers daily adoption.
          </p>
        </section>

        {/* 4. THE CHALLENGE VS THE ARCHITECTURAL SOLUTION */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-stone-400 text-base">balance</span>
            <h2 className="font-label-mono text-xs uppercase tracking-widest text-stone-300">
              THE FRICTION POINT VS ERGONOMIC SOLUTION
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* The Friction Point */}
            <div className="p-6 rounded-2xl bg-[#1b1417] border border-rose-500/30 space-y-3">
              <div className="flex items-center gap-2 text-rose-400 font-label-mono text-xs uppercase tracking-wider">
                <span className="material-symbols-outlined text-base">warning</span>
                <span>The Friction Point</span>
              </div>
              <p className="font-body-md text-sm text-stone-300 leading-relaxed">
                {caseStudy.problem}
              </p>
            </div>

            {/* The Ergonomic Solution */}
            <div className="p-6 rounded-2xl bg-[#121c17] border border-emerald-500/30 space-y-3">
              <div className="flex items-center gap-2 text-emerald-400 font-label-mono text-xs uppercase tracking-wider">
                <span className="material-symbols-outlined text-base">verified</span>
                <span>The Ergonomic Solution</span>
              </div>
              <p className="font-body-md text-sm text-stone-300 leading-relaxed">
                {caseStudy.solution}
              </p>
            </div>
          </div>
        </section>

        {/* 5. USER RESEARCH & INSIGHTS */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#fabc4d] text-base">travel_explore</span>
            <h2 className="font-label-mono text-xs uppercase tracking-widest text-[#fabc4d]">
              USER RESEARCH & FIELD DISCOVERIES
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {caseStudy.researchInsights.map((insight, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-[#15151c] border border-white/10 space-y-2">
                <span className="font-label-mono text-xs text-[#fabc4d]">
                  [ INSIGHT 0{idx + 1} ]
                </span>
                <p className="font-body-sm text-xs sm:text-sm text-stone-300 leading-relaxed">
                  {insight}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. TARGET PERSONAS & EMPATHY MAPPING */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-stone-400 text-base">diversity_3</span>
            <h2 className="font-label-mono text-xs uppercase tracking-widest text-stone-300">
              TARGET USER PERSONAS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {caseStudy.personas.map((persona, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-[#16161d] border border-white/10 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#ffd97d]/30 to-[#fabc4d]/20 border border-[#fabc4d]/40 flex items-center justify-center font-serif text-white font-bold text-sm">
                    {persona.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-sm sm:text-base">{persona.name}</h3>
                    <span className="font-label-mono text-[11px] text-[#fabc4d]">{persona.role}</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-black/40 border-l-2 border-[#fabc4d] italic text-xs sm:text-sm text-stone-300">
                  "{persona.quote}"
                </div>

                <div className="text-xs text-stone-400 space-y-1">
                  <span className="font-label-mono text-[10px] uppercase text-rose-300 block">Core Pain Point:</span>
                  <p>{persona.painPoint}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 7. STEP-BY-STEP USER JOURNEY & FLOW */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#fabc4d] text-base">route</span>
              <h2 className="font-label-mono text-xs uppercase tracking-widest text-[#fabc4d]">
                4-STEP OPTIMIZED USER JOURNEY
              </h2>
            </div>
            <span className="font-label-mono text-[11px] text-stone-400 hidden sm:inline">
              Interactive Flow Explorer
            </span>
          </div>

          {/* Flow Stepper Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {caseStudy.userFlowSteps.map((step, idx) => (
              <button
                key={step.step}
                type="button"
                onClick={() => {
                  soundEngine.playClickSound();
                  setActiveStepIndex(idx);
                }}
                className={`p-3.5 rounded-xl text-left border transition-all cursor-pointer ${
                  activeStepIndex === idx
                    ? 'bg-[#22212b] border-[#fabc4d] shadow-[0_0_15px_rgba(250,188,77,0.15)] text-white'
                    : 'bg-[#15151b] border-white/10 hover:border-white/20 text-stone-400 hover:text-stone-200'
                }`}
              >
                <span className={`block font-label-mono text-[11px] font-bold mb-1 ${activeStepIndex === idx ? 'text-[#fabc4d]' : 'text-stone-500'}`}>
                  STEP {step.step}
                </span>
                <span className="block text-xs font-semibold truncate">
                  {step.title}
                </span>
              </button>
            ))}
          </div>

          {/* Active Step Highlight Card */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[#181822] border border-white/15 space-y-3">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-[#fabc4d]/20 text-[#fabc4d] font-label-mono text-xs">
                Step {caseStudy.userFlowSteps[activeStepIndex]?.step} Details
              </span>
              <h3 className="text-white font-serif text-lg sm:text-xl font-medium">
                {caseStudy.userFlowSteps[activeStepIndex]?.title}
              </h3>
            </div>
            <p className="font-body-md text-sm sm:text-base text-stone-300 leading-relaxed">
              {caseStudy.userFlowSteps[activeStepIndex]?.desc}
            </p>
          </div>
        </section>

        {/* 8. UI SCREENS & INTERACTION ARCHITECTURE */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#fabc4d] text-base">devices</span>
              <h2 className="font-label-mono text-xs uppercase tracking-widest text-[#fabc4d]">
                KEY SCREENS & WIREFLOW SHOWCASE
              </h2>
            </div>
            <span className="font-label-mono text-[11px] text-stone-400">
              {caseStudy.screens.length} Screens Documented
            </span>
          </div>

          {/* Screen Tab Selector */}
          <div className="flex flex-wrap gap-2">
            {caseStudy.screens.map((screen, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  soundEngine.playClickSound();
                  setActiveScreenIndex(idx);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                  activeScreenIndex === idx
                    ? 'bg-[#fabc4d] text-black font-semibold border-[#fabc4d]'
                    : 'bg-white/5 border-white/10 text-stone-300 hover:bg-white/10'
                }`}
              >
                {screen.label}
              </button>
            ))}
          </div>

          {/* Selected Screen Wireframe / Spec Card */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#14141a] border border-white/15 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
              <div>
                <span className="text-[10px] font-label-mono text-[#fabc4d] uppercase block">
                  Sub-System: {caseStudy.screens[activeScreenIndex]?.tag || 'Core Flow'}
                </span>
                <h3 className="text-white text-lg sm:text-xl font-serif">
                  {caseStudy.screens[activeScreenIndex]?.label}
                </h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-label-mono text-stone-300">
                Screen 0{activeScreenIndex + 1} of 0{caseStudy.screens.length}
              </span>
            </div>

            <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
              {caseStudy.screens[activeScreenIndex]?.desc}
            </p>

            {/* Simulated UI Wireframe / Visual Representation */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[#0d0d12] border border-white/10 space-y-4">
              <div className="flex items-center justify-between text-xs text-stone-500 font-label-mono pb-2 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  <span>UI SPECIFICATION VIEW // 100% SCALE</span>
                </div>
                <span>STATUS: PRODUCTION-READY FIGMA COMPONENT</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3.5 rounded-xl bg-[#171720] border border-white/5 space-y-1">
                  <span className="text-[10px] font-label-mono text-stone-400 uppercase">Focus State</span>
                  <p className="text-xs text-stone-200">High-visibility 2px focus ring compliant with WCAG 2.4.7</p>
                </div>
                <div className="p-3.5 rounded-xl bg-[#171720] border border-white/5 space-y-1">
                  <span className="text-[10px] font-label-mono text-stone-400 uppercase">Input Latency</span>
                  <p className="text-xs text-emerald-400">&lt; 16ms responsive touch feedback</p>
                </div>
                <div className="p-3.5 rounded-xl bg-[#171720] border border-white/5 space-y-1">
                  <span className="text-[10px] font-label-mono text-stone-400 uppercase">Contrast Ratio</span>
                  <p className="text-xs text-[#fabc4d]">7.2:1 AAA Enhanced Contrast</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 9. DESIGN DECISIONS & ARCHITECTURAL RATIONALE */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-stone-400 text-base">architecture</span>
            <h2 className="font-label-mono text-xs uppercase tracking-widest text-stone-300">
              CORE DESIGN DECISIONS & TRADE-OFFS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {caseStudy.designDecisions.map((decision, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-[#16161d] border border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-[#fabc4d] font-label-mono text-xs uppercase">
                  <span className="material-symbols-outlined text-sm">tune</span>
                  <span className="font-semibold">{decision.title}</span>
                </div>
                <p className="font-body-sm text-xs sm:text-sm text-stone-300 leading-relaxed">
                  {decision.rationale}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 10. ACCESSIBILITY & ERGONOMIC STANDARDS */}
        <section className="p-6 sm:p-8 rounded-3xl bg-[#15151c] border border-white/10 space-y-4">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-emerald-400 text-base">accessibility_new</span>
            <h2 className="font-label-mono text-xs uppercase tracking-widest text-emerald-400">
              WCAG 2.1 AA ACCESSIBILITY & ERGONOMICS AUDIT
            </h2>
          </div>

          <div className="space-y-2.5">
            {caseStudy.accessibilityNotes.map((note, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-black/30 border border-white/5">
                <span className="material-symbols-outlined text-emerald-400 text-base shrink-0 mt-0.5">
                  check_circle
                </span>
                <span className="text-xs sm:text-sm text-stone-300">{note}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 11. QUANTIFIED TELEMETRY & BUSINESS IMPACT */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#fabc4d] text-base">analytics</span>
            <h2 className="font-label-mono text-xs uppercase tracking-widest text-[#fabc4d]">
              VALIDATED TELEMETRY & MEASURED IMPACT
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {caseStudy.metrics.map((m, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-gradient-to-b from-[#1b1b24] to-[#121217] border border-[#fabc4d]/30 text-center space-y-1 shadow-lg"
              >
                <div className="font-headline-lg text-3xl sm:text-4xl text-[#fabc4d] font-bold">
                  {m.value}
                </div>
                <div className="font-body-sm text-xs sm:text-sm text-stone-300 font-medium">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 12. DOSSIER FOOTER & NEXT CASE STUDY PREVIEW */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 pb-12">
          <div>
            <span className="font-label-mono text-[11px] text-stone-400 uppercase block">Next In Portfolio</span>
            <h3 className="text-white font-serif text-lg font-medium">{nextStudy.title}</h3>
            <span className="text-xs text-stone-400">{nextStudy.subtitle}</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleNext}
              className="px-5 py-2.5 rounded-full bg-[#fabc4d] hover:bg-[#ffd97d] text-stone-950 font-bold text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer shadow-lg"
            >
              <span>View Next Dossier</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClickSound();
                onClose();
              }}
              className="px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-white font-medium text-xs sm:text-sm transition-all cursor-pointer"
            >
              Back to Main
            </button>
          </div>
        </div>

      </main>
        </>
      )}
    </div>
  );
};
