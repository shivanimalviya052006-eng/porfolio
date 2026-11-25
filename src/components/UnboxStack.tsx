import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';

type Tool = {
  id: string;
  name: string;
  description: string;
  color: string;
  background: string;
  row: 1 | 2;
};

const tools: Tool[] = [
  {
    id: 'figma',
    name: 'Figma',
    description: 'Designing interfaces, components and interactive prototypes.',
    color: '#f24e1e',
    background: '#171717',
    row: 1,
  },
  {
    id: 'google-ai-studio',
    name: 'Google AI Studio',
    description: 'Exploring AI-powered ideas and building web experiences.',
    color: '#4285f4',
    background: '#12151d',
    row: 1,
  },
  {
    id: 'claude',
    name: 'Claude',
    description: 'AI-assisted problem solving, coding and design workflows.',
    color: '#d97757',
    background: '#171513',
    row: 1,
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    description: 'Research, brainstorming, writing and creative exploration.',
    color: '#10a37f',
    background: '#10221f',
    row: 1,
  },
  {
    id: 'figjam',
    name: 'FigJam',
    description: 'User flows, brainstorming and collaborative ideation.',
    color: '#a259ff',
    background: '#21163a',
    row: 1,
  },
  {
    id: 'vercel',
    name: 'Vercel',
    description: 'Deploying and hosting web experiences.',
    color: '#ffffff',
    background: '#101010',
    row: 1,
  },
  {
    id: 'vscode',
    name: 'VS Code',
    description: 'Writing and managing code for digital products.',
    color: '#38a8f4',
    background: '#102032',
    row: 2,
  },
  {
    id: 'github',
    name: 'GitHub',
    description: 'Managing repositories and version control.',
    color: '#ffffff',
    background: '#171717',
    row: 2,
  },
  {
    id: 'genspark',
    name: 'Genspark AI',
    description: 'AI-powered research, exploration and productivity.',
    color: '#ff6542',
    background: '#251713',
    row: 2,
  },
  {
    id: 'awwwards',
    name: 'Awwwards',
    description: 'Exploring award-winning websites and creative inspiration.',
    color: '#ffffff',
    background: '#161616',
    row: 2,
  },
  {
    id: 'behance',
    name: 'Behance',
    description: 'Discovering creative work, visual references and design inspiration.',
    color: '#1769ff',
    background: '#101a32',
    row: 2,
  },
];

