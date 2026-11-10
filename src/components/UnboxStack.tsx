import React, { useState, useEffect, useRef } from 'react';
import { soundEngine } from '../utils/audio';

interface ToolItem {
  id: string;
  name: string;
  category: string;
  description: string;
  iconNode: React.ReactNode;
  row: 1 | 2;
  side: 'left' | 'right';
}

const ALL_18_TOOLS: ToolItem[] = [
  // ==========================================
  // ROW 1 (9 items)
  // ==========================================
  {
    id: 'claude',
    name: 'Claude',
    category: 'THINK',
    description: 'Thinking partner. I use it to stress-test flows, write UX copy and code faster.',
    row: 1,
    side: 'left',
    iconNode: (
      <div className="relative w-full h-full rounded-[22%] bg-gradient-to-br from-[#D97757] to-[#B85738] flex items-center justify-center p-2.5 overflow-hidden shadow-inner ring-1 ring-white/20">
        <div className="absolute inset-0 bg-gradient-to-b from-white/25 via-white/5 to-transparent pointer-events-none rounded-[22%]" />
        <svg viewBox="0 0 24 24" className="w-full h-full text-[#FFF8F3] drop-shadow-sm" fill="currentColor">
          <path d="M12 2.5a.7.7 0 0 1 .68.52l1.32 5.04a.7.7 0 0 0 .5.5l5.04 1.32a.7.7 0 0 1 0 1.36l-5.04 1.32a.7.7 0 0 0-.5.5l-1.32 5.04a.7.7 0 0 1-1.36 0l-1.32-5.04a.7.7 0 0 0-.5-.5l-5.04-1.32a.7.7 0 0 1 0-1.36l5.04-1.32a.7.7 0 0 0 .5-.5l1.32-5.04A.7.7 0 0 1 12 2.5Z" />
          <circle cx="12" cy="12" r="1.6" fill="#FFE2D1" />
        </svg>
      </div>
    ),
  },
  {
    id: 'ai-studio',
    name: 'AI Studio',
    category: 'PROMPT',
    description: 'Rapid prototyping with Gemini models, system prompts, multimodal vision tests, and structured outputs.',
    row: 1,
    side: 'left',
    iconNode: (
      <div className="relative w-full h-full rounded-[22%] bg-[#0B0F19] border border-indigo-500/40 flex items-center justify-center p-2 overflow-hidden shadow-inner ring-1 ring-white/10">
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent pointer-events-none rounded-[22%]" />
        <svg viewBox="0 0 24 24" className="w-full h-full" fill="none">
          <defs>
            <linearGradient id="aiStudioGlowReal" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="35%" stopColor="#8AB4F8" />
              <stop offset="70%" stopColor="#C58AF9" />
              <stop offset="100%" stopColor="#FF7769" />
            </linearGradient>
          </defs>
          <path
            d="M12 2C12 7.52 7.52 12 2 12C7.52 12 12 16.48 12 22C12 16.48 16.48 12 22 12C16.48 12 12 7.52 12 2Z"
            fill="url(#aiStudioGlowReal)"
          />
          <circle cx="12" cy="12" r="2.2" fill="#FFFFFF" />
        </svg>
      </div>
    ),
  },
  {
    id: 'vercel',
    name: 'Vercel',
    category: 'SHIP',
    description: 'Where my side projects go live. Push, preview, share the link.',
    row: 1,
    side: 'left',
    iconNode: (
      <div className="relative w-full h-full rounded-[22%] bg-black border border-white/20 flex items-center justify-center p-2.5 overflow-hidden shadow-inner ring-1 ring-white/10">
        <div className="absolute inset-0 bg-gradient-to-b from-white/25 via-white/5 to-transparent pointer-events-none rounded-[22%]" />
        <svg viewBox="0 0 24 24" className="w-full h-full" fill="none">
          <polygon points="12 4 21.5 20.5 2.5 20.5" fill="#FFFFFF" />
        </svg>
      </div>
    ),
  },
  {
    id: 'antigravity',
    name: 'Antigravity',
    category: 'EXPERIMENT',
    description: 'Playground for edge-case UI prototypes, spatial layouts and bold sensory experiments.',
    row: 1,
    side: 'left',
    iconNode: (
      <div className="relative w-full h-full rounded-[22%] bg-gradient-to-br from-[#0c1120] to-[#04060c] border border-cyan-400/40 flex items-center justify-center p-2 overflow-hidden shadow-inner ring-1 ring-cyan-500/20">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-400/20 to-transparent pointer-events-none rounded-[22%]" />
        <svg viewBox="0 0 24 24" className="w-full h-full" fill="none">
          <circle cx="12" cy="12" r="8.5" stroke="#38BDF8" strokeWidth="1.6" strokeDasharray="3 2" />
          <ellipse cx="12" cy="12" rx="9" ry="4" stroke="#00F2FE" strokeWidth="1.4" transform="rotate(-30 12 12)" />
          <circle cx="12" cy="12" r="3.2" fill="#00F2FE" />
        </svg>
      </div>
    ),
  },
  {
    id: 'supabase',
    name: 'Supabase',
    category: 'BUILD',
    description: 'The backend behind my builds: auth, database and storage, no server to babysit.',
    row: 1,
    side: 'left',
    iconNode: (
      <div className="relative w-full h-full rounded-[22%] bg-[#171717] border border-emerald-500/35 flex items-center justify-center p-2.5 overflow-hidden shadow-inner ring-1 ring-white/10">
        <div className="absolute inset-0 bg-gradient-to-b from-white/15 to-transparent pointer-events-none rounded-[22%]" />
        <svg viewBox="0 0 24 24" className="w-full h-full" fill="none">
          <path
            d="M21.362 9.354H12V.3a.3.3 0 0 0-.535-.192L.645 12.984a.3.3 0 0 0 .235.488H12v9.054a.3.3 0 0 0 .535.192l10.82-12.876a.3.3 0 0 0-.235-.488z"
            fill="#3ECF8E"
          />
        </svg>
      </div>
    ),
  },
  {
    id: 'figma',
    name: 'Figma',
    category: 'DESIGN',
    description: 'Where every screen starts: flows, systems and the messy explorations in between.',
    row: 1,
    side: 'right',
    iconNode: (
      <div className="relative w-full h-full rounded-[22%] bg-[#1E1E1E] border border-white/15 flex items-center justify-center p-2.5 overflow-hidden shadow-inner ring-1 ring-white/10">
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/5 to-transparent pointer-events-none rounded-[22%]" />
        <svg viewBox="0 0 38 57" className="w-5 h-7" fill="none">
          <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE" />
          <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83" />
          <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262" />
          <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E" />
          <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF" />
        </svg>
      </div>
    ),
  },
  {
    id: 'figjam',
    name: 'FigJam',
    category: 'IDEATE',
    description: 'Infinite whiteboards for crazy-eights, user journey mapping, and collaborative team brainstorming.',
    row: 1,
    side: 'right',
    iconNode: (
      <div className="relative w-full h-full rounded-[22%] bg-gradient-to-br from-[#9747FF] to-[#7922E5] border border-violet-400/40 flex items-center justify-center p-2 overflow-hidden shadow-inner ring-1 ring-violet-300/30">
        <div className="absolute inset-0 bg-gradient-to-b from-white/25 via-white/5 to-transparent pointer-events-none rounded-[22%]" />
        <svg viewBox="0 0 24 24" className="w-full h-full" fill="none">
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="#FFFFFF" fillOpacity="0.18" />
          <path d="M6 14C5 14 4 12.8 4 11.5C4 9.5 5.8 8 8 8C9.5 8 10.7 8.8 11.3 9.8C11.9 8.8 13.1 8 14.6 8C16.8 8 18.6 9.5 18.6 11.5C18.6 12.8 17.6 14 16.6 14" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <circle cx="8" cy="11.5" r="1.3" fill="#FFFFFF" />
          <circle cx="14.6" cy="11.5" r="1.3" fill="#FFFFFF" />
          <path d="M9.8 14.8C10.5 15.6 11.3 15.9 12.3 15.6" stroke="#FFD028" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </div>
    ),
  },
  {
    id: 'protopie',
    name: 'ProtoPie',
    category: 'PROTOTYPE',
    description: "Prototypes that feel real, with real logic, so user tests aren't guesswork.",
    row: 1,
    side: 'right',
    iconNode: (
      <div className="relative w-full h-full rounded-[22%] bg-gradient-to-br from-[#FF3366] to-[#D90443] border border-pink-400/40 flex items-center justify-center p-2.5 overflow-hidden shadow-inner ring-1 ring-pink-300/30">
        <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-white/5 to-transparent pointer-events-none rounded-[22%]" />
        <svg viewBox="0 0 24 24" className="w-full h-full" fill="none">
          <circle cx="12" cy="12" r="8.5" fill="#FFFFFF" />
          <path d="M12 12L12 3.5C16.69 3.5 20.5 7.31 20.5 12H12Z" fill="#D90443" />
          <circle cx="12" cy="12" r="3.2" fill="#FF3366" />
        </svg>
      </div>
    ),
  },
  {
    id: 'apple-music',
    name: 'Apple Music',
    category: 'FOCUS',
    description: "Always on. Deep work doesn't happen in silence for me.",
    row: 1,
    side: 'right',
    iconNode: (
      <div className="relative w-full h-full rounded-[22%] bg-gradient-to-br from-[#FC3C44] via-[#FA233B] to-[#C70020] border border-rose-400/40 flex items-center justify-center p-2.5 overflow-hidden shadow-inner ring-1 ring-rose-300/30">
        <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-white/5 to-transparent pointer-events-none rounded-[22%]" />
        <svg viewBox="0 0 24 24" className="w-full h-full text-white drop-shadow-sm" fill="currentColor">
          <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
        </svg>
      </div>
    ),
  },

  // ==========================================
  // ROW 2 (9 items)
  // ==========================================
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'CODE',
    description: 'My daily driver code editor where prototypes turn into production React & TypeScript.',
    row: 2,
    side: 'left',
    iconNode: (
      <div className="relative w-full h-full rounded-[22%] bg-[#1E1E2E] border border-blue-500/35 flex items-center justify-center p-2 overflow-hidden shadow-inner ring-1 ring-blue-400/20">
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/5 to-transparent pointer-events-none rounded-[22%]" />
        <svg viewBox="0 0 24 24" className="w-full h-full" fill="none">
          <path d="M17.5 1.5L6.5 11.2L2.8 8.4L1.5 9.1L4.8 12L1.5 14.9L2.8 15.6L6.5 12.8L17.5 22.5L22.5 20.1V3.9L17.5 1.5Z" fill="#0065a9" />
          <path d="M17.5 6.6V17.4L9.8 12L17.5 6.6Z" fill="#007acc" />
          <path d="M17.5 1.5L22.5 3.9V20.1L17.5 22.5V1.5Z" fill="#1f9cf0" />
          <path d="M17.5 17.4L6.5 11.2L1.5 14.9L2.8 15.6L6.5 12.8L17.5 22.5V17.4Z" fill="#0065a9" />
          <path d="M17.5 6.6L6.5 12.8L1.5 9.1L2.8 8.4L6.5 11.2L17.5 1.5V6.6Z" fill="#007acc" />
        </svg>
      </div>
    ),
  },
  {
    id: 'stitch',
    name: 'Stitch',
    category: 'SYSTEMS',
    description: 'Seamless visual explorations and stitching UI components into coherent, tactile design systems.',
    row: 2,
    side: 'left',
    iconNode: (
      <div className="relative w-full h-full rounded-[22%] bg-[#0B132B] border border-cyan-500/40 flex items-center justify-center p-2.5 overflow-hidden shadow-inner ring-1 ring-cyan-400/25">
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/5 to-transparent pointer-events-none rounded-[22%]" />
        <svg viewBox="0 0 24 24" className="w-full h-full" fill="none">
          <defs>
            <linearGradient id="stitchGlowReal" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#818CF8" />
            </linearGradient>
          </defs>
          <path d="M4 8C4 5.8 5.8 4 8 4H10C12.2 4 14 5.8 14 8C14 10.2 12.2 12 10 12H8" stroke="url(#stitchGlowReal)" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M20 16C20 18.2 18.2 20 16 20H14C11.8 20 10 18.2 10 16C10 13.8 11.8 12 14 12H16" stroke="url(#stitchGlowReal)" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="8" cy="8" r="1.6" fill="#38BDF8" />
          <circle cx="16" cy="16" r="1.6" fill="#818CF8" />
        </svg>
      </div>
    ),
  },
  {
    id: 'midjourney',
    name: 'Midjourney',
    category: 'VISUALIZE',
    description: 'Moodboards, textural prompts, and spatial atmospheres for early client alignment.',
    row: 2,
    side: 'left',
    iconNode: (
      <div className="relative w-full h-full rounded-[22%] bg-black border border-white/20 flex items-center justify-center p-2.5 overflow-hidden shadow-inner ring-1 ring-white/10">
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/5 to-transparent pointer-events-none rounded-[22%]" />
        <svg viewBox="0 0 24 24" className="w-full h-full text-white" fill="currentColor">
          <path d="M3 18c3.5 1.5 7 2 9 2s5.5-.5 9-2c-1.5 2-4 3-9 3s-7.5-1-9-3zm1-1.5c4-2 7.5-2.5 8-2.5s4 .5 8 2.5c-1-3-4-9-8-14-4 5-7 11-8 14zm8-10.5c1.5 2 3.5 5 4.5 7.5-1.5-.5-3-.8-4.5-.8s-3 .3-4.5.8c1-2.5 3-5.5 4.5-7.5z" />
        </svg>
      </div>
    ),
  },
  {
    id: 'blender',
    name: 'Blender',
    category: '3D',
    description: 'Low-poly assets, lighting mockups, and geometry shaders for spatial concepts.',
    row: 2,
    side: 'left',
    iconNode: (
      <div className="relative w-full h-full rounded-[22%] bg-[#1A1A24] border border-orange-500/40 flex items-center justify-center p-2 overflow-hidden shadow-inner ring-1 ring-orange-400/25">
        <div className="absolute inset-0 bg-gradient-to-b from-white/15 to-transparent pointer-events-none rounded-[22%]" />
        <svg viewBox="0 0 24 24" className="w-full h-full" fill="none">
          <circle cx="12" cy="12" r="7.8" stroke="#EA7600" strokeWidth="2.4" />
          <circle cx="12" cy="12" r="3.2" fill="#2563EB" />
          <line x1="12" y1="4.2" x2="12" y2="8.6" stroke="#EA7600" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="5.2" y1="15.8" x2="9" y2="13.6" stroke="#EA7600" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="18.8" y1="15.8" x2="15" y2="13.6" stroke="#EA7600" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </div>
    ),
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    category: 'SYNTHESIS',
    description: 'Quick copy variations, user interview synthesis, and rapid query testing.',
    row: 2,
    side: 'left',
    iconNode: (
      <div className="relative w-full h-full rounded-[22%] bg-gradient-to-br from-[#10A37F] to-[#0A6B53] border border-emerald-400/40 flex items-center justify-center p-2.5 overflow-hidden shadow-inner ring-1 ring-emerald-300/25">
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/5 to-transparent pointer-events-none rounded-[22%]" />
        <svg viewBox="0 0 24 24" className="w-full h-full text-white" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2a4 4 0 0 1 4 4v1.5a4 4 0 0 1 3.5 2 4 4 0 0 1 .5 4 4 4 0 0 1-2 3.5V18a4 4 0 0 1-4 4 4 4 0 0 1-4-4v-1.5a4 4 0 0 1-3.5-2 4 4 0 0 1-.5-4 4 4 0 0 1 2-3.5V6a4 4 0 0 1 4-4z" />
          <path d="M12 6v12M7 9l10 6M17 9l-10 6" />
        </svg>
      </div>
    ),
  },
  {
    id: 'runway',
    name: 'Runway',
    category: 'CINEMA',
    description: 'Generative video studies and dynamic atmospheric motion plates.',
    row: 2,
    side: 'right',
    iconNode: (
      <div className="relative w-full h-full rounded-[22%] bg-black border border-emerald-500/35 flex items-center justify-center p-2.5 overflow-hidden shadow-inner ring-1 ring-white/10">
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/5 to-transparent pointer-events-none rounded-[22%]" />
        <svg viewBox="0 0 24 24" className="w-full h-full text-[#22C55E]" fill="currentColor">
          <path d="M4 4h7a5 5 0 0 1 5 5 5 5 0 0 1-5 5H4V4zm4 4v2h3a1 1 0 0 0 1-1 1 1 0 0 0-1-1H8zm8 6l4 6h-4l-4-6h4z" />
        </svg>
      </div>
    ),
  },
  {
    id: 'jotform',
    name: 'Jotform',
    category: 'FORMS',
    description: 'Quick conditional logic forms, user research surveys, and feedback collection workflows.',
    row: 2,
    side: 'right',
    iconNode: (
      <div className="relative w-full h-full rounded-[22%] bg-gradient-to-br from-[#FF6100] to-[#E54800] border border-orange-400/40 flex items-center justify-center p-2 overflow-hidden shadow-inner ring-1 ring-orange-300/30">
        <div className="absolute inset-0 bg-gradient-to-b from-white/25 via-white/5 to-transparent pointer-events-none rounded-[22%]" />
        <svg viewBox="0 0 24 24" className="w-full h-full" fill="none">
          <rect x="4.5" y="3.5" width="13" height="17" rx="2.5" fill="#FFFFFF" />
          <line x1="7.5" y1="7.5" x2="13.5" y2="7.5" stroke="#FF6100" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="7.5" y1="11.5" x2="13.5" y2="11.5" stroke="#FF6100" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="7.5" y1="15.5" x2="11.5" y2="15.5" stroke="#FF6100" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M19 6L15 10L14 14L18 13L22 9C22.6 8.4 22.6 7.4 22 6.8L21.2 6C20.6 5.4 19.6 5.4 19 6Z" fill="#0A1551" />
          <polygon points="14,14 15.5,13.5 14.5,12.5" fill="#00BF6F" />
        </svg>
      </div>
    ),
  },
  {
    id: 'gmail',
    name: 'Gmail',
    category: 'CONNECT',
    description: 'Async client updates, design review proposals, and collaborative notes.',
    row: 2,
    side: 'right',
    iconNode: (
      <div className="relative w-full h-full rounded-[22%] bg-white border border-stone-200/90 flex items-center justify-center p-2.5 overflow-hidden shadow-[inset_0_1px_2px_rgba(0,0,0,0.06)] ring-1 ring-black/10">
        <div className="absolute inset-0 bg-gradient-to-b from-black/5 to-transparent pointer-events-none rounded-[22%]" />
        <svg viewBox="0 0 24 24" className="w-full h-full" fill="none">
          <path d="M2 6l10 7.5L22 6v12H2V6z" fill="#EA4335" />
          <path d="M22 6L12 13.5 2 6l10-4.5L22 6z" fill="#FBBC05" />
          <path d="M2 6v12h4.5V9.5L12 13.5l5.5-4v8.5H22V6l-10 7.5L2 6z" fill="#4285F4" />
          <path d="M17.5 18H22V6l-4.5 3.5V18z" fill="#34A853" />
        </svg>
      </div>
    ),
  },
  {
    id: 'descript',
    name: 'Descript',
    category: 'MEDIA',
    description: 'Video walkthroughs for stakeholders and asynchronous prototype demos.',
    row: 2,
    side: 'right',
    iconNode: (
      <div className="relative w-full h-full rounded-[22%] bg-[#0B0D14] border border-white/15 flex items-center justify-center p-2.5 overflow-hidden shadow-inner ring-1 ring-white/10">
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/5 to-transparent pointer-events-none rounded-[22%]" />
        <svg viewBox="0 0 24 24" className="w-full h-full" fill="none">
          <rect x="4" y="4" width="4.5" height="16" rx="2" fill="#38BDF8" />
          <path d="M10.5 4h5a7 7 0 0 1 7 7 7 7 0 0 1-7 7h-5V4z" fill="#0070F3" />
          <circle cx="15.5" cy="11" r="2.8" fill="#0B0D14" />
        </svg>
      </div>
    ),
  },
];

