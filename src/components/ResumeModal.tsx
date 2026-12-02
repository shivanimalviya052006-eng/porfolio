import React, { useState, useEffect } from 'react';
import { soundEngine } from '../utils/audio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [viewMode, setViewMode] = useState<'document' | 'pdf'>('document');

  // Lock body scroll and handle ESC key
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    soundEngine.playClickSound();
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shivani Malviya Resume Document"
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex flex-col overflow-y-auto"
    >
      {/* Sticky Top Action Bar */}
      <header className="sticky top-0 z-40 bg-[#0e0e12]/95 backdrop-blur-md border-b border-white/10 px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
        {/* Left: Document Badge */}
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#fabc4d] animate-pulse"></span>
          <span className="font-label-mono text-xs uppercase tracking-widest text-[#fabc4d]">
            SHIVANI MALVIYA // OFFICIAL RESUME
          </span>
        </div>

        {/* Center: View Switcher (Document vs PDF) */}
        <div className="hidden sm:flex items-center bg-white/5 border border-white/10 rounded-full p-1">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClickSound();
              setViewMode('document');
            }}
            className={`px-3.5 py-1 rounded-full text-xs font-label-mono transition-all cursor-pointer ${
              viewMode === 'document'
                ? 'bg-[#fabc4d] text-stone-950 font-bold shadow-md'
                : 'text-stone-300 hover:text-white'
            }`}
          >
            Document Form
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClickSound();
              setViewMode('pdf');
            }}
            className={`px-3.5 py-1 rounded-full text-xs font-label-mono transition-all cursor-pointer ${
              viewMode === 'pdf'
                ? 'bg-[#fabc4d] text-stone-950 font-bold shadow-md'
                : 'text-stone-300 hover:text-white'
            }`}
          >
            Embedded PDF
          </button>
        </div>

        {/* Right: Actions (Download, Print, Close) */}
        <div className="flex items-center gap-2">
          <a
            href="/assets/aistudio/Shivani_Malvi_reesume_final_72b52061.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download="Shivani_Malviya_Resume.pdf"
            onClick={() => soundEngine.playClickSound()}
            className="px-3.5 py-1.5 rounded-full bg-[#fabc4d] hover:bg-[#ffc665] text-stone-950 font-bold text-xs font-label-mono flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
            title="Download authentic PDF"
          >
            <span className="material-symbols-outlined text-sm font-bold">download</span>
            <span className="hidden sm:inline">Download PDF</span>
          </a>

          <button
            type="button"
            onClick={handlePrint}
            className="p-1.5 sm:px-3 sm:py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-label-mono text-white flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Print document"
          >
            <span className="material-symbols-outlined text-sm">print</span>
            <span className="hidden sm:inline">Print</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClickSound();
              onClose();
            }}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-rose-500/20 hover:border-rose-400/40 border border-white/20 text-white hover:text-rose-300 flex items-center justify-center transition-all cursor-pointer"
            aria-label="Close"
          >
            <span className="material-symbols-outlined text-base">close</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow p-4 sm:p-8 md:p-12 overflow-y-auto">
        {viewMode === 'pdf' ? (
          /* ========================================================== */
          /* NATIVE EMBEDDED PDF VIEWER                                 */
          /* ========================================================== */
          <div className="max-w-5xl mx-auto h-[85vh] bg-[#1a1a22] rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
            <iframe
              src="/assets/aistudio/Shivani_Malvi_reesume_final_72b52061.pdf#view=FitH"
              title="Shivani Malviya Resume PDF"
              className="w-full h-full border-0"
            />
          </div>
        ) : (
          /* ========================================================== */
          /* AUTHENTIC 2-PAGE DOCUMENT FORM (EXACT WORD-FOR-WORD RESUME)*/
          /* ========================================================== */
          <div className="resume-document max-w-[850px] mx-auto space-y-10">
            
            {/* -------------------------------------------------------- */}
            {/* PAGE 1 SHEET                                             */}
            {/* -------------------------------------------------------- */}
            <div className="relative bg-white text-[#111111] shadow-[0_20px_60px_rgba(0,0,0,0.7)] rounded-xs p-8 sm:p-14 md:p-16 font-serif leading-relaxed min-h-[1100px] border border-stone-200">
              {/* Page Number Flag */}
              <div className="absolute top-4 right-6 font-sans text-[11px] text-stone-600 uppercase tracking-widest font-mono">
                Page 1 of 2
              </div>

              {/* Header (Centered as in original PDF) */}
              <div className="text-center pb-6 border-b border-stone-300 mb-6">
                <h1 className="text-2xl sm:text-3xl font-normal tracking-wide uppercase text-black font-serif">
                  SHIVANI MALVIYA
                </h1>
                <p className="text-sm text-stone-700 mt-1 font-serif">
                  UI/UX Designer | Product Design Learner
                </p>
                <p className="text-xs text-stone-600 mt-1 font-serif">
                  <a href="mailto:shivanimalviya052006@gmail.com" className="hover:underline">
                    shivani.malviya052006@gmail.com
                  </a>{' '}
                  | Itarsi, India
                </p>
              </div>

              {/* ABOUT ME */}
              <section className="mb-6">
                <h2 className="text-xs sm:text-[13px] font-bold uppercase tracking-wider text-black font-sans mb-2">
                  ABOUT ME
                </h2>
                <p className="text-xs sm:text-[13px] text-stone-800 leading-relaxed text-justify font-serif">
                  UI/UX and Product Design professional-in-training with a BSc background and a certification from
                  IIMSKILLS. Strong communicator who thinks carefully through design decisions, and comfortable using AI tools to understand user needs. I like asking uncomfortable questions about
                  familiar experiences: Why is this confusing? Why does this take so many steps? What could feel more
                  natural? That curiosity shapes how I approach UI/UX—from understanding the problem to design in the
                  solution
                </p>
              </section>

              {/* DESIGN PROJECTS */}
              <section className="mb-6 space-y-5">
                <h2 className="text-xs sm:text-[13px] font-bold uppercase tracking-wider text-black font-sans pb-1 border-b border-stone-200">
                  DESIGN PROJECTS
                </h2>

                {/* Project 1: EcoConnect */}
                <div className="space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs sm:text-[13px]">
                    <h3 className="font-bold text-black font-serif">
                      EcoConnect — Mobile App
                    </h3>
                    <span className="text-stone-600 text-xs font-serif">
                      Jul 2026–Aug 2026 | Self-directed project
                    </span>
                  </div>
                  <p className="text-xs sm:text-[12.5px] text-stone-800 leading-relaxed font-serif">
                    Designed a mobile application for an eco-friendly local marketplace concept. Focused on user research
                    methodology, wireframing, and creating an intuitive user flow for first-time users.
                  </p>
                  <ul className="text-xs sm:text-[12.5px] text-stone-800 space-y-1 pl-4 list-disc font-serif">
                    <li>Conducted preliminary user research to understand marketplace user needs</li>
                    <li>Created user personas and user journey maps</li>
                    <li>Designed wireframes and high-fidelity mockups in Figma</li>
                    <li>Built interactive prototype showcasing key user flows</li>
                  </ul>
                  <p className="text-xs text-stone-700 font-serif pt-0.5">
                    <span className="font-semibold text-black">Tools:</span> Figma, user research methods, wireframing
                  </p>
                </div>

                {/* Project 2: Panchayat */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs sm:text-[13px]">
                    <h3 className="font-bold text-black font-serif">
                      Panchayat — Civic Complaint App
                    </h3>
                    <span className="text-stone-600 text-xs font-serif">
                      Aug 2026–Sep 2026 | Self-directed project
                    </span>
                  </div>
                  <p className="text-xs sm:text-[12.5px] text-stone-800 leading-relaxed font-serif">
                    Designed a civic engagement mobile app that allows citizens to report local issues and track complaint
                    resolution. Worked on understanding government services workflows and simplifying complex processes.
                  </p>
                  <ul className="text-xs sm:text-[12.5px] text-stone-800 space-y-1 pl-4 list-disc font-serif">
                    <li>Researched existing civic complaint platforms and user pain points</li>
                    <li>Mapped information architecture for complaint submission and tracking</li>
                    <li>Designed intuitive forms and status update interfaces</li>
                    <li>Created design system components for consistency</li>
                  </ul>
                  <p className="text-xs text-stone-700 font-serif pt-0.5">
                    <span className="font-semibold text-black">Tools:</span> Figma, Adobe XD, design systems basics
                  </p>
                </div>

                {/* Project 3: Redesign: Mobile to Web App */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs sm:text-[13px]">
                    <h3 className="font-bold text-black font-serif">
                      Redesign: Mobile to Web App
                    </h3>
                    <span className="text-stone-600 text-xs font-serif">
                      Sep 2026–Present | Self-directed project
                    </span>
                  </div>
                  <p className="text-xs sm:text-[12.5px] text-stone-800 leading-relaxed font-serif">
                    Currently working on redesigning a mobile application for web platform. Learning responsive design
                    principles, breakpoint optimization, and cross-platform consistency.
                  </p>
                  <ul className="text-xs sm:text-[12.5px] text-stone-800 space-y-1 pl-4 list-disc font-serif">
                    <li>Analyzing mobile UX patterns and translating to web interface</li>
                    <li>Designing for different screen sizes and interaction models</li>
                    <li>Creating responsive wireframes and mockups</li>
                    <li>Learning accessibility best practices (WCAG guidelines)</li>
                  </ul>
                  <p className="text-xs text-stone-700 font-serif pt-0.5">
                    <span className="font-semibold text-black">Tools:</span> Figma, responsive design, Adobe XD
                  </p>
                </div>
              </section>

              {/* CORE SKILLS (Start on Page 1) */}
              <section className="space-y-2">
                <h2 className="text-xs sm:text-[13px] font-bold uppercase tracking-wider text-black font-sans pb-1 border-b border-stone-200">
                  CORE SKILLS
                </h2>
                <div>
                  <h3 className="font-bold text-black text-xs sm:text-[12.5px] font-serif">
                    Design & Tools
                  </h3>
                  <p className="text-xs sm:text-[12.5px] text-stone-800 font-serif leading-relaxed">
                    Figma (wireframing, high-fidelity design, prototyping, basic component setup), Adobe XD, FigJam
                    (collaborative ideation)
                  </p>
                </div>
                <div className="pt-1">
                  <h3 className="font-bold text-black text-xs sm:text-[12.5px] font-serif">
                    Product Design Process
                  </h3>
                </div>
              </section>
            </div>

            {/* -------------------------------------------------------- */}
            {/* PAGE 2 SHEET                                             */}
            {/* -------------------------------------------------------- */}
            <div className="relative bg-white text-[#111111] shadow-[0_20px_60px_rgba(0,0,0,0.7)] rounded-xs p-8 sm:p-14 md:p-16 font-serif leading-relaxed min-h-[1000px] border border-stone-200">
              {/* Page Number Flag */}
              <div className="absolute top-4 right-6 font-sans text-[11px] text-stone-600 uppercase tracking-widest font-mono">
                Page 2 of 2
              </div>

              {/* CORE SKILLS (Continued from Page 1) */}
              <section className="mb-6 space-y-3">
                <p className="text-xs sm:text-[12.5px] text-stone-800 font-serif leading-relaxed">
                  User research (interviews, surveys, competitive analysis), user personas and journey mapping, wireframing
                  and prototyping, high-fidelity mockups, design systems basics, responsive design fundamentals
                </p>

                <div>
                  <h3 className="font-bold text-black text-xs sm:text-[12.5px] font-serif mb-1">
                    Additional Skills
                  </h3>
                  <p className="text-xs sm:text-[12.5px] text-stone-800 font-serif leading-relaxed">
                    Design thinking methodology, basic understanding of accessibility (WCAG), user testing facilitation,
                    visual hierarchy and typography, color theory and contrast principles
                  </p>
                </div>
              </section>

              {/* MENTORSHIP & LEARNING */}
              <section className="mb-6">
                <h2 className="text-xs sm:text-[13px] font-bold uppercase tracking-wider text-black font-sans pb-1 border-b border-stone-200 mb-2">
                  MENTORSHIP & LEARNING
                </h2>
                <div className="space-y-1">
                  <h3 className="font-bold text-black text-xs sm:text-[12.5px] font-serif">
                    Design Mentor: Vivin Richard
                  </h3>
                  <p className="text-xs sm:text-[12.5px] text-stone-800 font-serif leading-relaxed">
                    Receiving guidance on design fundamentals, design critique, and real-world design workflows since July
                    2026.
                  </p>
                </div>
              </section>

              {/* EDUCATION & CERTIFICATIONS */}
              <section className="mb-6 space-y-3">
                <h2 className="text-xs sm:text-[13px] font-bold uppercase tracking-wider text-black font-sans pb-1 border-b border-stone-200 mb-2">
                  EDUCATION & CERTIFICATIONS
                </h2>

                <div className="space-y-0.5">
                  <h3 className="font-bold text-black text-xs sm:text-[12.5px] font-serif">
                    UI/UX & Product Design Specialization — IIMSKILLS
                  </h3>
                  <p className="text-xs text-stone-600 font-serif">Completed 2023</p>
                </div>

                <div className="space-y-0.5">
                  <h3 className="font-bold text-black text-xs sm:text-[12.5px] font-serif">
                    Bachelor of Science (B.Sc.) — Barkatullah University
                  </h3>
                  <p className="text-xs text-stone-600 font-serif">
                    Graduated with Honors | Physics, Chemistry, Biology
                  </p>
                </div>

                <div className="space-y-0.5">
                  <h3 className="font-bold text-black text-xs sm:text-[12.5px] font-serif">
                    Higher Secondary Certificate (CBSE)
                  </h3>
                  <p className="text-xs text-stone-600 font-serif">Completed 2019</p>
                </div>
              </section>

              {/* WHAT'S NEXT */}
              <section className="mb-6">
                <h2 className="text-xs sm:text-[13px] font-bold uppercase tracking-wider text-black font-sans pb-1 border-b border-stone-200 mb-2">
                  WHAT'S NEXT
                </h2>
                <ul className="text-xs sm:text-[12.5px] text-stone-800 space-y-1 pl-4 list-disc font-serif">
                  <li>Completing 5th portfolio project (in progress)</li>
                  <li>Seeking opportunities in: UI/UX internships, junior product designer roles, design apprenticeships</li>
                  <li>Open to: Remote, on-site, hybrid positions</li>
                  <li>Portfolio available upon request</li>
                </ul>
              </section>
            </div>

            {/* Bottom Download Banner */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#16161d] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-stone-300 text-xs">
                <span className="font-bold text-white block">Official Resume of Shivani Malviya</span>
                <span>Original two-page PDF format ready for download and applicant tracking systems.</span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="/assets/aistudio/Shivani_Malvi_reesume_final_72b52061.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Shivani_Malviya_Resume.pdf"
                  className="px-4 py-2 rounded-full bg-[#fabc4d] hover:bg-[#ffc665] text-stone-950 font-bold text-xs font-label-mono flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm font-bold">download</span>
                  <span>Download PDF Document</span>
                </a>
              </div>
            </div>

          </div>
        )}
      </main>
    </div>
  );
};