const ToolMark: React.FC<{ id: string }> = ({ id }) => {
  if (id === 'figma') {
    return (
      <svg viewBox="0 0 38 57" aria-hidden="true">
        <path d="M19 28.5C19 23.25 23.25 19 28.5 19S38 23.25 38 28.5 33.75 38 28.5 38 19 33.75 19 28.5Z" fill="#1abcfe" />
        <path d="M0 47.5C0 42.25 4.25 38 9.5 38H19v9.5c0 5.25-4.25 9.5-9.5 9.5S0 52.75 0 47.5Z" fill="#0acf83" />
        <path d="M19 0h9.5C33.75 0 38 4.25 38 9.5S33.75 19 28.5 19H19V0Z" fill="#ff7262" />
        <path d="M0 9.5C0 4.25 4.25 0 9.5 0H19v19H9.5C4.25 19 0 14.75 0 9.5Z" fill="#f24e1e" />
        <path d="M0 28.5C0 23.25 4.25 19 9.5 19H19v19H9.5C4.25 38 0 33.75 0 28.5Z" fill="#a259ff" />
      </svg>
    );
  }

  if (id === 'google-ai-studio') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <defs>
          <linearGradient id="ai-studio-logo" x1="5" y1="8" x2="42" y2="39" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4285f4" />
            <stop offset=".34" stopColor="#9b72cb" />
            <stop offset=".68" stopColor="#d96570" />
            <stop offset="1" stopColor="#fbbc04" />
          </linearGradient>
        </defs>
        <path d="M24 3.5c2.35 11.1 8.3 17.1 20.5 20.5C32.3 27.35 26.35 33.3 24 44.5 21.65 33.3 15.7 27.35 3.5 24 15.7 20.6 21.65 14.6 24 3.5Z" fill="url(#ai-studio-logo)" />
        <path d="M39 3c.75 3.2 2.45 4.9 5.5 5.7-3.05.8-4.75 2.5-5.5 5.7-.75-3.2-2.45-4.9-5.5-5.7 3.05-.8 4.75-2.5 5.5-5.7Z" fill="#8ab4f8" />
      </svg>
    );
  }

  if (id === 'claude') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m4.714 15.955 4.718-2.646.079-.231-.079-.128-.231.001-.789-.049-2.696-.073-2.337-.097-2.265-.121-.571-.122-.534-.704.055-.352.48-.322.686.061 1.518.103 2.277.158 1.651.097 2.447.255h.389l.055-.158-.134-.097-.103-.097-2.356-1.618-2.55-1.688-1.336-.971-.722-.492-.365-.461-.158-1.008.656-.722.88.061.225.061.893.686 1.906 1.475 2.489 1.834.364.303.146-.103.018-.073-.164-.273-1.354-2.447-1.445-2.489-.643-1.032-.17-.619c-.061-.255-.104-.467-.104-.729L6.287.134 6.7 0l.996.134.419.364.619 1.415 1.002 2.228 1.554 3.03.455.898.243.832.091.255h.158v-.146l.127-1.706.237-2.095.231-2.696.079-.759.376-.911.747-.492.583.279.479.686-.067.444-.285 1.851-.559 2.903-.364 1.943h.213l.243-.243.983-1.305 1.651-2.064.729-.82.85-.904.546-.431h1.032l.759 1.129-.34 1.166-1.062 1.347-.881 1.142-1.263 1.7-.789 1.36.073.109.188-.018 2.854-.607 1.542-.279 1.839-.316.832.389.091.394-.328.808-1.967.485-2.307.462-3.436.813-.043.03.049.061 1.548.146.662.036h1.621l3.017.225.789.522.474.637-.079.486-1.214.619-1.639-.389-3.825-.911-1.311-.328h-.182v.11l1.093 1.068 2.003 1.81 2.508 2.331.127.577-.322.455-.34-.049-2.203-1.657-.85-.747-1.925-1.621h-.127v.17l.443.65 2.344 3.521.121 1.081-.17.352-.607.212-.668-.121-1.372-1.925-1.372-2.258-1.141-1.943-.14.079-.674 7.255-.316.37-.728.279-.607-.461-.322-.747.322-1.475.388-1.925.316-1.53.285-1.9.17-.631-.012-.043-.14.018-1.432 1.968-2.18 2.944-1.724 1.846-.413.164-.716-.37.066-.662.401-.589 2.386-3.035 1.439-1.882.929-1.087-.006-.158h-.055l-6.338 4.117-1.129.145-.486-.455.061-.747.231-.243 1.906-1.311Z" fill="#d97757" />
      </svg>
    );
  }

  if (id === 'chatgpt') {
    return (
      <svg viewBox="0 0 2406 2406" aria-hidden="true">
        <path id="openai-mark" d="M1107.3 299.1c-197.999 0-373.9 127.3-435.2 315.3L650 743.5v427.9c0 21.4 11 40.4 29.4 51.4l344.5 198.515V833.3h.1v-27.9L1372.7 604c33.715-19.52 70.44-32.857 108.47-39.828L1447.6 450.3C1361 353.5 1237.1 298.5 1107.3 299.1zm0 117.5-.6.6c79.699 0 156.3 27.5 217.6 78.4-2.5 1.2-7.4 4.3-11 6.1L952.8 709.3c-18.4 10.4-29.4 30-29.4 51.4V1248l-155.1-89.4V755.8c-.1-187.099 151.601-338.9 339-339.2z" fill="#fff" />
        <use href="#openai-mark" transform="rotate(60 1203 1203)" />
        <use href="#openai-mark" transform="rotate(120 1203 1203)" />
        <use href="#openai-mark" transform="rotate(180 1203 1203)" />
        <use href="#openai-mark" transform="rotate(240 1203 1203)" />
        <use href="#openai-mark" transform="rotate(300 1203 1203)" />
      </svg>
    );
  }

  if (id === 'figjam') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M8 6h32v29a7 7 0 0 1-7 7H15a7 7 0 0 1-7-7V6Z" fill="#a259ff" />
        <path d="M15 20c0-4 3.2-7 7-7s7 3 7 7v7a7 7 0 0 1-14 0v-7Z" fill="#fff" />
        <path d="M18 22v.5m8-.5v.5m-8 5c1.2 1.6 4.8 1.6 6 0" fill="none" stroke="#1b1630" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="35" cy="12" r="4" fill="#ffcf4a" />
      </svg>
    );
  }

  if (id === 'vercel') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.4 23.5 22H.5L12 2.4Z" fill="#fff" />
      </svg>
    );
  }

  if (id === 'vscode') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m17.5 1.5 5 2.4v16.2l-5 2.4L6.5 12.8 2.8 15.6l-1.3-.7L4.8 12 1.5 9.1l1.3-.7 3.7 2.8 11-9.7Z" fill="#0065a9" />
        <path d="M17.5 6.6v10.8L9.8 12l7.7-5.4Z" fill="#007acc" />
        <path d="M17.5 1.5 22.5 3.9v16.2l-5 2.4V1.5Z" fill="#1f9cf0" />
      </svg>
    );
  }

  if (id === 'github') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#fff" d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11 11 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3Z" />
      </svg>
    );
  }

  if (id === 'genspark') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M24 3c2.4 10.1 7.9 15.6 21 21-13.1 2.4-18.6 7.9-21 21C21.6 31.9 16.1 26.4 3 24 16.1 18.6 21.6 13.1 24 3Z" fill="#ff6542" />
        <path d="M39 4c.7 3.2 2.4 4.9 5.5 5.7-3.1.8-4.8 2.5-5.5 5.7-.7-3.2-2.4-4.9-5.5-5.7C36.6 8.9 38.3 7.2 39 4Z" fill="#ffbd59" />
      </svg>
    );
  }

  if (id === 'awwwards') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m14.72 5.6-2.24 8.68-2.12-8.68H7.47l-2.12 8.68L3.11 5.6H0l4.01 12.65h2.74l2.17-8.18 2.16 8.18h2.74L17.83 5.6h-3.11Zm5.1 10.7c0 1.2.9 2.1 2.09 2.1 1.2 0 2.09-.9 2.09-2.1s-.9-2.12-2.1-2.12c-1.19 0-2.08.9-2.08 2.11Z" fill="#fff" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 32 24" aria-hidden="true">
      <text x="1" y="20" fill="#fff" fontFamily="Arial, sans-serif" fontSize="20" fontWeight="700" letterSpacing="-1.5">Be</text>
    </svg>
  );
};