export const UnboxStack: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTool, setActiveTool] = useState<ToolItem | null>(null);
  const [isAutoTouring, setIsAutoTouring] = useState(false);
  const tourIndexRef = useRef(0);
  const autoTourTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-tour cycle matching reference video when opened
  useEffect(() => {
    if (!isOpen) {
      if (autoTourTimerRef.current) clearInterval(autoTourTimerRef.current);
      setActiveTool(null);
      setIsAutoTouring(false);
      return;
    }

    // Default to the first tool when opened
    setActiveTool(ALL_18_TOOLS[0]);
    tourIndexRef.current = 0;
    setIsAutoTouring(true);

    autoTourTimerRef.current = setInterval(() => {
      tourIndexRef.current = (tourIndexRef.current + 1) % ALL_18_TOOLS.length;
      setActiveTool(ALL_18_TOOLS[tourIndexRef.current]);
    }, 2800);

    return () => {
      if (autoTourTimerRef.current) clearInterval(autoTourTimerRef.current);
    };
  }, [isOpen]);

  const handleToggle = () => {
    soundEngine.playClickSound();
    setIsOpen((prev) => !prev);
  };

  const handleHover = (tool: ToolItem) => {
    soundEngine.playClickSound();
    // Stop auto-tour on direct user interaction
    if (autoTourTimerRef.current) {
      clearInterval(autoTourTimerRef.current);
      autoTourTimerRef.current = null;
    }
    setIsAutoTouring(false);
    setActiveTool(tool);
  };

  const row1Tools = ALL_18_TOOLS.filter((t) => t.row === 1);
  const row2Tools = ALL_18_TOOLS.filter((t) => t.row === 2);

  return (
    <div
      id="stack-section"
      className="relative w-full max-w-6xl mx-auto py-16 px-4 sm:px-8 flex flex-col items-center justify-center select-none overflow-hidden"
    >
      {/* Warm Ambient Radial Backdrop matching reference video */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[540px] bg-gradient-to-b from-[#fabc4d]/10 via-[#e5a93c]/6 to-transparent rounded-full blur-[140px] pointer-events-none" />

      {/* Section Typography exactly matching video */}
      <div className="text-center max-w-3xl mx-auto mb-10 z-10">
        <h2 className="font-display-xl text-3xl sm:text-5xl md:text-[52px] font-bold text-white tracking-tight leading-tight drop-shadow-sm">
          Everything I know, unwrapped.
        </h2>
        <p className="font-body-md text-stone-300/80 text-sm sm:text-base md:text-lg mt-2 font-normal">
          Eighteen tools I know well, from the first sketch to the shipped build.
        </p>
      </div>

      {/* The Interactive Stage Arena */}
      <div className="relative w-full max-w-4xl h-[560px] sm:h-[600px] flex flex-col items-center justify-end z-10">
        
        {/* Floating Tooltip Card (Appears on Hover / Tour, positioned cleanly on left or right) */}
        {activeTool && isOpen && (
          <div
            key={activeTool.id}
            className={`absolute z-40 w-72 sm:w-80 md:w-84 p-4 sm:p-5 rounded-2xl bg-[#13141b]/95 backdrop-blur-2xl border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.92),0_0_30px_rgba(250,188,77,0.2)] transition-all duration-300 animate-in fade-in zoom-in-95 ${
              activeTool.side === 'left'
                ? 'top-2 sm:top-4 left-2 sm:left-4 md:left-6'
                : 'top-2 sm:top-4 right-2 sm:right-4 md:right-6'
            }`}
          >
            <div className="flex items-center justify-between gap-3 mb-2.5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl overflow-hidden shadow-md flex items-center justify-center shrink-0">
                  {activeTool.iconNode}
                </div>
                <h4 className="font-bold text-white text-base font-body-md tracking-tight">
                  {activeTool.name}
                </h4>
              </div>
              <span className="font-label-mono text-[10px] tracking-wider text-amber-300 uppercase font-semibold px-2 py-0.5 rounded-md bg-amber-400/15 border border-amber-400/30">
                {activeTool.category}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-stone-200/90 font-body-md leading-relaxed">
              {activeTool.description}
            </p>
          </div>
        )}

        {/* UNWRAPPED TOOL ICONS (Arranged in 2 neat rows above the box) */}
        <div
          className={`absolute top-2 w-full flex flex-col items-center gap-4.5 sm:gap-5 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] z-30 ${
            isOpen
              ? 'opacity-100 pointer-events-auto translate-y-0 scale-100'
              : 'opacity-0 pointer-events-none translate-y-36 scale-75'
          }`}
        >
          {/* ROW 1 (9 icons) */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 md:gap-4 max-w-3xl">
            {row1Tools.map((tool) => {
              const isActive = activeTool?.id === tool.id;
              return (
                <div
                  key={tool.id}
                  onMouseEnter={() => handleHover(tool)}
                  onClick={() => handleHover(tool)}
                  className="flex flex-col items-center group cursor-pointer relative"
                >
                  {/* Floating Yellow Beacon Dot / Halo when active (as seen in video) */}
                  {isActive && (
                    <>
                      <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_12px_#fbbf24] z-20 animate-bounce" />
                      <div className="absolute -inset-2 rounded-2xl bg-amber-400/25 blur-lg pointer-events-none animate-pulse" />
                    </>
                  )}
                  <div
                    className={`w-11 h-11 sm:w-12 sm:h-12 md:w-13 md:h-13 rounded-2xl transition-all duration-300 ease-out relative z-10 ${
                      isActive
                        ? 'ring-2 ring-amber-400 ring-offset-2 ring-offset-[#0d0f17] scale-110 shadow-[0_12px_24px_rgba(251,191,36,0.35),0_6px_12px_rgba(0,0,0,0.8)]'
                        : 'shadow-[0_8px_16px_rgba(0,0,0,0.55)] hover:scale-105 hover:-translate-y-1 hover:shadow-[0_12px_20px_rgba(0,0,0,0.7)] opacity-90 hover:opacity-100'
                    }`}
                  >
                    {tool.iconNode}
                  </div>
                  <span
                    className={`font-label-mono text-[10px] sm:text-[11px] mt-2 transition-colors whitespace-nowrap font-medium ${
                      isActive ? 'text-amber-300 font-bold scale-105' : 'text-stone-400 group-hover:text-stone-100'
                    }`}
                  >
                    {tool.name}
                  </span>
                </div>
              );
            })}
          </div>

          {/* ROW 2 (9 icons) */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 md:gap-4 max-w-3xl">
            {row2Tools.map((tool) => {
              const isActive = activeTool?.id === tool.id;
              return (
                <div
                  key={tool.id}
                  onMouseEnter={() => handleHover(tool)}
                  onClick={() => handleHover(tool)}
                  className="flex flex-col items-center group cursor-pointer relative"
                >
                  {/* Floating Yellow Beacon Dot / Halo when active */}
                  {isActive && (
                    <>
                      <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_12px_#fbbf24] z-20 animate-bounce" />
                      <div className="absolute -inset-2 rounded-2xl bg-amber-400/25 blur-lg pointer-events-none animate-pulse" />
                    </>
                  )}
                  <div
                    className={`w-11 h-11 sm:w-12 sm:h-12 md:w-13 md:h-13 rounded-2xl transition-all duration-300 ease-out relative z-10 ${
                      isActive
                        ? 'ring-2 ring-amber-400 ring-offset-2 ring-offset-[#0d0f17] scale-110 shadow-[0_12px_24px_rgba(251,191,36,0.35),0_6px_12px_rgba(0,0,0,0.8)]'
                        : 'shadow-[0_8px_16px_rgba(0,0,0,0.55)] hover:scale-105 hover:-translate-y-1 hover:shadow-[0_12px_20px_rgba(0,0,0,0.7)] opacity-90 hover:opacity-100'
                    }`}
                  >
                    {tool.iconNode}
                  </div>
                  <span
                    className={`font-label-mono text-[10px] sm:text-[11px] mt-2 transition-colors whitespace-nowrap font-medium ${
                      isActive ? 'text-amber-300 font-bold scale-105' : 'text-stone-400 group-hover:text-stone-100'
                    }`}
                  >
                    {tool.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* RADIANT GOLDEN LIGHT FAN ERUPTING FROM INSIDE BOX (WHEN OPEN) */}
        <div
          className={`absolute bottom-32 left-1/2 -translate-x-1/2 w-[480px] sm:w-[620px] h-[360px] pointer-events-none transition-all duration-700 ease-out z-10 ${
            isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
          }`}
        >
          <svg viewBox="0 0 400 260" className="w-full h-full overflow-visible">
            <defs>
              <linearGradient id="boxRadiantGoldReal" x1="50%" y1="100%" x2="50%" y2="0%">
                <stop offset="0%" stopColor="#fabc4d" stopOpacity="0.95" />
                <stop offset="30%" stopColor="#ffd77a" stopOpacity="0.5" />
                <stop offset="70%" stopColor="#fabc4d" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#ffc665" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="sparkleCoreReal" cx="50%" cy="100%" r="50%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                <stop offset="40%" stopColor="#ffd77a" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#fabc4d" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Glowing Fanning Light Cone */}
            <polygon points="120,240 280,240 390,0 10,0" fill="url(#boxRadiantGoldReal)" />
            {/* Bright Core Source */}
            <ellipse cx="200" cy="240" rx="92" ry="26" fill="url(#sparkleCoreReal)" />

            {/* Radiant Sparkle Dots matching video */}
            <circle cx="150" cy="180" r="2.5" fill="#fff" opacity="0.9" />
            <circle cx="250" cy="150" r="3" fill="#ffe7a3" opacity="0.85" />
            <circle cx="190" cy="110" r="2" fill="#fff" opacity="0.9" />
            <circle cx="280" cy="90" r="2.5" fill="#ffe7a3" opacity="0.8" />
            <circle cx="120" cy="100" r="2" fill="#fff" opacity="0.8" />
            <circle cx="210" cy="65" r="2.5" fill="#fff" opacity="0.95" />
            <circle cx="165" cy="40" r="2" fill="#ffe7a3" opacity="0.85" />
          </svg>
        </div>

        {/* ============================================================== */}
        {/* THE ROYAL NAVY GIFT BOX WITH GOLD RIBBON & BOW (EXACT SVG)     */}
        {/* ============================================================== */}
        <div
          onClick={handleToggle}
          className="relative w-64 h-64 sm:w-72 sm:h-72 cursor-pointer z-20 group hover:scale-[1.02] active:scale-[0.99] transition-transform duration-300 ease-out"
          title="Click to unwrap or close gift box"
        >
          <svg viewBox="0 0 300 300" className="w-full h-full overflow-visible select-none drop-shadow-2xl">
            <defs>
              {/* Deep Navy Body Gradient */}
              <linearGradient id="navyBoxBodyReal" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#142137" />
                <stop offset="45%" stopColor="#1f3254" />
                <stop offset="65%" stopColor="#253c63" />
                <stop offset="100%" stopColor="#121d30" />
              </linearGradient>

              {/* Navy Lid Gradient */}
              <linearGradient id="navyBoxLidReal" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#182740" />
                <stop offset="50%" stopColor="#28426d" />
                <stop offset="100%" stopColor="#152136" />
              </linearGradient>

              {/* Rich Metallic Champagne Gold Ribbon Gradient */}
              <linearGradient id="goldRibbonReal" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#e5bf65" />
                <stop offset="25%" stopColor="#fff2be" />
                <stop offset="50%" stopColor="#d8a741" />
                <stop offset="80%" stopColor="#f5d680" />
                <stop offset="100%" stopColor="#b68322" />
              </linearGradient>

              {/* Horizontal Ribbon Gradient */}
              <linearGradient id="goldRibbonHReal" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fff2be" />
                <stop offset="50%" stopColor="#d8a741" />
                <stop offset="100%" stopColor="#a37418" />
              </linearGradient>

              {/* Drop Shadow on Floor */}
              <radialGradient id="boxGroundShadowReal" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(0,0,0,0.85)" />
                <stop offset="100%" stopColor="rgba(0,0,0,0)" />
              </radialGradient>
            </defs>

            {/* Floor Cast Shadow */}
            <ellipse cx="150" cy="275" rx="110" ry="16" fill="url(#boxGroundShadowReal)" />

            {/* BOX BODY (The square navy cube) */}
            <g id="box-base">
              {/* Back interior rim (visible when open) */}
              {isOpen && (
                <rect x="62" y="104" width="176" height="20" rx="3" fill="#0c1422" stroke="#1d2e49" strokeWidth="1.5" />
              )}

              {/* Main front box body */}
              <rect
                x="62"
                y="112"
                width="176"
                height="154"
                rx="4"
                fill="url(#navyBoxBodyReal)"
                stroke="#1b2943"
                strokeWidth="1.5"
              />

              {/* Box Corner highlight bevel line on left */}
              <line x1="64" y1="113" x2="64" y2="265" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />

              {/* Center Vertical Gold Ribbon running down front face */}
              <rect x="138" y="112" width="24" height="154" fill="url(#goldRibbonReal)" />
              {/* Ribbon edge highlights */}
              <line x1="138" y1="112" x2="138" y2="266" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" />
              <line x1="162" y1="112" x2="162" y2="266" stroke="rgba(0,0,0,0.3)" strokeWidth="0.8" />

              {/* Upper Horizontal Gold Ribbon on base body */}
              <rect x="62" y="126" width="176" height="16" fill="url(#goldRibbonHReal)" />
            </g>

            {/* ========================================================== */}
            {/* BOX LID (Animated: closed position vs lifted/tilted open)  */}
            {/* ========================================================== */}
            <g
              id="box-lid-group"
              className="transition-transform duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
              style={{
                transformOrigin: '230px 105px',
                transform: isOpen
                  ? 'translate(32px, -68px) rotate(24deg)'
                  : 'translate(0px, 0px) rotate(0deg)',
              }}
            >
              {/* Lid Navy Slab */}
              <rect
                x="56"
                y="92"
                width="188"
                height="26"
                rx="3"
                fill="url(#navyBoxLidReal)"
                stroke="#1b2943"
                strokeWidth="1.5"
              />
              {/* Lid subtle bottom bevel shadow */}
              <rect x="56" y="114" width="188" height="4" fill="rgba(0,0,0,0.4)" />

              {/* Horizontal Ribbon on Lid */}
              <rect x="56" y="97" width="188" height="15" fill="url(#goldRibbonHReal)" />

              {/* Vertical Ribbon crossing on Lid */}
              <rect x="138" y="92" width="24" height="26" fill="url(#goldRibbonReal)" />

              {/* ======================================================== */}
              {/* TIED GOLD BOW ON TOP OF LID                              */}
              {/* ======================================================== */}
              <g id="gold-bow" transform="translate(150, 92)">
                {/* Left Ribbon Loop */}
                <path
                  d="M 0,0 C -25,-25 -42,-15 -35,5 C -28,20 -5,8 0,0 Z"
                  fill="url(#goldRibbonReal)"
                  stroke="#b3821f"
                  strokeWidth="0.8"
                />
                <ellipse cx="-20" cy="-4" rx="8" ry="4" fill="rgba(0,0,0,0.25)" transform="rotate(-20 -20 -4)" />

                {/* Right Ribbon Loop */}
                <path
                  d="M 0,0 C 25,-25 42,-15 35,5 C 28,20 5,8 0,0 Z"
                  fill="url(#goldRibbonReal)"
                  stroke="#b3821f"
                  strokeWidth="0.8"
                />
                <ellipse cx="20" cy="-4" rx="8" ry="4" fill="rgba(0,0,0,0.25)" transform="rotate(20 20 -4)" />

                {/* Left Ribbon Tail */}
                <path
                  d="M -3,2 C -18,18 -26,35 -20,44 C -16,45 -8,32 0,4 Z"
                  fill="url(#goldRibbonReal)"
                />

                {/* Right Ribbon Tail */}
                <path
                  d="M 3,2 C 18,18 26,35 20,44 C 16,45 8,32 0,4 Z"
                  fill="url(#goldRibbonReal)"
                />

                {/* Center Knot */}
                <ellipse cx="0" cy="0" rx="7" ry="5.5" fill="#fdf0be" stroke="#a4751c" strokeWidth="1" />
              </g>

              {/* ======================================================== */}
              {/* WHITE LUGGAGE GIFT TAG DANGLING ON THE RIGHT             */}
              {/* ======================================================== */}
              <g id="gift-tag" transform="translate(225, 102)">
                {/* Thin String from under lid edge */}
                <path d="M -5,3 Q 8,8 14,14" fill="none" stroke="#e2e8f0" strokeWidth="1.5" />
                
                {/* White Angled Tag body */}
                <g transform="translate(12, 12) rotate(18)">
                  <polygon
                    points="0,6 6,0 26,0 30,22 4,22"
                    fill="#f8fafc"
                    stroke="#cbd5e1"
                    strokeWidth="1.2"
                  />
                  {/* Punch Hole */}
                  <circle cx="7" cy="6" r="1.8" fill="#64748b" />
                  {/* Little lines on tag */}
                  <line x1="12" y1="9" x2="22" y2="9" stroke="#94a3b8" strokeWidth="1" />
                  <line x1="10" y1="14" x2="24" y2="14" stroke="#94a3b8" strokeWidth="1" />
                </g>
              </g>
            </g>
          </svg>
        </div>

        {/* BOTTOM TRACKER DOT (as shown in video below closed box) */}
        {!isOpen && (
          <div className="mt-2 w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_10px_#fbbf24] animate-pulse pointer-events-none" />
        )}

        {/* BOTTOM PILL BUTTON: [ 🎁 Tap to unwrap / close ] (Matching 00:00 in video) */}
        <div className="mt-4 z-20 flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={handleToggle}
            className="flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#18181f]/95 hover:bg-[#22222c] border border-white/20 hover:border-amber-400/60 text-white font-body-md text-xs sm:text-sm font-medium shadow-[0_12px_28px_rgba(0,0,0,0.85)] transition-all duration-200 active:scale-95 cursor-pointer group"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24] animate-pulse" />
            <span className="tracking-wide">{isOpen ? 'Tap to close' : 'Tap to unwrap'}</span>
            <span className="text-stone-400 text-xs group-hover:text-amber-400 transition-colors">
              {isOpen ? '✕' : '🎁'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