export const UnboxStack: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTool, setActiveTool] = useState<Tool | null>(null);
  const [revealCycle, setRevealCycle] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!activeTool) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target;
      const anchor = sectionRef.current?.querySelector(`[data-tool-id="${activeTool.id}"]`);
      if (target instanceof Node && !anchor?.contains(target)) setActiveTool(null);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveTool(null);
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeTool]);

  useEffect(() => {
    if (!isOpen) setActiveTool(null);
  }, [isOpen]);

  const handleToggle = () => setIsOpen((open) => !open);
  const handleReplay = () => {
    setActiveTool(null);
    setRevealCycle((cycle) => cycle + 1);
  };

  const renderTool = (tool: Tool, index: number) => (
    <div
      className={`unbox-tool-anchor unbox-tool-anchor--row-${tool.row}`}
      data-tool-id={tool.id}
      key={tool.id}
      style={{ '--tool-delay': `${index * 75}ms` } as React.CSSProperties}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') setActiveTool(tool);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse' && activeTool?.id === tool.id) setActiveTool(null);
      }}
    >
      <button
        type="button"
        className="unbox-tool"
        aria-label={`${tool.name}: ${tool.description}`}
        aria-describedby={activeTool?.id === tool.id ? `tool-${tool.id}-description` : undefined}
        aria-expanded={activeTool?.id === tool.id}
        onFocus={() => setActiveTool(tool)}
        onBlur={(event) => {
          if (!event.currentTarget.parentElement?.contains(event.relatedTarget as Node | null)) {
            setActiveTool(null);
          }
        }}
        onClick={() => setActiveTool(tool)}
        style={{ '--tool-color': tool.color, '--tool-background': tool.background } as React.CSSProperties}
      >
        <span className="unbox-tool-logo">
          <ToolMark id={tool.id} />
        </span>
        <span className="unbox-tool-name">{tool.name}</span>
      </button>
      {activeTool?.id === tool.id && (
        <div
          id={`tool-${tool.id}-description`}
          className="unbox-tool-card"
          role="tooltip"
        >
          <span className="unbox-tool-card-accent" style={{ backgroundColor: tool.color }} />
          <strong>{tool.name}</strong>
          <span>{tool.description}</span>
        </div>
      )}
    </div>
  );

  const firstRow = tools.filter((tool) => tool.row === 1);
  const secondRow = tools.filter((tool) => tool.row === 2);

  return (
    <div
      id="stack-section"
      ref={sectionRef}
      role="region"
      aria-labelledby="unbox-heading"
      className="unbox-section relative mx-auto flex w-full max-w-6xl flex-col items-center justify-center overflow-hidden px-4 py-16 sm:px-8"
    >
      <div className="unbox-ambient" aria-hidden="true" />
      <header className="unbox-heading relative z-10 mx-auto mb-8 max-w-3xl text-center sm:mb-10">
        <h2 id="unbox-heading" className="font-display-xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-[52px]">
          Everything I Know, Unwrapped.
        </h2>
        <p className="font-body-md mt-2 text-sm text-stone-300/80 sm:text-base md:text-lg">
          From the first sketch to the final shipped experience.
        </p>
      </header>

      <div className="unbox-stage relative z-10 flex w-full max-w-4xl flex-col items-center justify-end">
        {isOpen && (
          <>
            <div className="unbox-beam" aria-hidden="true" key={`beam-${revealCycle}`}>
              <span className="unbox-beam-core" />
              <i className="unbox-dust unbox-dust--one" />
              <i className="unbox-dust unbox-dust--two" />
              <i className="unbox-dust unbox-dust--three" />
              <i className="unbox-dust unbox-dust--four" />
              <i className="unbox-dust unbox-dust--five" />
              <i className="unbox-dust unbox-dust--six" />
              <i className="unbox-dust unbox-dust--seven" />
            </div>

            <div className="unbox-tools" key={revealCycle} aria-label="Tools I use">
              <div className="unbox-tool-row unbox-tool-row--six">
                {firstRow.map(renderTool)}
              </div>
              <div className="unbox-tool-row unbox-tool-row--five">
                {secondRow.map((tool, index) => renderTool(tool, index + firstRow.length))}
              </div>
            </div>
          </>
        )}

        <button
          type="button"
          className={`unbox-gift ${isOpen ? 'is-open' : ''}`}
          onClick={handleToggle}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close the gift box' : 'Open the gift box'}
        >
          <svg viewBox="0 0 300 300" className="h-full w-full overflow-visible drop-shadow-2xl" aria-hidden="true">
            <defs>
              <linearGradient id="navyBoxBody" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#142137" />
                <stop offset="45%" stopColor="#1f3254" />
                <stop offset="65%" stopColor="#253c63" />
                <stop offset="100%" stopColor="#121d30" />
              </linearGradient>
              <linearGradient id="navyBoxLid" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#182740" />
                <stop offset="50%" stopColor="#28426d" />
                <stop offset="100%" stopColor="#152136" />
              </linearGradient>
              <linearGradient id="goldRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#e5bf65" />
                <stop offset="25%" stopColor="#fff2be" />
                <stop offset="50%" stopColor="#d8a741" />
                <stop offset="80%" stopColor="#f5d680" />
                <stop offset="100%" stopColor="#b68322" />
              </linearGradient>
              <linearGradient id="goldRibbonH" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fff2be" />
                <stop offset="50%" stopColor="#d8a741" />
                <stop offset="100%" stopColor="#a37418" />
              </linearGradient>
              <radialGradient id="boxGroundShadow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(0,0,0,.85)" />
                <stop offset="100%" stopColor="rgba(0,0,0,0)" />
              </radialGradient>
            </defs>
            <ellipse cx="150" cy="275" rx="110" ry="16" fill="url(#boxGroundShadow)" />
            <g>
              {isOpen && <rect x="62" y="104" width="176" height="20" rx="3" fill="#0c1422" stroke="#1d2e49" strokeWidth="1.5" />}
              <rect x="62" y="112" width="176" height="154" rx="4" fill="url(#navyBoxBody)" stroke="#1b2943" strokeWidth="1.5" />
              <line x1="64" y1="113" x2="64" y2="265" stroke="rgba(255,255,255,.12)" strokeWidth="1.5" />
              <rect x="138" y="112" width="24" height="154" fill="url(#goldRibbon)" />
              <line x1="138" y1="112" x2="138" y2="266" stroke="rgba(255,255,255,.4)" strokeWidth=".8" />
              <line x1="162" y1="112" x2="162" y2="266" stroke="rgba(0,0,0,.3)" strokeWidth=".8" />
              <rect x="62" y="126" width="176" height="16" fill="url(#goldRibbonH)" />
            </g>
            <g
              className="unbox-lid"
              style={{
                transformOrigin: '230px 105px',
                transform: isOpen ? 'translate(32px, -68px) rotate(24deg)' : 'translate(0, 0) rotate(0)',
              }}
            >
              <rect x="56" y="92" width="188" height="26" rx="3" fill="url(#navyBoxLid)" stroke="#1b2943" strokeWidth="1.5" />
              <rect x="56" y="114" width="188" height="4" fill="rgba(0,0,0,.4)" />
              <rect x="56" y="97" width="188" height="15" fill="url(#goldRibbonH)" />
              <rect x="138" y="92" width="24" height="26" fill="url(#goldRibbon)" />
              <g transform="translate(150, 92)">
                <path d="M0 0C-25-25-42-15-35 5-28 20-5 8 0 0Z" fill="url(#goldRibbon)" stroke="#b3821f" strokeWidth=".8" />
                <path d="M0 0C25-25 42-15 35 5 28 20 5 8 0 0Z" fill="url(#goldRibbon)" stroke="#b3821f" strokeWidth=".8" />
                <path d="M-3 2C-18 18-26 35-20 44-16 45-8 32 0 4Z" fill="url(#goldRibbon)" />
                <path d="M3 2C18 18 26 35 20 44 16 45 8 32 0 4Z" fill="url(#goldRibbon)" />
                <ellipse cx="0" cy="0" rx="7" ry="5.5" fill="#fdf0be" stroke="#a4751c" strokeWidth="1" />
              </g>
              <g transform="translate(225, 102)">
                <path d="M-5 3Q8 8 14 14" fill="none" stroke="#e2e8f0" strokeWidth="1.5" />
                <g transform="translate(12, 12) rotate(18)">
                  <polygon points="0,6 6,0 26,0 30,22 4,22" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
                  <circle cx="7" cy="6" r="1.8" fill="#64748b" />
                  <line x1="12" y1="9" x2="22" y2="9" stroke="#94a3b8" />
                  <line x1="10" y1="14" x2="24" y2="14" stroke="#94a3b8" />
                </g>
              </g>
            </g>
          </svg>
        </button>

        {!isOpen && <span className="unbox-status-dot" aria-hidden="true" />}

        <div className="unbox-controls">
          <button type="button" onClick={handleToggle} className="unbox-toggle">
            <span className="unbox-toggle-dot" aria-hidden="true" />
            <span>{isOpen ? 'Tap to close' : 'Tap to unwrap'}</span>
            {!isOpen && <span className="unbox-gift-glyph" aria-hidden="true">+</span>}
          </button>
          {isOpen && (
            <button type="button" onClick={handleReplay} className="unbox-replay">
              <RotateCcw size={14} aria-hidden="true" />
              Replay reveal
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
